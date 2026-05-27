import { useState } from 'react'

type KhoaHoc = {
  id: number
  maKhoaHoc: string
  tenKhoaHoc: string
  hinhAnh: string
  luotXem: number
  nguoiTao: string
}

type HocVien = {
  id: number
  taiKhoan: string
  hoTen: string
}

const MOCK_KHOA_HOC: KhoaHoc[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  maKhoaHoc: i % 2 === 0 ? 'LTFE' : 'LTBE',
  tenKhoaHoc: i % 2 === 0 ? 'Lập trình Frontend' : 'Lập trình Backend',
  hinhAnh: '...',
  luotXem: 100 + i * 10,
  nguoiTao: 'Khải',
}))

const MOCK_HOC_VIEN_CHO: HocVien[] = [
  { id: 1, taiKhoan: 'khaicybersoft', hoTen: '...' },
  { id: 2, taiKhoan: 'khaifrontend16', hoTen: '...' },
]

const MOCK_HOC_VIEN_DA_GHI: HocVien[] = [
  { id: 1, taiKhoan: 'khaicybersoft', hoTen: '...' },
  { id: 2, taiKhoan: 'khaifrontend16', hoTen: '...' },
]

const ITEMS_PER_PAGE = 6
const TOTAL_PAGES = 10

type Props = {
  onThemKhoaHoc: () => void
}

