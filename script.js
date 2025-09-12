import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-analytics.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

// Main homepage initial JS 
        const stickySection = document.getElementById('sticky-section');
        const header = document.querySelector('header');
        // const navBarHeight = document.querySelector('nav').offsetHeight;
        
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const headerHeight = header.offsetHeight;
            
            if (scrollY > headerHeight) {
                stickySection.classList.add('fixed', 'w-full', 'top-0');
                header.classList.add('hidden');
                document.body.style.paddingTop = stickySection.offsetHeight + 'px';
            } else {
                stickySection.classList.remove('fixed', 'w-full', 'top-0');
                header.classList.remove('hidden');
                document.body.style.paddingTop = '0';
            }
        });
//LoginPage
const firebaseConfig = {
  apiKey: "AIzaSyDs4sa2rBhh1GkNyjaKP-pV107XUQNM-4s",
  authDomain: "spotshare-11582.firebaseapp.com",
  projectId: "spotshare-11582",
  storageBucket: "spotshare-11582.appspot.com",
  messagingSenderId: "799981561520",
  appId: "1:799981561520:web:247d414f62cd26e2877d75",
  measurementId: "G-2292PBZTF7"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

window.addEventListener('DOMContentLoaded', () => {
  const emailInput = document.getElementById('email-input');
  const passwordInput = document.getElementById('password-input');
  const signupButton = document.getElementById('signup-button');
  const googleSigninButton = document.getElementById('google-signin-button');

  // Email/password signup
  signupButton.addEventListener('click', async () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
      alert('Please enter email and password.');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Save user info to Firestore
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        name: user.displayName || ""
      });

      // Redirect after successful signup
      window.location.href = 'index.html?uid=' + user.uid;

    } catch (error) {
      alert(error.message);
    }
  });

  // Google sign-in
  googleSigninButton.addEventListener('click', async () => {
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        name: user.displayName || ""
      });
      window.location.href = 'index.html?uid=' + user.uid;

    } catch (error) {
      alert(error.message);
    }
  });
});
