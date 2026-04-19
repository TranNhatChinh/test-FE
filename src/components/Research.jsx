import './Research.css';

const researches = [
  {
    id: 'retinol',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    tag: 'Chứng nhận lâm sàng',
    title: 'Retinol & Vitamin A',
    desc: 'Nghiên cứu chuyên sâu về cơ chế tái tạo tế bào da, giảm nếp nhăn và tăng sản sinh collagen với độ an toàn cao.',
    results: ['Giảm 43% nếp nhăn', 'Tăng collagen 28%', 'An toàn pH 5.5'],
    color: '#EC4899',
  },
  {
    id: 'niacinamide',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    tag: 'Nghiên cứu nổi bật',
    title: 'Niacinamide Complex',
    desc: 'Công thức kết hợp Niacinamide 10% với Zinc PCA giúp kiểm soát dầu nhờn, thu nhỏ lỗ chân lông và đều màu da hiệu quả.',
    results: ['Giảm 67% dầu nhờn', 'Thu nhỏ lỗ chân lông', 'Đều màu sau 4 tuần'],
    color: '#8B5CF6',
  },
  {
    id: 'hyaluronic',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    tag: 'Được yêu thích nhất',
    title: 'Hyaluronic Acid Matrix',
    desc: 'Hệ thống phân tử Hyaluronic Acid đa tầng (low, mid, high molecular weight) thẩm thấu sâu, dưỡng ẩm 72 giờ liên tục.',
    results: ['Dưỡng ẩm 72 giờ', 'Giảm khô ráp 89%', 'Phù hợp mọi loại da'],
    color: '#F9A8D4',
  },
];

export default function Research() {
  return (
    <section id="research" className="research" aria-labelledby="research-title">
      <div className="research__container">
        <div className="research__header">
          <div className="section-badge">Nghiên cứu &amp; Khoa học</div>
          <h2 className="research__title" id="research-title">
            Thành phần được nghiên cứu<br />
            <span className="gradient-text">chuyên sâu</span>
          </h2>
          <p className="research__subtitle">
            Mỗi công thức tại SkinLab đều trải qua quy trình nghiên cứu nghiêm ngặt với sự tham gia
            của các chuyên gia da liễu và nhà hóa học mỹ phẩm hàng đầu.
          </p>
        </div>

        <div className="research__grid" role="list">
          {researches.map((item) => (
            <article
              key={item.id}
              className="research__card"
              role="listitem"
              style={{ '--card-accent': item.color }}
              id={`research-card-${item.id}`}
            >
              <div className="research__card-icon" aria-hidden="true">
                {item.icon}
              </div>
              <div className="research__card-tag">{item.tag}</div>
              <h3 className="research__card-title">{item.title}</h3>
              <p className="research__card-desc">{item.desc}</p>
              <ul className="research__results" role="list">
                {item.results.map((r) => (
                  <li key={r} className="research__result-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {r}
                  </li>
                ))}
              </ul>
              <div className="research__card-footer">
                <a href="#contact" className="research__learn-more" aria-label={`Tìm hiểu thêm về ${item.title}`}>
                  Tìm hiểu thêm
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
