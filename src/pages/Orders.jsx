import Layout from '../components/Layout';
import TableWrapper from '../components/TableWrapper';

const orders = [
  { id: 1, image: '/images/black-shirt.jpg', product: 'قميص أسود M', buyer: 'علي جابر', country: 'دمشق سوريا', value: '19.99$' },
  { id: 2, image: '/images/black-pants.jpg', product: 'بنطال أسود L', buyer: 'محمد خالد', country: 'بيروت لبنان', value: '34.99$' },
  { id: 3, image: '/images/brown-shoe.jpg', product: 'حذاء بني 42', buyer: 'أحمد العمري', country: 'عمان الأردن', value: '54.99$' },
  { id: 4, image: '/images/running-shoe.jpg', product: 'حذاء رياضي 44', buyer: 'سامي الحسن', country: 'القاهرة مصر', value: '69.99$' },
  { id: 5, image: '/images/dw-watch.jpg', product: 'ساعة DW', buyer: 'فيصل النمر', country: 'الرياض', value: '119.99$' },
];

export default function Orders() {
  return (
    <Layout>
      <div className="single-page">
        <header
          className="page-header"
          style={{ display: 'flex', alignItems: 'baseline', margin: '48px 0' }}
        >
          <h1 style={{ flexGrow: 1 }}>الطلبات</h1>
        </header>

        <TableWrapper
          title="الطلبات"
          caption="5 من أصل 24"
          actions={
            <>
              <button className="c-btn c-btn--primary c-btn--slim" style={{ marginLeft: 8 }}>تم الشحن</button>
              <button className="c-btn c-btn--slim" style={{ marginLeft: 8 }}>تتم المعالجة</button>
              <button className="c-btn c-btn--destructive c-btn--slim">حذف</button>
            </>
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
                <th>المشتري</th>
                <th>بلد الشحن</th>
                <th>القيمة</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="c-list c-list--table-row">
                  <td>
                    <input type="checkbox" id={`item-${o.id}`} />
                  </td>
                  <td>
                    <img src={o.image} alt={o.product} className="c-list__media" />
                  </td>
                  <td className="c-list__data">{o.product}</td>
                  <td className="c-list__data">{o.buyer}</td>
                  <td className="c-list__data">{o.country}</td>
                  <td className="c-list__data">{o.value}</td>
                  <td>
                    <div className="c-list__actions">
                      <a href="#" className="c-btn c-btn--primary c-btn--small">تم الشحن</a>{' '}
                      <a href="#" className="c-btn c-btn--small">تواصل</a>{' '}
                      <a href="#" className="c-btn c-btn--destructive c-btn--small">حذف الطلب</a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrapper>
      </div>
    </Layout>
  );
}
