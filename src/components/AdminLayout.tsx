import React, { useState } from 'react'

type PageKey = 'khoahoc' | 'user' | 'themkhoahoc' | 'themuser'

type Props = {
  children: React.ReactNode
  onNavigate: (page: PageKey) => void
}

const AdminLayout = ({ children, onNavigate }: Props) => {
  const [showDropdown, setShowDropdown] = useState(false)

  return (
    <div className="layout-wrapper">
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark px-3 py-2" style={{ minHeight: 52 }}>
        <div className="d-flex align-items-center gap-2">
          <span className="navbar-brand-custom mb-0">
            <span style={{ fontSize: 20 }}>📦</span>
            <strong>Dashboard</strong>
            <span className="ms-2" style={{ fontSize: 18, cursor: 'pointer', color: '#adb5bd' }}>≡</span>
          </span>
        </div>
        <div className="d-flex align-items-center gap-2 position-relative">
          <span className="text-white" style={{ fontSize: '0.9rem' }}>Chào !, Khải</span>
          <span className="avatar-circle"></span>
          <div className="position-relative">
            <button
              className="btn btn-secondary btn-sm dropdown-toggle"
              onClick={() => setShowDropdown(!showDropdown)}
              style={{ fontSize: '0.75rem', padding: '3px 10px' }}
            >
            </button>
            {showDropdown && (
              <>
                <div
                  className="position-fixed top-0 start-0 w-100 h-100"
                  style={{ zIndex: 999 }}
                  onClick={() => setShowDropdown(false)}
                />
                <div
                  className="dropdown-menu dropdown-menu-end show"
                  style={{ right: 0, left: 'auto', minWidth: 185, zIndex: 1000, position: 'absolute' }}
                >
                  <button
                    className="dropdown-item"
                    style={{ fontSize: '0.875rem' }}
                    onClick={() => { setShowDropdown(false) }}
                  >
                    &gt; Cập nhật thông tin
                  </button>
                  <button
                    className="dropdown-item text-danger"
                    style={{ fontSize: '0.875rem' }}
                    onClick={() => { setShowDropdown(false) }}
                  >
                    &gt; Đăng xuất
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Body */}
      <div className="layout-body">
        {/* Sidebar */}
        <div className="layout-sidebar">
          <ul className="list-unstyled mb-0">
            <li className="mb-2">
              <button
                className="btn btn-link p-0 sidebar-link"
                onClick={() => onNavigate('khoahoc')}
              >
                Quản lý khóa học
              </button>
            </li>
            <li>
              <button
                className="btn btn-link p-0 sidebar-link"
                onClick={() => onNavigate('user')}
              >
                Quản lý người dùng
              </button>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="layout-content">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
