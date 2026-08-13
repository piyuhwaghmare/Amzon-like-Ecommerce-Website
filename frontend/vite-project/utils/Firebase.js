import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBO7n4HAGI1ZL_yF74hbH4Bt-tY8KZzUfg",
  authDomain: "loginonecart-c53b9.firebaseapp.com",
  projectId: "loginonecart-c53b9",
  storageBucket: "loginonecart-c53b9.firebasestorage.app",
  messagingSenderId: "220763766642",
  appId: "1:220763766642:web:944b2325cd14f6c3bbe7eb"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };



