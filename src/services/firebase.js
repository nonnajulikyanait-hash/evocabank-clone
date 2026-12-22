import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyCG2aJvhZobJ8CC_TuOeSd9FpMPo6F0eEA',
  authDomain: 'evocabank-clone-d543a.firebaseapp.com',
  databaseURL: 'https://evocabank-clone-d543a-default-rtdb.firebaseio.com',
  projectId: 'evocabank-clone-d543a',
  storageBucket: 'evocabank-clone-d543a.firebasestorage.app',
  messagingSenderId: '139644214686',
  appId: '1:139644214686:web:be24c5fe08d694ec390a8f',
  measurementId: 'G-H4DXXTHRLQ',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const db = getFirestore(app);
export const rtdb = getDatabase(app);

export const ADMIN_EMAIL = 'nonna.julikyan.ait@gmail.com';

export const loginWithGoogle = async () => {
  try {
    return await signInWithPopup(auth, googleProvider);
  } catch (err) {
    if (
      err?.code === 'auth/popup-blocked' ||
      err?.code === 'auth/cancelled-popup-request' ||
      err?.code === 'auth/operation-not-supported-in-this-environment'
    ) {
      return signInWithRedirect(auth, googleProvider);
    }
    throw err;
  }
};

export const logoutUser = () => signOut(auth);

export default app;