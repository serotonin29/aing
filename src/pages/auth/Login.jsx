import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Mail, Lock, Eye, EyeOff, Package, Users } from 'lucide-react'

function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            await login(formData.email, formData.password)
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

    return (
        <div className="auth-layout auth-split">
            {/* Left - Form Section */}
            <div className="auth-form-section">
                <div className="auth-header">
                    <Link to="/" className="auth-logo">
                        <img src="/logo-icon.png" alt="SITDB" style={{ width: 40, height: 40 }} />
                        <span className="auth-logo-text">SITDB</span>
                    </Link>
                    <nav className="auth-nav">
                        <a href="#">Bantuan</a>
                    </nav>
                </div>

                <div className="auth-form-container">
                    <h1 className="auth-title">Selamat Datang Kembali</h1>
                    <p className="auth-subtitle">
                        Masuk untuk mengelola logistik, data pengungsi, dan laporan darurat bencana.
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

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Email atau Username</label>
                            <div className="form-input-icon">
                                <Mail size={18} className="icon-left" />
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input"
                                    placeholder="nama@instansi.go.id"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    style={{ paddingRight: '44px' }}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <label className="form-label">Password</label>
                                <a href="#" style={{ fontSize: '14px' }}>Lupa Password?</a>
                            </div>
                            <div className="form-input-icon">
                                <Lock size={18} className="icon-left" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    className="form-input"
                                    placeholder="Masukkan password anda"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    style={{ paddingRight: '44px' }}
                                />
                                <button
                                    type="button"
                                    className="icon-right"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg btn-block"
                            disabled={loading}
                        >
                            {loading ? 'Loading...' : 'Login'}
                        </button>
                    </form>

                    <p className="auth-form-footer">
                        Belum punya akun?{' '}
                        <Link to="/register">Daftar Sekarang</Link>
                    </p>
                </div>

                <footer className="auth-footer">
                    © 2024 SITDB. Sistem Informasi Tanggap Darurat Bencana.
                </footer>
            </div>

            {/* Right - Hero Section */}
            <div className="auth-hero-section">
                <h2 className="hero-title">
                    Tanggap, Cepat, dan Terintegrasi.
                </h2>

                <p className="hero-description">
                    Platform terpadu untuk koordinasi penanggulangan bencana. Pantau stok logistik,
                    data pengungsi, dan laporan situasi secara real-time.
                </p>

                <div className="hero-features">
                    <div className="hero-feature">
                        <Package size={24} className="hero-feature-icon" />
                        <div className="hero-feature-title">Logistik</div>
                        <div className="hero-feature-desc">Manajemen Stok</div>
                    </div>
                    <div className="hero-feature">
                        <Users size={24} className="hero-feature-icon" />
                        <div className="hero-feature-title">Pengungsi</div>
                        <div className="hero-feature-desc">Pendataan Warga</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
