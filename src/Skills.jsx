function Skills() {
  const skills = [
    { emoji: '🌐', name: 'HTML5', level: 90, desc: 'Semantic structure, accessibility, clean markup' },
    { emoji: '🎨', name: 'CSS3', level: 85, desc: 'Flexbox, Grid, animations, responsive design' },
    { emoji: '⚡', name: 'JavaScript', level: 70, desc: 'DOM, arrays, fetch, async/await, ES6+' },
    { emoji: '⚛️', name: 'React', level: 40, desc: 'Components, hooks, state, props' },
    { emoji: '🐙', name: 'Git & GitHub', level: 60, desc: 'Version control, commits, push, deploy' },
    { emoji: '📱', name: 'Responsive Design', level: 85, desc: 'Mobile first, media queries, all devices' },
  ];

  return (
    <section id="skills" style={{
      padding: '80px 40px',
      maxWidth: '900px',
      margin: '0 auto'
    }}>
      <p style={{
        fontFamily: 'monospace',
        fontSize: '12px',
        color: '#6ee7b7',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        marginBottom: '12px'
      }}>
        What I Know
      </p>
      <h2 style={{
        fontSize: '40px',
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: '48px'
      }}>
        Skills 🧰
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '16px'
      }}>
        {skills.map(skill => (
          <div key={skill.name} style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(110,231,183,0.2)',
            borderRadius: '12px',
            padding: '24px',
            transition: 'border-color 0.2s'
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#6ee7b7'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(110,231,183,0.2)'}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '8px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '24px' }}>{skill.emoji}</span>
                <span style={{
                  fontSize: '15px',
                  fontWeight: '600',
                  color: '#ffffff'
                }}>
                  {skill.name}
                </span>
              </div>
              <span style={{
                fontFamily: 'monospace',
                fontSize: '13px',
                color: '#6ee7b7',
                fontWeight: '600'
              }}>
                {skill.level}%
              </span>
            </div>

            <p style={{
              fontSize: '12px',
              color: '#94a3b8',
              fontWeight: '300',
              marginBottom: '12px'
            }}>
              {skill.desc}
            </p>

            <div style={{
              background: 'rgba(255,255,255,0.05)',
              borderRadius: '100px',
              height: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${skill.level}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #6ee7b7, #34d399)',
                borderRadius: '100px',
                transition: 'width 1s ease'
              }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;