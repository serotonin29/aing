import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { pengungsiService, MDS_CODES } from '../../data/store'
import { Save, User, AlertCircle, Info, CheckCircle } from 'lucide-react'

function TambahPengungsi() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        patientName: '',
        age: '',
        sexCode: 'M',
        healthEventCode: '',
        procedureOutcomeCode: '',
        contextCode: ''
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            await pengungsiService.add(formData)
            navigate('/pengungsi')
        } catch (err) {
            alert(err.message || 'Gagal menyimpan data')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Formulir Input Data Pasien (MDS)</h1>
                <p className="page-subtitle">
                    Masukkan data pengungsi sesuai format WHO Emergency Medical Team Minimum Data Set.
                </p>
            </div>

            <div className="card">
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        {/* Data Pasien */}
                        <h3 style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '24px',
                            fontSize: '16px',
                            fontWeight: 600
                        }}>
                            <User size={20} />
                            Data Pasien
                        </h3>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">
                                    Nama Lengkap Pasien <span className="required">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="patientName"
                                    className="form-input"
                                    placeholder="Contoh: Budi Santoso"
                                    value={formData.patientName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">
                                    Umur (Tahun) <span className="required">*</span>
                                </label>
                                <input
                                    type="number"
                                    name="age"
                                    className="form-input"
                                    placeholder="0"
                                    min="0"
                                    max="120"
                                    value={formData.age}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Jenis Kelamin */}
                        <div className="form-group">
                            <label className="form-label">
                                Jenis Kelamin <span className="required">*</span>
                            </label>
                            <div style={{ display: 'flex', gap: '24px', marginTop: '8px' }}>
                                <label className="form-check">
                                    <input
                                        type="radio"
                                        name="sexCode"
                                        value="M"
                                        checked={formData.sexCode === 'M'}
                                        onChange={handleChange}
                                    />
                                    <span className="form-check-label">Laki-laki (Male)</span>
                                </label>
                                <label className="form-check">
                                    <input
                                        type="radio"
                                        name="sexCode"
                                        value="F"
                                        checked={formData.sexCode === 'F'}
                                        onChange={handleChange}
                                    />
                                    <span className="form-check-label">Perempuan (Female)</span>
                                </label>
                            </div>
                        </div>

                        {/* Health Event & Context Codes */}
                        <div className="form-row" style={{ marginTop: '32px' }}>
                            <div className="form-group">
                                <h3 style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    marginBottom: '16px',
                                    fontSize: '16px',
                                    fontWeight: 600,
                                    color: 'var(--danger-500)'
                                }}>
                                    <AlertCircle size={20} />
                                    Kode Kejadian (Health Event)
                                </h3>
                                <label className="form-label">Pilih Kategori Kejadian</label>
                                <select
                                    name="healthEventCode"
                                    className="form-select"
                                    value={formData.healthEventCode}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">--Pilih Kode Kejadian--</option>
                                    {Object.entries(MDS_CODES.healthEvent).map(([code, label]) => (
                                        <option key={code} value={code}>{code} - {label}</option>
                                    ))}
                                </select>
                                <p className="form-hint">Pilih kode kejadian kesehatan utama pasien.</p>
                            </div>

                            <div className="form-group">
                                <h3 style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    marginBottom: '16px',
                                    fontSize: '16px',
                                    fontWeight: 600,
                                    color: 'var(--primary-500)'
                                }}>
                                    <Info size={20} />
                                    Kode Konteks (Context)
                                </h3>
                                <label className="form-label">Pilih Konteks Pasien</label>
                                <select
                                    name="contextCode"
                                    className="form-select"
                                    value={formData.contextCode}
                                    onChange={handleChange}
                                >
                                    <option value="">--Pilih Kode Konteks--</option>
                                    {Object.entries(MDS_CODES.context).map(([code, label]) => (
                                        <option key={code} value={code}>{code} - {label}</option>
                                    ))}
                                </select>
                                <p className="form-hint">Pilih konteks kerentanan yang sesuai jika ada.</p>
                            </div>
                        </div>

                        {/* Procedure Outcome */}
                        <div style={{ marginTop: '24px' }}>
                            <h3 style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                marginBottom: '16px',
                                fontSize: '16px',
                                fontWeight: 600,
                                color: 'var(--success-600)'
                            }}>
                                <CheckCircle size={20} />
                                Hasil Prosedur (Outcome)
                            </h3>
                            <div className="form-group">
                                <label className="form-label">Status Akhir Pasien</label>
                                <select
                                    name="procedureOutcomeCode"
                                    className="form-select"
                                    value={formData.procedureOutcomeCode}
                                    onChange={handleChange}
                                    required
                                    style={{ maxWidth: '400px' }}
                                >
                                    <option value="">--Pilih Hasil Prosedur--</option>
                                    {Object.entries(MDS_CODES.procedureOutcome).map(([code, label]) => (
                                        <option key={code} value={code}>{code} - {label}</option>
                                    ))}
                                </select>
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

            {/* Footer */}
            <div style={{
                textAlign: 'center',
                marginTop: '24px',
                fontSize: '14px',
                color: 'var(--gray-500)'
            }}>
                WHO Emergency Medical Team Minimum Data Set v1.0 © 2024
            </div>
        </div>
    )
}

export default TambahPengungsi
