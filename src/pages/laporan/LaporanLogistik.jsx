import { useState, useRef, useEffect } from 'react'
import { useReactToPrint } from 'react-to-print'
import { barangService, uangService, formatCurrency, formatDate, KATEGORI_BARANG } from '../../data/store'
import { Printer, FileDown, Package, Wallet, Edit2, Save, X } from 'lucide-react'

// LocalStorage key for report settings
const REPORT_SETTINGS_KEY = 'sitdb_report_settings'

function LaporanLogistik() {
    const printRef = useRef()
    const [barang] = useState(barangService.getAll())
    const [uangStats] = useState(uangService.getStats())
    const [isEditing, setIsEditing] = useState(false)

    // Report Settings State
    const [settings, setSettings] = useState({
        poskoName: 'Posko Utama Balai Kota',
        poskoAddress: 'Jl. Merdeka No. 1, Jakarta Pusat',
        koordinatorName: 'Koordinator Posko',
        koordinatorTitle: 'Kepala Divisi Logistik',
        signerName: '',
        signerNIP: '',
        city: 'Jakarta'
    })

    // Load settings from localStorage
    useEffect(() => {
        const saved = localStorage.getItem(REPORT_SETTINGS_KEY)
        if (saved) {
            setSettings(JSON.parse(saved))
        }
    }, [])

    // Save settings
    const handleSaveSettings = () => {
        localStorage.setItem(REPORT_SETTINGS_KEY, JSON.stringify(settings))
        setIsEditing(false)
    }

    const handlePrint = useReactToPrint({
        content: () => printRef.current,
        documentTitle: 'Laporan Logistik SITDB'
    })

    // Calculate stock by category
    const stockByKategori = KATEGORI_BARANG.map(kategori => {
        const items = barang.filter(b => b.kategori === kategori)
        const totalMasuk = items.reduce((sum, item) => sum + parseInt(item.jumlah || 0), 0)
        return {
            kategori,
            masuk: totalMasuk,
            keluar: 0,
            stok: totalMasuk
        }
    }).filter(item => item.masuk > 0)

    const today = new Date()
    const periodeStart = new Date(today.getFullYear(), today.getMonth(), 1)

    return (
        <div>
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 className="page-title">Laporan Logistik</h1>
                    <p className="page-subtitle">Ringkasan stok barang dan dana bantuan.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    {!isEditing ? (
                        <button className="btn btn-outline" onClick={() => setIsEditing(true)}>
                            <Edit2 size={18} />
                            Edit Info
                        </button>
                    ) : (
                        <>
                            <button className="btn btn-outline" onClick={() => setIsEditing(false)}>
                                <X size={18} />
                                Batal
                            </button>
                            <button className="btn btn-success" onClick={handleSaveSettings} style={{ background: 'var(--success-600)', color: 'white' }}>
                                <Save size={18} />
                                Simpan
                            </button>
                        </>
                    )}
                    <button className="btn btn-outline" onClick={handlePrint}>
                        <Printer size={18} />
                        Print
                    </button>
                    <button className="btn btn-primary">
                        <FileDown size={18} />
                        Export PDF
                    </button>
                </div>
            </div>

            {/* Edit Form */}
            {isEditing && (
                <div className="card" style={{ marginBottom: '24px' }}>
                    <div className="card-body" style={{ padding: '24px' }}>
                        <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: 600 }}>Edit Informasi Laporan</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Nama Posko</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={settings.poskoName}
                                    onChange={(e) => setSettings({ ...settings, poskoName: e.target.value })}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Alamat Posko</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={settings.poskoAddress}
                                    onChange={(e) => setSettings({ ...settings, poskoAddress: e.target.value })}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Nama Koordinator</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={settings.koordinatorName}
                                    onChange={(e) => setSettings({ ...settings, koordinatorName: e.target.value })}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Jabatan Koordinator</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={settings.koordinatorTitle}
                                    onChange={(e) => setSettings({ ...settings, koordinatorTitle: e.target.value })}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Nama Penandatangan</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Nama lengkap"
                                    value={settings.signerName}
                                    onChange={(e) => setSettings({ ...settings, signerName: e.target.value })}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">NIP</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="NIP penandatangan"
                                    value={settings.signerNIP}
                                    onChange={(e) => setSettings({ ...settings, signerNIP: e.target.value })}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Kota</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={settings.city}
                                    onChange={(e) => setSettings({ ...settings, city: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Print Layout */}
            <div className="card">
                <div ref={printRef} className="print-layout">
                    {/* Header */}
                    <div className="print-header">
                        <div>
                            <h1 className="print-title">LAPORAN LOGISTIK</h1>
                            <div className="print-subtitle">LAPORAN RESMI</div>
                        </div>
                        <div className="print-meta">
                            <div className="print-meta-label">📅 Periode Laporan</div>
                            <div className="print-meta-value">
                                {formatDate(periodeStart)} - {formatDate(today)}
                            </div>
                        </div>
                    </div>

                    {/* Info Cards */}
                    <div className="print-info-grid">
                        <div className="print-info-card">
                            <div className="print-info-label">POSKO BENCANA</div>
                            <div className="print-info-value">{settings.poskoName}</div>
                            <div className="print-info-sub">{settings.poskoAddress}</div>
                        </div>
                        <div className="print-info-card">
                            <div className="print-info-label">PENANGGUNG JAWAB</div>
                            <div className="print-info-value">{settings.koordinatorName}</div>
                            <div className="print-info-sub">{settings.koordinatorTitle}</div>
                        </div>
                    </div>

                    {/* Stock Table */}
                    <div className="print-section">
                        <h3 className="print-section-title">
                            <Package size={18} />
                            RINGKASAN STOK BARANG
                        </h3>
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>KATEGORI</th>
                                    <th style={{ textAlign: 'right' }}>MASUK</th>
                                    <th style={{ textAlign: 'right' }}>KELUAR</th>
                                    <th style={{ textAlign: 'right' }}>STOK AKHIR</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stockByKategori.length > 0 ? (
                                    stockByKategori.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.kategori}</td>
                                            <td style={{ textAlign: 'right' }}>{item.masuk}</td>
                                            <td style={{ textAlign: 'right' }}>{item.keluar}</td>
                                            <td style={{ textAlign: 'right' }}>
                                                <span className={item.stok < 100 ? 'stock-warning' : 'stock-ok'}>
                                                    {item.stok}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} style={{ textAlign: 'center', padding: '24px', color: 'var(--gray-400)' }}>
                                            Belum ada data barang
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Dana Summary */}
                    <div className="print-section">
                        <h3 className="print-section-title">
                            <Wallet size={18} />
                            RINGKASAN DANA
                        </h3>
                        <div className="dana-cards">
                            <div className="dana-card">
                                <div className="dana-card-label">TOTAL DONASI</div>
                                <div className="dana-card-value">
                                    Rp<br />{uangStats.totalMasuk.toLocaleString('id-ID')}
                                </div>
                                <div className="badge badge-success" style={{ marginTop: '8px' }}>
                                    📈 Donasi diterima
                                </div>
                            </div>
                            <div className="dana-card">
                                <div className="dana-card-label">TOTAL TERPAKAI</div>
                                <div className="dana-card-value">
                                    Rp<br />{uangStats.totalKeluar.toLocaleString('id-ID')}
                                </div>
                                <div className="badge badge-warning" style={{ marginTop: '8px' }}>
                                    ⚠️ {Math.round((uangStats.totalKeluar / (uangStats.totalMasuk || 1)) * 100)}% Anggaran
                                </div>
                            </div>
                            <div className="dana-card">
                                <div className="dana-card-label">SISA DANA</div>
                                <div className="dana-card-value success">
                                    Rp<br />{uangStats.saldo.toLocaleString('id-ID')}
                                </div>
                                <div className="badge badge-success" style={{ marginTop: '8px' }}>
                                    💰 Dana Tersedia
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Signature */}
                    <div className="print-signature">
                        <p>{settings.city}, {formatDate(today)}</p>
                        <p style={{ color: 'var(--gray-500)' }}>Mengetahui, Kepala Posko</p>
                        <div className="print-signature-line"></div>
                        <div className="print-signature-name">{settings.signerName || '________________'}</div>
                        <div className="print-signature-title">NIP. {settings.signerNIP || '________________'}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LaporanLogistik
