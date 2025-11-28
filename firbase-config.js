// ===============================
// FIREBASE IMPORTS
// ===============================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  getFirestore,

  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD4-Mx82tnjRWw9dx3Dh_i5_aao4vd5HPg",
  authDomain: "studyflowpremium.firebaseapp.com",
  projectId: "studyflowpremium",
  storageBucket: "studyflowpremium.firebasestorage.app",
  messagingSenderId: "585896567166",
  appId: "1:585896567166:web:39e0d05368f5baa900132f",
  measurementId: "G-G3B5S2WEVT"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

const provider = new GoogleAuthProvider();

// ===============================
// LOGIN FUNCTION
// ===============================
document.getElementById("loginBtn").addEventListener("click", async () => {
  await signInWithPopup(auth, provider);
  alert("Logged in ✔");
  document.getElementById("loginBtn").style.display = "none";
  document.getElementById("logoutBtn").style.display = "inline-block";
});

// ===============================
// LOGOUT
// ===============================
document.getElementById("logoutBtn").addEventListener("click", async () => {
  await signOut(auth);
  alert("Logged out ❌");
  document.getElementById("loginBtn").style.display = "inline-block";
  document.getElementById("logoutBtn").style.display = "none";
});

// ===============================
// SAVE STUDY PLAN TO FIRESTORE
// ===============================
export async function savePlan(studyText) {
  const user = auth.currentUser;
  if (!user) return alert("Please login first!");

  await setDoc(doc(db, "studyFlow", user.uid), {
    plan: studyText
  });

  alert("Plan Saved to Cloud!");
}

// ===============================
// LOAD SAVED PLAN
// ===============================
export async function loadPlan() {
  const user = auth.currentUser;
  if (!user) return alert("Please login first!");

  const docSnap = await getDoc(doc(db, "studyFlow", user.uid));

  if (docSnap.exists()) {
    return docSnap.data().plan;
  } else {
    alert("No saved plan found.");
    return "";
  }
}
