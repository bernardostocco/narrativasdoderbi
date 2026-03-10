import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
    getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, 
    onAuthStateChanged, signOut, updateProfile 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

const firebaseConfig = {
    apiKey: "AIzaSyC51oFBZqLvAxFs33_otLM772soB7cJStA",
    authDomain: "narrativasdoderbi-5bd62.firebaseapp.com",
    databaseURL: "https://narrativasdoderbi-5bd62-default-rtdb.firebaseio.com",
    projectId: "narrativasdoderbi-5bd62",
    storageBucket: "narrativasdoderbi-5bd62.firebasestorage.app",
    messagingSenderId: "645451690278",
    appId: "1:645451690278:web:3f30d52109817023a951e7",
    measurementId: "G-ESXPEXKX1P"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const storage = getStorage(app);

export { auth, storage, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut, updateProfile, ref, uploadBytes, getDownloadURL };