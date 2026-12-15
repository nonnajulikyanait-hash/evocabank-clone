import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCG2aJvhZobJ8CC_TuOeSd9FpMPo6F0eEA',
  authDomain: 'evocabank-clone-d543a.firebaseapp.com',
  projectId: 'evocabank-clone-d543a',
  storageBucket: 'evocabank-clone-d543a.firebasestorage.app',
  messagingSenderId: '139644214686',
  appId: '1:139644214686:web:be24c5fe08d694ec390a8f',
  measurementId: 'G-H4DXXTHRLQ',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

// Տեղադրի՛ր քո իրական Admin Gmail հասցեն այստեղ (փոքրատառով)
export const ADMIN_EMAIL = 'nonna.julikyan.ait@gmail.com';

export const loginWithGoogle = () => signInWithPopup(auth, googleProvider);
export const logoutUser = () => signOut(auth);

export default app;