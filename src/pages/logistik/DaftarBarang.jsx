import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { barangService, formatDate, KATEGORI_BARANG } from '../../data/store'
import { Plus, Search, Package, Trash2, Edit, Filter, Download } from 'lucide-react'

function DaftarBarang() {
    const [barang, setBarang] = useState([])
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        try {
            const data = await barangService.getAll()
            setBarang(data)
        } catch (error) {
            console.error('Error loading barang:', error)
        }
    }

    const handleDelete = async (id) => {
        if (window.confirm('Yakin ingin menghapus data ini?')) {
            try {
                await barangService.delete(id)
                loadData()
            } catch (error) {
                alert(error.message || 'Gagal menghapus data')
            }
        }
    }

    const filteredBarang = barang.filter(item =>
        item.namaBarang?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.kategori?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Badge color by category
    const getCategoryBadge = (kategori) => {
        const colors = {
            'Makanan Instan': { bg: '#EFF6FF', color: '#2563EB' },
            'Beras/Sembako': { bg: '#FEF3C7', color: '#D97706' },
            'Pakaian Layak Pakai': { bg: '#FCE7F3', color: '#DB2777' },
            'Obat-obatan': { bg: '#FEE2E2', color: '#DC2626' },
            'Selimut': { bg: '#FED7AA', color: '#EA580C' },
            'Air Mineral': { bg: '#DBEAFE', color: '#1D4ED8' },
            'Peralatan': { bg: '#E0E7FF', color: '#4F46E5' },
            'Lainnya': { bg: '#F3F4F6', color: '#6B7280' }
        }
        const style = colors[kategori] || colors['Lainnya']
        return (
            <span style={{
                background: style.bg,
                color: style.color,
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 500
            }}>
                {kategori}
            </span>
        )
    }

    return (
        <div>
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 className="page-title">Daftar Barang Logistik</h1>
                    <p className="page-subtitle">Kelola inventaris bantuan dan distribusi.</p>
                </div>
                <Link to="/logistik/barang/tambah" className="btn btn-primary">
                    <Plus size={18} />
                    Tambah Barang
                </Link>
            </div>

            {/* Search & Filter Bar */}
            <div className="card" style={{ marginBottom: '24px' }}>
                <div className="card-body" style={{ padding: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div className="form-input-icon" style={{ flex: 1 }}>
                        <Search size={18} className="icon-left" />
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Cari barang berdasarkan nama, kategori, atau donor..."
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
                    {filteredBarang.length > 0 ? (
                        <>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>NAMA BARANG</th>
                                        <th>KATEGORI</th>
                                        <th>JUMLAH</th>
                                        <th>SATUAN</th>
                                        <th>DONOR</th>
                                        <th style={{ textAlign: 'center' }}>AKSI</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredBarang.map((item) => (
                                        <tr key={item.id}>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <div style={{
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '8px',
                                                        background: 'var(--primary-100)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center'
                                                    }}>
                                                        <Package size={20} color="var(--primary-600)" />
                                                    </div>
                                                    <span style={{ fontWeight: 500 }}>{item.namaBarang}</span>
                                                </div>
                                            </td>
                                            <td>{getCategoryBadge(item.kategori)}</td>
                                            <td style={{ fontWeight: 600 }}>{item.jumlah}</td>
                                            <td style={{ color: 'var(--gray-500)' }}>{item.satuan}</td>
                                            <td style={{ color: 'var(--gray-600)' }}>{item.sumberDonor || '-'}</td>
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
                                <span>Menampilkan 1 sampai {Math.min(filteredBarang.length, 10)} dari {filteredBarang.length} hasil</span>
                                <div style={{ display: 'flex', gap: '4px' }}>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--primary-600)', color: 'white', borderRadius: '6px', border: 'none' }}>1</button>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--gray-100)', borderRadius: '6px', border: 'none' }}>2</button>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--gray-100)', borderRadius: '6px', border: 'none' }}>3</button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--gray-400)' }}>
                            <Package size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                            <p>Belum ada data barang</p>
                            <Link to="/logistik/barang/tambah" className="btn btn-primary" style={{ marginTop: '16px' }}>
                                Tambah Barang Pertama
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default DaftarBarang
