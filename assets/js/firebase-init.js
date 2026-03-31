import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

function hasRealFirebaseConfig(cfg) {
  return cfg && Object.values(cfg).every(v => typeof v === 'string' && v && !v.startsWith('YOUR_'));
}

export const isFirebaseConfigured = hasRealFirebaseConfig(firebaseConfig);
export let app = null;
export let auth = null;
export let db = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}
