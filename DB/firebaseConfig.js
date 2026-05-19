import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBhet1rEBKPtoh29yIo_lpWNwcvKBUa4HI",
  authDomain: "proyecto-app--camara.firebaseapp.com",
  databaseURL: "https://proyecto-app--camara-default-rtdb.firebaseio.com",
  projectId: "proyecto-app--camara",
  storageBucket: "proyecto-app--camara.firebasestorage.app",
  messagingSenderId: "919508984069",
  appId: "1:919508984069:web:3546107ed845e32ba5976c"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);