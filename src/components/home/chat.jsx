import { useState, useEffect, useRef, useCallback } from "react";
import {
  MessageCircle, X, Send, ArrowLeft, User as UserIcon,
  Mic, MicOff, Square, Play, Pause,
  Phone, PhoneOff, Video, VideoOff, Trash2, MapPin,
} from "lucide-react";
import {
  collection, doc, onSnapshot, addDoc, deleteDoc, setDoc, updateDoc,
  runTransaction, serverTimestamp, orderBy, query, where,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import AgoraRTC from "agora-rtc-sdk-ng";
import { auth, db, ADMIN_EMAIL, loginWithGoogle as login } from "../../services/firebase";

/* ---------- Կարգավորումներ ---------- */
const ADMIN_EMAILS = [ADMIN_EMAIL.toLowerCase()];
const AGORA_APP_ID = "a8b3387086cf43a8868f947f23940b0a";
const TOKEN_URL = "007eJxTYODI6SzljMj9VXirYs6kG09ZzP4GbLngfG4nq7Pl+i9LpyxTYEi0SDI2tjA3sDBLTjMxTrSwMLNIszQxTzMytjQxSDJI9J6vlN0QyMjgHBTOzMgAgSA+K0NqWX5yIgMDAIXsH2Q=";
const MAX_RECORD_MS = 20000;
const RING_TIMEOUT_MS = 30000;
const ENDED = ["ended", "declined", "missed"];
const LIVE_MS = 15 * 60 * 1000; // ապրող տեղադրության տևողությունը՝ 15 րոպե
const LIVE_THROTTLE_MS = 8000; // թարմացման նվազագույն ընդմիջում
const TARGET_ACCURACY_M = 25; // ≤25 մ՝ ուղարկվում է անմիջապես
const GOOD_ACCURACY_M = 100; // ≤100 մ՝ համարվում է ճշգրիտ, ավելին՝ հարցնում ենք user-ին
const LIVE_MAX_ACC_M = 150; // ապրող ռեժիմը չի սկսվում ավելի վատ ճշգրտությամբ

/* ---------- Դիզայնի թոքեններ ---------- */
// ink #1b1f3b · brand #3d3df5 · mist #f4f6fb · mint #10b981 · amber #f59e0b
const ui = {
  brand: "bg-[#3d3df5] hover:bg-[#2f2fd6] text-white",
  soft: "bg-[#eceeff] text-[#3d3df5] hover:bg-[#dfe2ff]",
  ghost: "bg-slate-100 text-[#1b1f3b] hover:bg-slate-200",
};

const blobToBase64 = (blob) =>
  new Promise((res, rej) => {
    const r = new FileReader();
    r.onloadend = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(blob);
  });

const pickMime = () => {
  if (typeof MediaRecorder === "undefined") return "";
  return ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"]
    .find((t) => MediaRecorder.isTypeSupported?.(t)) || "";
};

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

const bubble = (mine) =>
  mine
    ? "bg-[#3d3df5] text-white rounded-br-md"
    : "bg-white text-[#1b1f3b] ring-1 ring-slate-200/80 rounded-bl-md";

const Avatar = ({ src, name, size = "h-9 w-9" }) =>
  src ? (
    <img src={src} alt="" referrerPolicy="no-referrer" className={`${size} shrink-0 rounded-full object-cover`} />
  ) : (
    <div className={`${size} flex shrink-0 items-center justify-center rounded-full bg-[#eceeff] text-xs font-extrabold text-[#3d3df5]`}>
      {name ? name.trim().charAt(0).toUpperCase() : <UserIcon className="h-4 w-4" />}
    </div>
  );

const LiveDot = () => (
  <span className="relative flex h-2 w-2">
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
  </span>
);

/* ---------- Voice bubble ---------- */
function VoiceBubble({ dataUrl, mine }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`flex items-center gap-3 rounded-3xl px-3 py-2.5 ${bubble(mine)}`}>
      <button
        type="button"
        onClick={() => (playing ? audioRef.current?.pause() : audioRef.current?.play())}
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${mine ? "bg-white text-[#3d3df5]" : "bg-[#3d3df5] text-white"}`}
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
      </button>
      <audio
        ref={audioRef}
        src={dataUrl}
        className="hidden"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <div className="flex items-end gap-[3px]" aria-hidden="true">
        {[10, 16, 8, 20, 12, 18, 7, 14].map((h, i) => (
          <span
            key={i}
            style={{ height: h }}
            className={`w-[3px] rounded-full ${mine ? "bg-white/70" : "bg-[#3d3df5]/40"} ${playing ? "animate-pulse" : ""}`}
          />
        ))}
      </div>
      <span className="pr-1 text-[11px] font-semibold opacity-80">Ձայնային</span>
    </div>
  );
}

/* ---------- Location bubble ---------- */
function LocationBubble({ lat, lng, mine, live, ended, liveUntil, accuracy }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!live || ended) return;
    const t = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(t);
  }, [live, ended]);

  const active = !!live && !ended && (liveUntil || 0) > now;
  const embed = `https://maps.google.com/maps?q=${lat},${lng}&z=18&output=embed`;
  const link = `https://www.google.com/maps?q=${lat},${lng}`;

  return (
    <div className={`w-60 max-w-[78%] overflow-hidden rounded-3xl p-1.5 ${bubble(mine)}`}>
      {live && (
        <div className="flex items-center gap-1.5 px-2 pb-1.5 pt-1 text-[11px] font-bold">
          {active ? (
            <>
              <LiveDot />
              Ապրող տեղադրություն
            </>
          ) : (
            "Ապրող տեղադրությունն ավարտվել է"
          )}
        </div>
      )}
      <iframe
        title="Location"
        src={embed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-32 w-full rounded-2xl border-0"
      />
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-1.5 flex items-center justify-center gap-1.5 rounded-2xl py-2 text-xs font-bold ${mine ? "bg-white/15 hover:bg-white/25" : "bg-[#eceeff] text-[#3d3df5] hover:bg-[#dfe2ff]"}`}
      >
        <MapPin className="h-3.5 w-3.5" /> Բացել Google Maps-ում
      </a>
      {typeof accuracy === "number" && (
        <div className={`px-2 pb-1 pt-1.5 text-[10px] font-semibold ${accuracy > 100 ? (mine ? "text-amber-200" : "text-amber-600") : "opacity-70"}`}>
          {accuracy > 100
            ? `Մոտավոր տեղադրություն (±${accuracy} մ). սարքը GPS չունի կամ ազդանշանը թույլ է`
            : `Ճշգրտություն՝ ±${accuracy} մ`}
        </div>
      )}
    </div>
  );
}

/* ---------- Bottom-sheet modal ---------- */
function Sheet({ icon, tone = "brand", title, children }) {
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-[#1b1f3b]/50 p-3 backdrop-blur-[2px] sm:items-center">
      <div className="w-full max-w-sm rounded-[28px] bg-white p-5 shadow-2xl">
        <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${tone === "warn" ? "bg-amber-100 text-amber-600" : "bg-[#eceeff] text-[#3d3df5]"}`}>
          {icon}
        </div>
        <h3 className="text-base font-extrabold text-[#1b1f3b]">{title}</h3>
        {children}
      </div>
    </div>
  );
}

