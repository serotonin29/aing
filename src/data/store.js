// Firestore Data Store for SITDB
import { db } from '../firebase'
import {
    collection,
    doc,
    addDoc,
    getDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    query,
    orderBy,
    limit,
    serverTimestamp,
    onSnapshot
} from 'firebase/firestore'

// Collection references
const COLLECTIONS = {
    BARANG: 'barang',
    UANG: 'uang',
    PENGUNGSI: 'pengungsi',
    AKTIVITAS: 'aktivitas'
}

// Add activity log helper
const addActivity = async (type, title, description) => {
    try {
        const aktivitasRef = collection(db, COLLECTIONS.AKTIVITAS)
        await addDoc(aktivitasRef, {
            type,
            title,
            description,
            timestamp: serverTimestamp()
        })
    } catch (error) {
        console.error('Error adding activity:', error)
    }
}

// ========================================
// BARANG (Logistik)
// ========================================

export const barangService = {
    getAll: async () => {
        try {
            const q = query(
                collection(db, COLLECTIONS.BARANG),
                orderBy('createdAt', 'desc')
            )
            const snapshot = await getDocs(q)
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
        } catch (error) {
            console.error('Error getting barang:', error)
            return []
        }
    },

    getById: async (id) => {
        try {
            const docRef = doc(db, COLLECTIONS.BARANG, id)
            const docSnap = await getDoc(docRef)
            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() }
            }
            return null
        } catch (error) {
            console.error('Error getting barang by id:', error)
            return null
        }
    },

    add: async (data) => {
        try {
            const docRef = await addDoc(collection(db, COLLECTIONS.BARANG), {
                ...data,
                jumlah: parseInt(data.jumlah) || 0,
                createdAt: serverTimestamp()
            })
            await addActivity('barang', 'Barang Masuk', `${data.namaBarang} (${data.jumlah} ${data.satuan}) dari ${data.sumberDonor}`)
            return { id: docRef.id, ...data }
        } catch (error) {
            console.error('Error adding barang:', error)
            throw new Error('Gagal menambahkan barang')
        }
    },

    update: async (id, data) => {
        try {
            const docRef = doc(db, COLLECTIONS.BARANG, id)
            await updateDoc(docRef, {
                ...data,
                jumlah: parseInt(data.jumlah) || 0,
                updatedAt: serverTimestamp()
            })
            return { id, ...data }
        } catch (error) {
            console.error('Error updating barang:', error)
            throw new Error('Gagal mengupdate barang')
        }
    },

    delete: async (id) => {
        try {
            await deleteDoc(doc(db, COLLECTIONS.BARANG, id))
            return true
        } catch (error) {
            console.error('Error deleting barang:', error)
            throw new Error('Gagal menghapus barang')
        }
    },

    getStats: async () => {
        try {
            const items = await barangService.getAll()
            const total = items.reduce((sum, item) => sum + parseInt(item.jumlah || 0), 0)
            const byKategori = items.reduce((acc, item) => {
                acc[item.kategori] = (acc[item.kategori] || 0) + parseInt(item.jumlah || 0)
                return acc
            }, {})
            return { total, byKategori, count: items.length }
        } catch (error) {
            console.error('Error getting barang stats:', error)
            return { total: 0, byKategori: {}, count: 0 }
        }
    },

    // Real-time listener
    subscribe: (callback) => {
        const q = query(
            collection(db, COLLECTIONS.BARANG),
            orderBy('createdAt', 'desc')
        )
        return onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            callback(data)
        })
    }
}

// ========================================
// UANG (Donasi)
// ========================================

