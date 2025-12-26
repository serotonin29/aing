import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { User, CreditCard, Phone, Mail, Lock, Eye, EyeOff, Camera, Shield, Users, Package } from 'lucide-react'

function Register() {
    const [formData, setFormData] = useState({
        nama: '',
        nim: '',
        whatsapp: '',
        email: '',
        password: '',
        role: '',
        foto: null
    })
    const [fotoPreview, setFotoPreview] = useState(null)
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const { register } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (!formData.role) {
            setError('Silakan pilih role')
            return
        }

        if (formData.password.length < 8) {
            setError('Password minimal 8 karakter')
            return
        }

        setLoading(true)

        try {
            await register({
                ...formData,
                foto: fotoPreview
            })
            navigate('/dashboard')
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleFotoChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                setError('Ukuran foto maksimal 2MB')
                return
            }
            const reader = new FileReader()
            reader.onloadend = () => {
                setFotoPreview(reader.result)
            }
            reader.readAsDataURL(file)
        }
    }

    return (
        <div className="auth-layout auth-split">
            {/* Left - Form Section */}
            <div className="auth-form-section" style={{ padding: '24px 40px', overflowY: 'auto' }}>
                <div className="auth-header" style={{ marginBottom: '24px' }}>
                    <Link to="/" className="auth-logo">
                        <img src="/logo-icon.png" alt="SITDB" style={{ width: 32, height: 32 }} />
                        <span className="auth-logo-text">SITDB</span>
                    </Link>
                    <nav className="auth-nav">
                        <a href="#">Bantuan</a>
                        <a href="#">Kontak</a>
                    </nav>
                </div>

                <div style={{ maxWidth: '440px' }}>
                    <h1 className="auth-title" style={{ fontSize: '28px', marginBottom: '8px' }}>Registrasi Akun</h1>
                    <p className="auth-subtitle" style={{ marginBottom: '24px' }}>
                        Lengkapi data diri untuk akses sistem.
                    </p>

                    {error && (
                        <div className="badge badge-danger" style={{
                            padding: '12px 16px',
                            marginBottom: '16px',
                            display: 'block',
                            borderRadius: '8px'
                        }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Two Column: Foto + Basic Info */}
                        <div style={{ display: 'flex', gap: '24px', marginBottom: '16px' }}>
                            {/* Upload Foto */}
                            <div style={{ flexShrink: 0 }}>
                                <label className="upload-photo-circle" htmlFor="foto-input" style={{ width: '80px', height: '80px' }}>
                                    {fotoPreview ? (
                                        <img src={fotoPreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                    ) : (
                                        <>
                                            <Camera size={24} />
                                            <span style={{ fontSize: '10px' }}>Upload</span>
                                        </>
                                    )}
                                </label>
                                <input type="file" id="foto-input" accept="image/png, image/jpeg" onChange={handleFotoChange} style={{ display: 'none' }} />
                            </div>

                            {/* Nama */}
                            <div style={{ flex: 1 }}>
                                <div className="form-group" style={{ marginBottom: '12px' }}>
                                    <label className="form-label" style={{ fontSize: '13px' }}>Nama Lengkap</label>
                                    <div className="form-input-icon">
                                        <User size={16} className="icon-left" />
                                        <input type="text" name="nama" className="form-input" placeholder="Masukkan nama lengkap" value={formData.nama} onChange={handleChange} required style={{ padding: '10px 12px 10px 40px' }} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Row: NIM & Role */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" style={{ fontSize: '13px' }}>NIM</label>
                                <div className="form-input-icon">
                                    <CreditCard size={16} className="icon-left" />
                                    <input type="text" name="nim" className="form-input" placeholder="Masukkan NIM" value={formData.nim} onChange={handleChange} required style={{ padding: '10px 12px 10px 40px' }} />
                                </div>
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" style={{ fontSize: '13px' }}>Role</label>
                                <select name="role" className="form-select" value={formData.role} onChange={handleChange} required style={{ padding: '10px 12px' }}>
                                    <option value="">Pilih Role</option>
                                    <option value="Admin">Admin</option>
                                    <option value="Koordinator">Koordinator</option>
                                    <option value="Relawan">Relawan</option>
                                </select>
                            </div>
                        </div>

                        {/* Row: WhatsApp & Email */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" style={{ fontSize: '13px' }}>No. WhatsApp</label>
                                <div className="form-input-icon">
                                    <Phone size={16} className="icon-left" />
                                    <input type="tel" name="whatsapp" className="form-input" placeholder="08..." value={formData.whatsapp} onChange={handleChange} required style={{ padding: '10px 12px 10px 40px' }} />
                                </div>
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" style={{ fontSize: '13px' }}>Email</label>
                                <div className="form-input-icon">
                                    <Mail size={16} className="icon-left" />
                                    <input type="email" name="email" className="form-input" placeholder="nama@email.com" value={formData.email} onChange={handleChange} required style={{ padding: '10px 12px 10px 40px' }} />
                                </div>
                            </div>
                        </div>

                        {/* Password */}
                        <div className="form-group" style={{ marginBottom: '16px' }}>
                            <label className="form-label" style={{ fontSize: '13px' }}>Password</label>
                            <div className="form-input-icon">
                                <Lock size={16} className="icon-left" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    className="form-input"
                                    placeholder="Minimal 8 karakter"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    style={{ padding: '10px 44px 10px 40px' }}
                                />
                                <button
                                    type="button"
                                    className="icon-right"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
                            {loading ? 'Loading...' : 'Daftar'}
                        </button>
                    </form>

                    <p className="auth-form-footer" style={{ marginTop: '16px' }}>
                        Sudah punya akun? <Link to="/login">Login</Link>
                    </p>
                </div>

                <footer className="auth-footer" style={{ marginTop: '24px', paddingTop: '16px' }}>
                    © 2024 SITDB. Sistem Informasi Tanggap Darurat Bencana.
                </footer>
            </div>

            {/* Right - Hero Section */}
            <div className="auth-hero-section">
                <div className="hero-icon">
                    <Shield size={28} />
                </div>

                <h2 className="hero-title">
                    Bergabung dengan Tim Tanggap Darurat
                </h2>

                <p className="hero-description">
                    Daftar sekarang untuk membantu koordinasi penanggulangan bencana.
                    Bersama kita bisa membantu lebih banyak korban.
                </p>

                <div className="hero-features">
                    <div className="hero-feature">
                        <Package size={24} className="hero-feature-icon" />
                        <div className="hero-feature-title">Logistik</div>
                        <div className="hero-feature-desc">Kelola bantuan</div>
                    </div>
                    <div className="hero-feature">
                        <Users size={24} className="hero-feature-icon" />
                        <div className="hero-feature-title">Pengungsi</div>
                        <div className="hero-feature-desc">Data korban</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register
