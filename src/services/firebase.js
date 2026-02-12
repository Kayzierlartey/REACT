// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore }  from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAhZxEZVxZ_KTt7cqFiw8hbqMxRd66T0iU",
  authDomain: "contact-register-13fc9.firebaseapp.com",
  projectId: "contact-register-13fc9",
  storageBucket: "contact-register-13fc9.firebasestorage.app",
  messagingSenderId: "1089815893330",
  appId: "1:1089815893330:web:a923ae68b0f3642bac568b",
  measurementId: "G-VE018SEF1S"
};

// // // // Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = getFirestore(app)
// 
export {db}











































