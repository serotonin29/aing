import { useState, useRef } from 'react'
import { useReactToPrint } from 'react-to-print'
import { pengungsiService, formatDate, MDS_CODES } from '../../data/store'
import { Printer, FileDown, Users } from 'lucide-react'

function LaporanPengungsi() {
    const printRef = useRef()
    const [pengungsi] = useState(pengungsiService.getAll())
    const [stats] = useState(pengungsiService.getStats())

    const handlePrint = useReactToPrint({
        content: () => printRef.current,
        documentTitle: 'Laporan Pengungsi SITDB'
    })

    const today = new Date()

    return (
        <div>
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 className="page-title">Laporan Pengungsi</h1>
                    <p className="page-subtitle">Data pengungsi dengan format WHO MDS.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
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

            {/* Print Layout */}
            <div className="card">
                <div ref={printRef} className="print-layout">
                    {/* Header */}
                    <div className="print-header">
                        <div>
                            <h1 className="print-title">LAPORAN DATA PENGUNGSI</h1>
                            <div className="print-subtitle">WHO EMERGENCY MEDICAL TEAM - MDS</div>
                        </div>
                        <div className="print-meta">
                            <div className="print-meta-label">📅 Tanggal Laporan</div>
                            <div className="print-meta-value">{formatDate(today)}</div>
                        </div>
                    </div>

                    {/* Summary Stats */}
                    <div className="stat-cards" style={{ marginBottom: '24px' }}>
                        <div className="stat-card">
                            <div className="stat-icon blue">
                                <Users size={24} />
                            </div>
                            <div className="stat-content">
                                <div className="stat-label">Total Pengungsi</div>
                                <div className="stat-value">{stats.total} <span>Jiwa</span></div>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-content">
                                <div className="stat-label">Laki-laki</div>
                                <div className="stat-value">{stats.bySex?.M || 0} <span>Jiwa</span></div>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-content">
                                <div className="stat-label">Perempuan</div>
                                <div className="stat-value">{stats.bySex?.F || 0} <span>Jiwa</span></div>
                            </div>
                        </div>
                    </div>

                    {/* Data Table */}
                    <div className="print-section">
                        <h3 className="print-section-title">
                            <Users size={18} />
                            DAFTAR PENGUNGSI
                        </h3>
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>NO</th>
                                    <th>NAMA</th>
                                    <th>UMUR</th>
                                    <th>L/P</th>
                                    <th>HEALTH EVENT</th>
                                    <th>OUTCOME</th>
                                    <th>CONTEXT</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pengungsi.length > 0 ? (
                                    pengungsi.map((item, index) => (
                                        <tr key={item.id}>
                                            <td>{index + 1}</td>
                                            <td style={{ fontWeight: 500 }}>{item.patientName}</td>
                                            <td>{item.age}</td>
                                            <td>{item.sexCode}</td>
                                            <td>{item.healthEventCode}</td>
                                            <td>{item.procedureOutcomeCode}</td>
                                            <td>{item.contextCode || '-'}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} style={{ textAlign: 'center', padding: '24px', color: 'var(--gray-400)' }}>
                                            Belum ada data pengungsi
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Signature */}
                    <div className="print-signature">
                        <p>Jakarta, {formatDate(today)}</p>
                        <p style={{ color: 'var(--gray-500)' }}>Mengetahui, Kepala Posko</p>
                        <div className="print-signature-line"></div>
                        <div className="print-signature-name">________________</div>
                        <div className="print-signature-title">NIP. ________________</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LaporanPengungsi
