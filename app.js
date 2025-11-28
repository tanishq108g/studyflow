// IMPORTS
import { auth, provider, db } from "./firebase.js";
import {
    signInWithPopup,
    signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
    doc,
    setDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


// LOGIN FUNCTION
document.getElementById("loginBtn").onclick = async () => {
    await signInWithPopup(auth, provider);

    document.getElementById("loginBtn").style.display = "none";
    document.getElementById("logoutBtn").style.display = "inline-block";

    alert("Logged in!");
};


// LOGOUT FUNCTION
document.getElementById("logoutBtn").onclick = async () => {
    await signOut(auth);

    document.getElementById("loginBtn").style.display = "inline-block";
    document.getElementById("logoutBtn").style.display = "none";

    alert("Logged out!");
};


// SAVE STUDY PLAN
document.getElementById("saveBtn").onclick = async () => {
    const user = auth.currentUser;
    if (!user) return alert("Please login first!");

    const text = document.getElementById("studyData").value;

    await setDoc(doc(db, "studyFlow", user.uid), {
        plan: text
    });

    alert("Study plan saved!");
};


// LOAD STUDY PLAN
document.getElementById("loadBtn").onclick = async () => {
    const user = auth.currentUser;
    if (!user) return alert("Please login first!");

    const docSnap = await getDoc(doc(db, "studyFlow", user.uid));

    if (docSnap.exists()) {
        document.getElementById("studyData").value = docSnap.data().plan;
    } else {
        alert("No saved plan found!");
    }
};


// AI ASSISTANT FRONTEND
document.getElementById("askAI").onclick = async () => {
    const prompt = document.getElementById("aiInput").value;
    const box = document.getElementById("aiResponse");

    box.innerHTML = "Thinking...";

    // 🔥 Change the URL to your backend URL
    const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
    });

    const data = await res.json();
    box.innerHTML = data.reply;
};
