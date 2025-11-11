  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAeRdkX-sNKF8ue0ffdruxP7V2hildEy6Y",
    authDomain: "conectamudanzas.firebaseapp.com",
    projectId: "conectamudanzas",
    storageBucket: "conectamudanzas.firebasestorage.app",
    messagingSenderId: "81117153158",
    appId: "1:81117153158:web:38f1bd173946d003990e07",
    measurementId: "G-0EHT2VBCTD"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);