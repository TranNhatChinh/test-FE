import './Footer.css';

const footerLinks = {
  'Nghiên cứu': ['Thành phần', 'Công thức', 'Lâm sàng', 'Blog khoa học'],
  'Dịch vụ': ['Phân tích da', 'Tư vấn online', 'Routine cá nhân', 'Theo dõi tiến trình'],
  'Công ty': ['Về SkinLab', 'Đội ngũ', 'Tuyển dụng', 'Liên hệ'],
};

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#hero" className="footer__logo" aria-label="SkinLab">
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <circle cx="14" cy="14" r="13" stroke="#EC4899" strokeWidth="2"/>
                <circle cx="14" cy="14" r="7" fill="#EC4899" opacity="0.3"/>
                <circle cx="14" cy="14" r="3" fill="#EC4899"/>
              </svg>
              <span>Skin<span>Lab</span></span>
            </a>
            <p className="footer__tagline">
              Khoa học chăm sóc da được cá nhân hóa<br />
              dành cho làn da Việt Nam.
            </p>
            <div className="footer__socials" role="list" aria-label="Mạng xã hội">
              {[
                { label: 'Facebook', path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
                { label: 'Instagram', path: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 6.5h11a2 2 0 012 2v11a2 2 0 01-2 2h-11a2 2 0 01-2-2v-11a2 2 0 012-2z' },
                { label: 'YouTube', path: 'M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z' },
              ].map((s) => (
                <a key={s.label} href="#" className="footer__social" role="listitem" aria-label={s.label}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <nav className="footer__links" aria-label="Footer navigation">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group} className="footer__link-group">
                <h3 className="footer__link-title">{group}</h3>
                <ul role="list">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="footer__link">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} SkinLab. Đã đăng ký bản quyền.
          </p>
          <div className="footer__legal" role="list">
            {['Chính sách bảo mật', 'Điều khoản sử dụng', 'Cookie'].map((item) => (
              <a key={item} href="#" className="footer__legal-link" role="listitem">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
