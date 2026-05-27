import { useState } from 'react'

type Props = {
  onBack: () => void
}

const LOAI_NGUOI_DUNG = ['GIÁO VỤ', 'HỌC VIÊN', 'QUẢN TRỊ']

export default function ThemUserPage({ onBack }: Props) {
  const [form, setForm] = useState({
    taiKhoan: '',
    matKhau: '',
    hoTen: '',
    email: '',
    soDienThoai: '',
    loaiNguoiDung: LOAI_NGUOI_DUNG[0],
  })

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleThem = () => {
    if (!form.taiKhoan) {
      alert('Vui lòng nhập tài khoản!')
      return
    }
    alert(`Thêm người dùng: ${form.taiKhoan}`)
  }

  const handleLuu = () => {
    if (!form.taiKhoan) {
      alert('Vui lòng nhập tài khoản!')
      return
    }
    alert(`Lưu người dùng: ${form.taiKhoan}`)
  }

  return (
    <div>
      <h5 className="mb-4">Thêm người dùng</h5>

      <div className="row g-4">
        {/* Tài khoản */}
        <div className="col-md-6">
          <label className="form-label small mb-1">Tài khoản</label>
          <input
            type="text"
            className="form-control-underline"
            value={form.taiKhoan}
            onChange={e => handleChange('taiKhoan', e.target.value)}
          />
        </div>
        {/* Email */}
        <div className="col-md-6">
          <label className="form-label small mb-1">Email</label>
          <input
            type="email"
            className="form-control-underline"
            value={form.email}
            onChange={e => handleChange('email', e.target.value)}
          />
        </div>

        {/* Mật khẩu */}
        <div className="col-md-6">
          <label className="form-label small mb-1">Mật khẩu</label>
          <input
            type="password"
            className="form-control-underline"
            value={form.matKhau}
            onChange={e => handleChange('matKhau', e.target.value)}
          />
        </div>
        {/* Số điện thoại */}
        <div className="col-md-6">
          <label className="form-label small mb-1">Số điện thoại</label>
          <input
            type="tel"
            className="form-control-underline"
            value={form.soDienThoai}
            onChange={e => handleChange('soDienThoai', e.target.value)}
          />
        </div>

        {/* Họ tên */}
        <div className="col-md-6">
          <label className="form-label small mb-1">Họ tên</label>
          <input
            type="text"
            className="form-control-underline"
            value={form.hoTen}
            onChange={e => handleChange('hoTen', e.target.value)}
          />
        </div>
        {/* Loại người dùng */}
        <div className="col-md-6">
          <label className="form-label small mb-1">Loại người dùng</label>
          <select
            className="form-select form-select-sm"
            size={2}
            value={form.loaiNguoiDung}
            onChange={e => handleChange('loaiNguoiDung', e.target.value)}
            style={{ height: 'auto' }}
          >
            {LOAI_NGUOI_DUNG.map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Actions */}
      <div className="d-flex justify-content-between align-items-center mt-5">
        <button
          className="btn btn-link text-primary p-0"
          style={{ textDecoration: 'none' }}
          onClick={onBack}
        >
          &lt;&lt; trở lại
        </button>
        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-outline-secondary" onClick={handleThem}>
            Thêm
          </button>
          <button className="btn btn-sm btn-outline-secondary" onClick={handleLuu}>
            Lưu
          </button>
        </div>
      </div>
    </div>
  )
}
