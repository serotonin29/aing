import { createContext, useContext, useState, useEffect } from 'react'
import { auth, db } from '../firebase'
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                // Get additional user data from Firestore
                try {
                    const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid))
                    if (userDoc.exists()) {
                        setUser({
                            uid: firebaseUser.uid,
                            email: firebaseUser.email,
                            ...userDoc.data()
                        })
                    } else {
                        // User exists in Auth but not in Firestore
                        setUser({
                            uid: firebaseUser.uid,
                            email: firebaseUser.email
                        })
                    }
                } catch (error) {
                    console.error('Error fetching user data:', error)
                    setUser({
                        uid: firebaseUser.uid,
                        email: firebaseUser.email
                    })
                }
            } else {
                setUser(null)
            }
            setLoading(false)
        })

        return () => unsubscribe()
    }, [])

    const register = async (userData) => {
        const { email, password, ...profileData } = userData

        try {
            // Create user in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password)
            const firebaseUser = userCredential.user

            // Save user profile to Firestore
            const userProfile = {
                email,
                ...profileData,
                role: profileData.role || 'Relawan',
                createdAt: new Date().toISOString()
            }

            await setDoc(doc(db, 'users', firebaseUser.uid), userProfile)

            const fullUser = {
                uid: firebaseUser.uid,
                ...userProfile
            }

            setUser(fullUser)
            return fullUser
        } catch (error) {
            // Convert Firebase error to user-friendly message
            let message = 'Terjadi kesalahan saat mendaftar'
            if (error.code === 'auth/email-already-in-use') {
                message = 'Email sudah terdaftar'
            } else if (error.code === 'auth/weak-password') {
                message = 'Password minimal 6 karakter'
            } else if (error.code === 'auth/invalid-email') {
                message = 'Format email tidak valid'
            }
            throw new Error(message)
        }
    }

    const login = async (email, password) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password)
            const firebaseUser = userCredential.user

            // Get user profile from Firestore
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid))
            const userProfile = userDoc.exists() ? userDoc.data() : {}

            const fullUser = {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                ...userProfile
            }

            setUser(fullUser)
            return fullUser
        } catch (error) {
            let message = 'Email atau password salah'
            if (error.code === 'auth/user-not-found') {
                message = 'Email tidak terdaftar'
            } else if (error.code === 'auth/wrong-password') {
                message = 'Password salah'
            } else if (error.code === 'auth/invalid-credential') {
                message = 'Email atau password salah'
            } else if (error.code === 'auth/too-many-requests') {
                message = 'Terlalu banyak percobaan. Silakan coba lagi nanti.'
            }
            throw new Error(message)
        }
    }

    const logout = async () => {
        try {
            await signOut(auth)
            setUser(null)
        } catch (error) {
            console.error('Error signing out:', error)
            throw new Error('Gagal keluar dari aplikasi')
        }
    }

    const value = {
        user,
        loading,
        register,
        login,
        logout,
        isAuthenticated: !!user
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
