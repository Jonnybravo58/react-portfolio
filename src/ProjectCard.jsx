function ProjectCard({ title, description, emoji }) {
  return (
    <div style={{
      background: "#1a1a2e",
      border: "1px solid #6ee7b7",
      borderRadius: "12px",
      padding: "20px",
      marginBottom: "16px",
      color: "#e2e8f0"
    }}>
      <h2>{emoji} {title}</h2>
      <p style={{ color: "#94a3b8" }}>{description}</p>
    </div>
  );
}

export default ProjectCard;