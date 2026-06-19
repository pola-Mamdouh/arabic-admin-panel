import Layout from '../components/Layout';
import Upload from '../components/Upload';
import TextField from '../components/TextField';

export default function AddUser() {
  return (
    <Layout>
      <div className="single-page">
        <header
          className="page-header"
          style={{ display: 'flex', alignItems: 'baseline', margin: '48px 0' }}
        >
          <h1 style={{ flexGrow: 1 }}>إضافة مستخدم</h1>
          <button
            className="c-btn c-btn--primary"
            type="submit"
            form="add-user"
            style={{ marginRight: 48, margin: '0 16px' }}
          >
            مستخدم جديد
          </button>
        </header>

        <form id="add-user" className="c-form">
          <Upload id="upload-image-small" title="صورة المستخدم" small />

          <div className="c-form__controls">
            <div className="c-form__row">
              <TextField id="user-name" label="اسم المستخدم" />
            </div>

            <div className="c-form__row">
              <TextField id="email" label="البريد الإلكتروني" type="email" />
              <TextField id="email-confirm" label="تأكيد البريد الإلكتروني" type="email" />
            </div>

            <div className="c-form__row">
              <TextField id="password" label="كلمة المرور" type="password" />
            </div>

            <div className="c-form__row">
              <TextField id="password-confirm" label="تأكيد كلمة المرور" type="password" />
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
}
