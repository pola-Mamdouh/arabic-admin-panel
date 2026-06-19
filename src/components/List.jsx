export default function List({ image, data, actions }) {
  return (
    <div className="c-list">
      {image && <img src={image} alt="" className="c-list__media" />}
      {data.map((text, idx) => (
        <span key={idx} className="c-list__data">
          {text}
        </span>
      ))}
      {actions && (
        <div className="c-list__actions">
          {actions.map((action, idx) => (
            <a key={idx} href={action.href || '#'} className={`c-btn ${action.variant || ''} c-btn--small`}>
              {action.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
