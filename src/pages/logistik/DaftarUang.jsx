import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { uangService, formatCurrency, formatDate } from '../../data/store'
import { Plus, Search, Wallet, Trash2, Filter, Download, TrendingUp, TrendingDown, CheckCircle } from 'lucide-react'

function DaftarUang() {
    const [uang, setUang] = useState([])
    const [stats, setStats] = useState({ totalMasuk: 0, totalKeluar: 0, saldo: 0 })
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        try {
            const [uangData, uangStats] = await Promise.all([
                uangService.getAll(),
                uangService.getStats()
            ])
            setUang(uangData)
            setStats(uangStats)
        } catch (error) {
            console.error('Error loading uang:', error)
        }
    }

    const handleDelete = async (id) => {
        if (window.confirm('Yakin ingin menghapus data ini?')) {
            try {
                await uangService.delete(id)
                loadData()
            } catch (error) {
                alert(error.message || 'Gagal menghapus data')
            }
        }
    }

    const filteredUang = uang.filter(item =>
        item.sumberTujuan?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.keterangan?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div>
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 className="page-title">Catatan Keuangan</h1>
                    <p className="page-subtitle">Kelola pemasukan dan pengeluaran bantuan bencana.</p>
                </div>
                <Link to="/logistik/uang/tambah" className="btn btn-primary">
                    <Plus size={18} />
                    Tambah Transaksi
                </Link>
            </div>

            {/* Summary Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px',
                marginBottom: '24px'
            }}>
                {/* Total Donasi */}
                <div className="card" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <TrendingUp size={16} color="var(--success-500)" />
                        <span style={{ fontSize: '12px', color: 'var(--gray-500)', textTransform: 'uppercase', fontWeight: 600 }}>Total Donasi</span>
                        <span style={{
                            background: '#DCFCE7',
                            color: '#16A34A',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '11px',
                            fontWeight: 500
                        }}>+12%</span>
                    </div>
                    <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--gray-900)' }}>
                        Rp {stats.totalMasuk.toLocaleString('id-ID')}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--gray-500)', marginTop: '4px' }}>Bulan ini</div>
                </div>

                {/* Pengeluaran */}
                <div className="card" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <TrendingDown size={16} color="var(--danger-500)" />
                        <span style={{ fontSize: '12px', color: 'var(--gray-500)', textTransform: 'uppercase', fontWeight: 600 }}>Pengeluaran</span>
                        <span style={{
                            background: '#FEE2E2',
                            color: '#DC2626',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '11px',
                            fontWeight: 500
                        }}>-8%</span>
                    </div>
                    <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--gray-900)' }}>
                        Rp {stats.totalKeluar.toLocaleString('id-ID')}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--gray-500)', marginTop: '4px' }}>Bulan ini</div>
                </div>

                {/* Sisa Dana */}
                <div className="card" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <CheckCircle size={16} color="var(--primary-500)" />
                        <span style={{ fontSize: '12px', color: 'var(--gray-500)', textTransform: 'uppercase', fontWeight: 600 }}>Sisa Dana</span>
                        <span style={{
                            background: '#DBEAFE',
                            color: '#2563EB',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '11px',
                            fontWeight: 500
                        }}>Stabil</span>
                    </div>
                    <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--success-600)' }}>
                        Rp {stats.saldo.toLocaleString('id-ID')}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--gray-500)', marginTop: '4px' }}>Available</div>
                </div>
            </div>

            {/* Search & Filter Bar */}
            <div className="card" style={{ marginBottom: '24px' }}>
                <div className="card-body" style={{ padding: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div className="form-input-icon" style={{ flex: 1 }}>
                        <Search size={18} className="icon-left" />
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Cari transaksi, donatur, atau keterangan..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ paddingLeft: '44px' }}
                        />
                    </div>
                    <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Filter size={16} />
                        Filter
                    </button>
                    <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Download size={16} />
                        Export
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="card">
                <div className="table-container">
                    {filteredUang.length > 0 ? (
                        <>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>JENIS</th>
                                        <th>JUMLAH</th>
                                        <th>SUMBER/TUJUAN</th>
                                        <th>TANGGAL</th>
                                        <th style={{ textAlign: 'center' }}>AKSI</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUang.map((item) => (
                                        <tr key={item.id}>
                                            <td>
                                                <span style={{
                                                    background: item.jenis === 'masuk' ? '#DCFCE7' : '#FEE2E2',
                                                    color: item.jenis === 'masuk' ? '#16A34A' : '#DC2626',
                                                    padding: '6px 12px',
                                                    borderRadius: '20px',
                                                    fontSize: '12px',
                                                    fontWeight: 500
                                                }}>
                                                    {item.jenis === 'masuk' ? 'Pemasukan' : 'Pengeluaran'}
                                                </span>
                                            </td>
                                            <td style={{
                                                fontWeight: 600,
                                                color: item.jenis === 'masuk' ? 'var(--success-600)' : 'var(--danger-600)',
                                                fontSize: '15px'
                                            }}>
                                                {item.jenis === 'masuk' ? '+' : '-'} Rp {parseInt(item.jumlah).toLocaleString('id-ID')}
                                            </td>
                                            <td style={{ color: 'var(--gray-600)' }}>{item.sumberTujuan}</td>
                                            <td style={{ color: 'var(--gray-500)' }}>{formatDate(item.tanggal)}</td>
                                            <td style={{ textAlign: 'center' }}>
                                                <button
                                                    className="btn btn-icon"
                                                    onClick={() => handleDelete(item.id)}
                                                    title="Hapus"
                                                    style={{
                                                        background: 'var(--gray-100)',
                                                        border: 'none',
                                                        width: '32px',
                                                        height: '32px',
                                                        borderRadius: '6px',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    <Trash2 size={16} color="var(--gray-500)" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <div style={{
                                padding: '16px 24px',
                                borderTop: '1px solid var(--gray-100)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                fontSize: '14px',
                                color: 'var(--gray-500)'
                            }}>
                                <span>Showing 1 to {Math.min(filteredUang.length, 10)} of {filteredUang.length} results</span>
                                <div style={{ display: 'flex', gap: '4px' }}>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--primary-600)', color: 'white', borderRadius: '6px', border: 'none' }}>1</button>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--gray-100)', borderRadius: '6px', border: 'none' }}>2</button>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--gray-100)', borderRadius: '6px', border: 'none' }}>3</button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--gray-400)' }}>
                            <Wallet size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                            <p>Belum ada data transaksi</p>
                            <Link to="/logistik/uang/tambah" className="btn btn-primary" style={{ marginTop: '16px' }}>
                                Catat Transaksi Pertama
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default DaftarUang
