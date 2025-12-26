import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import {
    LayoutDashboard,
    Package,
    Users,
    FileText,
    Settings,
    LogOut,
    Wifi
} from 'lucide-react'

function Sidebar({ isOpen, onClose }) {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    const navItems = [
        {
            path: '/dashboard',
            label: 'Dashboard',
            icon: LayoutDashboard
        },
        {
            path: '/logistik/barang',
            label: 'Logistik',
            icon: Package,
            children: ['/logistik/barang', '/logistik/uang', '/logistik/barang/tambah', '/logistik/uang/tambah']
        },
        {
            path: '/pengungsi',
            label: 'Pengungsi',
            icon: Users,
            children: ['/pengungsi', '/pengungsi/tambah']
        },
        {
            path: '/laporan/logistik',
            label: 'Laporan',
            icon: FileText,
            children: ['/laporan/logistik', '/laporan/pengungsi']
        }
    ]

    const getInitials = (name) => {
        if (!name) return 'U'
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    }

    return (
        <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <Wifi size={20} />
                </div>
                <div>
                    <div className="sidebar-title">SITDB</div>
                </div>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => {
                                const isChildActive = item.children?.some(child =>
                                    window.location.pathname.startsWith(child)
                                )
                                return `nav-item ${isActive || isChildActive ? 'active' : ''}`
                            }}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </div>
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-user">
                    <div className="sidebar-avatar">
                        {user?.foto ? (
                            <img src={user.foto} alt={user.nama} />
                        ) : (
                            getInitials(user?.nama)
                        )}
                    </div>
                    <div className="sidebar-user-info">
                        <div className="sidebar-user-name">{user?.nama || 'User'}</div>
                        <div className="sidebar-user-role">{user?.role || 'Relawan'}</div>
                    </div>
                </div>

                <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                    <NavLink to="/pengaturan" className="nav-item" style={{ flex: 1, borderLeft: 'none' }}>
                        <Settings size={18} />
                        <span>Pengaturan</span>
                    </NavLink>
                </div>
                <button
                    onClick={handleLogout}
                    className="nav-item"
                    style={{
                        width: '100%',
                        border: 'none',
                        background: 'none',
                        cursor: 'pointer',
                        borderLeft: 'none',
                        color: 'var(--danger-500)'
                    }}
                >
                    <LogOut size={18} />
                    <span>Keluar</span>
                </button>
            </div>
        </aside>
    )
}

export default Sidebar
