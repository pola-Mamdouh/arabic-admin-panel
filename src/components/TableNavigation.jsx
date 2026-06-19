export default function TableNavigation({ caption }) {
  return (
    <div className="c-table__navigation">
      <span className="c-table__navigation__caption">{caption}</span>
      <div className="c-table__navigation__arrows">
        <button className="c-btn c-btn--icon">
          <i className="fa-solid fa-arrow-right" />
        </button>
        <button className="c-btn c-btn--icon">
          <i className="fa-solid fa-arrow-left" />
        </button>
      </div>
    </div>
  );
}
