// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut
} from "firebase/auth";
import { getFirestore, collection, query, where, getDocs, addDoc } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyD9ABQamKR9_kPEa-95Bu34orNlO5Omhjw",
    authDomain: "classroom-clone-article-5ced1.firebaseapp.com",
    projectId: "classroom-clone-article-5ced1",
    storageBucket: "classroom-clone-article-5ced1.firebasestorage.app",
    messagingSenderId: "81243061724",
    appId: "1:81243061724:web:7220bd37952110ae13e319"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();

// Sign in and check or create account in Firestore
const signInWithGoogle = async () => {
    try {
        const response = await signInWithPopup(auth, googleProvider);
        const user = response.user;

        // Kiểm tra user trong Firestore
        const q = query(collection(db, "users"), where("uid", "==", user.uid));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            // Tạo mới user
            await addDoc(collection(db, "users"), {
                uid: user.uid,
                enrolledClassrooms: [],
            });
        }
    } catch (err) {
        alert(err.message);
    }
};

const logout = () => signOut(auth);

export { app, auth, db, signInWithGoogle, logout };