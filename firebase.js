import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCv6m7Fdjd7OUH-Zi3lm3OXOZTCjrOiuA0",
  authDomain: "math-by-ayten.firebaseapp.com",
  databaseURL: "https://math-by-ayten-default-rtdb.firebaseio.com",
  projectId: "math-by-ayten",
  storageBucket: "math-by-ayten.firebasestorage.app",
  messagingSenderId: "217100150496",
  appId: "1:217100150496:web:def651366adcb391095285"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

window.database = database;
window.ref = ref;
    