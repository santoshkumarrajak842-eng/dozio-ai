import { useState } from "react";
import {
  Sparkles,
  MessageSquare,
  Camera,
  BriefcaseBusiness,
  GraduationCap,
  FileText,
  ArrowUpRight,
  Zap,
  Clock3,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ToolCard from "./components/ToolCard";
import MessageStudio from "./components/MessageStudio";
import ContentStudio from "./components/ContentStudio";
import CareerStudio from "./components/CareerStudio";
import StudyStudio from "./components/StudyStudio";
import DocumentStudio from "./components/DocumentStudio";

const tools = [
  {
    title: "AI Message Studio",
    description: "Write emails, replies and professional messages.",
    icon: MessageSquare,
    color: "purple",
  },
  {
    title: "AI Content Studio",
    description: "Create captions, bios and reel scripts.",
    icon: Camera,
    color: "pink",
  },
  {
    title: "AI Career Studio",
    description: "Prepare for careers, interviews and exams.",
    icon: BriefcaseBusiness,
    color: "blue",
  },
  {
    title: "AI Study Studio",
    description: "Create notes, solve doubts and practice MCQs.",
    icon: GraduationCap,
    color: "green",
  },
  {
    title: "AI Document Studio",
    description: "Create applications, letters and reports.",
    icon: FileText,
    color: "orange",
  },
];

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [prompt, setPrompt] = useState("");

  const selectedTool = tools.find(
    (tool) => tool.title === activePage
  );

  return (
    <div className="app-layout">
      <Sidebar
        activeItem={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <Header />

        <section className="dashboard-content">
          {activePage === "Dashboard" ? (
            <>
              <div className="welcome-row">
                <div>
                  <div className="welcome-tag">
                    <Sparkles size={14} />
                    YOUR PERSONAL AI WORKSPACE
                  </div>

                  <h1>
                    Make things happen.
                    <br />
                    <span>With AI.</span>
                  </h1>

                  <p className="welcome-description">
                    Your ideas deserve more than just a blank page.
                    <br />
                    Tell DOZIO what you need. Let's make it happen.
                  </p>
                </div>

                <div className="welcome-decoration">
                  <div className="glow-circle">
                    <Sparkles size={55} />
                  </div>
                </div>
              </div>

              <section className="ai-prompt-card">
                <div className="prompt-heading">
                  <div className="prompt-icon">
                    <Sparkles size={19} />
                  </div>

                  <div>
                    <h2>What can I help you with?</h2>
                    <p>Describe your task and choose a workspace.</p>
                  </div>
                </div>

                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Example: Create NCERT Biology notes..."
                />

                <div className="prompt-bottom">
                  <span>
                    <Zap size={14} /> AI-powered workspace
                  </span>

                  <button
                    disabled={!prompt.trim()}
                    onClick={() => setActivePage("AI Message Studio")}
                  >
                    Get Started <ArrowUpRight size={16} />
                  </button>
                </div>
              </section>

              <div className="section-heading">
                <div>
                  <h2>Explore your workspace</h2>
                  <p>Everything you need, all in one place.</p>
                </div>
              </div>

              <div className="tools-grid">
                {tools.map((tool) => (
                  <ToolCard
                    key={tool.title}
                    icon={tool.icon}
                    title={tool.title}
                    description={tool.description}
                    color={tool.color}
                    onClick={() => setActivePage(tool.title)}
                  />
                ))}
              </div>

              <section className="bottom-grid">
                <div className="bottom-card">
                  <div className="bottom-card-icon">
                    <Clock3 size={20} />
                  </div>

                  <h3>Recent activity</h3>
                  <p>Your recent AI creations will appear here.</p>
                  <span className="empty-label">No activity yet</span>
                </div>

                <div className="bottom-card pro-card">
                  <div className="bottom-card-icon">
                    <Zap size={20} />
                  </div>

                  <h3>More power. More possibilities.</h3>
                  <p>Discover what's possible with DOZIO AI.</p>
                </div>
              </section>
            </>
          ) : activePage === "AI Message Studio" ? (
            <MessageStudio />
          ) : activePage === "AI Content Studio" ? (
            <ContentStudio />
          ) : activePage === "AI Career Studio" ? (
            <CareerStudio />
          ) : activePage === "AI Study Studio" ? (
            <StudyStudio />
          ) : activePage === "AI Document Studio" ? (
            <DocumentStudio />
          ) : (
            <section className="ai-prompt-card">
              <div className="welcome-tag">
                <Sparkles size={14} /> DOZIO AI WORKSPACE
              </div>

              <h1>{selectedTool?.title || activePage}</h1>

              <p className="welcome-description">
                {selectedTool?.description ||
                  "Manage your personal AI workspace."}
              </p>

              <p style={{ marginTop: "20px", color: "#9292a8" }}>
                This workspace will be available in a future update.
              </p>
            </section>
          )}
        </section>

        <footer
          style={{
            textAlign: "center",
            padding: "22px 10px",
            color: "#9292a8",
            fontSize: "12px",
            borderTop: "1px solid rgba(255,255,255,0.07)",
            marginTop: "20px",
          }}
        >
          <div>© 2026 DOZIO AI · ALL RIGHTS RESERVED</div>

          <div
            style={{
              color: "#ffffff",
              fontWeight: "600",
              marginTop: "7px",
            }}
          >
            Founded by Om Rajak
          </div>

          <div style={{ marginTop: "4px" }}>
            DIBRUGARH · ASSAM · INDIA
          </div>
        </footer>
      </main>
    </div>
  );
}