import React, { useEffect, useMemo, useRef, useState } from 'react';
import { getRedirectResult, onAuthStateChanged } from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { auth, db, ADMIN_EMAIL, loginWithGoogle, logoutUser } from '../../services/firebase';
import AgoraCallRoom from './agoracallroom';

export default function SupportChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [selectedUserUid, setSelectedUserUid] = useState('');
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [activeCall, setActiveCall] = useState(null);

  // Live location states
  const [sharingLocation, setSharingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [ownChatDoc, setOwnChatDoc] = useState(null);
  const watchIdRef = useRef(null);

  const isAdmin = useMemo(() => {
    if (!currentUser?.email || !ADMIN_EMAIL) return false;
    return currentUser.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
  }, [currentUser]);

  useEffect(() => {
    getRedirectResult(auth).catch((err) => {
      if (err) {
        setAuthError(`${err.code || 'auth/error'}: ${err.message || 'Redirect mutqi sxal'}`);
      }
    });
  }, []);

  const stopLocationWatch = async (markOffline = false) => {
    if (watchIdRef.current !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setSharingLocation(false);

    if (markOffline && currentUser && !isAdmin) {
      try {
        await setDoc(
          doc(db, 'chats', currentUser.uid),
          {
            locationSharing: false,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      } catch (err) {
        console.error('Error disabling location:', err);
      }
    }
  };

  const startLocationWatch = () => {
    setLocationError('');
    if (!navigator.geolocation) {
      setLocationError('Ays browser@-y geolocation chi ajakcum:');
      return;
    }
    if (!currentUser) return;

    setSharingLocation(true);

    watchIdRef.current = navigator.geolocation.watchPosition(
      async (pos) => {
        const { latitude, longitude, accuracy, heading, speed } = pos.coords;
        try {
          await setDoc(
            doc(db, 'chats', currentUser.uid),
            {
              locationSharing: true,
              location: {
                lat: latitude,
                lng: longitude,
                accuracy: accuracy ?? null,
                heading: heading ?? null,
                speed: speed ?? null,
                updatedAt: serverTimestamp(),
              },
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );
        } catch (err) {
          console.error('Error updating location:', err);
          setLocationError('Chhajoghvec pahpanel location@-@ Firestore-um:');
        }
      },
      (err) => {
        setSharingLocation(false);
        setLocationError(`GPS sxal (${err.code}): ${err.message}`);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 15000,
      }
    );
  };

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  // 1. Auth state + գրանցել օգտատիրոջ պրոֆիլը Firestore-ում
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setAuthLoading(false);

      if (user) {
        setAuthError('');
        const displayName = user.displayName || user.email || 'User';
        const userPayload = {
          uid: user.uid,
          name: displayName,
          email: user.email || '',
          photoURL: user.photoURL || '',
          lastSeen: serverTimestamp(),
        };

        try {
          await setDoc(doc(db, 'users', user.uid), userPayload, { merge: true });

          if (user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
            await setDoc(
              doc(db, 'chats', user.uid),
              {
                userUid: user.uid,
                userName: displayName,
                userEmail: user.email || '',
                userPhoto: user.photoURL || '',
                updatedAt: serverTimestamp(),
              },
              { merge: true }
            );
            setSelectedUserUid(user.uid);
          }
        } catch (err) {
          console.error('Error saving user profile:', err);
        }
      } else {
        stopLocationWatch(false);
        setOwnChatDoc(null);
        setSelectedUserUid('');
        setMessages([]);
        setActiveCall(null);
      }
    });

    return () => unsub();
  }, []);

  // Սովորական user-ի սեփական chat փաստաթուղթը
  useEffect(() => {
    if (!currentUser || isAdmin) return;

    const unsub = onSnapshot(doc(db, 'chats', currentUser.uid), (snap) => {
      if (snap.exists()) {
        setOwnChatDoc({ id: snap.id, ...snap.data() });
      }
    });

    return () => unsub();
  }, [currentUser, isAdmin]);

  const handleGoogleLogin = async () => {
    setAuthError('');
    try {
      await loginWithGoogle();
    } catch (err) {
      setAuthError(`${err?.code || 'auth/error'}: ${err?.message || 'Mutq@ chstacvec'}`);
    }
  };

  const handleLogout = async () => {
    await stopLocationWatch(true);
    await logoutUser();
  };

  // 2. Admin-ի համար՝ բոլոր գրանցված օգտատերերի (չաթերի) ցանկը real-time
  useEffect(() => {
    if (!currentUser || !isAdmin) return;

    const chatsRef = collection(db, 'chats');
    const unsub = onSnapshot(chatsRef, (snapshot) => {
      const list = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((u) => u.userEmail?.toLowerCase() !== ADMIN_EMAIL.toLowerCase());

      setRegisteredUsers(list);

      if (!selectedUserUid && list.length > 0) {
        setSelectedUserUid(list[0].userUid || list[0].id);
      }
    });

    return () => unsub();
  }, [currentUser, isAdmin, selectedUserUid]);

  const activeChatUserUid = isAdmin ? selectedUserUid : currentUser?.uid || '';

  const selectedUserObj = useMemo(() => {
    if (!isAdmin) return null;
    return registeredUsers.find((u) => (u.userUid || u.id) === selectedUserUid) || null;
  }, [isAdmin, registeredUsers, selectedUserUid]);

  const activeLocation = isAdmin ? selectedUserObj?.location : ownChatDoc?.location;
  const isActiveLocationSharing = isAdmin
    ? Boolean(selectedUserObj?.locationSharing)
    : sharingLocation || Boolean(ownChatDoc?.locationSharing);

  // 3. Ընտրված սենյակի նամակները real-time
  useEffect(() => {
    if (!currentUser || !activeChatUserUid) {
      setMessages([]);
      return;
    }

    const q = query(
      collection(db, 'chats', activeChatUserUid, 'messages'),
      orderBy('createdAt', 'asc')
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setMessages(items);
    });

    return () => unsub();
  }, [currentUser, activeChatUserUid]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!draft.trim() || !currentUser || !activeChatUserUid) return;

    const textToSend = draft.trim();
    setDraft('');

    try {
      await addDoc(collection(db, 'chats', activeChatUserUid, 'messages'), {
        senderUid: currentUser.uid,
        senderEmail: currentUser.email || '',
        senderName: isAdmin
          ? `Admin (${currentUser.displayName || currentUser.email})`
          : currentUser.displayName || currentUser.email || 'User',
        text: textToSend,
        createdAt: serverTimestamp(),
      });

      await setDoc(
        doc(db, 'chats', activeChatUserUid),
        {
          lastMessage: textToSend,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (err) {
      console.error('Send message error:', err);
    }
  };

  const startCall = (type) => {
    if (!activeChatUserUid) return;
    const safeChannel = `evoca_${activeChatUserUid.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 45)}`;
    setActiveCall({ channel: safeChannel, type });
  };

  const formatTime = (createdAt) => {
    if (!createdAt?.toDate) return '';
    return createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatLocationTime = (updatedAt) => {
    if (!updatedAt?.toDate) return '';
    return updatedAt.toDate().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[580px]">
          {/* Header */}
          <div className="bg-[#6400dc] text-white px-4 py-3 flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-sm font-bold truncate">
                {isAdmin
                  ? selectedUserObj
                    ? `Chat: ${selectedUserObj.userName}`
                    : 'Admin Panel'
                  : 'Online Chat'}
              </p>
              {currentUser && (
                <p className="text-[11px] text-purple-100 truncate">
                  {isAdmin ? `Admin: ${currentUser.email}` : currentUser.email}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {currentUser && activeChatUserUid && (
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
                </>
              )}
              {currentUser && (
                <button
                  type="button"
                  title="Durs gal"
                  onClick={handleLogout}
                  className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold cursor-pointer"
                >
                  Exit
                </button>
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
                  onClick={handleGoogleLogin}
                  className="w-full py-2.5 px-4 rounded-xl bg-white border border-gray-300 hover:bg-gray-50 text-xs font-bold text-gray-800 shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>🔐</span> Sign in with Google
                </button>
                {authError && (
                  <p className="text-[11px] text-red-600 bg-red-50 border border-red-200 rounded-lg p-2 break-words text-left">
                    {authError}
                  </p>
                )}
              </div>
            ) : (
              <>
                {/* Admin: Գրանցված օգտատերերի ցանկ */}
                {isAdmin && (
                  <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                    <p className="text-[11px] font-bold text-gray-700 mb-2">
                      Grancvats ogtaterer ({registeredUsers.length})
                    </p>
                    {registeredUsers.length === 0 ? (
                      <p className="text-[11px] text-gray-400">
                        Der och mi ogtater Google-ov mutq chi arel:
                      </p>
                    ) : (
                      <div className="max-h-28 overflow-y-auto space-y-1 pr-1">
                        {registeredUsers.map((u) => {
                          const uid = u.userUid || u.id;
                          const active = selectedUserUid === uid;
                          const hasLiveLoc = Boolean(u.locationSharing && u.location);
                          return (
                            <button
                              key={uid}
                              type="button"
                              onClick={() => {
                                setSelectedUserUid(uid);
                                setActiveCall(null);
                              }}
                              className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left text-[11px] cursor-pointer transition ${
                                active
                                  ? 'bg-[#6400dc] text-white font-semibold'
                                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                              }`}
                            >
                              {u.userPhoto ? (
                                <img
                                  src={u.userPhoto}
                                  alt={u.userName}
                                  className="w-5 h-5 rounded-full object-cover shrink-0"
                                />
                              ) : (
                                <span className="w-5 h-5 rounded-full bg-purple-300 text-purple-950 flex items-center justify-center text-[10px] font-bold shrink-0">
                                  {(u.userName || 'U')[0].toUpperCase()}
                                </span>
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1">
                                  <p className="truncate">{u.userName}</p>
                                  {hasLiveLoc && (
                                    <span
                                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                                        active
                                          ? 'bg-emerald-400 text-emerald-950'
                                          : 'bg-emerald-100 text-emerald-800'
                                      }`}
                                    >
                                      📍 Live
                                    </span>
                                  )}
                                </div>
                                {u.lastMessage && (
                                  <p
                                    className={`text-[10px] truncate ${
                                      active ? 'text-purple-100' : 'text-gray-500'
                                    }`}
                                  >
                                    {u.lastMessage}
                                  </p>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* User Location Controls / Admin Live Coordinates */}
                {!isAdmin ? (
                  <div className="bg-white p-2.5 rounded-xl border border-gray-200 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-gray-700">
                        {sharingLocation ? '📍 Location@-@ miacvats e (live)' : '📍 Kisvel location-ov'}
                      </span>
                      {!sharingLocation ? (
                        <button
                          type="button"
                          onClick={startLocationWatch}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold cursor-pointer"
                        >
                          Miacnel GPS
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => stopLocationWatch(true)}
                          className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold cursor-pointer"
                        >
                          Anjatel
                        </button>
                      )}
                    </div>
                    {activeLocation && (
                      <p className="text-[10px] text-gray-500">
                        {activeLocation.lat?.toFixed(5)}, {activeLocation.lng?.toFixed(5)}
                        {formatLocationTime(activeLocation.updatedAt)
                          ? ` · ${formatLocationTime(activeLocation.updatedAt)}`
                          : ''}
                      </p>
                    )}
                    {locationError && (
                      <p className="text-[10px] text-red-600">{locationError}</p>
                    )}
                  </div>
                ) : (
                  selectedUserObj && (
                    <div className="bg-white p-2.5 rounded-xl border border-gray-200 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-gray-700">
                          {isActiveLocationSharing
                            ? `📍 ${selectedUserObj.userName}-i location@-@ sharjvum e`
                            : `📍 ${selectedUserObj.userName}-i location`}
                        </span>
                        {activeLocation?.updatedAt && (
                          <span className="text-[10px] text-gray-400">
                            🕒 {formatLocationTime(activeLocation.updatedAt)}
                          </span>
                        )}
                      </div>
                      {activeLocation &&
                      typeof activeLocation.lat === 'number' &&
                      typeof activeLocation.lng === 'number' ? (
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="text-gray-600 truncate">
                            {activeLocation.lat.toFixed(5)}, {activeLocation.lng.toFixed(5)}
                          </span>
                          <a
                            href={`https://www.google.com/maps?q=${activeLocation.lat},${activeLocation.lng}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#6400dc] font-bold underline shrink-0"
                          >
                            Google Maps ↗
                          </a>
                        </div>
                      ) : (
                        <p className="text-[10px] text-gray-400">
                          Ogtater@ der chi miacrel live location-@.
                        </p>
                      )}
                    </div>
                  )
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
                <div className="space-y-2 min-h-[140px]">
                  {!activeChatUserUid ? (
                    <p className="text-[11px] text-gray-400 text-center py-6">
                      Entreq ogtater cankic՝ namak grelu kam zangaharelu hamar:
                    </p>
                  ) : messages.length === 0 ? (
                    <p className="text-[11px] text-gray-400 text-center py-6">
                      Namakner der chkan: Gre՛q arajin haghordagrutyun@ kam skseq call:
                    </p>
                  ) : (
                    messages.map((msg) => {
                      const mine = msg.senderUid === currentUser.uid;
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
                            {msg.senderName}
                            {formatTime(msg.createdAt) ? ` · ${formatTime(msg.createdAt)}` : ''}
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
          {currentUser && activeChatUserUid && (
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