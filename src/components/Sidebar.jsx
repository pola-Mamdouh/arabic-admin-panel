import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className="c-sidebar">
      <div className="c-sidebar__control">
        <Link to="/" className="c-sidebar__icon c-sidebar__icon--large c-sidebar__logo">
          <svg viewBox="0 0 35 35" fill="none">
            <circle cx="17.5" cy="17.5" r="12" fill="transparent" strokeWidth="10" />
          </svg>
        </Link>
        <Link to="/add-product" className="c-sidebar__icon">
          <i className="fa-solid fa-plus" />
        </Link>
        <a href="#search" className="c-sidebar__icon">
          <i className="fa-solid fa-magnifying-glass" />
        </a>
        <a href="#logout" className="c-sidebar__icon">
          <i className="fa-solid fa-power-off" />
        </a>
        <a href="#profile" className="c-sidebar__icon c-sidebar__icon--large c-sidebar__icon--bottom">
          <img src="/images/avatar.jpg" alt="profile" />
        </a>
      </div>

      <div className="c-sidebar__menu">
        <h2 className="c-sidebar__title">
          <Link to="/">عربي</Link>
        </h2>
        <nav className="c-sidebar__navigation">
          <Link to="/" className="c-sidebar__link">
            نظرة عامة <i className="fa-solid fa-bars" />
          </Link>
          <Link to="/products" className="c-sidebar__link">
            المنتجات <i className="fa-solid fa-cart-shopping" />
          </Link>
          <Link to="/users" className="c-sidebar__link">
            المستخدمين <i className="fa-solid fa-users" />
          </Link>
          <Link to="/orders" className="c-sidebar__link">
            الطلبات <i className="fa-solid fa-boxes-stacked" />
          </Link>
        </nav>
      </div>

      <div className="c-sidebar__backdrop" />
    </div>
  );
}
