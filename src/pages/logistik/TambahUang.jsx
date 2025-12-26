import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { uangService } from '../../data/store'
import { Save, ArrowDownCircle, ArrowUpCircle, User, Upload } from 'lucide-react'

function TambahUang() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        jenis: 'masuk',
        jumlah: '',
        tanggal: new Date().toISOString().split('T')[0],
        sumberTujuan: '',
        keterangan: '',
        bukti: null
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            await uangService.add(formData)
            navigate('/logistik/uang')
        } catch (err) {
            alert(err.message || 'Gagal menyimpan data')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Pendataan Donasi/Uang</h1>
                <p className="page-subtitle">
                    Catat pemasukan atau pengeluaran dana bantuan logistik dan operasional.
                </p>
            </div>

            <div className="card">
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        {/* Jenis Transaksi */}
                        <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 600 }}>Jenis Transaksi</label>
                            <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
                                <label
                                    className={`card ${formData.jenis === 'masuk' ? 'active' : ''}`}
                                    style={{
                                        flex: 1,
                                        cursor: 'pointer',
                                        padding: '16px',
                                        border: formData.jenis === 'masuk' ? '2px solid var(--primary-500)' : '1px solid var(--gray-200)',
                                        background: formData.jenis === 'masuk' ? 'var(--primary-50)' : 'white'
                                    }}
                                >
                                    <input
                                        type="radio"
                                        name="jenis"
                                        value="masuk"
                                        checked={formData.jenis === 'masuk'}
                                        onChange={handleChange}
                                        style={{ display: 'none' }}
                                    />
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <ArrowDownCircle size={24} color="var(--success-500)" />
                                        <div>
                                            <div style={{ fontWeight: 600, color: 'var(--gray-800)' }}>Donasi Masuk</div>
                                            <div style={{ fontSize: '14px', color: 'var(--gray-500)' }}>Pemasukan dana dari donatur</div>
                                        </div>
                                    </div>
                                </label>

                                <label
                                    className={`card ${formData.jenis === 'keluar' ? 'active' : ''}`}
                                    style={{
                                        flex: 1,
                                        cursor: 'pointer',
                                        padding: '16px',
                                        border: formData.jenis === 'keluar' ? '2px solid var(--primary-500)' : '1px solid var(--gray-200)',
                                        background: formData.jenis === 'keluar' ? 'var(--primary-50)' : 'white'
                                    }}
                                >
                                    <input
                                        type="radio"
                                        name="jenis"
                                        value="keluar"
                                        checked={formData.jenis === 'keluar'}
                                        onChange={handleChange}
                                        style={{ display: 'none' }}
                                    />
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <ArrowUpCircle size={24} color="var(--danger-500)" />
                                        <div>
                                            <div style={{ fontWeight: 600, color: 'var(--gray-800)' }}>Pengeluaran</div>
                                            <div style={{ fontSize: '14px', color: 'var(--gray-500)' }}>Belanja logistik atau operasional</div>
                                        </div>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Jumlah & Tanggal */}
                        <div className="form-row" style={{ marginTop: '24px' }}>
                            <div className="form-group">
                                <label className="form-label">Jumlah Uang</label>
                                <div className="form-input-icon">
                                    <span className="icon-left" style={{ fontWeight: 600 }}>Rp</span>
                                    <input
                                        type="number"
                                        name="jumlah"
                                        className="form-input"
                                        placeholder="0"
                                        min="1"
                                        value={formData.jumlah}
                                        onChange={handleChange}
                                        required
                                        style={{ paddingLeft: '44px' }}
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Tanggal Transaksi</label>
                                <input
                                    type="date"
                                    name="tanggal"
                                    className="form-input"
                                    value={formData.tanggal}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Sumber/Tujuan */}
                        <div className="form-group">
                            <label className="form-label">Sumber / Tujuan</label>
                            <div className="form-input-icon">
                                <User size={18} className="icon-left" />
                                <input
                                    type="text"
                                    name="sumberTujuan"
                                    className="form-input"
                                    placeholder="Nama donatur atau tujuan pengeluaran"
                                    value={formData.sumberTujuan}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Keterangan */}
                        <div className="form-group">
                            <label className="form-label">Keterangan (Opsional)</label>
                            <textarea
                                name="keterangan"
                                className="form-input"
                                placeholder="Tambahkan detail atau catatan khusus..."
                                rows={3}
                                value={formData.keterangan}
                                onChange={handleChange}
                                style={{ resize: 'vertical' }}
                            />
                        </div>

                        {/* Upload Bukti */}
                        <div className="form-group">
                            <label className="form-label">Bukti Transfer</label>
                            <div style={{
                                border: '2px dashed var(--gray-200)',
                                borderRadius: '12px',
                                padding: '40px',
                                textAlign: 'center',
                                cursor: 'pointer',
                                background: 'var(--gray-50)'
                            }}>
                                <Upload size={32} color="var(--primary-500)" style={{ marginBottom: '8px' }} />
                                <div style={{ fontWeight: 500, color: 'var(--gray-700)' }}>Klik untuk upload bukti</div>
                                <div style={{ fontSize: '14px', color: 'var(--gray-400)' }}>JPG, PNG, atau PDF (Max 5MB)</div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            gap: '12px',
                            marginTop: '32px',
                            paddingTop: '24px',
                            borderTop: '1px solid var(--gray-100)'
                        }}>
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={() => navigate(-1)}
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                <Save size={18} />
                                {loading ? 'Menyimpan...' : 'Simpan Data'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default TambahUang
