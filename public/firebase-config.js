// Firebase integration for Girish Portfolio
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// Official client config for harshiprotfolio
const defaultFirebaseConfig = {
  apiKey: "AIzaSyBBo0x_8TDFXVf9GfJS4ep8EqZa1ygsNpU",
  authDomain: "harshiprotfolio.firebaseapp.com",
  projectId: "harshiprotfolio",
  messagingSenderId: "969369393521",
  appId: "1:969369393521:web:2a70acbabd1da2ce23bed0",
  measurementId: "G-LW07F18MYC"
};

// Browser-safe Firebase web config; no server-side secrets are required.
const cfg = (window.__firebaseConfig && window.__firebaseConfig.apiKey && !window.__firebaseConfig.apiKey.includes('REPLACE'))
  ? window.__firebaseConfig
  : defaultFirebaseConfig;

let app, db, auth;

try {
  app = getApps().length ? getApps()[0] : initializeApp(cfg);
  db = getFirestore(app);
  auth = getAuth(app);
} catch(e) {
  console.warn("Firebase initialization warning:", e);
}

const CONTENT_DOC = db ? doc(db, "portfolio", "content") : null;

// Expose on window.FB
window.FB = {
  app,
  db,
  auth,

  // Real-time listener for content
  listenContent: (callback, onError = () => {}) => {
    if (!CONTENT_DOC) {
      onError(new Error("Firestore did not initialize. Check the Firebase web config."));
      return () => {};
    }
    try {
      return onSnapshot(CONTENT_DOC, (snap) => {
        if (snap && snap.exists()) {
          callback(snap.data());
        } else {
          callback(null);
        }
      }, (err) => {
        console.error("Firestore content listener failed:", err);
        onError(err);
      });
    } catch(err) {
      console.warn("listenContent error:", err);
      onError(err);
      return () => {};
    }
  },

  // Save content to Firestore
  saveContent: async (data) => {
    if (!CONTENT_DOC) throw new Error("Firestore not initialized");
    if (!auth || !auth.currentUser) throw new Error("Sign in to Firebase before saving.");
    const payload = JSON.parse(JSON.stringify(data));
    await setDoc(CONTENT_DOC, payload);
    return true;
  },

  // Keep uploaded portfolio images and PDFs in Firestore, without Cloud Storage.
  saveMedia: async (id, media) => {
    if (!db) throw new Error("Firestore not initialized");
    if (!auth || !auth.currentUser) throw new Error("Sign in to Firebase before saving files.");
    if (!/^[a-zA-Z0-9_-]{1,120}$/.test(id || "")) throw new Error("Invalid media id.");
    if (!media || typeof media.dataUrl !== "string" || media.dataUrl.length > 880000) {
      throw new Error("This file is too large for Firestore. Use an image under 15 MB or a PDF under 640 KB.");
    }
    if (!/^data:(image\/jpeg|application\/pdf);base64,/.test(media.dataUrl)) {
      throw new Error("Only compressed JPEG images and PDF documents can be saved.");
    }
    const record = {
      dataUrl: media.dataUrl,
      contentType: media.contentType,
      name: String(media.name || "portfolio-file").slice(0, 180)
    };
    await setDoc(doc(db, "portfolioMedia", id), record);
    return true;
  },

  getMedia: async (id) => {
    if (!db) throw new Error("Firestore not initialized");
    if (!/^[a-zA-Z0-9_-]{1,120}$/.test(id || "")) throw new Error("Invalid media id.");
    const snapshot = await getDoc(doc(db, "portfolioMedia", id));
    return snapshot.exists() ? snapshot.data() : null;
  },

  // Auth helpers
  login: async (email, password) => {
    if (!auth) throw new Error("Firebase Auth not initialized");
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  },

  logout: async () => {
    if (auth) await signOut(auth);
  },

  onUserChanged: (cb) => {
    return auth ? onAuthStateChanged(auth, cb) : () => {};
  },

  getCurrentUser: () => {
    return auth ? auth.currentUser : null;
  }
};
