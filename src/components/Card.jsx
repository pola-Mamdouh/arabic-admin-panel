export default function Card({ title, actionLabel, actionHref = '#', description, noAction, noDescription }) {
  return (
    <div className={`c-card${noDescription ? ' c-card--no-description' : ''}`}>
      <h3
        className="c-card__title"
        style={{
          flexGrow: 1,
          color: '#637381',
          fontWeight: 'normal',
          fontSize: 17,
          marginLeft: 16,
          marginTop: 16,
          marginBottom: 16,
        }}
      >
        {title}
      </h3>
      {!noAction && (
        <a
          href={actionHref}
          className="c-btn c-btn--primary"
          style={{ marginTop: 16, marginBottom: 16 }}
        >
          {actionLabel}
        </a>
      )}
      {!noDescription && description && (
        <p className="c-card__desc text-sm w-full">{description}</p>
      )}
    </div>
  );
}
