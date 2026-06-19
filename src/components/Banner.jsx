import { useState, useRef } from 'react';

export default function Banner() {
  const [visible, setVisible] = useState(true);
  const [collapsing, setCollapsing] = useState(false);
  const bannerRef = useRef(null);

  const handleClose = () => setCollapsing(true);

  const handleTransitionEnd = (e) => {
    if (e.target === bannerRef.current) {
      setVisible(false);
    }
  };

  if (!visible) return null;

  return (
    <div
      ref={bannerRef}
      className={`c-banner${collapsing ? ' collapse' : ''}`}
      onTransitionEnd={handleTransitionEnd}
    >
      <h3 className="c-banner__title" style={{ color: '#637381', fontWeight: 'normal' }}>
        بوابة الدفع عبر باي بال متاحة
      </h3>
      <p className="text-sm">
        يمكنك الآن استخدام باي بال كبوابة دفع في متجرك لاستقبال المدفوعات من العملاء حول العالم.
      </p>
      <a
        href="#"
        className="c-btn c-btn--ghost"
        style={{ color: '#637381', borderColor: '#637381' }}
      >
        اكتشف المزيد
      </a>
      <i
        className="fa-solid fa-flag absolute"
        style={{
          right: 32,
          top: 20,
          color: '#00848e',
          backgroundColor: '#b7ecec',
          borderRadius: '50%',
          width: 32,
          height: 32,
          lineHeight: '32px',
          textAlign: 'center',
        }}
      />
      <i
        className="fa-solid fa-circle-xmark absolute cursor-pointer"
        style={{ left: 32, top: 20 }}
        onClick={handleClose}
      />
    </div>
  );
}