export const uangService = {
    getAll: async () => {
        try {
            const q = query(
                collection(db, COLLECTIONS.UANG),
                orderBy('createdAt', 'desc')
            )
            const snapshot = await getDocs(q)
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
        } catch (error) {
            console.error('Error getting uang:', error)
            return []
        }
    },

    getById: async (id) => {
        try {
            const docRef = doc(db, COLLECTIONS.UANG, id)
            const docSnap = await getDoc(docRef)
            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() }
            }
            return null
        } catch (error) {
            console.error('Error getting uang by id:', error)
            return null
        }
    },

    add: async (data) => {
        try {
            const docRef = await addDoc(collection(db, COLLECTIONS.UANG), {
                ...data,
                jumlah: parseInt(data.jumlah) || 0,
                createdAt: serverTimestamp()
            })
            const type = data.jenis === 'masuk' ? 'donasi' : 'pengeluaran'
            const title = data.jenis === 'masuk' ? 'Donasi Masuk' : 'Pengeluaran'
            await addActivity(type, title, `Rp ${parseInt(data.jumlah).toLocaleString('id-ID')} - ${data.sumberTujuan}`)
            return { id: docRef.id, ...data }
        } catch (error) {
            console.error('Error adding uang:', error)
            throw new Error('Gagal menambahkan data keuangan')
        }
    },

    update: async (id, data) => {
        try {
            const docRef = doc(db, COLLECTIONS.UANG, id)
            await updateDoc(docRef, {
                ...data,
                jumlah: parseInt(data.jumlah) || 0,
                updatedAt: serverTimestamp()
            })
            return { id, ...data }
        } catch (error) {
            console.error('Error updating uang:', error)
            throw new Error('Gagal mengupdate data keuangan')
        }
    },

    delete: async (id) => {
        try {
            await deleteDoc(doc(db, COLLECTIONS.UANG, id))
            return true
        } catch (error) {
            console.error('Error deleting uang:', error)
            throw new Error('Gagal menghapus data keuangan')
        }
    },

    getStats: async () => {
        try {
            const items = await uangService.getAll()
            const totalMasuk = items
                .filter(item => item.jenis === 'masuk')
                .reduce((sum, item) => sum + parseInt(item.jumlah || 0), 0)
            const totalKeluar = items
                .filter(item => item.jenis === 'keluar')
                .reduce((sum, item) => sum + parseInt(item.jumlah || 0), 0)
            return {
                totalMasuk,
                totalKeluar,
                saldo: totalMasuk - totalKeluar,
                count: items.length
            }
        } catch (error) {
            console.error('Error getting uang stats:', error)
            return { totalMasuk: 0, totalKeluar: 0, saldo: 0, count: 0 }
        }
    },

    subscribe: (callback) => {
        const q = query(
            collection(db, COLLECTIONS.UANG),
            orderBy('createdAt', 'desc')
        )
        return onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            callback(data)
        })
    }
}

// ========================================
// PENGUNGSI (WHO MDS)
// ========================================

export const pengungsiService = {
    getAll: async () => {
        try {
            const q = query(
                collection(db, COLLECTIONS.PENGUNGSI),
                orderBy('createdAt', 'desc')
            )
            const snapshot = await getDocs(q)
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
        } catch (error) {
            console.error('Error getting pengungsi:', error)
            return []
        }
    },

    getById: async (id) => {
        try {
            const docRef = doc(db, COLLECTIONS.PENGUNGSI, id)
            const docSnap = await getDoc(docRef)
            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() }
            }
            return null
        } catch (error) {
            console.error('Error getting pengungsi by id:', error)
            return null
        }
    },

    add: async (data) => {
        try {
            const docRef = await addDoc(collection(db, COLLECTIONS.PENGUNGSI), {
                ...data,
                age: parseInt(data.age) || 0,
                createdAt: serverTimestamp()
            })
            await addActivity('pengungsi', 'Pengungsi Baru', `${data.patientName} (${data.age} tahun) terdaftar`)
            return { id: docRef.id, ...data }
        } catch (error) {
            console.error('Error adding pengungsi:', error)
            throw new Error('Gagal menambahkan data pengungsi')
        }
    },

    update: async (id, data) => {
        try {
            const docRef = doc(db, COLLECTIONS.PENGUNGSI, id)
            await updateDoc(docRef, {
                ...data,
                age: parseInt(data.age) || 0,
                updatedAt: serverTimestamp()
            })
            return { id, ...data }
        } catch (error) {
            console.error('Error updating pengungsi:', error)
            throw new Error('Gagal mengupdate data pengungsi')
        }
    },

    delete: async (id) => {
        try {
            await deleteDoc(doc(db, COLLECTIONS.PENGUNGSI, id))
            return true
        } catch (error) {
            console.error('Error deleting pengungsi:', error)
            throw new Error('Gagal menghapus data pengungsi')
        }
    },

    getStats: async () => {
        try {
            const items = await pengungsiService.getAll()
            const bySex = items.reduce((acc, item) => {
                acc[item.sexCode] = (acc[item.sexCode] || 0) + 1
                return acc
            }, {})
            const byContext = items.reduce((acc, item) => {
                if (item.contextCode) {
                    acc[item.contextCode] = (acc[item.contextCode] || 0) + 1
                }
                return acc
            }, {})
            return { total: items.length, bySex, byContext }
        } catch (error) {
            console.error('Error getting pengungsi stats:', error)
            return { total: 0, bySex: {}, byContext: {} }
        }
    },

    subscribe: (callback) => {
        const q = query(
            collection(db, COLLECTIONS.PENGUNGSI),
            orderBy('createdAt', 'desc')
        )
        return onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            callback(data)
        })
    }
}

