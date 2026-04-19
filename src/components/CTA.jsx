import './CTA.css';

export default function CTA() {
  return (
    <section id="contact" className="cta" aria-labelledby="cta-title">
      <div className="cta__blob cta__blob--1" aria-hidden="true" />
      <div className="cta__blob cta__blob--2" aria-hidden="true" />

      <div className="cta__container">
        <div className="cta__content">
          <div className="section-badge">Bắt đầu hành trình</div>
          <h2 className="cta__title" id="cta-title">
            Phân tích da miễn phí<br />
            <span className="gradient-text">trong 60 giây</span>
          </h2>
          <p className="cta__subtitle">
            Chỉ cần chụp ảnh selfie và trả lời 5 câu hỏi ngắn — AI của chúng tôi
            sẽ xác định loại da và đề xuất routine phù hợp ngay lập tức.
          </p>

          <form className="cta__form" onSubmit={(e) => e.preventDefault()} noValidate>
            <div className="cta__form-group">
              <label htmlFor="cta-name" className="cta__label">Họ và tên</label>
              <input
                type="text"
                id="cta-name"
                className="cta__input"
                placeholder="Nguyễn Thị Lan"
                autoComplete="name"
              />
            </div>
            <div className="cta__form-group">
              <label htmlFor="cta-email" className="cta__label">Email</label>
              <input
                type="email"
                id="cta-email"
                className="cta__input"
                placeholder="lan@gmail.com"
                autoComplete="email"
              />
            </div>
            <div className="cta__form-group">
              <label htmlFor="cta-skin" className="cta__label">Loại da hiện tại</label>
              <select id="cta-skin" className="cta__input cta__select">
                <option value="">-- Chọn loại da --</option>
                <option value="oily">Da dầu</option>
                <option value="dry">Da khô</option>
                <option value="combo">Da hỗn hợp</option>
                <option value="sensitive">Da nhạy cảm</option>
                <option value="normal">Da thường</option>
              </select>
            </div>
            <button type="submit" className="cta__submit" id="cta-submit-btn">
              Nhận phân tích miễn phí
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </form>

          <p className="cta__note">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Thông tin của bạn được bảo mật tuyệt đối · Không spam
          </p>
        </div>

        <div className="cta__features" aria-label="Lợi ích khi đăng ký">
          {[
            {
              icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              ),
              title: 'Phân tích AI chuyên sâu',
              desc: 'Nhận báo cáo chi tiết về 12 chỉ số da khác nhau',
            },
            {
              icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              ),
              title: 'Tư vấn bác sĩ 1:1',
              desc: 'Gặp trực tiếp chuyên gia da liễu trong 30 phút',
            },
            {
              icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 8v13m0-13V6a4 4 0 00-4-4H5.45a.5.5 0 00-.5.5v.5m6.5-1v1m6.5-.5v.5a.5.5 0 01-.5.5H16a4 4 0 00-4 4v1m0 0H8" />
                </svg>
              ),
              title: 'Mẫu sản phẩm',
              desc: 'Nhận 3 mẫu thử phù hợp với loại da miễn phí',
            },
            {
              icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              ),
              title: 'Theo dõi tiến trình',
              desc: 'Dashboard cá nhân hóa theo dõi da mỗi tuần',
            },
          ].map((f) => (
            <div className="cta__feature" key={f.title}>
              <div className="cta__feature-icon" aria-hidden="true">{f.icon}</div>
              <div>
                <div className="cta__feature-title">{f.title}</div>
                <div className="cta__feature-desc">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
