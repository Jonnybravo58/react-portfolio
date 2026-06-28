function Header() {
  return (
    <header style={{
      background: 'linear-gradient(180deg, #1a1a2e, #0f3460)',
      padding: '24px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <h1 style={{
        fontSize: '28px',
        fontWeight: '700',
        color: '#6ee7b7',
        letterSpacing: '1px'
      }}>
        This is Me
      </h1>
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <a href="#home" style={{ color: '#6ee7b7', textDecoration: 'none', padding: '6px 12px', fontSize: '14px', fontWeight: '600' }}>Home</a>
        <a href="#projects" style={{ color: '#6ee7b7', textDecoration: 'none', padding: '6px 12px', fontSize: '14px', fontWeight: '600' }}>Projects</a>
        <a href="#skills" style={{ color: '#6ee7b7', textDecoration: 'none', padding: '6px 12px', fontSize: '14px', fontWeight: '600' }}>Skills</a>
        <a href="#contact" style={{ color: '#6ee7b7', textDecoration: 'none', padding: '6px 12px', fontSize: '14px', fontWeight: '600' }}>Contact</a>
      </nav>
    </header>
  );
}

export default Header;