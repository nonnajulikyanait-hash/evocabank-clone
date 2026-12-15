import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, ADMIN_EMAIL, loginWithGoogle, logoutUser } from "../../services/firebase";
import AgoraCallRoom from './agoracallroom';

export default function SupportChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Mutq exats ogtatereri cank@ (demo state; real-time sync-i hamar karox es miacnel Firestore/Realtime DB)
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [selectedPeerEmail, setSelectedPeerEmail] = useState(ADMIN_EMAIL);

  const [messagesByRoom, setMessagesByRoom] = useState({});
  const [draft, setDraft] = useState('');

  // Call state: null | { channel: string, type: 'audio' | 'video' }
  const [activeCall, setActiveCall] = useState(null);

  const isAdmin = currentUser?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthLoading(false);

      if (user) {
        setOnlineUsers((prev) => {
          const filtered = prev.filter((u) => u.email !== user.email);
          return [
            ...filtered,
            {
              uid: user.uid,
              name: user.displayName || user.email,
              email: user.email,
              photoURL: user.photoURL || '',
            },
          ];
        });

        if (user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
          setSelectedPeerEmail(ADMIN_EMAIL);
        }
      }
    });

    return () => unsub();
  }, []);

  const getRoomId = (emailA, emailB) => {
    return [emailA.toLowerCase(), emailB.toLowerCase()].sort().join('__');
  };

  const activeRoomId = currentUser
    ? getRoomId(currentUser.email, isAdmin ? selectedPeerEmail : ADMIN_EMAIL)
    : 'guest';

  const roomMessages = messagesByRoom[activeRoomId] || [];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!draft.trim() || !currentUser) return;

    const newMsg = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      senderEmail: currentUser.email,
      senderName: currentUser.displayName || currentUser.email,
      text: draft.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessagesByRoom((prev) => ({
      ...prev,
      [activeRoomId]: [...(prev[activeRoomId] || []), newMsg],
    }));
    setDraft('');
  };

  const startCall = (type) => {
    const safeChannel = `evoca_${activeRoomId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40)}`;
    setActiveCall({ channel: safeChannel, type });
  };

  const nonAdminUsers = onlineUsers.filter(
    (u) => u.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()
  );

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Chat Drawer / Window */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[540px]">
          {/* Header */}
          <div className="bg-[#6400dc] text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">
                {isAdmin ? 'Admin Chat & Call' : 'Online Chat'}
              </p>
              {currentUser && (
                <p className="text-[11px] text-purple-100 truncate max-w-[200px]">
                  {isAdmin ? `Admin: ${currentUser.email}` : currentUser.email}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {currentUser && (
                <>
                  <button
                    type="button"
                    title="Audio Call"
                    onClick={() => startCall('audio')}
                    className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs cursor-pointer"
                  >
                    📞
                  </button>
                  <button
                    type="button"
                    title="Video Call"
                    onClick={() => startCall('video')}
                    className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs cursor-pointer"
                  >
                    🎥
                  </button>
                  <button
                    type="button"
                    title="Durs gal"
                    onClick={() => logoutUser()}
                    className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold cursor-pointer"
                  >
                    Exit
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-2 py-1 rounded-lg hover:bg-white/15 text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-3 flex-1 overflow-y-auto space-y-3 bg-slate-50">
            {authLoading ? (
              <p className="text-xs text-gray-500 text-center py-8">Stugum enq mutq@...</p>
            ) : !currentUser ? (
              <div className="text-center py-6 px-3 space-y-3">
                <p className="text-xs text-gray-600">
                  Chat-ic ev call-ic ogtvelu hamar mutq gortseq Google-ov:
                </p>
                <button
                  type="button"
                  onClick={() => loginWithGoogle()}
                  className="w-full py-2.5 px-4 rounded-xl bg-white border border-gray-300 hover:bg-gray-50 text-xs font-bold text-gray-800 shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>🔐</span> Sign in with Google
                </button>
              </div>
            ) : (
              <>
                {/* Admin: Mutq exats ogtatereri cank@ */}
                {isAdmin && (
                  <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                    <p className="text-[11px] font-bold text-gray-700 mb-1.5">
                      Mutq exats ogtaterer ({nonAdminUsers.length})
                    </p>
                    {nonAdminUsers.length === 0 ? (
                      <p className="text-[11px] text-gray-400">
                        Der urish ogtater Google-ov mutq chi arel ays seshnum.
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {nonAdminUsers.map((u) => {
                          const active = selectedPeerEmail === u.email;
                          return (
                            <button
                              key={u.email}
                              type="button"
                              onClick={() => setSelectedPeerEmail(u.email)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition ${
                                active
                                  ? 'bg-[#6400dc] text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {u.name}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Active Agora Call */}
                {activeCall && (
                  <AgoraCallRoom
                    channelName={activeCall.channel}
                    callType={activeCall.type}
                    onLeave={() => setActiveCall(null)}
                  />
                )}

                {/* Messages */}
                <div className="space-y-2 min-h-[160px]">
                  {roomMessages.length === 0 ? (
                    <p className="text-[11px] text-gray-400 text-center py-6">
                      Namakner der chkan: Gre՛q arajin haghordagrutyun@ kam skseq call:
                    </p>
                  ) : (
                    roomMessages.map((msg) => {
                      const mine = msg.senderEmail === currentUser.email;
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
                        >
                          <div
                            className={`max-w-[80%] px-3 py-2 rounded-2xl text-xs ${
                              mine
                                ? 'bg-[#6400dc] text-white'
                                : 'bg-white border border-gray-200 text-gray-800'
                            }`}
                          >
                            <p>{msg.text}</p>
                          </div>
                          <span className="text-[10px] text-gray-400 mt-0.5 px-1">
                            {msg.senderName} · {msg.time}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </>
            )}
          </div>

          {/* Message Input */}
          {currentUser && (
            <form
              onSubmit={handleSendMessage}
              className="p-2.5 bg-white border-t border-gray-200 flex items-center gap-2"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Grel namak..."
                className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-xs outline-none focus:border-[#6400dc]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-[#6400dc] text-white text-xs font-bold cursor-pointer hover:opacity-95"
              >
                Ugharkel
              </button>
            </form>
          )}
        </div>
      )}

      {/* Floating Chat Icon Button */}
      <button
        type="button"
        aria-label="Open Chat"
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-auto w-14 h-14 rounded-full bg-[#6400dc] hover:opacity-95 text-white shadow-xl flex items-center justify-center text-2xl cursor-pointer transition"
      >
        {isOpen ? '✕' : '💬'}
      </button>
    </div>
  );
}