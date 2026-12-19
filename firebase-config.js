// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDQoc2ivl28DetAqddhk-Y7YkOzRpaDZNI",
  authDomain: "live-quiz-demo-51bcd.firebaseapp.com",
  databaseURL: "https://live-quiz-demo-51bcd-default-rtdb.firebaseio.com",
  projectId: "live-quiz-demo-51bcd",
  storageBucket: "live-quiz-demo-51bcd.firebasestorage.app",
  messagingSenderId: "212275849391",
  appId: "1:212275849391:web:162a02342eb993fc3c8c5a"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
