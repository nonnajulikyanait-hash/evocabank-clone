import React, { useCallback, useEffect, useRef, useState } from 'react';
import AgoraRTC from 'agora-rtc-sdk-ng';

const AGORA_APP_ID = 'YOUR_AGORA_APP_ID';
// Ete unes token server, drek orinak: "http://localhost:4000/api/agora-token"
// Ete chunes (App ID-only testing mode), togh datark ''
const TOKEN_SERVER_URL = '';

AgoraRTC.setLogLevel(2); // 2 = warning + error

async function fetchToken(channelName, uid) {
  const res = await fetch(
    `${TOKEN_SERVER_URL}?channel=${encodeURIComponent(channelName)}&uid=${uid}`
  );
  if (!res.ok) throw new Error(`Token server error (${res.status})`);
  const data = await res.json();
  if (!data.token) throw new Error('Token server-ic token chi stacvel');
  return data.token;
}

// Verjin masnakci hamar patrastvac tile, video@ play e linum ref-i mijocov (aranc setTimeout)
function RemoteTile({ user }) {
  const boxRef = useRef(null);
  const videoTrack = user.hasVideo ? user.videoTrack : null;

  useEffect(() => {
    if (!videoTrack || !boxRef.current) return undefined;
    videoTrack.play(boxRef.current);
    return () => {
      try {
        videoTrack.stop();
      } catch (_) {
        /* ignore */
      }
    };
  }, [videoTrack]);

  return (
    <div className="relative bg-black rounded-xl overflow-hidden h-28 flex items-center justify-center">
      <div ref={boxRef} className="w-full h-full" />
      {!videoTrack && (
        <span className="absolute text-2xl">{user.hasAudio ? '🎙️' : '👤'}</span>
      )}
      <span className="absolute bottom-1 left-2 text-[10px] bg-black/60 px-1.5 py-0.5 rounded">
        User {user.uid}
      </span>
    </div>
  );
}

