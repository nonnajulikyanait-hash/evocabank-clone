import React, { useEffect, useRef, useState } from 'react';
import AgoraRTC from 'agora-rtc-sdk-ng';

const AGORA_APP_ID = "YOUR_AGORA_APP_ID";
// Ete uness token server, dreq orinak: "http://localhost:4000/api/agora-token"
// Ete chunes (App ID-only test mode), togh datark ""
const TOKEN_SERVER_URL = "";

export default function AgoraCallRoom({ channelName, callType = 'video', onLeave }) {
  const clientRef = useRef(null);
  const localAudioRef = useRef(null);
  const localVideoRef = useRef(null);
  const localPlayerId = useRef(`local-player-${Math.random().toString(36).slice(2, 8)}`);

  const [remoteUsers, setRemoteUsers] = useState([]);
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(callType === 'audio');
  const [statusText, setStatusText] = useState('Miacvum enq...');
  const [errorDetail, setErrorDetail] = useState('');

  useEffect(() => {
    let isMounted = true;

    const startCall = async () => {
      setErrorDetail('');

      if (!AGORA_APP_ID || AGORA_APP_ID === 'YOUR_AGORA_APP_ID') {
        if (isMounted) {
          setStatusText('Agora App ID-n grvats che');
          setErrorDetail('AgoraCallRoom.jsx-um AGORA_APP_ID-i poxaren dreq dzer irakan App ID-n:');
        }
        return;
      }

      try {
        const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });
        clientRef.current = client;

        client.on('user-published', async (user, mediaType) => {
          await client.subscribe(user, mediaType);
          if (!isMounted) return;

          setRemoteUsers((prev) => {
            const exists = prev.some((u) => u.uid === user.uid);
            return exists ? prev.map((u) => (u.uid === user.uid ? user : u)) : [...prev, user];
          });

          if (mediaType === 'audio' && user.audioTrack) {
            user.audioTrack.play();
          }
          if (mediaType === 'video' && user.videoTrack) {
            setTimeout(() => {
              const el = document.getElementById(`remote-player-${user.uid}`);
              if (el) user.videoTrack.play(el);
            }, 50);
          }
        });

        client.on('user-unpublished', (user, mediaType) => {
          if (mediaType === 'video') {
            const el = document.getElementById(`remote-player-${user.uid}`);
            if (el) el.innerHTML = '';
          }
        });

        client.on('user-left', (user) => {
          if (!isMounted) return;
          setRemoteUsers((prev) => prev.filter((u) => u.uid !== user.uid));
        });

        const uid = Math.floor(100000 + Math.random() * 900000);
        let token = null;

        if (TOKEN_SERVER_URL) {
          const res = await fetch(
            `${TOKEN_SERVER_URL}?channel=${encodeURIComponent(channelName)}&uid=${uid}`
          );
          const data = await res.json();
          token = data.token || null;
        }

        await client.join(AGORA_APP_ID, channelName, token, uid);

        let micTrack = null;
        try {
          micTrack = await AgoraRTC.createMicrophoneAudioTrack();
          localAudioRef.current = micTrack;
        } catch (micErr) {
          console.error('Microphone error:', micErr);
          if (isMounted) {
            setErrorDetail(
              'Mikrofoni tuyltvutyun@ merzhvats e kam chka: Browser-i verevi dzax/hascei motic sexmeq tuyltvutyun@ (Allow) ev tarmacrete ej@:'
            );
          }
        }

        const tracksToPublish = [];
        if (micTrack) tracksToPublish.push(micTrack);

        if (callType === 'video') {
          try {
            const camTrack = await AgoraRTC.createCameraVideoTrack();
            localVideoRef.current = camTrack;
            tracksToPublish.push(camTrack);

            setTimeout(() => {
              const localEl = document.getElementById(localPlayerId.current);
              if (localEl) camTrack.play(localEl);
            }, 50);
          } catch (camErr) {
            console.error('Camera error:', camErr);
            if (isMounted) {
              setCamOff(true);
              setErrorDetail((prev) =>
                prev
                  ? `${prev} Naev kamerayi tuyltvutyun@ chi trvel:`
                  : 'Kamerayi tuyltvutyun@ merzhvats e kam chka: Sexmeq Allow browser-i tuyltvutyan vra:'
              );
            }
          }
        }

        if (tracksToPublish.length > 0) {
          await client.publish(tracksToPublish);
        }

        if (isMounted) {
          setStatusText(`Kap: ${channelName}`);
        }
      } catch (err) {
        console.error('Agora join error:', err);
        if (isMounted) {
          setStatusText('Sxal: zang@ chi stacvel');
          setErrorDetail(err?.message || 'Stugeq mikrofon/kamera tuyltvutyunner@ ev Agora App ID-n:');
        }
      }
    };

    startCall();

    return () => {
      isMounted = false;
      cleanupCall();
    };
  }, [channelName, callType]);

  const cleanupCall = async () => {
    try {
      if (localAudioRef.current) {
        localAudioRef.current.stop();
        localAudioRef.current.close();
        localAudioRef.current = null;
      }
      if (localVideoRef.current) {
        localVideoRef.current.stop();
        localVideoRef.current.close();
        localVideoRef.current = null;
      }
      if (clientRef.current) {
        await clientRef.current.leave();
        clientRef.current = null;
      }
    } catch (e) {
      console.error('Cleanup error:', e);
    }
  };

  const toggleMic = async () => {
    if (!localAudioRef.current) return;
    await localAudioRef.current.setMuted(!micMuted);
    setMicMuted(!micMuted);
  };

  const toggleCam = async () => {
    if (!localVideoRef.current) return;
    await localVideoRef.current.setEnabled(camOff);
    setCamOff(!camOff);
  };

  const handleHangup = async () => {
    await cleanupCall();
    onLeave?.();
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span className="font-semibold truncate">{statusText}</span>
        <span className="px-2 py-0.5 rounded bg-purple-600/30 text-purple-200 uppercase">
          {callType}
        </span>
      </div>

      {errorDetail && (
        <div className="bg-red-950/70 border border-red-500/40 text-red-200 text-[11px] rounded-xl p-2.5 leading-relaxed">
          {errorDetail}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <div className="relative bg-black rounded-xl overflow-hidden h-28 flex items-center justify-center">
          <div id={localPlayerId.current} className="w-full h-full" />
          {callType === 'audio' && <span className="text-2xl">🎙️</span>}
          <span className="absolute bottom-1 left-2 text-[10px] bg-black/60 px-1.5 py-0.5 rounded">
            Du
          </span>
        </div>

        {remoteUsers.length > 0 ? (
          remoteUsers.map((user) => (
            <div
              key={user.uid}
              className="relative bg-black rounded-xl overflow-hidden h-28 flex items-center justify-center"
            >
              <div id={`remote-player-${user.uid}`} className="w-full h-full" />
              <span className="absolute bottom-1 left-2 text-[10px] bg-black/60 px-1.5 py-0.5 rounded">
                User {user.uid}
              </span>
            </div>
          ))
        ) : (
          <div className="bg-slate-800 rounded-xl h-28 flex items-center justify-center text-[11px] text-slate-400 px-2 text-center">
            Spasum enq myus masnakcin...
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-2 pt-1">
        <button
          type="button"
          onClick={toggleMic}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            micMuted ? 'bg-amber-600 text-white' : 'bg-slate-700 hover:bg-slate-600'
          }`}
        >
          {micMuted ? '🔇 Unmute' : '🎤 Mute'}
        </button>

        {callType === 'video' && (
          <button
            type="button"
            onClick={toggleCam}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              camOff ? 'bg-amber-600 text-white' : 'bg-slate-700 hover:bg-slate-600'
            }`}
          >
            {camOff ? '📷 Cam On' : '🚫 Cam Off'}
          </button>
        )}

        <button
          type="button"
          onClick={handleHangup}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-500 text-white cursor-pointer"
        >
          📞 Anjatel
        </button>
      </div>
    </div>
  );
}
//