// ========================================
// AKTIVITAS
// ========================================

export const aktivitasService = {
    getAll: async () => {
        try {
            const q = query(
                collection(db, COLLECTIONS.AKTIVITAS),
                orderBy('timestamp', 'desc')
            )
            const snapshot = await getDocs(q)
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
        } catch (error) {
            console.error('Error getting aktivitas:', error)
            return []
        }
    },

    getRecent: async (count = 10) => {
        try {
            const q = query(
                collection(db, COLLECTIONS.AKTIVITAS),
                orderBy('timestamp', 'desc'),
                limit(count)
            )
            const snapshot = await getDocs(q)
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
        } catch (error) {
            console.error('Error getting recent aktivitas:', error)
            return []
        }
    },

    subscribe: (callback, count = 10) => {
        const q = query(
            collection(db, COLLECTIONS.AKTIVITAS),
            orderBy('timestamp', 'desc'),
            limit(count)
        )
        return onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            callback(data)
        })
    }
}

// ========================================
// UTILITY
// ========================================

export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount)
}

export const formatDate = (dateString) => {
    if (!dateString) return '-'
    // Handle Firestore Timestamp
    if (dateString?.toDate) {
        return dateString.toDate().toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
    }
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    })
}

export const formatTimeAgo = (dateString) => {
    if (!dateString) return '-'

    // Handle Firestore Timestamp
    let date
    if (dateString?.toDate) {
        date = dateString.toDate()
    } else {
        date = new Date(dateString)
    }

    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Baru saja'
    if (diffMins < 60) return `${diffMins} menit yang lalu`
    if (diffHours < 24) return `${diffHours} jam yang lalu`
    return `${diffDays} hari yang lalu`
}

// MDS Code Labels
export const MDS_CODES = {
    healthEvent: {
        TRM: 'Trauma',
        INF: 'Infeksi',
        NCH: 'Non-Communicable Disease',
        MAT: 'Maternal/Kebidanan',
        OTH: 'Lainnya'
    },
    procedureOutcome: {
        AMB: 'Ambulatory (Rawat Jalan)',
        ADM: 'Admitted (Rawat Inap)',
        REF: 'Referred (Dirujuk)',
        DOA: 'Dead on Arrival',
        DEC: 'Deceased'
    },
    context: {
        CHD: 'Anak (<18 tahun)',
        ELD: 'Lansia (>60 tahun)',
        PRG: 'Ibu Hamil',
        DIS: 'Disabilitas',
        CHR: 'Penyakit Kronis'
    }
}

export const KATEGORI_BARANG = [
    'Makanan Instan',
    'Beras/Sembako',
    'Pakaian Layak Pakai',
    'Obat-obatan',
    'Selimut',
    'Air Mineral',
    'Peralatan',
    'Lainnya'
]

export const SATUAN_BARANG = [
    'Pcs',
    'Dus',
    'Kotak',
    'Karton',
    'Kg',
    'Liter',
    'Paket'
]
