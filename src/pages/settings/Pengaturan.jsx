import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { auth, db } from '../../firebase'
import { updatePassword, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth'
import { doc, updateDoc } from 'firebase/firestore'
import { User, Lock, Bell, Shield, Save, Check, AlertCircle } from 'lucide-react'

function Pengaturan() {
    const { user } = useAuth()
    const [activeTab, setActiveTab] = useState('profil')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })

    // Profile form
    const [profileData, setProfileData] = useState({
        nama: '',
        email: '',
        whatsapp: '',
        role: ''
    })

    // Password form
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })

    useEffect(() => {
        if (user) {
            setProfileData({
                nama: user.nama || '',
                email: user.email || '',
                whatsapp: user.whatsapp || '',
                role: user.role || 'Relawan'
            })
        }
    }, [user])

    const handleProfileChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value })
    }

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value })
    }

    const saveProfile = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage({ type: '', text: '' })

        try {
            // Update Firestore user document
            await updateDoc(doc(db, 'users', user.uid), {
                nama: profileData.nama,
                whatsapp: profileData.whatsapp,
                updatedAt: new Date().toISOString()
            })
            setMessage({ type: 'success', text: 'Profil berhasil diperbarui!' })
        } catch (error) {
            console.error('Error updating profile:', error)
            setMessage({ type: 'error', text: 'Gagal memperbarui profil' })
        } finally {
            setLoading(false)
        }
    }

    const changePassword = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage({ type: '', text: '' })

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setMessage({ type: 'error', text: 'Password baru tidak cocok' })
            setLoading(false)
            return
        }

        if (passwordData.newPassword.length < 6) {
            setMessage({ type: 'error', text: 'Password minimal 6 karakter' })
            setLoading(false)
            return
        }

        try {
            const currentUser = auth.currentUser
            const credential = EmailAuthProvider.credential(
                currentUser.email,
                passwordData.currentPassword
            )

            // Re-authenticate user
            await reauthenticateWithCredential(currentUser, credential)

            // Update password
            await updatePassword(currentUser, passwordData.newPassword)

            setPasswordData({
                currentPassword: '',
                newPassword: '',
                confirmPassword: ''
            })
            setMessage({ type: 'success', text: 'Password berhasil diubah!' })
        } catch (error) {
            console.error('Error changing password:', error)
            let errorMsg = 'Gagal mengubah password'
            if (error.code === 'auth/wrong-password') {
                errorMsg = 'Password saat ini salah'
            } else if (error.code === 'auth/requires-recent-login') {
                errorMsg = 'Silakan logout dan login kembali sebelum mengubah password'
            }
            setMessage({ type: 'error', text: errorMsg })
        } finally {
            setLoading(false)
        }
    }

    const tabs = [
        { id: 'profil', label: 'Profil', icon: User },
        { id: 'keamanan', label: 'Keamanan', icon: Lock }
    ]

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Pengaturan</h1>
                <p className="page-subtitle">Kelola profil dan keamanan akun Anda.</p>
            </div>

            {/* Message Alert */}
            {message.text && (
                <div
                    className={`badge ${message.type === 'success' ? 'badge-success' : 'badge-danger'}`}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 16px',
                        marginBottom: '24px',
                        borderRadius: '8px',
                        width: 'fit-content'
                    }}
                >
                    {message.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
                    {message.text}
                </div>
            )}

            <div className="card">
                {/* Tab Navigation */}
                <div style={{
                    display: 'flex',
                    borderBottom: '1px solid var(--gray-200)',
                    padding: '0 24px'
                }}>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '16px 24px',
                                border: 'none',
                                background: 'none',
                                cursor: 'pointer',
                                fontSize: '14px',
                                fontWeight: 500,
                                color: activeTab === tab.id ? 'var(--primary-600)' : 'var(--gray-500)',
                                borderBottom: activeTab === tab.id ? '2px solid var(--primary-600)' : '2px solid transparent',
                                marginBottom: '-1px',
                                transition: 'all 0.2s'
                            }}
                        >
                            <tab.icon size={18} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="card-body" style={{ padding: '32px' }}>
                    {/* Profile Tab */}
                    {activeTab === 'profil' && (
                        <form onSubmit={saveProfile}>
                            <div style={{ maxWidth: '500px' }}>
                                <h3 style={{
                                    fontSize: '16px',
                                    fontWeight: 600,
                                    marginBottom: '24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}>
                                    <User size={20} />
                                    Informasi Profil
                                </h3>

                                <div className="form-group">
                                    <label className="form-label">Nama Lengkap</label>
                                    <input
                                        type="text"
                                        name="nama"
                                        className="form-input"
                                        value={profileData.nama}
                                        onChange={handleProfileChange}
                                        placeholder="Masukkan nama lengkap"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-input"
                                        value={profileData.email}
                                        disabled
                                        style={{ background: 'var(--gray-100)', cursor: 'not-allowed' }}
                                    />
                                    <p className="form-hint">Email tidak dapat diubah</p>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Nomor WhatsApp</label>
                                    <input
                                        type="tel"
                                        name="whatsapp"
                                        className="form-input"
                                        value={profileData.whatsapp}
                                        onChange={handleProfileChange}
                                        placeholder="Contoh: 081234567890"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Role</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={profileData.role}
                                        disabled
                                        style={{ background: 'var(--gray-100)', cursor: 'not-allowed' }}
                                    />
                                    <p className="form-hint">Role ditentukan oleh administrator</p>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={loading}
                                    style={{ marginTop: '16px' }}
                                >
                                    <Save size={18} />
                                    {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'keamanan' && (
                        <form onSubmit={changePassword}>
                            <div style={{ maxWidth: '500px' }}>
                                <h3 style={{
                                    fontSize: '16px',
                                    fontWeight: 600,
                                    marginBottom: '24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}>
                                    <Shield size={20} />
                                    Ubah Password
                                </h3>

                                <div className="form-group">
                                    <label className="form-label">Password Saat Ini</label>
                                    <input
                                        type="password"
                                        name="currentPassword"
                                        className="form-input"
                                        value={passwordData.currentPassword}
                                        onChange={handlePasswordChange}
                                        placeholder="Masukkan password saat ini"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Password Baru</label>
                                    <input
                                        type="password"
                                        name="newPassword"
                                        className="form-input"
                                        value={passwordData.newPassword}
                                        onChange={handlePasswordChange}
                                        placeholder="Minimal 6 karakter"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Konfirmasi Password Baru</label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        className="form-input"
                                        value={passwordData.confirmPassword}
                                        onChange={handlePasswordChange}
                                        placeholder="Ulangi password baru"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={loading}
                                    style={{ marginTop: '16px' }}
                                >
                                    <Lock size={18} />
                                    {loading ? 'Mengubah...' : 'Ubah Password'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Pengaturan
