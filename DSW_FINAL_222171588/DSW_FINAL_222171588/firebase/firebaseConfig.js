import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyBzrXFm3yaRIewvL-HS35OalPdGmAXF14Y",
  authDomain: "bookinghotel-75961.firebaseapp.com",
  projectId: "bookinghotel-75961",
  storageBucket: "bookinghotel-75961.firebasestorage.app",
  messagingSenderId: "447552174939",
  appId: "1:447552174939:web:eb0fed80f18b45a225f87e"
};

const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
