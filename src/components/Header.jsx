import { Search, Bell, ChevronDown, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="top-header">
      <div className="header-left">
        <div className="mobile-brand">DOZIO <span>AI</span></div>
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </div>
      </div>

      <div className="header-right">
        <button className="language-button">
          <Sparkles size={16} />
          English
          <ChevronDown size={14} />
        </button>

        <button className="notification-button">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="avatar">O</div>
          <div className="profile-info">
            <strong>Welcome</strong>
            <span>Free Plan</span>
          </div>
          <ChevronDown size={15} />
        </div>
      </div>
    </header>
  );
}