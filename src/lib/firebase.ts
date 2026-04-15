import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyD8zECza_8p5HGDRPSLc_Yq96rELVfponU",
  authDomain: "urban-clone-8b17d.firebaseapp.com",
  projectId: "urban-clone-8b17d",
  storageBucket: "urban-clone-8b17d.firebasestorage.app",
  messagingSenderId: "736372749385",
  appId: "1:736372749385:web:cd1b6b712357a3141b3b98",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
