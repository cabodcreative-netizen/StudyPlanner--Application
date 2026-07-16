import { auth, db } from "./firebase-config.js";
import { createUserWithEmailAndPassword, updateProfile } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
import { setDoc, doc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

document.getElementById('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!name) return alert('Please enter your full name');
  if (!email) return alert('Please enter your email');

  // ALIGNED WITH NEW HTML: any letters, numbers, symbols allowed, must be 6+ characters
  // This replaces old "6-digit number" thinking
  if (!password || password.length < 6) {
    return alert('Password must be at least 6 characters. You can use letters, numbers & symbols — e.g. jounior123, Study#2026, myStudy!123');
  }
  if (password.trim().length < 6) {
    return alert('Password cannot be only spaces. Use 6+ letters/numbers/symbols.');
  }
  // Optional: allow everything, but warn if it's ONLY 6 digits to encourage stronger (still allowed)
  // if (/^\d{6}$/.test(password)) { /* allowed but we show hint in HTML, not block */ }

  const btn = document.getElementById('submitBtn') || document.querySelector('#signupForm button[type="submit"]');
  const origText = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = 'Creating account...'; }

  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    await setDoc(doc(db, "users", cred.user.uid), {
      name,
      email,
      department: '',
      level: '',
      createdAt: serverTimestamp()
    });
    window.location.href = 'dashboard.html';
  } catch (error) {
    let msg = error.message;
    if (msg.includes('weak-password')) msg = 'Password too weak — use 6+ characters with letters and numbers, e.g. Study123! (Firebase requires 6+).';
    if (msg.includes('email-already-in-use')) msg = 'Email already registered. Try Login instead.';
    if (msg.includes('invalid-email')) msg = 'Invalid email format.';
    alert('Signup failed: ' + msg);
    if (btn) { btn.disabled = false; btn.textContent = origText || 'Sign Up'; }
  }
});
