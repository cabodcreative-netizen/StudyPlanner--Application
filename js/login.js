import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!email) return alert('Please enter your email');

  // ALIGNED WITH NEW HTML: allow any letters, numbers, symbols, 6+ chars (not only 6 digits)
  if (!password || password.length < 6) {
    return alert('Password must be at least 6 characters. You can use letters, numbers & symbols — e.g. jounior123, Study#2026, abc123');
  }
  if (password.trim().length < 6) {
    return alert('Password cannot be only spaces. Use 6+ letters/numbers/symbols.');
  }

  const btn = document.querySelector('#loginForm button[type="submit"]') || document.querySelector('button.btn');
  const origText = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = 'Logging in...'; }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = 'dashboard.html';
  } catch (error) {
    let msg = error.message;
    if (msg.includes('invalid-credential') || msg.includes('wrong-password')) msg = 'Wrong email or password. Remember password is 6+ characters and can be letters, numbers & symbols.';
    if (msg.includes('user-not-found')) msg = 'No account found for this email. Please Sign Up first.';
    if (msg.includes('too-many-requests')) msg = 'Too many attempts. Please wait a minute and try again.';
    if (msg.includes('invalid-email')) msg = 'Invalid email format.';
    alert('Login failed: ' + msg);
    if (btn) { btn.disabled = false; btn.textContent = origText || 'Login'; }
  }
});
