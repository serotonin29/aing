import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import {
    barangService,
    uangService,
    pengungsiService,
    aktivitasService,
    formatCurrency,
    formatTimeAgo
} from '../data/store'
import {
    Package,
    Wallet,
    Users,
    TrendingUp,
    ArrowUpRight,
    Box,
    UserPlus,
    Truck,
    DollarSign
} from 'lucide-react'

function Dashboard() {
    const { user } = useAuth()
    const [stats, setStats] = useState({
        barang: { total: 0 },
        uang: { saldo: 0, totalMasuk: 0 },
        pengungsi: { total: 0 }
    })
    const [aktivitas, setAktivitas] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        try {
            setLoading(true)
            const [barangStats, uangStats, pengungsiStats, recentAktivitas] = await Promise.all([
                barangService.getStats(),
                uangService.getStats(),
                pengungsiService.getStats(),
                aktivitasService.getRecent(5)
            ])
            setStats({
                barang: barangStats,
                uang: uangStats,
                pengungsi: pengungsiStats
            })
            setAktivitas(recentAktivitas)
        } catch (error) {
            console.error('Error loading dashboard data:', error)
        } finally {
            setLoading(false)
        }
    }

    const getActivityIcon = (type) => {
        const icons = {
            barang: { icon: Box, className: 'blue' },
            pengungsi: { icon: UserPlus, className: 'green' },
            distribusi: { icon: Truck, className: 'orange' },
            donasi: { icon: DollarSign, className: 'purple' },
            pengeluaran: { icon: DollarSign, className: 'orange' }
        }
        return icons[type] || icons.barang
    }

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Situasi Terkini</h1>
                <p className="page-subtitle">
                    Ringkasan data logistik dan pengungsi di Posko Utama.
                </p>
            </div>

            {/* Stat Cards */}
            <div className="stat-cards">
                <div className="stat-card">
                    <div className="stat-icon blue">
                        <Package size={24} />
                    </div>
                    <div className="stat-content">
                        <div className="stat-label">Total Barang Logistik</div>
                        <div className="stat-value">
                            {stats.barang.total.toLocaleString()} <span>Paket</span>
                        </div>
                        <div className="stat-change positive">
                            <TrendingUp size={14} />
                            +12%
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon orange">
                        <Wallet size={24} />
                    </div>
                    <div className="stat-content">
                        <div className="stat-label">Dana Terkumpul</div>
                        <div className="stat-value">
                            {formatCurrency(stats.uang.saldo).replace('Rp', 'Rp ')}
                        </div>
                        <div className="stat-change positive">
                            <TrendingUp size={14} />
                            +5%
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon green">
                        <Users size={24} />
                    </div>
                    <div className="stat-content">
                        <div className="stat-label">Total Pengungsi</div>
                        <div className="stat-value">
                            {stats.pengungsi.total.toLocaleString()} <span>Jiwa</span>
                        </div>
                        <div className="stat-change stable">
                            <ArrowUpRight size={14} />
                            Stable
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid-2">
                {/* Aktivitas Terbaru */}
                <div className="card">
                    <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 className="card-title">Aktivitas Terbaru</h3>
                        <Link to="/logistik/barang" style={{ fontSize: '14px' }}>Lihat Semua</Link>
                    </div>
                    <div className="card-body">
                        {aktivitas.length > 0 ? (
                            <div className="activity-list">
                                {aktivitas.map((item) => {
                                    const { icon: Icon, className } = getActivityIcon(item.type)
                                    return (
                                        <div key={item.id} className="activity-item">
                                            <div className={`activity-icon ${className}`}>
                                                <Icon size={20} />
                                            </div>
                                            <div className="activity-content">
                                                <div className="activity-title">{item.title}</div>
                                                <div className="activity-description">{item.description}</div>
                                            </div>
                                            <div className="activity-time">{formatTimeAgo(item.timestamp)}</div>
                                        </div>
                                    )
                                })}
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--gray-400)' }}>
                                <Package size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                                <p>Belum ada aktivitas</p>
                                <Link to="/logistik/barang/tambah" className="btn btn-primary" style={{ marginTop: '16px' }}>
                                    Mulai Input Data
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title">Aksi Cepat</h3>
                    </div>
                    <div className="card-body">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <Link to="/logistik/barang/tambah" className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>
                                <Package size={18} />
                                Input Barang Logistik
                            </Link>
                            <Link to="/logistik/uang/tambah" className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>
                                <Wallet size={18} />
                                Catat Donasi/Pengeluaran
                            </Link>
                            <Link to="/pengungsi/tambah" className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>
                                <Users size={18} />
                                Input Data Pengungsi
                            </Link>
                            <Link to="/laporan/logistik" className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>
                                <TrendingUp size={18} />
                                Lihat Laporan
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
