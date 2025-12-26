import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { pengungsiService, formatDate, MDS_CODES } from '../../data/store'
import { Plus, Search, Users, Trash2, Edit, Filter, Download } from 'lucide-react'

function DaftarPengungsi() {
    const [pengungsi, setPengungsi] = useState([])
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        try {
            const data = await pengungsiService.getAll()
            setPengungsi(data)
        } catch (error) {
            console.error('Error loading pengungsi:', error)
        }
    }

    const handleDelete = async (id) => {
        if (window.confirm('Yakin ingin menghapus data ini?')) {
            try {
                await pengungsiService.delete(id)
                loadData()
            } catch (error) {
                alert(error.message || 'Gagal menghapus data')
            }
        }
    }

    const filteredPengungsi = pengungsi.filter(item =>
        item.patientName?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Get outcome badge style
    const getOutcomeBadge = (code) => {
        const styles = {
            AMB: { bg: '#DCFCE7', color: '#16A34A', label: 'Recovered' },
            ADM: { bg: '#FEF3C7', color: '#D97706', label: 'Under Treatment' },
            REF: { bg: '#DBEAFE', color: '#2563EB', label: 'Referred' },
            DOA: { bg: '#FEE2E2', color: '#DC2626', label: 'DOA' },
            DEC: { bg: '#FEE2E2', color: '#DC2626', label: 'Deceased' }
        }
        const style = styles[code] || { bg: '#F3F4F6', color: '#6B7280', label: code }
        return (
            <span style={{
                background: style.bg,
                color: style.color,
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 500
            }}>
                {style.label}
            </span>
        )
    }

    // Get sex badge
    const getSexBadge = (code) => {
        return (
            <span style={{
                background: code === 'M' ? '#DBEAFE' : '#FCE7F3',
                color: code === 'M' ? '#2563EB' : '#DB2777',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 600
            }}>
                {code}
            </span>
        )
    }

    return (
        <div>
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 className="page-title">Data Pengungsi - WHO MDS</h1>
                    <p className="page-subtitle">Manage refugee data and health records according to WHO Minimum Data Standards.</p>
                </div>
                <Link to="/pengungsi/tambah" className="btn btn-primary">
                    <Plus size={18} />
                    Tambah Pengungsi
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
                            placeholder="Cari nama pengungsi..."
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
                    {filteredPengungsi.length > 0 ? (
                        <>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>NAMA</th>
                                        <th>UMUR</th>
                                        <th>L/P</th>
                                        <th>HEALTH EVENT</th>
                                        <th>OUTCOME</th>
                                        <th>CONTEXT</th>
                                        <th style={{ textAlign: 'center' }}>AKSI</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredPengungsi.map((item) => (
                                        <tr key={item.id}>
                                            <td style={{ fontWeight: 500 }}>{item.patientName}</td>
                                            <td style={{ color: 'var(--gray-600)' }}>{item.age}</td>
                                            <td>{getSexBadge(item.sexCode)}</td>
                                            <td style={{ color: 'var(--gray-600)' }}>
                                                {MDS_CODES.healthEvent[item.healthEventCode] || item.healthEventCode}
                                            </td>
                                            <td>{getOutcomeBadge(item.procedureOutcomeCode)}</td>
                                            <td style={{ color: 'var(--gray-500)' }}>
                                                {item.contextCode ? (MDS_CODES.context[item.contextCode] || item.contextCode) : '-'}
                                            </td>
                                            <td style={{ textAlign: 'center' }}>
                                                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                                    <button
                                                        className="btn btn-icon"
                                                        title="Edit"
                                                        style={{
                                                            background: 'var(--gray-100)',
                                                            border: 'none',
                                                            width: '32px',
                                                            height: '32px',
                                                            borderRadius: '6px',
                                                            cursor: 'pointer'
                                                        }}
                                                    >
                                                        <Edit size={16} color="var(--gray-500)" />
                                                    </button>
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
                                                </div>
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
                                <span>Showing 1 to {Math.min(filteredPengungsi.length, 5)} of {filteredPengungsi.length} Entries</span>
                                <div style={{ display: 'flex', gap: '4px' }}>
                                    <button className="btn" style={{ padding: '6px 10px', background: 'var(--gray-100)', borderRadius: '6px', border: 'none' }}>←</button>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--primary-600)', color: 'white', borderRadius: '6px', border: 'none' }}>1</button>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--gray-100)', borderRadius: '6px', border: 'none' }}>2</button>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--gray-100)', borderRadius: '6px', border: 'none' }}>3</button>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--gray-100)', borderRadius: '6px', border: 'none' }}>...</button>
                                    <button className="btn" style={{ padding: '6px 12px', background: 'var(--gray-100)', borderRadius: '6px', border: 'none' }}>10</button>
                                    <button className="btn" style={{ padding: '6px 10px', background: 'var(--gray-100)', borderRadius: '6px', border: 'none' }}>→</button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--gray-400)' }}>
                            <Users size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                            <p>Belum ada data pengungsi</p>
                            <Link to="/pengungsi/tambah" className="btn btn-primary" style={{ marginTop: '16px' }}>
                                Input Data Pertama
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default DaftarPengungsi
