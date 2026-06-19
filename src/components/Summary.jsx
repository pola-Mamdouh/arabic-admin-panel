export default function Summary({ items, small, boxless }) {
  const wrapperClass = [
    'c-summary',
    small ? 'c-summary--small' : '',
    boxless ? 'c-summary--boxless' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClass}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className="c-summary__data"
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginLeft: idx < items.length - 1 ? 32 : 0,
            textAlign: 'center',
          }}
        >
          <span
            className="c-summary__value"
            style={{
              fontFamily: "'Janna LT', sans-serif",
              fontSize: small ? 13 : 28,
              fontWeight: small ? 'normal' : 'bold',
              color: item.positive ? '#1768AC' : item.negative ? '#ed6347' : undefined,
            }}
          >
            {item.value}
          </span>
          <span style={{ fontSize: small ? 13 : undefined }}>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
