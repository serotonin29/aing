// Firebase Configuration for SITDB
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: "AIzaSyDKhbClgfhsCotKKa3o6im2D6KISu777pg",
    authDomain: "craniora-57b49.firebaseapp.com",
    projectId: "craniora-57b49",
    storageBucket: "craniora-57b49.firebasestorage.app",
    messagingSenderId: "1078676914693",
    appId: "1:1078676914693:web:18d42f68891fa11d6b526c",
    measurementId: "G-N1FW195BBE"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize services
export const auth = getAuth(app)
export const db = getFirestore(app)

export default app
