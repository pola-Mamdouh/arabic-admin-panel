import Sidebar from './Sidebar';
import Help from './Help';

export default function Layout({ children }) {
  return (
    <div className="page-container">
      <Sidebar />
      {children}
      <Help />
    </div>
  );
}
