import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            background: 'var(--bg-color-secondary)',
            padding: '30px 0',
            textAlign: 'center',
            borderTop: '1px solid rgba(255,255,255,0.05)'
        }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                © {new Date().getFullYear()} Hind Benallou. All rights reserved.
            </p>
        </footer>
    );
};

export default Footer;
