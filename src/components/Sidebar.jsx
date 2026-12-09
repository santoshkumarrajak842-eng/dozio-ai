import {
  LayoutDashboard,
  MessageSquare,
  Sparkles,
  BriefcaseBusiness,
  GraduationCap,
  FileText,
  History,
  Settings,
  Crown,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "AI Message Studio", icon: MessageSquare },
  { name: "AI Content Studio", icon: Sparkles },
  { name: "AI Career Studio", icon: BriefcaseBusiness },
  { name: "AI Study Studio", icon: GraduationCap },
  { name: "AI Document Studio", icon: FileText },
  { name: "History", icon: History },
  { name: "Settings", icon: Settings },
];

export default function Sidebar({ activeItem, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">D</div>
        <div>
          <h2>DOZIO<span> AI</span></h2>
          <p>YOUR PERSONAL AI WORKSPACE</p>
        </div>
      </div>

      <div className="workspace-label">WORKSPACE</div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`menu-item ${
                activeItem === item.name ? "active" : ""
              }`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="upgrade-card">
          <Crown size={22} />
          <h3>Unlock more with Pro</h3>
          <p>Get more AI power for your everyday work.</p>
          <button>Explore Pro</button>
        </div>

        <p className="sidebar-footer">© 2026 DOZIO AI</p>
      </div>
    </aside>
  );
}