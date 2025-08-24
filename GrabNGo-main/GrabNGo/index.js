import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAdLdXNblzkCdFBwrHI_GAt6MtsNMzkHek",
  authDomain: "grabngo-eec7f.firebaseapp.com",
  projectId: "grabngo-eec7f",
  storageBucket: "grabngo-eec7f.appspot.com",
  messagingSenderId: "874640296827",
  appId: "1:874640296827:web:322c7529fea21f01ef0bde",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const studentLoginForm = document.getElementById("studentLoginForm");
const adminLoginForm = document.getElementById("adminLoginForm");
const errorMsg = document.getElementById("error-msg");

studentLoginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("studentEmail").value;
  const password = document.getElementById("studentPassword").value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "student.html";
  } catch (error) {
    errorMsg.textContent = "Error: " + error.message;
  }
});

adminLoginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("adminEmail").value;
  const password = document.getElementById("adminPassword").value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "admin.html";
  } catch (error) {
    errorMsg.textContent = "Error: " + error.message;
  }
});
