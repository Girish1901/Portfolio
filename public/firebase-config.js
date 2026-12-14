// Firebase integration for Girish Portfolio
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getFirestore,
  doc,
  setDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js";

// Official client config for harshiprotfolio
const defaultFirebaseConfig = {
  apiKey: "AIzaSyBBo0x_8TDFXVf9GfJS4ep8EqZa1ygsNpU",
  authDomain: "harshiprotfolio.firebaseapp.com",
  projectId: "harshiprotfolio",
  storageBucket: "harshiprotfolio.firebasestorage.app",
  messagingSenderId: "969369393521",
  appId: "1:969369393521:web:2a70acbabd1da2ce23bed0",
  measurementId: "G-LW07F18MYC"
};

// Browser-safe Firebase web config; no server-side secrets are required.
const cfg = (window.__firebaseConfig && window.__firebaseConfig.apiKey && !window.__firebaseConfig.apiKey.includes('REPLACE'))
  ? window.__firebaseConfig
  : defaultFirebaseConfig;

let app, db, auth, storage;

try {
  app = getApps().length ? getApps()[0] : initializeApp(cfg);
  db = getFirestore(app);
  auth = getAuth(app);
  storage = getStorage(app);
} catch(e) {
  console.warn("Firebase initialization warning:", e);
}

const CONTENT_DOC = db ? doc(db, "portfolio", "content") : null;

// Expose on window.FB
window.FB = {
  app,
  db,
  auth,
  storage,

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
  },

  // Storage upload helper with fallback support
  uploadFile: async (fileOrBlob, pathPrefix = "uploads", customName = null) => {
    if (!storage) throw new Error("Firebase Storage not initialized");
    if (!auth || !auth.currentUser) throw new Error("Sign in to Firebase before uploading files.");
    if (!fileOrBlob || !fileOrBlob.size) throw new Error("Choose a file to upload.");
    if (fileOrBlob.size > 15 * 1024 * 1024) throw new Error("Files must be smaller than 15 MB.");
    const rawName = customName || fileOrBlob.name || ("file_" + Date.now());
    const cleanName = `${Date.now()}_${rawName.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const extension = rawName.split(".").pop().toLowerCase();
    const inferredTypes = { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };
    const contentType = extension === "pdf" ? "application/pdf" : (fileOrBlob.type || inferredTypes[extension]);
    if (!contentType) throw new Error("Could not determine the file type. Choose a PDF, JPEG, PNG, WebP, or GIF.");
    const fileRef = ref(storage, `${pathPrefix}/${cleanName}`);
    const snapshot = await uploadBytes(fileRef, fileOrBlob, { contentType });
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
  }
};
