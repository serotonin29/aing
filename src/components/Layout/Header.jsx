import { useLocation, Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Bell, Plus } from 'lucide-react'

function Header() {
    const location = useLocation()
    const { user } = useAuth()

    const getBreadcrumb = () => {
        const path = location.pathname
        const segments = path.split('/').filter(Boolean)

        const labels = {
            dashboard: 'Dashboard',
            logistik: 'Logistik',
            barang: 'Barang',
            uang: 'Donasi/Uang',
            tambah: 'Input Data',
            pengungsi: 'Pengungsi',
            laporan: 'Laporan'
        }

        return segments.map((segment, index) => ({
            label: labels[segment] || segment,
            path: '/' + segments.slice(0, index + 1).join('/')
        }))
    }

    const breadcrumbs = getBreadcrumb()

    return (
        <header className="header">
            <nav className="header-breadcrumb">
                <Link to="/" style={{ color: 'var(--gray-500)' }}>Home</Link>
                {breadcrumbs.map((crumb, index) => (
                    <span key={crumb.path}>
                        <span style={{ margin: '0 8px', color: 'var(--gray-400)' }}>/</span>
                        {index === breadcrumbs.length - 1 ? (
                            <span>{crumb.label}</span>
                        ) : (
                            <Link to={crumb.path} style={{ color: 'var(--gray-500)' }}>{crumb.label}</Link>
                        )}
                    </span>
                ))}
            </nav>

            <div className="header-actions">
                <div className="header-notification">
                    <Bell size={20} color="var(--gray-500)" />
                    <span className="notification-badge"></span>
                </div>
            </div>
        </header>
    )
}

export default Header