export default function AgoraCallRoom({ channelName, callType = 'video', onLeave }) {
  const micRef = useRef(null);
  const camRef = useRef(null);
  const teardownRef = useRef(async () => {});
  const localBoxRef = useRef(null);

  const [remoteUsers, setRemoteUsers] = useState([]);
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(callType === 'audio');
  const [statusText, setStatusText] = useState('Miacvum enq...');
  const [errorDetail, setErrorDetail] = useState('');
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let micTrack = null;
    let camTrack = null;
    let joined = false;

    setRemoteUsers([]);
    setMicMuted(false);
    setCamOff(callType === 'audio');
    setErrorDetail('');
    setAutoplayBlocked(false);

    if (!AGORA_APP_ID || AGORA_APP_ID === 'YOUR_AGORA_APP_ID') {
      setStatusText('Agora App ID-n grvats che');
      setErrorDetail('AgoraCallRoom.jsx-um AGORA_APP_ID-i poxaren drek dzer irakan App ID-n:');
      return undefined;
    }
    if (!channelName) {
      setStatusText('Channel-i anun@ chka');
      return undefined;
    }

    const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });

    // Idempotent: karelia kanchel yntacqum meky angam, mi qani angam
    const teardown = async () => {
      const mic = micTrack;
      const cam = camTrack;
      micTrack = null;
      camTrack = null;
      micRef.current = null;
      camRef.current = null;
      try {
        if (mic) {
          mic.stop();
          mic.close();
        }
        if (cam) {
          cam.stop();
          cam.close();
        }
        if (joined || client.connectionState !== 'DISCONNECTED') {
          joined = false;
          await client.leave();
        }
      } catch (e) {
        console.error('Cleanup error:', e);
      }
    };
    teardownRef.current = teardown;

    // Remote user-i snapshot, vor React-@ hamozvi popoxutyun@
    const upsertUser = (user) => {
      const snap = {
        uid: user.uid,
        videoTrack: user.videoTrack,
        hasVideo: !!user.hasVideo,
        hasAudio: !!user.hasAudio,
      };
      setRemoteUsers((prev) =>
        prev.some((u) => u.uid === user.uid)
          ? prev.map((u) => (u.uid === user.uid ? snap : u))
          : [...prev, snap]
      );
    };

    AgoraRTC.onAutoplayFailed = () => {
      if (!cancelled) setAutoplayBlocked(true);
    };

    client.on('user-published', async (user, mediaType) => {
      try {
        await client.subscribe(user, mediaType);
      } catch (e) {
        console.error('Subscribe error:', e);
        return;
      }
      if (cancelled) return;
      if (mediaType === 'audio' && user.audioTrack) user.audioTrack.play();
      upsertUser(user);
    });

    client.on('user-unpublished', (user) => {
      if (!cancelled) upsertUser(user);
    });

    client.on('user-left', (user) => {
      if (!cancelled) setRemoteUsers((prev) => prev.filter((u) => u.uid !== user.uid));
    });

    client.on('connection-state-change', (cur) => {
      if (cancelled) return;
      if (cur === 'RECONNECTING') setStatusText('Kap@ ktrvec, nor miacum...');
      if (cur === 'CONNECTED') setStatusText(`Kap: ${channelName}`);
    });

    // Token-i varkyan@ avartvum e
    if (TOKEN_SERVER_URL) {
      const renew = async () => {
        try {
          const t = await fetchToken(channelName, client.uid);
          await client.renewToken(t);
        } catch (e) {
          console.error('Token renew error:', e);
        }
      };
      client.on('token-privilege-will-expire', renew);
      client.on('token-privilege-did-expire', renew);
    }

    const start = async () => {
      try {
        const uid = Math.floor(100000 + Math.random() * 900000);
        const token = TOKEN_SERVER_URL ? await fetchToken(channelName, uid) : null;
        if (cancelled) return;

        await client.join(AGORA_APP_ID, channelName, token, uid);
        joined = true;
        if (cancelled) return teardown();

        const toPublish = [];
        const problems = [];

        try {
          micTrack = await AgoraRTC.createMicrophoneAudioTrack();
          if (cancelled) return teardown();
          micRef.current = micTrack;
          toPublish.push(micTrack);
        } catch (micErr) {
          console.error('Microphone error:', micErr);
          problems.push(
            'Mikrofoni tuyltvutyun@ merzhvats e kam mikrofon chka: Browser-i hascei dzax sexmeq Allow ev tarmacreq ej@:'
          );
        }

        if (callType === 'video') {
          try {
            camTrack = await AgoraRTC.createCameraVideoTrack();
            if (cancelled) return teardown();
            camRef.current = camTrack;
            toPublish.push(camTrack);
            if (localBoxRef.current) camTrack.play(localBoxRef.current);
          } catch (camErr) {
            console.error('Camera error:', camErr);
            setCamOff(true);
            problems.push('Kamerayi tuyltvutyun@ merzhvats e kam kamera chka:');
          }
        }

        if (problems.length) setErrorDetail(problems.join(' '));

        if (toPublish.length > 0) {
          await client.publish(toPublish);
        }
        if (!cancelled) setStatusText(`Kap: ${channelName}`);
      } catch (err) {
        console.error('Agora join error:', err);
        if (!cancelled) {
          setStatusText('Sxal: zang@ chi stacvel');
          setErrorDetail(
            err?.message || 'Stugeq App ID-n, token-@ ev internet kap@:'
          );
        }
        await teardown();
      }
    };

    start();

    return () => {
      cancelled = true;
      AgoraRTC.onAutoplayFailed = undefined;
      teardown();
    };
  }, [channelName, callType]);

  const toggleMic = useCallback(async () => {
    const track = micRef.current;
    if (!track) return;
    const next = !micMuted;
    try {
      await track.setMuted(next);
      setMicMuted(next);
    } catch (e) {
      console.error('Mic toggle error:', e);
    }
  }, [micMuted]);

  const toggleCam = useCallback(async () => {
    const track = camRef.current;
    if (!track) return;
    const turnOn = camOff;
    try {
      await track.setEnabled(turnOn);
      setCamOff(!turnOn);
    } catch (e) {
      console.error('Cam toggle error:', e);
    }
  }, [camOff]);

  const handleHangup = async () => {
    await teardownRef.current();
    onLeave?.();
  };

  const showLocalVideo = callType === 'video' && !camOff;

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

      {autoplayBlocked && (
        <button
          type="button"
          onClick={() => setAutoplayBlocked(false)}
          className="w-full bg-amber-600/20 border border-amber-500/40 text-amber-200 text-[11px] rounded-xl p-2.5 cursor-pointer"
        >
          Browser-@ dzayn@ bloknel e: Sexmeq aystex dzayn@ miacnelu hamar:
        </button>
      )}

      <div className="grid grid-cols-2 gap-2">
        <div className="relative bg-black rounded-xl overflow-hidden h-28 flex items-center justify-center">
          <div ref={localBoxRef} className="w-full h-full" />
          {!showLocalVideo && (
            <span className="absolute text-2xl">{callType === 'audio' ? '🎙️' : '🚫'}</span>
          )}
          <span className="absolute bottom-1 left-2 text-[10px] bg-black/60 px-1.5 py-0.5 rounded">
            Du
          </span>
        </div>

        {remoteUsers.length > 0 ? (
          remoteUsers.map((user) => <RemoteTile key={user.uid} user={user} />)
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