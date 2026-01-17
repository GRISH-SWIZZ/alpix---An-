import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBQywrW4SbgQT7TGs2KB2t9EMF9xNOGPCo",
    authDomain: "alpix-v1.firebaseapp.com",
    projectId: "alpix-v1",
    storageBucket: "alpix-v1.firebasestorage.app",
    messagingSenderId: "114501950923",
    appId: "1:114501950923:web:e7c5d3affe8c3c886cea4e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
