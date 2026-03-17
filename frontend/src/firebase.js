import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAQLVzz7GBZlc4S1ywPaAXJXTPIKFD4eYM",
  authDomain: "openadmin-5fe6b.firebaseapp.com",
  projectId: "openadmin-5fe6b",
  storageBucket: "openadmin-5fe6b.firebasestorage.app",
  messagingSenderId: "1050672946014",
  appId: "1:1050672946014:web:13fe37b13c786e92b0cdcf",
  measurementId: "G-252XTQ3YL2"
};

// Inicializamos la App
const app = initializeApp(firebaseConfig);

// Exportamos la base de datos de forma nombrada
export const db = getFirestore(app);

// Exportamos la app por defecto por si necesitas Auth o Storage luego
export default app;