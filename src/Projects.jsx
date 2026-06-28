function ProjectCard({ emoji, title, description, tags, link }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(110,231,183,0.2)',
        borderRadius: '12px',
        padding: '24px',
        cursor: 'pointer'
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.borderColor = '#6ee7b7';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'rgba(110,231,183,0.2)';
      }}
    >
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>{emoji}</div>
      <h3 style={{
        fontSize: '18px',
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: '8px'
      }}>
        {title}
      </h3>
      <p style={{
        fontSize: '13px',
        color: '#94a3b8',
        lineHeight: '1.6',
        marginBottom: '16px',
        fontWeight: '300'
      }}>
        {description}
      </p>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        marginBottom: '16px'
      }}>
        {tags.map(tag => (
          <span key={tag} style={{
            fontSize: '11px',
            fontWeight: '600',
            padding: '3px 10px',
            borderRadius: '100px',
            background: 'rgba(110,231,183,0.1)',
            border: '1px solid rgba(110,231,183,0.2)',
            color: '#6ee7b7',
            fontFamily: 'monospace'
          }}>
            {tag}
          </span>
        ))}
      </div>
      {link && (
        <button
          onClick={() => window.open(link, '_blank')}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#6ee7b7',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            padding: '0'
          }}
        >
          View Project →
        </button>
      )}
    </div>
  );
}

function Projects() {
  const projects = [
    {
      emoji: '🌐',
      title: 'Personal Portfolio',
      description: 'A responsive 2-page portfolio built from scratch with HTML, CSS, Flexbox and Grid.',
      tags: ['HTML', 'CSS', 'Flexbox', 'Grid', 'JavaScript'],
      link: 'https://jonnybravo58.github.io/my-portfolio'
    },
    {
      emoji: '🌤️',
      title: 'Weather App',
      description: 'Real-time weather for any city using the OpenWeather API with fetch and async/await.',
      tags: ['JavaScript', 'Fetch API', 'Async/Await', 'JSON'],
      link: 'https://jonnybravo58.github.io/my-portfolio/weather-app.html'
    },
    {
      emoji: '✨',
      title: 'Quote Generator',
      description: 'Random motivational quotes with smooth fade animations using arrays and DOM.',
      tags: ['JavaScript', 'DOM', 'Arrays', 'CSS'],
      link: 'https://jonnybravo58.github.io/my-portfolio/quote-generator.html'
    },
    {
      emoji: '🎯',
      title: 'Progress Tracker',
      description: 'Gamified XP tracker with levels, activity log and animated score counter.',
      tags: ['JavaScript', 'DOM', 'localStorage', 'CSS'],
      link: 'https://jonnybravo58.github.io/my-portfolio/score-counter.html'
    },
    {
      emoji: '🌙',
      title: 'Dark / Light Mode',
      description: 'Full theme toggle with localStorage saving user preference across sessions.',
      tags: ['JavaScript', 'classList', 'localStorage'],
      link: 'https://jonnybravo58.github.io/my-portfolio'
    },
    {
      emoji: '⚛️',
      title: 'React Portfolio',
      description: 'This portfolio rebuilt in React with components, hooks and modern JavaScript.',
      tags: ['React', 'JSX', 'useState', 'useEffect'],
      link: '#'
    }
  ];

  return (
    <section id="projects" style={{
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
        What I've Built
      </p>
      <h2 style={{
        fontSize: '40px',
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: '48px'
      }}>
        Projects 🚀
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '16px'
      }}>
        {projects.map(project => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;