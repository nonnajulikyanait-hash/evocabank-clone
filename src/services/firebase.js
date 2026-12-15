import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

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

export const analyticsPromise = isSupported().then((supported) =>
  supported ? getAnalytics(app) : null
);

export default app;