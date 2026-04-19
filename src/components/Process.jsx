import './Process.css';

const steps = [
  {
    step: '01',
    title: 'Phân tích da AI',
    desc: 'Hệ thống AI phân tích ảnh chụp da của bạn, xác định loại da, vùng da vấn đề và mức độ ẩm, dầu, sắc tố.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Tư vấn chuyên gia',
    desc: 'Bác sĩ da liễu xem xét kết quả AI, đặt câu hỏi bổ sung và lập kế hoạch điều trị cá nhân hóa.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Công thức riêng',
    desc: 'Phòng lab pha chế sản phẩm theo công thức riêng cho da bạn với thành phần thực vật thuần chay, không parabens.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'Theo dõi tiến trình',
    desc: 'Ứng dụng theo dõi sự thay đổi của da hàng tuần, điều chỉnh routine và nhắc nhở đúng lúc.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <div className="process__container">
        <div className="process__header">
          <div className="section-badge">Quy trình</div>
          <h2 className="process__title" id="process-title">
            4 bước đến làn da
            <span className="gradient-text"> hoàn hảo</span>
          </h2>
          <p className="process__subtitle">
            Quy trình được thiết kế bởi đội ngũ bác sĩ và nhà khoa học,
            đảm bảo hiệu quả tối ưu cho từng loại da.
          </p>
        </div>

        <div className="process__steps" role="list">
          {steps.map((item, idx) => (
            <div className="process__step" key={item.step} role="listitem" id={`process-step-${item.step}`}>
              <div className="process__step-number" aria-label={`Bước ${item.step}`}>{item.step}</div>
              <div className="process__step-icon" aria-hidden="true">{item.icon}</div>
              <h3 className="process__step-title">{item.title}</h3>
              <p className="process__step-desc">{item.desc}</p>
              {idx < steps.length - 1 && (
                <div className="process__connector" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F9A8D4" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
