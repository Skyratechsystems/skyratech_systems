
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  export const firebaseConfig
  const firebaseConfig = {
    apiKey: "AIzaSyDNhaxIHl_RyPp7BJ1FYS6-Oiaix3pWITY",
    authDomain: "skyratech-system.firebaseapp.com",
    projectId: "skyratech-system",
    storageBucket: "skyratech-system.firebasestorage.app",
    messagingSenderId: "470611055461",
    appId: "1:470611055461:web:2aabee983b6a99e6aa878c",
    measurementId: "G-G84JK1Q39H"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
