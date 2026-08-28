import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    area: '',
    floor: '',
    bathroom: '',
    balcony: '',
    furnishing: 'Semi-Furnished',
    status: 'Ready to Move',
    loc_extracted: 'Alexandria'
  });

  const [predictedPrice, setPredictedPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setPredictedPrice(null);

    try {
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('حدث خطأ في الاتصال بالسيرفر، تأكد من أن الـ Backend شغال.');
      }

      const data = await response.json();
      // ضرب الرقم في 0.58 لتحويله من روبية هندية (INR) إلى جنيه مصري (EGP)
      setPredictedPrice(data.predicted_price * 0.58);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <p className="subtitle">AI Real Estate</p>
          <h1>Homescope AI</h1>
          <p className="description">أدخل تفاصيل العقار واحصل على تقدير فوري لسعر بيع منزلك</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>المساحة (م²)</label>
              <input type="number" name="area" value={formData.area} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>الدور</label>
              <input type="number" name="floor" value={formData.floor} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>عدد الحمامات</label>
              <input type="number" name="bathroom" value={formData.bathroom} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>عدد البلكونات</label>
              <input type="number" name="balcony" value={formData.balcony} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>حالة التشطيب</label>
              <select name="furnishing" value={formData.furnishing} onChange={handleChange}>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Furnished">Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>
            <div className="form-group">
              <label>حالة العقار</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="Ready to Move">Ready to Move</option>
                <option value="Under Construction">Under Construction</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label>الموقع</label>
              <input type="text" name="loc_extracted" value={formData.loc_extracted} onChange={handleChange} required />
            </div>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'جاري الحساب...' : 'احسب السعر'}
          </button>
        </form>

        {predictedPrice && (
          <div className="result-box">
            <p>السعر المتوقع</p>
            <h2>{predictedPrice.toLocaleString('en-GB')} جنيه مصري</h2>
          </div>
        )}
        
        {error && (
          <div className="error-box">
            <p>{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;