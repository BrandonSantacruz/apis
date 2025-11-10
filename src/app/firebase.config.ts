// src/app/firebase.config.ts
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCl2xMKCdICTm--HiGQVjvxMHDocNw0jIU",
  authDomain: "apis-a40f1.firebaseapp.com",
  projectId: "apis-a40f1",
  storageBucket: "apis-a40f1.firebasestorage.app",
  messagingSenderId: "326266362206",
  appId: "1:326266362206:web:3c7612d03154676ab6d7cf"
};

export const app = initializeApp(firebaseConfig);
