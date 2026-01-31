
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'



const firebaseConfig = {
  apiKey: "AIzaSyBfU1PikIkmgHFOGTTfvcHjfdLuidcoQqk",
  authDomain: "hackathon4-6fe81.firebaseapp.com",
  projectId: "hackathon4-6fe81",
  storageBucket: "hackathon4-6fe81.firebasestorage.app",
  messagingSenderId: "1002876416467",
  appId: "1:1002876416467:web:5b6e9642c0551ae7f7bf26",
  measurementId: "G-1L0Z7TXBF7"};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);