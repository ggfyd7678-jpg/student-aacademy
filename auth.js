
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// إنشاء حساب طالب وحفظ بياناته في Firestore
export async function registerStudent(name, email, password) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await updateProfile(credential.user, {
    displayName: name
  });

  await setDoc(doc(db, "students", credential.user.uid), {
    name: name,
    email: email,
    createdAt: serverTimestamp()
  });

  return credential;
}

// تسجيل الدخول
export function loginStudent(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// تسجيل الخروج
export function logoutStudent() {
  return signOut(auth);
}

// متابعة حالة تسجيل الدخول
export function checkLogin(callback) {
  onAuthStateChanged(auth, callback);
}
