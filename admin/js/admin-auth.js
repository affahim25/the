import { auth, isFirebaseConfigured } from '../../assets/js/firebase-init.js';
import { $, escapeHtml } from '../../assets/js/utils.js';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const DEMO_EMAIL = 'admin@example.com';
const DEMO_PASSWORD = '123456';
function showStatus(msg) { const el = $('status'); el.style.display = 'block'; el.innerHTML = escapeHtml(msg); }
function demoLogin(email, password) {
  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) { localStorage.setItem('demo-admin-session', '1'); location.href = 'dashboard.html'; }
  else showStatus('Demo login failed. Use admin@example.com / 123456');
}
if (isFirebaseConfigured && auth) {
  onAuthStateChanged(auth, (user) => { if (user) location.href = 'dashboard.html'; });
} else if (localStorage.getItem('demo-admin-session') === '1') {
  location.href = 'dashboard.html';
}
$('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = $('email').value.trim();
  const password = $('password').value.trim();
  try {
    if (isFirebaseConfigured && auth) {
      await signInWithEmailAndPassword(auth, email, password);
      location.href = 'dashboard.html';
    } else demoLogin(email, password);
  } catch (err) { showStatus(err.message || 'Login failed'); }
});
$('registerBtn').addEventListener('click', async () => {
  const email = $('email').value.trim();
  const password = $('password').value.trim();
  try {
    if (isFirebaseConfigured && auth) {
      await createUserWithEmailAndPassword(auth, email, password);
      showStatus('Account created. Add this user UID to admins collection in Firestore.');
    } else showStatus('Demo mode-এ নতুন account তৈরি হয় না। Existing demo login ব্যবহার করো।');
  } catch (err) { showStatus(err.message || 'Registration failed'); }
});
