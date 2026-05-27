import { useState, useRef } from 'react'

type Props = {
  onBack: () => void
}

const DANH_MUC = ['Lập trình FrontEnd', 'Lập trình backend', 'Tư duy lập trình', 'React nâng cao']
const NGUOI_TAO_LIST = ['TRƯƠNG TẤN KHẢI', 'NGUYỄN VĂN A', 'TRẦN THỊ B']

export default function ThemKhoaHocPage({ onBack }: Props) {
  const [form, setForm] = useState({
    maKhoaHoc: '',
    tenKhoaHoc: '',
    danhMuc: DANH_MUC[0],
    ngayTao: '',
    moTa: 'Nhập mô tả khóa học...',
    danhGia: '',
    luotXem: '',
    nguoiTao: NGUOI_TAO_LIST[0],
    hinhAnh: '',
  })
  const [bold, setBold] = useState(false)
  const [italic, setItalic] = useState(false)
  const [underline, setUnderline] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setImagePreview(url)
      handleChange('hinhAnh', file.name)
    }
  }

  const handleSubmit = (type: 'them' | 'luu') => {
    alert(`${type === 'them' ? 'Thêm' : 'Lưu'} khóa học: ${form.tenKhoaHoc || form.maKhoaHoc}`)
  }

  return (
    <div>
      <h5 className="mb-4">Thêm khóa học</h5>

      <div className="row g-3 mb-3">
        {/* Mã khóa học */}
        <div className="col-md-6">
          <label className="form-label small fw-semibold mb-1">Mã khóa học</label>
          <input
            type="text"
            className="form-control-underline"
            value={form.maKhoaHoc}
            onChange={e => handleChange('maKhoaHoc', e.target.value)}
          />
        </div>
        {/* Đánh giá */}
        <div className="col-md-6">
          <label className="form-label small fw-semibold mb-1">Đánh giá</label>
          <input
            type="text"
            className="form-control-underline"
            value={form.danhGia}
            onChange={e => handleChange('danhGia', e.target.value)}
          />
        </div>

        {/* Tên khóa học */}
        <div className="col-md-6">
          <label className="form-label small fw-semibold mb-1">Tên khóa học</label>
          <input
            type="text"
            className="form-control-underline"
            value={form.tenKhoaHoc}
            onChange={e => handleChange('tenKhoaHoc', e.target.value)}
          />
        </div>
        {/* Lượt xem */}
        <div className="col-md-6">
          <label className="form-label small fw-semibold mb-1">Lượt xem</label>
          <input
            type="text"
            className="form-control-underline"
            value={form.luotXem}
            onChange={e => handleChange('luotXem', e.target.value)}
          />
        </div>

        {/* Danh mục */}
        <div className="col-md-6">
          <label className="form-label small fw-semibold mb-1">Danh mục hóa học</label>
          <select
            className="form-select form-select-sm"
            size={2}
            value={form.danhMuc}
            onChange={e => handleChange('danhMuc', e.target.value)}
            style={{ height: 'auto' }}
          >
            {DANH_MUC.map(dm => (
              <option key={dm} value={dm}>{dm}</option>
            ))}
          </select>
        </div>
        {/* Người tạo */}
        <div className="col-md-6">
          <label className="form-label small fw-semibold mb-1">Người tạo</label>
          <select
            className="form-select form-select-sm"
            value={form.nguoiTao}
            onChange={e => handleChange('nguoiTao', e.target.value)}
          >
            {NGUOI_TAO_LIST.map(nt => (
              <option key={nt} value={nt}>{nt}</option>
            ))}
          </select>
        </div>

        {/* Ngày tạo */}
        <div className="col-md-6">
          <label className="form-label small fw-semibold mb-1">Ngày tạo</label>
          <input
            type="date"
            className="form-control-underline"
            value={form.ngayTao}
            placeholder="dd/MM/yyyy"
            onChange={e => handleChange('ngayTao', e.target.value)}
          />
        </div>
        {/* Hình ảnh */}
        <div className="col-md-6">
          <label className="form-label small fw-semibold mb-1">Hình ảnh</label>
          <div className="d-flex align-items-center gap-2">
            <input
              type="text"
              className="form-control-underline flex-grow-1"
              value={form.hinhAnh}
              placeholder="Đường dẫn hình ảnh"
              onChange={e => handleChange('hinhAnh', e.target.value)}
              style={{ flexGrow: 1 }}
            />
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              Upload
            </button>
            <input
              ref={fileInputRef}
              type="file"
              className="d-none"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
          {imagePreview && (
            <img
              src={imagePreview}
              alt="preview"
              className="mt-2"
              style={{ width: 80, height: 60, objectFit: 'cover', border: '1px solid #dee2e6' }}
            />
          )}
        </div>
      </div>

      {/* Mô tả - CKEditor mock */}
      <div className="mb-4">
        <label className="form-label small fw-semibold mb-1">Mô tả</label>
        <div className="editor-toolbar">
          <button
            className={bold ? 'btn btn-sm btn-secondary' : ''}
            style={{ fontWeight: 'bold' }}
            onClick={() => setBold(!bold)}
          >
            B
          </button>
          <button
            className={italic ? 'btn btn-sm btn-secondary' : ''}
            style={{ fontStyle: 'italic' }}
            onClick={() => setItalic(!italic)}
          >
            I
          </button>
          <button
            className={underline ? 'btn btn-sm btn-secondary' : ''}
            style={{ textDecoration: 'underline' }}
            onClick={() => setUnderline(!underline)}
          >
            A
          </button>
          <span style={{ fontSize: '0.8rem', color: '#888', marginLeft: 4 }}>□</span>
        </div>
        <div className="editor-body">
          <textarea
            className="w-100 border-0 outline-none"
            style={{
              minHeight: 140,
              resize: 'vertical',
              fontWeight: bold ? 'bold' : 'normal',
              fontStyle: italic ? 'italic' : 'normal',
              textDecoration: underline ? 'underline' : 'none',
              outline: 'none',
              border: 'none',
              width: '100%',
              fontSize: '0.875rem',
              color: '#444',
              fontFamily: 'inherit',
            }}
            value={form.moTa}
            onChange={e => handleChange('moTa', e.target.value)}
          />
          {/* Image placeholder in editor */}
          <div
            className="d-flex align-items-start gap-2 mt-2"
            style={{ borderTop: '1px dashed #ccc', paddingTop: 8 }}
          >
            <div
              style={{
                width: 80,
                height: 60,
                border: '2px solid #ccc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#aaa',
                fontSize: 28,
                flexShrink: 0,
              }}
            >
              ⊠
            </div>
            <p
              style={{
                fontSize: '0.75rem',
                color: '#666',
                lineHeight: 1.5,
                margin: 0,
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
          </div>
        </div>
      </div>

      {/* Footer actions */}
      <div className="d-flex justify-content-between align-items-center">
        <button
          className="btn btn-link text-primary p-0"
          style={{ textDecoration: 'none' }}
          onClick={onBack}
        >
          &lt;&lt; trở lại
        </button>
        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-outline-secondary" onClick={() => handleSubmit('them')}>
            Thêm
          </button>
          <button className="btn btn-sm btn-outline-secondary" onClick={() => handleSubmit('luu')}>
            Lưu
          </button>
        </div>
      </div>
    </div>
  )
}
