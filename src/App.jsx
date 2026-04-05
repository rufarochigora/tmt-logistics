import React, { useState } from 'react';
import SharedFooter from './SharedFooter';
import CertificateBanner from './assets/CertificateBanner';
export default function TMTLogistics() {
  const [formData, setFormData] = useState({
    location: '',
    specifications: '',
    image: null,
    agreed: false,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleShareImage = async () => {
    if (formData.image && navigator.canShare?.({ files: [formData.image] })) {
      try {
        await navigator.share({ files: [formData.image] });
      } catch (err) {
        if (err.name !== 'AbortError') {
          alert('Could not share image. Please attach it manually in the WhatsApp chat.');
        }
      }
    } else {
      alert('Your browser does not support file sharing. Please attach the image manually in the WhatsApp chat.');
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!formData.agreed) {
      alert('You must agree to the shipping and tracking terms before proceeding.');
      return;
    }

    const phoneNumber = '8617815651127';
    const message = encodeURIComponent(
      `*TMT LOGISTICS - NEW SOURCING ORDER*\n\n` +
      `*Location:* ${formData.location}\n` +
      `*Specifications:* ${formData.specifications}\n\n` +
      `*Shipping Method:* Express Flight`
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');

    if (formData.image) {
      setTimeout(() => setShowImageModal(true), 800);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#b7dcf1' }}>

      <div style={{ flex: '1 0 auto', maxWidth: '600px', width: '100%', margin: '20px auto', padding: '20px', fontFamily: 'sans-serif', border: '1px solid #eaeaea', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', boxSizing: 'border-box' }}>

        {/* Image Modal */}
        {showImageModal && (
          <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
          }}>
            <div style={{
              backgroundColor: 'white', borderRadius: '12px', padding: '24px',
              maxWidth: '400px', width: '100%', textAlign: 'center',
              boxShadow: '0 10px 40px rgba(8, 8, 8, 0.3)'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>📎</div>
              <h3 style={{ margin: '0 0 8px 0', color: '#1a1a1a' }}>One More Step!</h3>
              <p style={{ color: '#555', fontSize: '14px', margin: '0 0 16px 0' }}>
                WhatsApp has opened with your order details. Now tap the button below to send your product image into that same chat.
              </p>

              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Product"
                  style={{ width: '100%', maxHeight: '180px', objectFit: 'cover', borderRadius: '8px', marginBottom: '16px', border: '1px solid #eee' }}
                />
              )}

              <button
                onClick={handleShareImage}
                style={{
                  backgroundColor: '#25D366', color: 'white',
                  padding: '12px 20px', border: 'none', borderRadius: '8px',
                  fontSize: '15px', fontWeight: 'bold', cursor: 'pointer',
                  width: '100%', marginBottom: '10px'
                }}
              >
                📤 Share Image to WhatsApp Chat
              </button>

              <button
                onClick={() => setShowImageModal(false)}
                style={{
                  backgroundColor: 'transparent', color: '#999',
                  padding: '8px', border: 'none', fontSize: '13px',
                  cursor: 'pointer', width: '100%'
                }}
              >
                I'll attach it manually — Close
              </button>
            </div>
          </div>
        )}

        {/* BRANDING SECTION WITH NEW GLOBAL SCOPE */}
        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
          <img
            src="/logo.png"
            alt="TMT Logistics Logo"
            style={{ maxWidth: '150px', height: 'auto', marginBottom: '10px' }}
          />
          <h1 style={{ margin: '0 0 5px 0', color: '#1a1a1a', fontSize: '28px' }}>TMT Logistics</h1>
          <p style={{ margin: '0', color: '#444', fontSize: '15px', lineHeight: '1.5' }}>
            Sourcing Electronics, Clothing, Solar Kits & More.
          </p>
          <p style={{ margin: '5px 0 0 0', color: '#25D366', fontSize: '14px', fontWeight: 'bold' }}>
             Global Supply Chain: UK, USA, and across Africa From CHINA
          </p>
        </div>
        <CertificateBanner />
        <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

          <div>
            <label style={{ fontWeight: 'bold', color: '#333' }}>Delivery Location:</label>
            <input
              type="text"
              name="location"
              placeholder="Enter your Country , city or area"
              value={formData.location}
              onChange={handleInputChange}
              required
              style={{ width: '100%', padding: '12px', marginTop: '5px', borderRadius: '5px', border: '1px solid #7e7676', boxSizing: 'border-box', fontSize: '15px' }}
            />
          </div>

          <div>
            <label style={{ fontWeight: 'bold', color: '#333' }}>Product Specifications:</label>
            <textarea
              name="specifications"
              placeholder="Describe the product, brand, size, quantity etc."
              value={formData.specifications}
              onChange={handleInputChange}
              required
              rows="4"
              style={{ width: '100%', padding: '12px', marginTop: '5px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box', fontSize: '15px' }}
            />
          </div>

          <div>
            <label style={{ fontWeight: 'bold', color: '#333' }}>Picture of Product (Optional):</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'block', marginTop: '8px', fontSize: '14px' }}
            />
            {formData.image && (
              <p style={{ margin: '6px 0 0 0', fontSize: '13px', color: '#25D366', fontWeight: 'bold' }}>
                ✓ {formData.image.name} ready to share
              </p>
            )}
          </div>

          <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '10px 0' }} />

          <div style={{ backgroundColor: '#d6c6c6', padding: '15px', borderRadius: '5px', border: '1px solid #eee' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '15px', color: '#1a1a1a' }}>Shipping & Tracking Terms</h4>
            <ul style={{ paddingLeft: '20px', margin: '0', fontSize: '13px', color: '#555', lineHeight: '1.6' }}>
              <li>We utilize <strong>express flight</strong> for rapid transit.</li>
              <li>We assume responsibility for real-time shipment tracking.</li>
              <li>Customs, handling, and applicable freight charges will be applied.</li>
            </ul>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="checkbox"
              name="agreed"
              checked={formData.agreed}
              onChange={handleInputChange}
              id="agree-checkbox"
              style={{ cursor: 'pointer', width: '18px', height: '18px' }}
            />
            <label htmlFor="agree-checkbox" style={{ fontSize: '14px', cursor: 'pointer', color: '#333', userSelect: 'none' }}>
              I agree to the tracking charges and express freight shipping terms.
            </label>
          </div>

          <button
            type="submit"
            style={{
              backgroundColor: '#25D366', color: 'white',
              padding: '14px', border: 'none', borderRadius: '8px',
              fontSize: '16px', fontWeight: 'bold', cursor: 'pointer',
              marginTop: '5px', transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#1ebd5c'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#25D366'}
          >
            Book Order via WhatsApp
          </button>
        </form>

        {/* SOCIAL MEDIA & FOUNDER SECTION (NEW) */}
        <div style={{ marginTop: '35px', textAlign: 'center', padding: '25px 15px', backgroundColor: '#f8f9fa', borderRadius: '10px', border: '1px solid #eaeaea' }}>
          <img
            src="/tadiwa.jpeg"
            alt="Tadiwa - TMT Logistics"
            style={{ width: '90px', height: '90px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #1a1a1a', marginBottom: '12px' }}
          />
          <h3 style={{ margin: '0 0 5px 0', fontSize: '18px', color: '#1a1a1a' }}>Connect with TMT Logistics</h3>
          <p style={{ margin: '0 0 18px 0', fontSize: '14px', color: '#666' }}>Follow us for updates on our latest global shipments and sourcing deals.</p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href="https://www.instagram.com/tmt_logistics.zw?igsh=MTBzMnlzazlpeWd6ag=="
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: '#E1306C', color: 'white', padding: '10px 20px', borderRadius: '25px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61577165957114"
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: '#1877F2', color: 'white', padding: '10px 20px', borderRadius: '25px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}
            >
              Facebook
            </a>
          </div>
        </div>

      </div>

      <SharedFooter />

    </div>
  );
}