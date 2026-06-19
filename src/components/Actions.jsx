export default function Actions({ items }) {
  return (
    <ul className="c-actions">
      {items.map((item, idx) => (
        <li key={idx} className="c-action">
          <span className="c-action__title">{item.title}</span>
          <a href={item.href || '#'} className="c-btn c-action__link">
            {item.linkText}
          </a>
        </li>
      ))}
    </ul>
  );
}
