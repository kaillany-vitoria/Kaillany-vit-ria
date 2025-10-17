// Importa Firebase
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCJjehHBvogK-yh8IsB621MwsCIjLeXW7o",
  authDomain: "kaillanylash.firebaseapp.com",
  databaseURL: "https://kaillanylash-default-rtdb.firebaseio.com",
  projectId: "kaillanylash",
  storageBucket: "kaillanylash.firebasestorage.app",
  messagingSenderId: "306170742757",
  appId: "1:306170742757:web:f11cbd710ef5e647b0d10c",
  measurementId: "G-F41L9Y7VPK"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };
