import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { barangService, KATEGORI_BARANG, SATUAN_BARANG } from '../../data/store'
import { Package, Save, X } from 'lucide-react'

function TambahBarang() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        namaBarang: '',
        kategori: '',
        sumberDonor: '',
        jumlah: '',
        satuan: '',
        tanggal: new Date().toISOString().split('T')[0]
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            await barangService.add(formData)
            navigate('/logistik/barang')
        } catch (err) {
            alert(err.message || 'Gagal menyimpan data')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Pendataan Logistik Barang</h1>
                <p className="page-subtitle">
                    Formulir input data bantuan logistik masuk untuk pencatatan inventaris.
                </p>
            </div>

            <div className="card">
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <h3 style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '24px',
                            fontSize: '16px',
                            fontWeight: 600
                        }}>
                            <Package size={20} />
                            Informasi Barang
                        </h3>

                        {/* Nama Barang */}
                        <div className="form-group">
                            <label className="form-label">
                                Nama Barang <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                name="namaBarang"
                                className="form-input"
                                placeholder="Contoh: Beras, Selimut, Obat Paracetamol"
                                value={formData.namaBarang}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Kategori & Sumber */}
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">
                                    Kategori <span className="required">*</span>
                                </label>
                                <select
                                    name="kategori"
                                    className="form-select"
                                    value={formData.kategori}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Pilih Kategori</option>
                                    {KATEGORI_BARANG.map(kat => (
                                        <option key={kat} value={kat}>{kat}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Sumber / Donor</label>
                                <input
                                    type="text"
                                    name="sumberDonor"
                                    className="form-input"
                                    placeholder="Nama Instansi atau Perorangan"
                                    value={formData.sumberDonor}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <h3 style={{
                            marginTop: '32px',
                            marginBottom: '24px',
                            fontSize: '16px',
                            fontWeight: 600
                        }}>
                            Detail Kuantitas & Waktu
                        </h3>

                        {/* Jumlah, Satuan, Tanggal */}
                        <div className="form-row-3">
                            <div className="form-group">
                                <label className="form-label">
                                    Jumlah <span className="required">*</span>
                                </label>
                                <input
                                    type="number"
                                    name="jumlah"
                                    className="form-input"
                                    placeholder="0"
                                    min="1"
                                    value={formData.jumlah}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">
                                    Satuan <span className="required">*</span>
                                </label>
                                <select
                                    name="satuan"
                                    className="form-select"
                                    value={formData.satuan}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Pilih Satuan</option>
                                    {SATUAN_BARANG.map(sat => (
                                        <option key={sat} value={sat}>{sat}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Tanggal Diterima</label>
                                <input
                                    type="date"
                                    name="tanggal"
                                    className="form-input"
                                    value={formData.tanggal}
                                    onChange={handleChange}
                                />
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

export default TambahBarang
