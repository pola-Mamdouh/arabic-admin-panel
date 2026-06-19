import { useState, useRef } from 'react';

export default function Upload({ small, id = 'upload-image', title }) {
  const [hasImage, setHasImage] = useState(false);
  const [imageSrc, setImageSrc] = useState('');
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setHasImage(true);
      setImageSrc(reader.result);
    };
  };

  const handleRemove = () => {
    if (fileInputRef.current) fileInputRef.current.value = null;
    setHasImage(false);
    setImageSrc('');
  };

  const wrapperClass = `c-upload${small ? ' c-upload--small' : ''}${hasImage ? ' has-image' : ''}`;

  if (small) {
    return (
      <div className={wrapperClass}>
        <header className="c-upload__header">
          {title && <h4 style={{ fontSize: 14, margin: 0 }}>{title}</h4>}
        </header>
        <div className="c-upload__body">
          <label htmlFor={id} className="c-upload__label">ارفع الصورة</label>
          <div className="c-upload__image">
            <img src={imageSrc} alt="" className="js-upload-placeholder" />
          </div>
          <input
            ref={fileInputRef}
            type="file"
            id={id}
            name={id}
            accept="image/*"
            className="c-upload__field"
            onChange={handleChange}
          />
        </div>
        <span className="c-upload__label c-upload__label--remove" onClick={handleRemove}>
          احذف الصورة
        </span>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <header className="c-upload__header">
        {title && <h4 style={{ fontSize: 14, margin: 0 }}>{title}</h4>}
        <label htmlFor={id} className="c-upload__label">ارفع الصورة</label>
        <span className="c-upload__label c-upload__label--remove" onClick={handleRemove}>
          احذف الصورة
        </span>
      </header>
      <div className="c-upload__body">
        <div className="c-upload__image">
          <img src={imageSrc} alt="" />
        </div>
        <input
          ref={fileInputRef}
          type="file"
          id={id}
          name={id}
          accept="image/*"
          className="c-upload__field"
          onChange={handleChange}
        />
        <span className="c-upload__subtitle">اسحب الصورة هنا لرفعها</span>
      </div>
    </div>
  );
}
