import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'

// Auth Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

// Main Pages
import Dashboard from './pages/Dashboard'
import DaftarBarang from './pages/logistik/DaftarBarang'
import TambahBarang from './pages/logistik/TambahBarang'
import DaftarUang from './pages/logistik/DaftarUang'
import TambahUang from './pages/logistik/TambahUang'
import DaftarPengungsi from './pages/pengungsi/DaftarPengungsi'
import TambahPengungsi from './pages/pengungsi/TambahPengungsi'
import LaporanLogistik from './pages/laporan/LaporanLogistik'
import LaporanPengungsi from './pages/laporan/LaporanPengungsi'
import Pengaturan from './pages/settings/Pengaturan'

// Layout
import Layout from './components/Layout/Layout'

function ProtectedRoute({ children }) {
    const { isAuthenticated, loading } = useAuth()

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100vh'
            }}>
                Loading...
            </div>
        )
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return children
}

function PublicRoute({ children }) {
    const { isAuthenticated, loading } = useAuth()

    if (loading) {
        return null
    }

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />
    }

    return children
}

function App() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/login" element={
                <PublicRoute>
                    <Login />
                </PublicRoute>
            } />
            <Route path="/register" element={
                <PublicRoute>
                    <Register />
                </PublicRoute>
            } />

            {/* Protected Routes */}
            <Route path="/" element={
                <ProtectedRoute>
                    <Layout />
                </ProtectedRoute>
            }>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />

                {/* Logistik */}
                <Route path="logistik/barang" element={<DaftarBarang />} />
                <Route path="logistik/barang/tambah" element={<TambahBarang />} />
                <Route path="logistik/uang" element={<DaftarUang />} />
                <Route path="logistik/uang/tambah" element={<TambahUang />} />

                {/* Pengungsi */}
                <Route path="pengungsi" element={<DaftarPengungsi />} />
                <Route path="pengungsi/tambah" element={<TambahPengungsi />} />

                {/* Laporan */}
                <Route path="laporan/logistik" element={<LaporanLogistik />} />
                <Route path="laporan/pengungsi" element={<LaporanPengungsi />} />

                {/* Settings */}
                <Route path="pengaturan" element={<Pengaturan />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default App
