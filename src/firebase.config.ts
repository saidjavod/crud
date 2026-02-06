import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBFOF4LbTcUhFGvJSU-rxOGwVSR9lK_KjM",
  authDomain: "crud-af7a1.firebaseapp.com",
  databaseURL: "https://crud-af7a1-default-rtdb.firebaseio.com",
  projectId: "crud-af7a1",
  storageBucket: "crud-af7a1.firebasestorage.app",
  messagingSenderId: "852075891910",
  appId: "1:852075891910:web:783ec51bf61127fac29bc7",
  measurementId: "G-HHQ09Z6Q3C"
};

const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const realDB = getDatabase(app);
