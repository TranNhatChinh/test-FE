import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-label="Hero section">
      {/* Decorative blobs */}
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />
      <div className="hero__blob hero__blob--3" aria-hidden="true" />

      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            Nghiên cứu khoa học &amp; Chứng nhận lâm sàng
          </div>

          <h1 className="hero__title">
            Khoa học chăm sóc da<br />
            <span className="hero__title-gradient">được cá nhân hóa</span>
          </h1>

          <p className="hero__subtitle">
            SkinLab kết hợp công nghệ phân tích da tiên tiến với nghiên cứu thành phần mỹ phẩm
            để mang đến giải pháp chăm sóc da tối ưu — được kiểm chứng bởi các chuyên gia da liễu hàng đầu.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary" id="hero-cta-primary">
              Phân tích da miễn phí
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#research" className="btn btn--ghost" id="hero-cta-secondary">
              Xem nghiên cứu
            </a>
          </div>

          <div className="hero__stats" role="list">
            <div className="hero__stat" role="listitem">
              <span className="hero__stat-number">500+</span>
              <span className="hero__stat-label">Thành phần nghiên cứu</span>
            </div>
            <div className="hero__stat-divider" aria-hidden="true" />
            <div className="hero__stat" role="listitem">
              <span className="hero__stat-number">50K+</span>
              <span className="hero__stat-label">Khách hàng tin tưởng</span>
            </div>
            <div className="hero__stat-divider" aria-hidden="true" />
            <div className="hero__stat" role="listitem">
              <span className="hero__stat-number">98%</span>
              <span className="hero__stat-label">Tỷ lệ hài lòng</span>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__card hero__card--main">
            <div className="hero__card-header">
              <div className="hero__avatar" />
              <div>
                <div className="hero__card-name">Phân tích da của bạn</div>
                <div className="hero__card-sub">AI Skin Analysis</div>
              </div>
              <div className="hero__card-badge">Live</div>
            </div>
            <div className="hero__skin-map">
              <div className="hero__skin-zone hero__skin-zone--t" title="T-Zone">
                <span>T-Zone</span>
                <div className="hero__skin-bar"><div className="hero__skin-fill" style={{width:'75%', background:'#EC4899'}} /></div>
              </div>
              <div className="hero__skin-zone hero__skin-zone--cheek" title="Vùng má">
                <span>Vùng má</span>
                <div className="hero__skin-bar"><div className="hero__skin-fill" style={{width:'45%', background:'#8B5CF6'}} /></div>
              </div>
              <div className="hero__skin-zone hero__skin-zone--chin" title="Cằm">
                <span>Cằm</span>
                <div className="hero__skin-bar"><div className="hero__skin-fill" style={{width:'60%', background:'#F9A8D4'}} /></div>
              </div>
            </div>
            <div className="hero__card-result">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Da hỗn hợp · Cần dưỡng ẩm vùng má
            </div>
          </div>

          <div className="hero__card hero__card--float hero__card--ingredient">
            <div className="hero__ingredient-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="2" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <div>
              <div className="hero__ingredient-name">Niacinamide 10%</div>
              <div className="hero__ingredient-desc">Làm đều màu da &amp; thu nhỏ lỗ chân lông</div>
            </div>
          </div>

          <div className="hero__card hero__card--float hero__card--cert">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0112 0v2"/>
            </svg>
            <div>
              <div className="hero__cert-name">Dr. Nguyễn Lan Anh</div>
              <div className="hero__cert-title">Chuyên gia Da liễu · 15 năm</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
