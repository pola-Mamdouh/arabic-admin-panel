export default function TextField({ label, id, type = 'text', placeholder, hint, textarea, ltrPlaceholder }) {
  const inputClass = `c-textfield__${textarea ? 'textarea' : 'input'}${ltrPlaceholder ? ' c-textfield__input--left' : ''}`;

  return (
    <div className="c-textfield">
      {label && (
        <label htmlFor={id} className="c-textfield__label">
          {label}
        </label>
      )}
      {textarea ? (
        <textarea id={id} className={inputClass} placeholder={placeholder} />
      ) : (
        <input
          type={type}
          id={id}
          className={inputClass}
          placeholder={placeholder}
          required
        />
      )}
      {hint && <span className="c-textfield__hint">{hint}</span>}
    </div>
  );
}
