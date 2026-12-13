
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { firebaseConfig } from "./firebase-config.js";

// تشغيل Firebase
const app = initializeApp(firebaseConfig);

// تشغيل نظام تسجيل الدخول
export const auth = getAuth(app);

// إنشاء حساب طالب جديد وحفظ اسمه
export async function registerStudent(name, email, password) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await updateProfile(credential.user, {
    displayName: name
  });

  return credential;
}

// تسجيل دخول الطالب
export function loginStudent(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// تسجيل خروج الطالب
export function logoutStudent() {
  return signOut(auth);
}

// متابعة حالة تسجيل الدخول
export function checkLogin(callback) {
  onAuthStateChanged(auth, callback);
}
