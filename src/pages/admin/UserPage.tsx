import { useState } from 'react'

type User = {
  id: number
  taiKhoan: string
  matKhau: string
  hoTen: string
  email: string
  soDienThoai: string
}

type KhoaHoc = {
  id: number
  tenKhoaHoc: string
}

const danhSachNguoiDung: User[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  taiKhoan: 'truongtankhai',
  matKhau: '••••••',
  hoTen: '...',
  email: '...',
  soDienThoai: '0938489219',
}))

const ALL_KHOA_HOC = [
  'Lập trình backend',
  'Lập trình frontend',
  'Tư duy lập trình',
  'React nâng cao',
]

const ITEMS_PER_PAGE = 6
const TOTAL_PAGES = 10

type Props = {
  onThemUser: () => void
}

export default function UserPage({ onThemUser }: Props) {
  const [search, setSearch] = useState('')
  const [keyword, setKeyword] = useState('')
  const [currentPage, setCurrentPage] = useState(2)

  // Ghi danh modal
  const [showGhiDanhModal, setShowGhiDanhModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [selectedKhoaHoc, setSelectedKhoaHoc] = useState(ALL_KHOA_HOC[0])
  const [khoaHocCho, setKhoaHocCho] = useState<KhoaHoc[]>([
    { id: 1, tenKhoaHoc: 'Tư duy lập trình' },
    { id: 2, tenKhoaHoc: 'Lập trình frontend' },
  ])
  const [khoaHocDaGhi, setKhoaHocDaGhi] = useState<KhoaHoc[]>([
    { id: 1, tenKhoaHoc: 'Tư duy lập trình' },
    { id: 2, tenKhoaHoc: 'Lập trình frontend' },
  ])
  const [modalPage1, setModalPage1] = useState(2)
  const [modalPage2, setModalPage2] = useState(2)

  const filtered = danhSachNguoiDung.filter(
    (u) =>
      u.taiKhoan.toLowerCase().includes(keyword.toLowerCase()) ||
      u.hoTen.toLowerCase().includes(keyword.toLowerCase())
  )

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleSearch = () => {
    setKeyword(search)
    setCurrentPage(1)
  }

  const renderPagination = (current: number, total: number, setter: (n: number) => void) => (
    <nav className="mt-2">
      <ul className="pagination pagination-sm mb-0 justify-content-center flex-wrap">
        <li className={`page-item ${current === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => setter(Math.max(current - 1, 1))}>← prev</button>
        </li>
        {Array.from({ length: total }, (_, i) => i + 1).map(p => (
          <li key={p} className={`page-item ${p === current ? 'active' : ''}`}>
            <button className="page-link" onClick={() => setter(p)}>{p}</button>
          </li>
        ))}
        <li className={`page-item ${current === total ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => setter(Math.min(current + 1, total))}>next →</button>
        </li>
      </ul>
    </nav>
  )

  const openGhiDanh = (user: User) => {
    setSelectedUser(user)
    setShowGhiDanhModal(true)
    setKhoaHocCho([
      { id: 1, tenKhoaHoc: 'Tư duy lập trình' },
      { id: 2, tenKhoaHoc: 'Lập trình frontend' },
    ])
    setKhoaHocDaGhi([
      { id: 1, tenKhoaHoc: 'Tư duy lập trình' },
      { id: 2, tenKhoaHoc: 'Lập trình frontend' },
    ])
  }

  const handleGhiDanh = () => {
    const exists = khoaHocCho.find(k => k.tenKhoaHoc === selectedKhoaHoc)
    if (!exists) {
      setKhoaHocCho(prev => [...prev, { id: Date.now(), tenKhoaHoc: selectedKhoaHoc }])
    }
  }

  const handleXacThuc = (id: number) => {
    const kh = khoaHocCho.find(k => k.id === id)
    if (kh) {
      setKhoaHocCho(prev => prev.filter(k => k.id !== id))
      setKhoaHocDaGhi(prev => [...prev, kh])
    }
  }

  const handleHuyCho = (id: number) => {
    setKhoaHocCho(prev => prev.filter(k => k.id !== id))
  }

  const handleHuyDaGhi = (id: number) => {
    setKhoaHocDaGhi(prev => prev.filter(k => k.id !== id))
  }

  return (
    <>
      {/* Tiêu đề */}
      <h5
        className="text-primary mb-3"
        style={{ cursor: 'pointer', textDecoration: 'underline' }}
        onClick={onThemUser}
      >
        Thêm người dùng
      </h5>

      {/* Tìm kiếm */}
      <div className="input-group mb-3" style={{ maxWidth: 600 }}>
        <input
          type="text"
          className="form-control form-control-sm"
          placeholder="Nhập vào tài khoản hoặc họ tên người dùng"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button className="btn btn-secondary btn-sm" onClick={handleSearch}>
          Tìm
        </button>
      </div>

      {/* Bảng danh sách */}
      <div className="table-responsive">
        <table className="table table-bordered table-striped table-hover align-middle" style={{ fontSize: '0.875rem' }}>
          <thead className="table-light">
            <tr>
              <th style={{ width: 40 }}>STT</th>
              <th>Tài khoản</th>
              <th>Mật khẩu</th>
              <th>Họ tên</th>
              <th>Email</th>
              <th>Số điện thoại</th>
              <th style={{ width: 150 }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((user, index) => (
              <tr key={user.id}>
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{user.taiKhoan}</td>
                <td className="text-muted">{user.matKhau}</td>
                <td>{user.hoTen}</td>
                <td>{user.email}</td>
                <td className="text-danger fw-semibold">{user.soDienThoai}</td>
                <td>
                  <div className="d-flex gap-1">
                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() => openGhiDanh(user)}
                    >
                      Ghi danh
                    </button>
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => alert(`Sửa: ${user.taiKhoan}`)}
                    >
                      Sửa
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => {
                        if (window.confirm(`Xóa tài khoản "${user.taiKhoan}"?`)) {
                          alert(`Đã xóa: ${user.taiKhoan}`)
                        }
                      }}
                    >
                      X
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Dòng ... */}
      <div className="text-muted ms-1" style={{ fontSize: '0.85rem' }}>...</div>

      {/* Phân trang */}
      {renderPagination(currentPage, Math.max(totalPages, TOTAL_PAGES), setCurrentPage)}

      {/* Modal Ghi Danh */}
      {showGhiDanhModal && (
        <div
          className="modal show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowGhiDanhModal(false) }}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"
            style={{ maxWidth: 700 }}
          >
            <div className="modal-content">
              <div className="modal-header py-2 bg-light">
                <h6 className="modal-title fw-bold">
                  Ghi danh - {selectedUser?.taiKhoan}
                </h6>
                <button className="btn-close" onClick={() => setShowGhiDanhModal(false)} />
              </div>
              <div className="modal-body">

                {/* Chọn khóa học */}
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Chọn khóa học</label>
                  <div className="d-flex gap-2">
                    <select
                      className="form-select form-select-sm"
                      value={selectedKhoaHoc}
                      onChange={e => setSelectedKhoaHoc(e.target.value)}
                    >
                      {ALL_KHOA_HOC.map(kh => (
                        <option key={kh}>{kh}</option>
                      ))}
                    </select>
                    <button
                      className="btn btn-sm btn-primary text-nowrap"
                      onClick={handleGhiDanh}
                    >
                      Ghi danh
                    </button>
                  </div>
                </div>

                {/* Khóa học chờ xác thực */}
                <div className="mb-3">
                  <p className="fw-semibold mb-1 small">
                    Khóa học chờ xác thực{' '}
                    <span className="text-muted fw-normal">(Nếu không có thì khối hiển thị)</span>
                  </p>
                  <table className="table table-bordered table-sm mb-1" style={{ fontSize: '0.8rem' }}>
                    <thead className="table-light">
                      <tr>
                        <th style={{ width: 40 }}>STT</th>
                        <th>Tên khóa học</th>
                        <th>Chờ xác nhận</th>
                      </tr>
                    </thead>
                    <tbody>
                      {khoaHocCho.length === 0 ? (
                        <tr>
                          <td colSpan={3} className="text-center text-muted py-2">Không có dữ liệu</td>
                        </tr>
                      ) : khoaHocCho.map((kh, idx) => (
                        <tr key={kh.id}>
                          <td>{idx + 1}</td>
                          <td>{kh.tenKhoaHoc}</td>
                          <td>
                            <div className="d-flex gap-1">
                              <button
                                className="btn btn-sm btn-outline-secondary"
                                style={{ fontSize: '0.75rem', padding: '2px 10px' }}
                                onClick={() => handleXacThuc(kh.id)}
                              >
                                Xác thực
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                style={{ fontSize: '0.75rem', padding: '2px 10px' }}
                                onClick={() => handleHuyCho(kh.id)}
                              >
                                Hủy
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {khoaHocCho.length > 0 && (
                        <tr>
                          <td colSpan={3} className="text-muted" style={{ fontSize: '0.75rem' }}>...</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  {renderPagination(modalPage1, TOTAL_PAGES, setModalPage1)}
                </div>

                {/* Khóa học đã ghi danh */}
                <div>
                  <p className="fw-semibold mb-1 small">
                    Khóa học đã ghi danh{' '}
                    <span className="text-muted fw-normal">(Nếu không có thì khối hiển thị)</span>
                  </p>
                  <table className="table table-bordered table-sm mb-1" style={{ fontSize: '0.8rem' }}>
                    <thead className="table-light">
                      <tr>
                        <th style={{ width: 40 }}>STT</th>
                        <th>Tên khóa học</th>
                        <th>Chờ xác nhận</th>
                      </tr>
                    </thead>
                    <tbody>
                      {khoaHocDaGhi.length === 0 ? (
                        <tr>
                          <td colSpan={3} className="text-center text-muted py-2">Không có dữ liệu</td>
                        </tr>
                      ) : khoaHocDaGhi.map((kh, idx) => (
                        <tr key={kh.id}>
                          <td>{idx + 1}</td>
                          <td>{kh.tenKhoaHoc}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              style={{ fontSize: '0.75rem', padding: '2px 10px' }}
                              onClick={() => handleHuyDaGhi(kh.id)}
                            >
                              Hủy
                            </button>
                          </td>
                        </tr>
                      ))}
                      {khoaHocDaGhi.length > 0 && (
                        <tr>
                          <td colSpan={3} className="text-muted" style={{ fontSize: '0.75rem' }}>...</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  {renderPagination(modalPage2, TOTAL_PAGES, setModalPage2)}
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
