function Hero() {
  return (
    <section id="home" style={{
      padding: '80px 40px',
      maxWidth: '900px',
      margin: '0 auto',
      minHeight: '80vh'
    }}>

      <p style={{ color: '#6ee7b7', marginBottom: '16px' }}>
        Frontend Developer in Training
      </p>

      <h1 style={{
        fontSize: '64px',
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: '20px'
      }}>
        Hi, I am Jonathan 👋
      </h1>

      <p style={{
        fontSize: '17px',
        color: '#94a3b8',
        marginBottom: '16px'
      }}>
        Self-taught frontend developer building real projects
        with HTML, CSS, JavaScript and React.
      </p>

      <p style={{ color: '#64748b', marginBottom: '32px' }}>
        Chicago to Florida · Building for my daughter · Driven by faith 🙏
      </p>

      <div style={{
        display: 'flex',
        gap: '32px',
        marginTop: '48px'
      }}>
        <div>
          <div style={{ fontSize: '32px', color: '#6ee7b7' }}>5</div>
          <div style={{ fontSize: '12px', color: '#64748b' }}>Projects Built</div>
        </div>
        <div>
          <div style={{ fontSize: '32px', color: '#6ee7b7' }}>3</div>
          <div style={{ fontSize: '12px', color: '#64748b' }}>Phases Complete</div>
        </div>
        <div>
          <div style={{ fontSize: '32px', color: '#6ee7b7' }}>70+</div>
          <div style={{ fontSize: '12px', color: '#64748b' }}>Days Coding</div>
        </div>
      </div>

    </section>
  );
}

export default Hero;