function Footer() {
  return (
    <footer style={{
      background: '#1a1a2e',
      borderTop: '1px solid rgba(110,231,183,0.1)',
      padding: '48px 40px',
      marginTop: '80px'
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '24px'
      }}>
        <div>
          <h3 style={{
            fontSize: '22px',
            fontWeight: '700',
            color: '#6ee7b7',
            marginBottom: '8px'
          }}>
            Jonathan
          </h3>
          <p style={{
            fontSize: '13px',
            color: '#64748b',
            fontWeight: '300'
          }}>
            Frontend Developer in Training
          </p>
          <p style={{
            fontSize: '13px',
            color: '#64748b',
            fontWeight: '300',
            marginTop: '4px'
          }}>
            📍 Chicago → Florida · Building for my daughter 🙏
          </p>
        </div>

        <div style={{ textAlign: 'right' }}>
          <p style={{
            fontSize: '13px',
            color: '#64748b',
            marginBottom: '12px'
          }}>
            Find me online
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button
              onClick={() => window.open('https://github.com/Jonnybravo58', '_blank')}
              style={{
                background: 'rgba(110,231,183,0.1)',
                border: '1px solid rgba(110,231,183,0.2)',
                color: '#6ee7b7',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              GitHub 🐙
            </button>
            <button
              onClick={() => window.open('https://jonnybravo58.github.io/my-portfolio', '_blank')}
              style={{
                background: 'rgba(110,231,183,0.1)',
                border: '1px solid rgba(110,231,183,0.2)',
                color: '#6ee7b7',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Portfolio 🌐
            </button>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '900px',
        margin: '32px auto 0',
        paddingTop: '24px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        textAlign: 'center'
      }}>
        <p style={{
          fontSize: '12px',
          color: '#64748b',
          fontWeight: '300'
        }}>
          Built with React ⚛️ · Started March 2026 · Chicago → Florida 📍
        </p>
      </div>
    </footer>
  );
}

export default Footer;