export default function KhoaHocPage({ onThemKhoaHoc }: Props) {
  const [search, setSearch] = useState('')
  const [keyword, setKeyword] = useState('')
  const [currentPage, setCurrentPage] = useState(2)
  const [showGhiDanhModal, setShowGhiDanhModal] = useState(false)
  const [_selectedKhoaHocId, setSelectedKhoaHocId] = useState<number | null>(null)
  const [searchUser, setSearchUser] = useState('')
  const [hocVienCho, setHocVienCho] = useState<HocVien[]>(MOCK_HOC_VIEN_CHO)
  const [hocVienDaGhi, setHocVienDaGhi] = useState<HocVien[]>(MOCK_HOC_VIEN_DA_GHI)
  const [modalPage1, setModalPage1] = useState(2)
  const [modalPage2, setModalPage2] = useState(2)

  const filtered = MOCK_KHOA_HOC.filter(
    (k) =>
      k.maKhoaHoc.toLowerCase().includes(keyword.toLowerCase()) ||
      k.tenKhoaHoc.toLowerCase().includes(keyword.toLowerCase())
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

  const openGhiDanh = (id: number) => {
    setSelectedKhoaHocId(id)
    setShowGhiDanhModal(true)
    setHocVienCho(MOCK_HOC_VIEN_CHO)
    setHocVienDaGhi(MOCK_HOC_VIEN_DA_GHI)
  }

  const handleXacThuc = (id: number) => {
    const hv = hocVienCho.find(h => h.id === id)
    if (hv) {
      setHocVienCho(prev => prev.filter(h => h.id !== id))
      setHocVienDaGhi(prev => [...prev, hv])
    }
  }

  const handleHuyCho = (id: number) => {
    setHocVienCho(prev => prev.filter(h => h.id !== id))
  }

  const handleHuyDaGhi = (id: number) => {
    setHocVienDaGhi(prev => prev.filter(h => h.id !== id))
  }

  return (
    <>
      {/* Tiêu đề */}
      <h5
        className="text-primary mb-3"
        style={{ cursor: 'pointer', textDecoration: 'underline' }}
        onClick={onThemKhoaHoc}
      >
        Thêm khóa học
      </h5>

      {/* Tìm kiếm */}
      <div className="input-group mb-3" style={{ maxWidth: 600 }}>
        <input
          type="text"
          className="form-control form-control-sm"
          placeholder="Nhập vào tài khoản hoặc họ tên khóa học"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button className="btn btn-secondary btn-sm" onClick={handleSearch}>
          Tìm
        </button>
      </div>

      {/* Bảng */}
      <div className="table-responsive">
        <table className="table table-bordered table-striped table-hover align-middle" style={{ fontSize: '0.875rem' }}>
          <thead className="table-light">
            <tr>
              <th style={{ width: 40 }}>STT</th>
              <th>MaKhoaHoc</th>
              <th>TenKhoaHoc</th>
              <th>HinhAnh</th>
              <th>LuotXem</th>
              <th>NguoiTao</th>
              <th style={{ width: 150 }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length > 0 ? (
              paginated.map((kh, index) => (
                <tr key={kh.id}>
                  <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                  <td>{kh.maKhoaHoc}</td>
                  <td>{kh.tenKhoaHoc}</td>
                  <td className="text-muted">...</td>
                  <td className="text-muted">...</td>
                  <td>{kh.nguoiTao}</td>
                  <td>
                    <div className="d-flex gap-1">
                      <button
                        className="btn btn-sm btn-outline-success"
                        onClick={() => openGhiDanh(kh.id)}
                      >
                        Ghi danh
                      </button>
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => alert(`Sửa khóa học: ${kh.maKhoaHoc}`)}
                      >
                        Sửa
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => {
                          if (window.confirm(`Xóa khóa học "${kh.tenKhoaHoc}"?`)) {
                            alert('Đã xóa!')
                          }
                        }}
                      >
                        X
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <>
                {Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    <td>&nbsp;</td>
                    <td className="text-muted">...</td>
                    <td className="text-muted">...</td>
                    <td className="text-muted">...</td>
                    <td className="text-muted">...</td>
                    <td className="text-muted">...</td>
                    <td></td>
                  </tr>
                ))}
              </>
            )}
          </tbody>
        </table>
      </div>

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
                <h6 className="modal-title fw-bold">Ghi danh tận dụng tối đa không gian thiết kế font hợp lý</h6>
                <button className="btn-close" onClick={() => setShowGhiDanhModal(false)} />
              </div>
              <div className="modal-body">

                {/* Chọn người dùng */}
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Chọn người dùng</label>
                  <div className="d-flex gap-2 align-items-center">
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Tên người dùng (Có thể search)"
                      value={searchUser}
                      onChange={e => setSearchUser(e.target.value)}
                    />
                    <button className="btn btn-sm btn-secondary text-nowrap">
                      Ghi danh
                    </button>
                  </div>
                </div>

                {/* Học viên chờ xác thực */}
                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <p className="fw-semibold mb-0 small">
                      Học viên chờ xác thực{' '}
                      <span className="text-muted fw-normal">(Nếu không có thì khối hiển thị)</span>
                    </p>
                    <div>
                      <input
                        type="text"
                        className="form-control form-control-sm d-inline-block"
                        placeholder="Nhập tên hv hoặc sđt"
                        style={{ width: 200 }}
                      />
                    </div>
                  </div>
                  <table className="table table-bordered table-sm mb-1" style={{ fontSize: '0.8rem' }}>
                    <thead className="table-light">
                      <tr>
                        <th style={{ width: 40 }}>STT</th>
                        <th>Tài khoản</th>
                        <th>Họ tên</th>
                        <th>Chờ xác nhận</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hocVienCho.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="text-center text-muted py-2">Không có dữ liệu</td>
                        </tr>
                      ) : hocVienCho.map((hv, idx) => (
                        <tr key={hv.id}>
                          <td>{idx + 1}</td>
                          <td>{hv.taiKhoan}</td>
                          <td>{hv.hoTen}</td>
                          <td>
                            <div className="d-flex gap-1">
                              <button
                                className="btn btn-sm btn-outline-secondary"
                                style={{ fontSize: '0.75rem', padding: '2px 8px' }}
                                onClick={() => handleXacThuc(hv.id)}
                              >
                                Xác thực
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                style={{ fontSize: '0.75rem', padding: '2px 8px' }}
                                onClick={() => handleHuyCho(hv.id)}
                              >
                                Hủy
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {hocVienCho.length > 0 && (
                        <tr>
                          <td colSpan={4} className="text-muted" style={{ fontSize: '0.75rem' }}>...</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  {renderPagination(modalPage1, TOTAL_PAGES, setModalPage1)}
                </div>

                {/* Học viên đã tham gia khóa học */}
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <p className="fw-semibold mb-0 small">
                      Học viên đã tham gia khóa học{' '}
                      <span className="text-muted fw-normal">(Nếu không có thì khối hiển thị)</span>
                    </p>
                    <div>
                      <input
                        type="text"
                        className="form-control form-control-sm d-inline-block"
                        placeholder="Nhập tên hv hoặc sđt"
                        style={{ width: 200 }}
                      />
                    </div>
                  </div>
                  <table className="table table-bordered table-sm mb-1" style={{ fontSize: '0.8rem' }}>
                    <thead className="table-light">
                      <tr>
                        <th style={{ width: 40 }}>STT</th>
                        <th>Tài khoản</th>
                        <th>Họ tên</th>
                        <th>Chờ xác nhận</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hocVienDaGhi.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="text-center text-muted py-2">Không có dữ liệu</td>
                        </tr>
                      ) : hocVienDaGhi.map((hv, idx) => (
                        <tr key={hv.id}>
                          <td>{idx + 1}</td>
                          <td>{hv.taiKhoan}</td>
                          <td>{hv.hoTen}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              style={{ fontSize: '0.75rem', padding: '2px 8px' }}
                              onClick={() => handleHuyDaGhi(hv.id)}
                            >
                              Hủy
                            </button>
                          </td>
                        </tr>
                      ))}
                      {hocVienDaGhi.length > 0 && (
                        <tr>
                          <td colSpan={4} className="text-muted" style={{ fontSize: '0.75rem' }}>...</td>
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