/* ---------- Widget ---------- */
export default function ChatWidget() {
  const [user, setUser] = useState(auth.currentUser);
  const isAdmin = !!user?.email && ADMIN_EMAILS.includes(user.email.trim().toLowerCase());

  const [open, setOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [locConfirm, setLocConfirm] = useState(false);
  const [locating, setLocating] = useState(false);
  const [liveActive, setLiveActive] = useState(false);
  const [pendingLoc, setPendingLoc] = useState(null);

  const [incoming, setIncoming] = useState(null);
  const [activeCall, setActiveCall] = useState(null);
  const [callError, setCallError] = useState(null);
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const bottomRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const recTimeoutRef = useRef(null);

  const watchIdRef = useRef(null);
  const liveRef = useRef(null);
  const liveTimerRef = useRef(null);
  const lastSentRef = useRef(0);

  const clientRef = useRef(null);
  const tracksRef = useRef([]);
  const callIdRef = useRef(null);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const localVideoTrackRef = useRef(null);
  const remoteVideoTrackRef = useRef(null);

  useEffect(() => onAuthStateChanged(
    auth,
    setUser,
    (err) => {
      console.error("Firebase auth state failed:", err);
      setCallError("Չհաջողվեց ստուգել մուտքի վիճակը։");
    }
  ), []);

  // Callback ref-եր՝ video track-ը նվագարկվում է հենց container-ը DOM-ում հայտնվի
  const attachLocalVideo = useCallback((el) => {
    localVideoRef.current = el;
    if (el) localVideoTrackRef.current?.play(el);
  }, []);
  const attachRemoteVideo = useCallback((el) => {
    remoteVideoRef.current = el;
    if (el) remoteVideoTrackRef.current?.play(el);
  }, []);

  const convId = isAdmin ? selectedUser?.email : user?.email;

  const onSnapError = (label) => (err) => {
    console.error(`[firestore:${label}]`, err);
    setCallError(`Սխալ (${label}): ${err.code || err.message}`);
  };

  const handleLogin = async () => {
    setCallError(null);
    try {
      await login();
    } catch (err) {
      console.error("Google sign-in failed:", err);
      if (err?.code === "auth/unauthorized-domain") {
        setCallError("Այս կայքի հասցեն ավելացրեք Firebase Authentication-ի Authorized domains բաժնում։");
      } else if (err?.code === "auth/operation-not-allowed") {
        setCallError("Միացրեք Google provider-ը Firebase Authentication-ի Sign-in method բաժնում։");
      } else {
        setCallError(`Մուտքը չհաջողվեց (${err?.code || err?.message || "անհայտ սխալ"})։`);
      }
    }
  };

  /* Օգտատիրոջ ավտոմատ գրանցում Firestore-ում մուտք գործելիս */
  useEffect(() => {
    if (!user || isAdmin) return;
    const registerUser = async () => {
      try {
        await setDoc(
          doc(db, "users", user.email),
          {
            email: user.email,
            name: user.displayName || user.email.split("@")[0],
            picture: user.photoURL || "",
          },
          { merge: true }
        );
      } catch (err) {
        console.error("Error registering user:", err);
        setCallError(`Չհաջողվեց գրանցել օգտատիրոջը (${err?.code || err?.message || "անհայտ սխալ"})։`);
      }
    };
    registerUser();
  }, [user, isAdmin]);

  /* Admin՝ user-ների ցուցակ */
  useEffect(() => {
    if (!open || !isAdmin) return;
    return onSnapshot(
      collection(db, "users"),
      (snap) => {
        // Նույն email-ով մի քանի փաստաթուղթ → մեկ user (պահում ենք ամենաթարմը)
        const byEmail = new Map();
        snap.docs.forEach((d) => {
          const u = d.data();
          if (!u.email || ADMIN_EMAILS.includes(u.email.trim().toLowerCase())) return;
          const key = u.email.trim().toLowerCase();
          const prev = byEmail.get(key);
          if (!prev) { byEmail.set(key, u); return; }
          const newer = (u.lastMessageAt?.seconds || 0) > (prev.lastMessageAt?.seconds || 0);
          const base = newer ? u : prev;
          const other = newer ? prev : u;
          byEmail.set(key, {
            ...base,
            name: base.name || other.name,
            picture: base.picture || other.picture || "",
          });
        });
        const list = Array.from(byEmail.values());
        list.sort((a, b) => (b.lastMessageAt?.seconds || 0) - (a.lastMessageAt?.seconds || 0));
        setUsers(list);
      },
      onSnapError("users")
    );
  }, [open, isAdmin]);

  /* Հաղորդագրություններ */
  useEffect(() => {
    if (!open || !convId) { setMessages([]); return; }
    const q = query(collection(db, "conversations", convId, "messages"), orderBy("createdAt", "asc"));
    return onSnapshot(
      q,
      (snap) => setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      onSnapError("messages")
    );
  }, [open, convId]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async (payload, preview) => {
    const ref = await addDoc(collection(db, "conversations", convId, "messages"), {
      ...payload,
      sender: isAdmin ? "admin" : "user",
      createdAt: serverTimestamp(),
    });
    await setDoc(
      doc(db, "users", convId),
      {
        email: convId,
        name: isAdmin ? (selectedUser?.name || convId) : (user?.displayName || convId.split("@")[0]),
        picture: isAdmin ? (selectedUser?.picture || "") : (user?.photoURL || ""),
        lastMessageAt: serverTimestamp(),
        lastMessageText: preview,
      },
      { merge: true }
    );
    return ref;
  };

  const sendText = async (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t || !convId) return;
    setText("");
    await send({ type: "text", text: t }, t).catch(onSnapError("send"));
  };

  const deleteMessage = async (m) => {
    try {
      await deleteDoc(doc(db, "conversations", convId, "messages", m.id));
    } catch (err) {
      onSnapError("delete")(err);
    }
  };

  /* ---------- Ձայնային հաղորդագրություն ---------- */
  const startRecording = async () => {
    if (!convId) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = pickMime();
      const rec = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      recorderRef.current = rec;
      chunksRef.current = [];
      rec.ondataavailable = (e) => e.data.size > 0 && chunksRef.current.push(e.data);
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        clearTimeout(recTimeoutRef.current);
        setIsRecording(false);
        setUploading(true);
        try {
          const blob = new Blob(chunksRef.current, { type: rec.mimeType || mimeType || "audio/webm" });
          const dataUrl = await blobToBase64(blob);
          await send({ type: "voice", audioData: dataUrl }, "🎤 Ձայնային հաղորդագրություն");
        } catch (err) {
          console.error("Voice save failed:", err);
          setCallError("Չհաջողվեց ուղարկել ձայնային հաղորդագրությունը։");
        } finally {
          setUploading(false);
        }
      };
      rec.start();
      setIsRecording(true);
      recTimeoutRef.current = setTimeout(() => rec.state === "recording" && rec.stop(), MAX_RECORD_MS);
    } catch (err) {
      console.error(err);
      setCallError("Խոսափողի մուտքը արգելված է կամ անհասանելի է։");
    }
  };
  const stopRecording = () => recorderRef.current?.state === "recording" && recorderRef.current.stop();

  /* ---------- Տեղադրություն ---------- */
  const geoError = (err) => {
    setLocating(false);
    if (err.code === 1) setCallError("Տեղադրության թույլտվությունը մերժված է։ Թույլատրեք այն browser-ի կարգավորումներից։");
    else if (err.code === 3) setCallError("Տեղադրությունը որոշելու ժամանակը սպառվեց։ Փորձեք նորից։");
    else setCallError("Չհաջողվեց որոշել տեղադրությունը։");
  };

  /* Տեղադրության հաղորդագրության ուղարկում */
  const postLocation = async (c) => {
    setPendingLoc(null);
    setLocating(true);
    try {
      await send(
        { type: "location", lat: c.latitude, lng: c.longitude, accuracy: Math.round(c.accuracy) },
        "📍 Տեղադրություն"
      );
    } catch (err) {
      onSnapError("location")(err);
    } finally {
      setLocating(false);
    }
  };

  /* Մեկանգամյա տեղադրություն */
  const sendLocation = () => {
    setLocConfirm(false);
    if (!convId) return;
    if (!navigator.geolocation) {
      setCallError("Ձեր browser-ը չի աջակցում տեղադրության որոշմանը։");
      return;
    }
    setLocating(true);

    // Սպասում ենք ամենաճշգրիտ GPS ազդանշանին (մինչև ~12 վրկ կամ ≤25 մ ճշգրտություն)
    let best = null;
    let done = false;
    let watchId = null;
    let timer = null;

    const finish = async () => {
      if (done) return;
      done = true;
      navigator.geolocation.clearWatch(watchId);
      clearTimeout(timer);
      if (!best) {
        setLocating(false);
        setCallError("Չհաջողվեց որոշել տեղադրությունը։");
        return;
      }
      if (best.accuracy <= GOOD_ACCURACY_M) {
        postLocation(best);
      } else {
        // Ճշգրտությունը ցածր է. չենք ուղարկում «պատահական» կետ առանց հարցնելու
        setLocating(false);
        setPendingLoc(best);
      }
    };

    watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        if (!best || accuracy < best.accuracy) best = { latitude, longitude, accuracy };
        if (accuracy <= TARGET_ACCURACY_M) finish();
      },
      (err) => {
        if (done) return;
        if (best) return finish();
        done = true;
        navigator.geolocation.clearWatch(watchId);
        clearTimeout(timer);
        geoError(err);
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
    timer = setTimeout(finish, 18000);
  };

  /* Ապրող տեղադրության կանգնեցում (օգտագործում է միայն ref-եր) */
  const stopLive = useCallback(() => {
    if (watchIdRef.current != null) {
      navigator.geolocation?.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    clearTimeout(liveTimerRef.current);
    liveTimerRef.current = null;
    const cur = liveRef.current;
    liveRef.current = null;
    if (cur?.ref) updateDoc(cur.ref, { ended: true }).catch(() => {});
    setLiveActive(false);
    setLocating(false);
  }, []);

  /* Ապրող տեղադրության սկիզբ (15 րոպե) */
  const startLive = () => {
    setLocConfirm(false);
    if (!convId || liveRef.current || watchIdRef.current != null) return;
    if (!navigator.geolocation) {
      setCallError("Ձեր browser-ը չի աջակցում տեղադրության որոշմանը։");
      return;
    }
    setLocating(true);
    let creating = false;

    watchIdRef.current = navigator.geolocation.watchPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        const data = { lat: latitude, lng: longitude, accuracy: Math.round(accuracy) };
        // Վատ ճշգրտությամբ դիրքերը չեն ուղարկվում
        if (!liveRef.current && accuracy > LIVE_MAX_ACC_M) return;
        if (liveRef.current && accuracy > 300) return;
        try {
          if (!liveRef.current) {
            if (creating) return;
            creating = true;
            const until = Date.now() + LIVE_MS;
            const ref = await send(
              { type: "location", ...data, live: true, ended: false, liveUntil: until },
              "📍 Ապրող տեղադրություն"
            );
            liveRef.current = { ref, until };
            lastSentRef.current = Date.now();
            setLiveActive(true);
            setLocating(false);
            clearTimeout(liveTimerRef.current);
            liveTimerRef.current = setTimeout(stopLive, LIVE_MS);
            return;
          }
          if (Date.now() - lastSentRef.current < LIVE_THROTTLE_MS) return;
          lastSentRef.current = Date.now();
          await updateDoc(liveRef.current.ref, { ...data, updatedAt: serverTimestamp() });
        } catch (err) {
          onSnapError("location")(err);
          stopLive();
        }
      },
      (err) => {
        geoError(err);
        stopLive();
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );

    // Եթե 25 վրկ-ում ճշգրիտ դիրք չստացվեց՝ չենք սկսում
    liveTimerRef.current = setTimeout(() => {
      if (!liveRef.current) {
        setCallError("Չհաջողվեց ստանալ ճշգրիտ տեղադրություն։ Փորձեք հեռախոսից՝ GPS-ը միացված, բացօթյա։");
        stopLive();
      }
    }, 25000);
  };

  /* ---------- Agora ---------- */
  const leaveChannel = async () => {
    try {
      tracksRef.current.forEach((t) => { t.stop(); t.close(); });
    } catch (e) {
      console.error("Error stopping tracks:", e);
    }
    tracksRef.current = [];
    localVideoTrackRef.current = null;
    remoteVideoTrackRef.current = null;
    const c = clientRef.current;
    clientRef.current = null;
    if (c) await c.leave().catch(() => {});
    setMuted(false);
    setCameraOff(false);
  };

  const cleanupCall = async () => {
    callIdRef.current = null;
    await leaveChannel();
    setActiveCall(null);
    setSeconds(0);
  };

  const hangUp = async () => {
    const id = callIdRef.current;
    if (id) await updateDoc(doc(db, "calls", id), { status: "ended" }).catch(() => {});
    await cleanupCall();
  };

  const failCall = async (err) => {
    console.error("[call] failed:", err);
    const msg = `${err?.code || ""} ${err?.message || err?.name || ""}`;
    if (err?.code === "permission-denied") {
      setCallError("Firebase-ը մերժեց զանգի հասանելիությունը։ Ստուգեք Firestore Rules-ը։");
    } else if (/token request failed|Failed to fetch/i.test(msg)) {
      setCallError("Token server-ը չի պատասխանում։ Ստուգեք TOKEN_URL-ը։");
    } else if (/dynamic use static key|CAN_NOT_GET_GATEWAY_SERVER|invalid vendor key|invalid token|invalid app/i.test(msg)) {
      setCallError("Agora token-ը սխալ է։ Ստուգեք, որ App ID-ն և certificate-ը նույն project-ինն են։");
    } else {
      setCallError("Չհաջողվեց միանալ զանգին։ Փորձեք նորից։");
    }
    await hangUp();
  };

  const joinChannel = async (channel, type) => {
    AgoraRTC.onAutoplayFailed = () => setCallError("Սեղմեք էկրանի վրա՝ ձայնը միացնելու համար։");

    const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
    clientRef.current = client;

    client.on("user-published", async (ru, media) => {
      try {
        await client.subscribe(ru, media);
        if (media === "video") {
          remoteVideoTrackRef.current = ru.videoTrack;
          if (remoteVideoRef.current) ru.videoTrack.play(remoteVideoRef.current);
        }
        if (media === "audio") ru.audioTrack.play();
      } catch (e) {
        console.error("subscribe failed", e);
      }
    });
    client.on("user-unpublished", (ru, media) => {
      if (media === "video") remoteVideoTrackRef.current = null;
    });
    client.on("user-left", () => hangUp());

    const tracks = [];
    tracksRef.current = tracks;
    const missing = [];

    try {
      tracks.push(await AgoraRTC.createMicrophoneAudioTrack());
    } catch (e) {
      console.warn("Microphone unavailable:", e);
      missing.push("խոսափողը");
    }

    if (type === "video") {
      try {
        const cam = await AgoraRTC.createCameraVideoTrack();
        tracks.push(cam);
        localVideoTrackRef.current = cam;
        if (localVideoRef.current) cam.play(localVideoRef.current);
      } catch (e) {
        console.warn("Camera unavailable:", e);
        missing.push("տեսախցիկը");
      }
    }

    const tokenRes = await fetch(`${TOKEN_URL}?channel=${encodeURIComponent(channel)}`);
    if (!tokenRes.ok) throw new Error("token request failed");
    const { token } = await tokenRes.json();
    if (!token) throw new Error("token request failed");
    await client.join(AGORA_APP_ID, channel, token, null);

    if (tracks.length > 0) await client.publish(tracks);

    if (missing.length > 0) {
      setCallError(
        `Ձեր ${missing.join(" և ")} հասանելի չէ (գուցե զբաղված է այլ browser-ով), զանգը շարունակվում է առանց դրա։`
      );
    }
  };

  /* Մուտքային զանգեր */
  useEffect(() => {
    if (!user) return;
    const base = [collection(db, "calls"), where("status", "==", "ringing")];
    const q = isAdmin
      ? query(...base, where("initiator", "==", "user"))
      : query(...base, where("customerId", "==", user.email), where("initiator", "==", "admin"));
    return onSnapshot(
      q,
      (snap) => {
        const fresh = snap.docs.filter((d) => {
          const t = d.data().createdAt?.toMillis?.();
          return !t || Date.now() - t < RING_TIMEOUT_MS + 5000;
        });
        setIncoming(fresh[0] ? { id: fresh[0].id, ...fresh[0].data() } : null);
      },
      onSnapError("calls")
    );
  }, [user, isAdmin]);

  useEffect(() => {
    if (!incoming) return;
    const t = setTimeout(() => setIncoming(null), RING_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, [incoming?.id]);

  useEffect(() => {
    if (!activeCall?.id) return;
    return onSnapshot(doc(db, "calls", activeCall.id), (snap) => {
      const d = snap.data();
      if (!d || ENDED.includes(d.status)) {
        if (d?.status === "declined") setCallError("Զանգը մերժվեց։");
        if (d?.status === "missed") setCallError("Զանգին չպատասխանեցին։");
        cleanupCall();
      } else if (d.status === "active") {
        setActiveCall((p) => (p && p.status !== "active" ? { ...p, status: "active" } : p));
      }
    });
  }, [activeCall?.id]);

  useEffect(() => {
    if (activeCall?.status !== "ringing" || !activeCall.isCaller) return;
    const t = setTimeout(
      () => updateDoc(doc(db, "calls", activeCall.id), { status: "missed" }).catch(() => {}),
      RING_TIMEOUT_MS
    );
    return () => clearTimeout(t);
  }, [activeCall?.status, activeCall?.id, activeCall?.isCaller]);

  useEffect(() => {
    if (activeCall?.status !== "active") return;
    setSeconds(0);
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [activeCall?.status]);

  useEffect(() => {
    const onLeave = () => {
      const id = callIdRef.current;
      if (id) updateDoc(doc(db, "calls", id), { status: "ended" }).catch(() => {});
      stopLive();
    };
    window.addEventListener("pagehide", onLeave);
    return () => window.removeEventListener("pagehide", onLeave);
  }, [stopLive]);

  useEffect(() => () => { leaveChannel(); stopLive(); }, []);

  const startCall = async (type) => {
    if (!convId || activeCall) return;
    setCallError(null);
    let callRef = null;
    try {
      callRef = await addDoc(collection(db, "calls"), {
        customerId: convId,
        initiator: isAdmin ? "admin" : "user",
        type,
        status: "ringing",
        createdAt: serverTimestamp(),
      });
      callIdRef.current = callRef.id;
      setActiveCall({ id: callRef.id, type, status: "ringing", isCaller: true });
      await joinChannel(callRef.id, type);
    } catch (err) {
      if (callRef) await updateDoc(doc(db, "calls", callRef.id), { status: "ended" }).catch(() => {});
      await failCall(err);
    }
  };

  const acceptCall = async () => {
    const call = incoming;
    if (!call) return;
    setCallError(null);
    try {
      await runTransaction(db, async (tx) => {
        const callRef = doc(db, "calls", call.id);
        const s = await tx.get(callRef);
        if (s.data()?.status !== "ringing") throw new Error("taken");
        tx.update(callRef, { status: "active" });
      });
    } catch (err) {
      setIncoming(null);
      return setCallError("Այս զանգն արդեն ընդունվել է կամ ավարտվել է։");
    }
    try {
      callIdRef.current = call.id;
      setActiveCall({ id: call.id, type: call.type, status: "active", isCaller: false });
      setIncoming(null);
      if (isAdmin) {
        setSelectedUser(users.find((u) => u.email === call.customerId) || { email: call.customerId, name: call.customerId });
        setOpen(true);
      }
      await joinChannel(call.id, call.type);
    } catch (err) {
      await failCall(err);
    }
  };

  const declineCall = async () => {
    if (!incoming) return;
    await updateDoc(doc(db, "calls", incoming.id), { status: "declined" }).catch(() => {});
    setIncoming(null);
  };

  const toggleMute = () => {
    const t = tracksRef.current.find((x) => x.trackMediaType === "audio");
    if (t) { t.setEnabled(muted); setMuted(!muted); }
  };
  const toggleCamera = () => {
    const t = tracksRef.current.find((x) => x.trackMediaType === "video");
    if (t) { t.setEnabled(cameraOff); setCameraOff(!cameraOff); }
  };

  const callerName = isAdmin
    ? users.find((u) => u.email === incoming?.customerId)?.name || incoming?.customerId
    : "Team աջակցություն";

  const iconBtn = `flex h-9 w-9 items-center justify-center rounded-full transition-colors ${ui.soft}`;
  const ctrlBtn = (off) =>
    `flex h-14 w-14 items-center justify-center rounded-full transition-colors ${off ? "bg-white text-[#1b1f3b]" : "bg-white/15 text-white hover:bg-white/25"}`;
  const toolBtn = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-white hover:text-[#3d3df5] disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <>
      {/* Location confirm */}
      {locConfirm && (
        <Sheet icon={<MapPin className="h-6 w-6" />} title="Կիսվե՞լ տեղադրությամբ">
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Ձեր գտնվելու վայրը կուղարկվի այս զրույցում և կերևա Google Maps-ով։
            Browser-ը նույնպես կհարցնի թույլտվություն։
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <button onClick={sendLocation} className={`rounded-2xl py-3 text-xs font-extrabold ${ui.brand}`}>
              Ուղարկել հիմա (մեկ անգամ)
            </button>
            <button onClick={startLive} className={`rounded-2xl py-3 text-xs font-extrabold ${ui.soft}`}>
              Կիսվել ապրող՝ 15 րոպե
            </button>
            <button onClick={() => setLocConfirm(false)} className="rounded-2xl py-2.5 text-xs font-bold text-slate-500 hover:bg-slate-100">
              Չեղարկել
            </button>
          </div>
          <p className="mt-2 text-center text-[10px] text-slate-400">
            Ապրող տեղադրությունը կարող եք կանգնեցնել ցանկացած պահի։
          </p>
        </Sheet>
      )}

      {/* Low accuracy warning */}
      {pendingLoc && (
        <Sheet tone="warn" icon={<MapPin className="h-6 w-6" />} title="Տեղադրությունը ճշգրիտ չէ">
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Սարքը որոշել է ձեր դիրքը միայն մոտավորապես՝ ±{Math.round(pendingLoc.accuracy)} մ ճշգրտությամբ։
            Քարտեզի կետը կարող է տարբերվել իրական վայրից։
            Ճշգրիտ արդյունքի համար փորձեք հեռախոսից՝ GPS-ը միացված, բացօթյա կամ պատուհանի մոտ։
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={() => { setPendingLoc(null); sendLocation(); }}
              className={`rounded-2xl py-3 text-xs font-extrabold ${ui.brand}`}
            >
              Փորձել նորից
            </button>
            <button onClick={() => postLocation(pendingLoc)} className={`rounded-2xl py-3 text-xs font-extrabold ${ui.ghost}`}>
              Ուղարկել միևնույնն է
            </button>
            <button onClick={() => setPendingLoc(null)} className="rounded-2xl py-2.5 text-xs font-bold text-slate-500 hover:bg-slate-100">
              Չեղարկել
            </button>
          </div>
        </Sheet>
      )}

      {/* Error toast */}
      {callError && (
        <div
          role="alert"
          className="fixed bottom-28 right-4 z-[80] w-72 rounded-2xl bg-[#1b1f3b] p-4 text-white shadow-2xl sm:right-6"
        >
          <p className="break-words text-xs font-semibold leading-relaxed">{callError}</p>
          <button onClick={() => setCallError(null)} className="mt-2 text-[11px] font-bold text-[#a9abff] hover:text-white">
            Փակել
          </button>
        </div>
      )}

      {/* Incoming call */}
      {incoming && !activeCall && (
        <div className="fixed left-1/2 top-4 z-[60] flex w-[92vw] max-w-sm -translate-x-1/2 items-center gap-3 rounded-3xl bg-[#1b1f3b] p-3 pr-3 text-white shadow-2xl">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/30" />
            {incoming.type === "video" ? <Video className="relative h-5 w-5" /> : <Phone className="relative h-5 w-5" />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-white/60">
              {incoming.type === "video" ? "Մուտքային տեսազանգ" : "Մուտքային զանգ"}
            </p>
            <p className="truncate text-sm font-extrabold">{callerName}</p>
          </div>
          <button
            onClick={declineCall}
            aria-label="Մերժել"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500 hover:bg-red-600"
          >
            <PhoneOff className="h-5 w-5" />
          </button>
          <button
            onClick={acceptCall}
            aria-label="Ընդունել"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-600"
          >
            <Phone className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Active call overlay */}
      {activeCall && (
        <div className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#12142e]/95 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-white">
            {activeCall.status === "ringing" ? (
              "Զանգում է..."
            ) : (
              <>
                <LiveDot />
                <span className="tabular-nums">{fmt(seconds)}</span>
              </>
            )}
          </div>

          {activeCall.type === "video" ? (
            <div className="relative h-[68vh] w-[92vw] max-w-3xl overflow-hidden rounded-[28px] bg-[#1b1f3b] ring-1 ring-white/10">
              <div ref={attachRemoteVideo} className="h-full w-full" />
              <div
                ref={attachLocalVideo}
                className="absolute bottom-4 right-4 h-32 w-24 overflow-hidden rounded-2xl bg-[#2a2f57] ring-2 ring-white/40 sm:h-40 sm:w-32"
              />
            </div>
          ) : (
            <div className="relative flex h-36 w-36 items-center justify-center">
              {activeCall.status === "ringing" && (
                <span className="absolute inset-0 animate-ping rounded-full bg-[#3d3df5]/40" />
              )}
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-[#3d3df5]">
                <Phone className="h-12 w-12 text-white" />
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center gap-4">
            <button onClick={toggleMute} className={ctrlBtn(muted)} aria-label="Mute">
              {muted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
            </button>
            {activeCall.type === "video" && (
              <button onClick={toggleCamera} className={ctrlBtn(cameraOff)} aria-label="Camera">
                {cameraOff ? <VideoOff className="h-6 w-6" /> : <Video className="h-6 w-6" />}
              </button>
            )}
            <button
              onClick={hangUp}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
              aria-label="Ավարտել"
            >
              <PhoneOff className="h-7 w-7" />
            </button>
          </div>
        </div>
      )}

      {/* Floating launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        className={`fixed bottom-5 right-4 z-50 flex h-14 items-center gap-2 rounded-full bg-[#3d3df5] text-white shadow-[0_12px_32px_-8px_rgba(61,61,245,0.7)] transition-all hover:bg-[#2f2fd6] active:scale-95 sm:right-6 ${open ? "w-14 justify-center" : "pl-4 pr-5"}`}
        aria-label="Chat"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <MessageCircle className="h-6 w-6" />
            <span className="text-sm font-extrabold">Աջակցություն</span>
          </>
        )}
      </button>

      {open && (
        <div
          className={`fixed bottom-24 right-4 z-50 flex h-[540px] max-h-[calc(100vh-7rem)] w-[92vw] overflow-hidden rounded-[28px] bg-white shadow-[0_24px_64px_-16px_rgba(27,31,59,0.45)] ring-1 ring-slate-200 sm:right-6 ${isAdmin ? "max-w-[680px]" : "max-w-[390px]"}`}
        >
          {!user ? (
            <div className="flex flex-1 flex-col items-center justify-center bg-[#f4f6fb] p-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#3d3df5] text-white">
                <MessageCircle className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-extrabold text-[#1b1f3b]">Առցանց աջակցություն</h3>
              <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-slate-500">
                Զրույցը սկսելու և զանգեր կատարելու համար խնդրում ենք մուտք գործել ձեր հաշիվ։
              </p>
              <button onClick={handleLogin} className={`mt-5 rounded-2xl px-6 py-3 text-xs font-extrabold ${ui.brand}`}>
                Մուտք գործել Google-ով
              </button>
            </div>
          ) : (
            <>
              {isAdmin && (
                <div className={`w-full flex-col bg-[#f4f6fb] sm:flex sm:w-60 sm:border-r sm:border-slate-200 ${selectedUser ? "hidden" : "flex"}`}>
                  <div className="px-4 pb-2 pt-4">
                    <p className="text-base font-extrabold text-[#1b1f3b]">Օգտատերեր</p>
                    <p className="text-[11px] text-slate-500">{users.length} զրույց</p>
                  </div>
                  <div className="flex-1 space-y-1 overflow-y-auto px-2 pb-2">
                    {users.length === 0 && <p className="p-3 text-xs text-slate-400">Դեռ գրանցված user չկա</p>}
                    {users.map((u) => (
                      <button
                        key={u.email}
                        onClick={() => setSelectedUser(u)}
                        className={`flex w-full items-center gap-2.5 rounded-2xl px-2.5 py-2.5 text-left transition-colors ${selectedUser?.email === u.email ? "bg-white shadow-sm ring-1 ring-slate-200" : "hover:bg-white/70"}`}
                      >
                        <Avatar src={u.picture} name={u.name} />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-[#1b1f3b]">{u.name}</p>
                          {users.filter((x) => x.name === u.name).length > 1 && (
                            <p className="truncate text-[10px] font-semibold text-[#3d3df5]">{u.email}</p>
                          )}
                          <p className="truncate text-[11px] text-slate-400">{u.lastMessageText || u.email}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className={`min-w-0 flex-1 flex-col ${isAdmin && !selectedUser ? "hidden sm:flex" : "flex"}`}>
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-white px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    {isAdmin && (
                      <button onClick={() => setSelectedUser(null)} className="text-slate-500 sm:hidden" aria-label="Հետ">
                        <ArrowLeft className="h-5 w-5" />
                      </button>
                    )}
                    <Avatar
                      src={isAdmin ? selectedUser?.picture : ""}
                      name={isAdmin ? selectedUser?.name : "Ա"}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-[#1b1f3b]">
                        {isAdmin ? selectedUser?.name || "Ընտրիր user" : "Աջակցություն"}
                      </p>
                      {convId && (
                        <p className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
                          <LiveDot /> Առցանց
                        </p>
                      )}
                    </div>
                  </div>
                  {convId && !activeCall && (
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => startCall("voice")} className={iconBtn} aria-label="Զանգ"><Phone className="h-4 w-4" /></button>
                      <button onClick={() => startCall("video")} className={iconBtn} aria-label="Տեսազանգ"><Video className="h-4 w-4" /></button>
                    </div>
                  )}
                </div>

                {liveActive && (
                  <div className="flex items-center justify-between gap-2 bg-emerald-50 px-4 py-2">
                    <span className="flex items-center gap-2 text-[11px] font-bold text-emerald-700">
                      <LiveDot />
                      Ձեր տեղադրությունը կիսվում է
                    </span>
                    <button
                      onClick={stopLive}
                      className="rounded-full bg-red-500 px-3 py-1 text-[11px] font-extrabold text-white hover:bg-red-600"
                    >
                      Կանգնեցնել
                    </button>
                  </div>
                )}

                <div className="flex-1 space-y-2 overflow-y-auto bg-[#f4f6fb] px-3 py-4">
                  {!convId && (
                    <div className="mt-16 flex flex-col items-center text-center">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400 ring-1 ring-slate-200">
                        <MessageCircle className="h-6 w-6" />
                      </div>
                      <p className="max-w-[200px] text-xs text-slate-400">Ընտրիր user ձախ ցուցակից՝ զրույցը սկսելու համար</p>
                    </div>
                  )}
                  {messages.map((m) => {
                    const mine = m.sender === (isAdmin ? "admin" : "user");
                    return (
                      <div key={m.id} className={`group flex items-center gap-1.5 ${mine ? "justify-end" : "justify-start"}`}>
                        {mine && (
                          <button
                            type="button"
                            onClick={() => deleteMessage(m)}
                            aria-label="Ջնջել"
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-400 opacity-0 transition-opacity hover:bg-red-50 hover:text-red-600 focus-visible:opacity-100 group-hover:opacity-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                        {m.type === "voice" ? (
                          <VoiceBubble dataUrl={m.audioData} mine={mine} />
                        ) : m.type === "location" ? (
                          <LocationBubble
                            lat={m.lat}
                            lng={m.lng}
                            mine={mine}
                            live={m.live}
                            ended={m.ended}
                            liveUntil={m.liveUntil}
                            accuracy={m.accuracy}
                          />
                        ) : (
                          <div className={`max-w-[78%] break-words rounded-3xl px-4 py-2.5 text-sm leading-snug ${bubble(mine)}`}>{m.text}</div>
                        )}
                      </div>
                    );
                  })}
                  {uploading && (
                    <div className="flex justify-end">
                      <div className="rounded-3xl rounded-br-md bg-[#3d3df5]/60 px-4 py-2 text-xs font-semibold text-white">
                        Ուղարկվում է ձայնագրությունը...
                      </div>
                    </div>
                  )}
                  <div ref={bottomRef} />
                </div>

                <form onSubmit={sendText} className="bg-[#f4f6fb] px-3 pb-3">
                  <div className="flex items-center gap-1 rounded-full bg-white p-1.5 ring-1 ring-slate-200 focus-within:ring-2 focus-within:ring-[#3d3df5]">
                    <button
                      type="button"
                      onClick={() => setLocConfirm(true)}
                      disabled={!convId || isRecording || locating || liveActive}
                      className={toolBtn}
                      aria-label="Ուղարկել տեղադրություն"
                    >
                      <MapPin className={`h-[18px] w-[18px] ${locating ? "animate-pulse text-[#3d3df5]" : ""}`} />
                    </button>
                    <input
                      type="text"
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder={isRecording ? "Ձայնագրվում է... (մինչև 20 վրկ)" : "Գրիր հաղորդագրություն..."}
                      disabled={!convId || isRecording}
                      className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-[#1b1f3b] placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed"
                    />
                    <button
                      type="button"
                      onClick={isRecording ? stopRecording : startRecording}
                      disabled={!convId || uploading}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all disabled:opacity-40 ${isRecording ? "animate-pulse bg-red-500 text-white" : "text-slate-500 hover:bg-slate-100 hover:text-[#3d3df5]"}`}
                      aria-label="Ձայնային հաղորդագրություն"
                    >
                      {isRecording ? <Square className="h-4 w-4" /> : <Mic className="h-[18px] w-[18px]" />}
                    </button>
                    <button
                      type="submit"
                      disabled={!convId || isRecording || !text.trim()}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3d3df5] text-white transition-all hover:bg-[#2f2fd6] active:scale-90 disabled:bg-slate-200 disabled:text-slate-400"
                      aria-label="Ուղարկել"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}