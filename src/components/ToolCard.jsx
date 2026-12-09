export default function ToolCard({ icon: Icon, title, description, color, onClick }) {
  return (
    <button className="tool-card" onClick={onClick}>
      <div className={`tool-icon ${color}`}>
        <Icon size={23} />
      </div>

      <div className="tool-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <span className="tool-arrow">↗</span>
    </button>
  );
}