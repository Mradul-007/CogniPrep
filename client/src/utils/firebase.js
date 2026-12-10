
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "cogniprep-47dde.firebaseapp.com",
  projectId: "cogniprep-47dde",
  storageBucket: "cogniprep-47dde.firebasestorage.app",
  messagingSenderId: "340516627998",
  appId:  "1:340516627998:web:884580d8544e9e7b18b00f"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}