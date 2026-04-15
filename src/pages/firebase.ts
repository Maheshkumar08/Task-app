<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyD8zECza_8p5HGDRPSLc_Yq96rELVfponU",
    authDomain: "urban-clone-8b17d.firebaseapp.com",
    projectId: "urban-clone-8b17d",
    storageBucket: "urban-clone-8b17d.firebasestorage.app",
    messagingSenderId: "736372749385",
    appId: "1:736372749385:web:cd1b6b712357a3141b3b98",
    measurementId: "G-DDNH7X8BHJ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>