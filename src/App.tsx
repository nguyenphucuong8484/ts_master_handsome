import { useState } from 'react'
import AdminLayout from './components/AdminLayout'
import KhoaHocPage from './pages/admin/KhoaHocPage'
import ThemKhoaHocPage from './pages/admin/ThemKhoaHocPage'
import UserPage from './pages/admin/UserPage'
import ThemUserPage from './pages/admin/ThemUserPage'

type PageKey = 'khoahoc' | 'user' | 'themkhoahoc' | 'themuser'

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>('khoahoc')

  const handleNavigate = (page: PageKey) => {
    setCurrentPage(page)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'khoahoc':
        return (
          <KhoaHocPage
            onThemKhoaHoc={() => handleNavigate('themkhoahoc')}
          />
        )
      case 'themkhoahoc':
        return (
          <ThemKhoaHocPage
            onBack={() => handleNavigate('khoahoc')}
          />
        )
      case 'user':
        return (
          <UserPage
            onThemUser={() => handleNavigate('themuser')}
          />
        )
      case 'themuser':
        return (
          <ThemUserPage
            onBack={() => handleNavigate('user')}
          />
        )
      default:
        return null
    }
  }

  return (
    <AdminLayout onNavigate={handleNavigate}>
      {renderPage()}
    </AdminLayout>
  )
}
