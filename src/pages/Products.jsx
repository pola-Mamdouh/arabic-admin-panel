import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import TableWrapper from '../components/TableWrapper';

const products = [
  { id: 1, image: '/images/black-shirt.jpg', name: 'قميص أسود', price: '20$', localPrice: '75 ر.س', qty: 23, sales: 44 },
  { id: 2, image: '/images/black-pants.jpg', name: 'بنطال أسود', price: '35$', localPrice: '131 ر.س', qty: 15, sales: 30 },
  { id: 3, image: '/images/brown-shoe.jpg', name: 'حذاء بني', price: '55$', localPrice: '206 ر.س', qty: 8, sales: 20 },
  { id: 4, image: '/images/running-shoe.jpg', name: 'حذاء رياضي', price: '70$', localPrice: '262 ر.س', qty: 5, sales: 18 },
  { id: 5, image: '/images/dw-watch.jpg', name: 'ساعة DW', price: '120$', localPrice: '450 ر.س', qty: 12, sales: 60 },
];

export default function Products() {
  return (
    <Layout>
      <div className="single-page">
        <header
          className="page-header"
          style={{ display: 'flex', alignItems: 'baseline', margin: '48px 0' }}
        >
          <h1 style={{ flexGrow: 1 }}>المنتجات</h1>
          <Link to="/add-product" className="c-btn" style={{ marginRight: 48, margin: '0 16px' }}>
            إضافة منتج
          </Link>
        </header>

        <TableWrapper
          title="المنتجات"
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
                <th>المنتج</th>
                <th>السعر الرئيسي</th>
                <th>السعر المحلي</th>
                <th>الكمية</th>
                <th>المبيعات</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>
                    <input type="checkbox" id={`item-${p.id}`} />
                  </td>
                  <td>
                    <img src={p.image} alt={p.name} />
                  </td>
                  <td>{p.name}</td>
                  <td>{p.price}</td>
                  <td>{p.localPrice}</td>
                  <td>{p.qty}</td>
                  <td>{p.sales}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrapper>
      </div>
    </Layout>
  );
}
