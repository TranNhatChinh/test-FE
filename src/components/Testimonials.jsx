import './Testimonials.css';

const testimonials = [
  {
    id: 'testimonial-mai',
    name: 'Nguyễn Thị Mai',
    role: 'Giảng viên Đại học',
    initials: 'NM',
    rating: 5,
    quote: 'Sau 6 tuần dùng routine được SkinLab lên cho da hỗn hợp của mình, vùng T-Zone không còn bóng dầu nữa. Thực sự khác biệt hoàn toàn so với các sản phẩm trước đây.',
    result: 'Da ổn định sau 6 tuần',
    color: '#EC4899',
  },
  {
    id: 'testimonial-lan',
    name: 'Trần Lan Anh',
    role: 'Content Creator',
    initials: 'LA',
    rating: 5,
    quote: 'Mình bị da nhạy cảm và đã thử rất nhiều sản phẩm nhưng đều bị dị ứng. SkinLab phân tích và lựa chọn thành phần hypoallergenic phù hợp, da mình giờ khỏe và sáng hơn nhiều.',
    result: 'Không còn kích ứng da',
    color: '#8B5CF6',
  },
  {
    id: 'testimonial-hoa',
    name: 'Phạm Thanh Hoa',
    role: 'Bác sĩ nội khoa',
    initials: 'TH',
    rating: 5,
    quote: 'Là bác sĩ, mình rất coi trọng bằng chứng khoa học. SkinLab cung cấp đầy đủ nghiên cứu lâm sàng và thành phần rõ ràng — đây là điều hiếm thấy trong ngành mỹ phẩm Việt Nam.',
    result: 'Tin tưởng về mặt khoa học',
    color: '#F9A8D4',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testimonials-title">
      <div className="testimonials__container">
        <div className="testimonials__header">
          <div className="section-badge">Khách hàng nói gì</div>
          <h2 className="testimonials__title" id="testimonials-title">
            Hàng nghìn khách hàng<br />
            <span className="gradient-text">đã thay đổi làn da</span>
          </h2>
        </div>

        <div className="testimonials__grid" role="list">
          {testimonials.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="testimonial__card"
              role="listitem"
              style={{ '--card-accent': item.color }}
            >
              <div className="testimonial__quote-icon" aria-hidden="true">
                <svg width="28" height="20" viewBox="0 0 28 20" fill="currentColor">
                  <path d="M0 20V12.667C0 5.556 4.444 1.333 13.333 0l1.334 2.667C10.222 3.556 7.889 5.556 7.111 9.333H12V20H0zm16 0V12.667C16 5.556 20.444 1.333 29.333 0l1.334 2.667c-4.445.889-6.778 2.889-7.556 6.666H28V20H16z" opacity="0.15" />
                </svg>
              </div>
              <div className="testimonial__stars" aria-label={`${item.rating} sao`}>
                {Array.from({ length: item.rating }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="testimonial__quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="testimonial__result">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {item.result}
              </div>
              <div className="testimonial__author">
                <div className="testimonial__avatar" aria-hidden="true" style={{ background: `linear-gradient(135deg, ${item.color}, #8B5CF6)` }}>
                  {item.initials}
                </div>
                <div>
                  <div className="testimonial__name">{item.name}</div>
                  <div className="testimonial__role">{item.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Social proof bar */}
        <div className="proof-bar" role="complementary" aria-label="Số liệu thống kê">
          <div className="proof-bar__item">
            <span className="proof-bar__number">50,000+</span>
            <span className="proof-bar__label">Khách hàng hài lòng</span>
          </div>
          <div className="proof-bar__divider" aria-hidden="true" />
          <div className="proof-bar__item">
            <span className="proof-bar__number">4.9/5</span>
            <span className="proof-bar__label">Đánh giá trung bình</span>
          </div>
          <div className="proof-bar__divider" aria-hidden="true" />
          <div className="proof-bar__item">
            <span className="proof-bar__number">92%</span>
            <span className="proof-bar__label">Thấy kết quả trong 4 tuần</span>
          </div>
          <div className="proof-bar__divider" aria-hidden="true" />
          <div className="proof-bar__item">
            <span className="proof-bar__number">15+</span>
            <span className="proof-bar__label">Chuyên gia da liễu</span>
          </div>
        </div>
      </div>
    </section>
  );
}
