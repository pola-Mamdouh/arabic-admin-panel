import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import TableWrapper from '../components/TableWrapper';

const users = [
  { id: 1, image: '/images/user-1.jpg', name: 'محمد أحمد', email: 'mohammed@gmail.com', products: 12, sales: '950$', balance: '2000$' },
  { id: 2, image: '/images/user-2.jpg', name: 'سارة علي', email: 'sara@gmail.com', products: 8, sales: '600$', balance: '1200$' },
  { id: 3, image: '/images/user-3.jpg', name: 'خالد العمري', email: 'khaled@gmail.com', products: 5, sales: '300$', balance: '800$' },
  { id: 4, image: '/images/user-4.jpg', name: 'نور الهدى', email: 'nour@gmail.com', products: 20, sales: '1800$', balance: '3500$' },
  { id: 5, image: '/images/user-5.jpg', name: 'عمر الزيد', email: 'omar@gmail.com', products: 3, sales: '150$', balance: '400$' },
];

export default function Users() {
  return (
    <Layout>
      <div className="single-page">
        <header
          className="page-header"
          style={{ display: 'flex', alignItems: 'baseline', margin: '48px 0' }}
        >
          <h1 style={{ flexGrow: 1 }}>المستخدمين</h1>
          <Link to="/add-user" className="c-btn" style={{ marginRight: 48, margin: '0 16px' }}>
            إضافة مستخدم
          </Link>
        </header>

        <TableWrapper
          title="المستخدمين"
          caption="5 من أصل 24"
          actions={
            <button className="c-btn c-btn--destructive c-btn--slim">حذف</button>
          }
        >
          <table className="c-table__data">
            <thead>
              <tr>
                <th>
                  <input type="checkbox" id="select-all" />
                  <label htmlFor="select-all">تحديد الكل</label>
                </th>
                <th><label htmlFor="select-all">تحديد الكل</label></th>
                <th>اسم المستخدم</th>
                <th>البريد الإلكتروني</th>
                <th>عدد المنتجات</th>
                <th>المبيعات</th>
                <th>الرصيد</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <input type="checkbox" id={`item-${u.id}`} />
                  </td>
                  <td>
                    <img src={u.image} alt={u.name} style={{ borderRadius: '50%' }} />
                  </td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.products}</td>
                  <td>{u.sales}</td>
                  <td>{u.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrapper>
      </div>
    </Layout>
  );
}
