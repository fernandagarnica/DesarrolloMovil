import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDw-UAI2Caq8-oT1B5Td85TrGG3_EM-Y5w",
  authDomain: "mobilestart-b7836.firebaseapp.com",
  projectId: "mobilestart-b7836",
  storageBucket: "mobilestart-b7836.firebasestorage.app",
  messagingSenderId: "167373019723",
  appId: "1:167373019723:web:b60f7a6ff7f780bee58bce"
 
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { auth };

