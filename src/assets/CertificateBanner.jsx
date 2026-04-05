import React, { useState } from 'react';
import companyCertificate from '../assets/companycetificate.jpeg';

const TMT_EMAIL = 'mbirimitadiwanashe@gmail.com';

export default function CertificateBanner() {
    const [showCertModal, setShowCertModal] = useState(false);

    const handleEmail = () => {
        window.open(
            'mailto:mbirimitadiwanashe@gmail.com?subject=TMT%20Logistics%20Inquiry&body=Hello%20TMT%20Logistics%2C%0A%0AI%20would%20like%20to%20get%20in%20touch%20regarding%20your%20services.%0A%0APlease%20get%20back%20to%20me.',
            '_self'
        );
    };

    return (
        <>
            {/* Certificate Modal */}
            {showCertModal && (
                <div style={styles.modalOverlay} onClick={() => setShowCertModal(false)}>
                    <div style={styles.modalBox} onClick={(e) => e.stopPropagation()}>
                        <h3 style={styles.modalTitle}>🏢 Company Certificate</h3>
                        <p style={styles.modalSubtitle}>TMT Logistics — Officially Registered</p>
                        <img
                            src={companyCertificate}
                            alt="TMT Logistics Company Certificate"
                            style={styles.certImage}
                        />
                        <button style={styles.closeBtn} onClick={() => setShowCertModal(false)}>
                            ✕ Close
                        </button>
                    </div>
                </div>
            )}

            {/* Banner */}
            <div style={styles.wrapper}>
                <div style={styles.left}>
                    <span style={styles.badge}>✅ VERIFIED</span>
                    <span style={styles.bannerText}>
                        TMT Logistics is an <strong>officially registered company</strong> — trusted globally
                    </span>
                </div>
                <div style={styles.right}>
                    <button style={styles.certBtn} onClick={() => setShowCertModal(true)}>
                        📄 View Certificate
                    </button>
                    <button style={styles.emailBtn} onClick={handleEmail}>
                        ✉ Email Us
                    </button>
                </div>
            </div>
        </>
    );
}

const styles = {
    // Modal
    modalOverlay: {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.7)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
    },
    modalBox: {
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        padding: '24px',
        maxWidth: '480px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
    },
    modalTitle: {
        margin: '0 0 4px 0',
        color: '#1a1a1a',
        fontSize: '20px',
    },
    modalSubtitle: {
        color: '#666',
        fontSize: '13px',
        margin: '0 0 16px 0',
    },
    certImage: {
        width: '100%',
        borderRadius: '8px',
        border: '1px solid #eee',
        marginBottom: '16px',
        objectFit: 'contain',
    },
    closeBtn: {
        backgroundColor: '#1a1a1a',
        color: '#fff',
        border: 'none',
        padding: '10px 24px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '14px',
        width: '100%',
    },

    // Banner
    wrapper: {
        backgroundColor: '#1a1a1a',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        padding: '12px 20px',
        marginBottom: '20px',
    },
    left: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        flexWrap: 'wrap',
    },
    badge: {
        backgroundColor: '#25D366',
        color: '#ffffff',
        padding: '4px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 'bold',
        whiteSpace: 'nowrap',
    },
    bannerText: {
        color: '#ffffff',
        fontSize: '14px',
    },
    right: {
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
    },
    certBtn: {
        backgroundColor: '#ffffff',
        color: '#1a1a1a',
        border: 'none',
        padding: '7px 16px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '13px',
    },
    emailBtn: {
        backgroundColor: '#1877F2',
        color: '#ffffff',
        border: 'none',
        padding: '7px 16px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '13px',
    },
};