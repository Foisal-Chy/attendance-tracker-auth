import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import type { Auth } from "firebase/auth"

// মানগুলো .env ফাইল থেকে আসে (Vite-এ VITE_ দিয়ে শুরু হতে হয়)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// .env না বসালে app সাদা না হয়ে "setup দরকার" পেজ দেখাবে
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
)

export const auth: Auth = isFirebaseConfigured
  ? getAuth(initializeApp(firebaseConfig))
  : (null as unknown as Auth) // configure না থাকলে কখনো ব্যবহার হয় না (App.tsx আটকায়)
