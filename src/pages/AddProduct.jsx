import Layout from '../components/Layout';
import Upload from '../components/Upload';
import TextField from '../components/TextField';

export default function AddProduct() {
  return (
    <Layout>
      <div className="single-page">
        <header
          className="page-header"
          style={{ display: 'flex', alignItems: 'baseline', margin: '48px 0' }}
        >
          <h1 style={{ flexGrow: 1 }}>إضافة منتج</h1>
          <button
            className="c-btn c-btn--primary"
            type="submit"
            form="add-product"
            style={{ marginRight: 48, margin: '0 16px' }}
          >
            إضافة منتج
          </button>
          <button className="c-btn" type="submit" form="add-product">
            حفظ كمسودة
          </button>
        </header>

        <form id="add-product" className="c-form">
          <Upload id="upload-image" title="صورة المنتج" />

          <div className="c-form__controls">
            <div className="c-form__row">
              <TextField
                id="product-name"
                label="اسم المنتج"
                placeholder="مثلاً: قميص أبيض"
              />
            </div>

            <div className="c-form__row">
              <TextField
                id="product-price"
                label="سعر المنتج"
                placeholder="$"
                ltrPlaceholder
              />
              <TextField
                id="product-price-2"
                label="السعر الثانوي"
                placeholder="ريال"
                ltrPlaceholder
              />
            </div>

            <div className="c-form__row">
              <TextField
                id="textarea"
                label="وصف المنتج"
                placeholder="أدخل الوصف"
                textarea
              />
            </div>

            <div className="c-form__row">
              <TextField
                id="height"
                label="الأبعاد"
                type="number"
                hint="بالسنتيم"
              />
              <TextField id="width" label={<br />} type="number" />
              <TextField id="depth" label="العمق" type="number" />
              <TextField id="weight" label="الوزن" type="number" />
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
}
