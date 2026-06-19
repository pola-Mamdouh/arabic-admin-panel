import Layout from '../components/Layout';
import Summary from '../components/Summary';
import Actions from '../components/Actions';
import Card from '../components/Card';
import Banner from '../components/Banner';
import SalesChart from '../components/SalesChart';
import Tabs from '../components/Tabs';
import List from '../components/List';

const summaryItems = [
  { label: 'طلب', value: '35' },
  { label: 'زائر', value: '1350' },
  { label: 'مبيعات', value: '4500$' },
];

const actionItems = [
  { title: '10 طلبات تحتاج معالجة', linkText: 'مشاهدة الطلبات', href: '/orders' },
  { title: '5 رسائل تحتاج الإجابة', linkText: 'مشاهدة الرسائل', href: '#' },
  { title: '3 منتجات على وشك النفاذ', linkText: 'مشاهدة المنتجات', href: '/products' },
];

const tabList = [
  {
    id: 'orders',
    label: 'طلبات تتطلب المراجعة',
    content: (
      <List
        image="/images/black-shirt.jpg"
        data={['قميص أسود M', 'علي جابر', 'دمشق سوريا', '19.99$']}
        actions={[
          { label: 'تم الشحن', variant: 'c-btn--primary' },
          { label: 'تواصل' },
          { label: 'حذف الطلب', variant: 'c-btn--destructive' },
        ]}
      />
    ),
  },
  {
    id: 'products',
    label: 'منتجات على وشك النفاذ',
    content: <p className="p-4 text-sm text-grey">لا توجد منتجات على وشك النفاذ حالياً.</p>,
  },
  {
    id: 'clients',
    label: 'زبائن جدد',
    content: <p className="p-4 text-sm text-grey">لا يوجد زبائن جدد حالياً.</p>,
  },
];

export default function Home() {
  return (
    <Layout>
      <div
        className="main-page"
        style={{ backgroundImage: 'url(/images/confitti.svg)', backgroundRepeat: 'no-repeat', backgroundPosition: 'top left' }}
      >
        <header
          className="home-intro"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 80,
            marginBottom: 48,
            flexWrap: 'wrap',
          }}
        >
          <h2
            className="welcome-tag"
            style={{ fontSize: 28, marginBottom: 16 }}
          >
            مرحبًا أحمد أتمنى أنك تقضي يومًا جميلًا <br />
            شاهد آخر ما حدث في متجرك
          </h2>
          <Summary items={summaryItems} />
        </header>

        <Actions items={actionItems} />

        <Card
          title="معلومات الشحن غير متوفرة"
          actionLabel="ربط معلومات الشحن"
          description="قم بربط معلومات الشحن الخاصة بك حتى تتمكن من إرسال المنتجات لزبائنك بكل سهولة."
        />

        <Banner />

        <SalesChart />

        <Tabs tabs={tabList} />
      </div>
    </Layout>
  );
}
