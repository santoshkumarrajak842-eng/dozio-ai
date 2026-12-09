import { useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  ArrowUpRight,
  WandSparkles,
} from "lucide-react";

import "./CareerStudio.css";
function cleanAIText(text) {
  return text
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}
export default function StudioBuilder({ config }) {
  const [activeModule, setActiveModule] = useState(config.modules[0].name);
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [details, setDetails] = useState("");
  const [language, setLanguage] = useState("English");
  const [level, setLevel] = useState("Beginner");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const selected = config.modules.find(
    (item) => item.name === activeModule
  );

  async function generateResult() {
    if (loading) return;

    if (!topic.trim() && !details.trim()) {
      setError("Please enter a topic or describe your request.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");
    setCopied(false);

    const prompt = `
You are DOZIO AI, a helpful ${config.type} assistant.

Task: ${activeModule}
Subject: ${subject || "Not specified"}
Topic: ${topic || "Not specified"}
Level: ${level}
Language: ${language}

User requirements:
${details || "Create a useful and complete response."}

Instructions:
${selected.instruction}

Write a well-organized, accurate and useful response.
Use clear headings, paragraphs and bullet points.
Avoid unnecessary repetition.
Do not invent facts or claim certainty where information is unavailable.
Respond in the selected language.
`;

    try {
      const response = await fetch("https://dozio-ai.onrender.com/api/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          messageType: activeModule,
          tone: "Clear, accurate and helpful",
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "AI generation failed.");
      }

      if (!data.result) {
        throw new Error("AI returned an empty response.");
      }

      setResult(data.result);
    } catch (err) {
      setError(err.message || "Unable to connect to DOZIO AI.");
    } finally {
      setLoading(false);
    }
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
    } catch {
      setError("Unable to copy. Please copy manually.");
    }
  }

  return (
    <section className="career-studio">
      <div className="career-hero">
        <div className="career-eyebrow">
          <Sparkles size={14} />
          DOZIO AI <span>/</span> {config.type.toUpperCase()} WORKSPACE
        </div>

        <div className="career-hero-row">
          <div>
            <h1>
              {config.heading}
              <br />
              <span>{config.subheading}</span>
            </h1>
            <p>{config.description}</p>
          </div>

          <div className="career-hero-icon">
            <WandSparkles size={43} />
          </div>
        </div>
      </div>

      <div className="career-module-heading">
        <div>
          <h2>Explore your workspace</h2>
          <p>Choose a tool to get started.</p>
        </div>
        <span>{String(config.modules.length).padStart(2, "0")} MODULES</span>
      </div>

      <div className="career-module-grid">
        {config.modules.map((module) => {
          const Icon = module.icon;
          const active = activeModule === module.name;

          return (
            <button
              type="button"
              key={module.name}
              className={`career-module ${active ? "active" : ""}`}
              onClick={() => {
                setActiveModule(module.name);
                setResult("");
                setError("");
                setCopied(false);
              }}
            >
              <div className="career-module-icon">
                <Icon size={21} />
              </div>

              <div className="career-module-text">
                <h3>{module.name}</h3>
                <p>{module.description}</p>
              </div>

              <ArrowUpRight
                size={17}
                className="career-module-arrow"
              />
            </button>
          );
        })}
      </div>

      <div className="career-workspace">
        <div className="career-form-panel">
          <div className="career-panel-heading">
            <div className="career-panel-icon">
              <WandSparkles size={20} />
            </div>

            <div>
              <h2>{activeModule}</h2>
              <p>{selected.description}</p>
            </div>
          </div>

          <div className="career-field">
            <label>01 / SUBJECT OR CATEGORY</label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={config.subjectPlaceholder}
            />
          </div>

          <div className="career-field">
            <label>02 / TOPIC OR TITLE</label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={config.topicPlaceholder}
            />
          </div>

          <div className="career-settings">
            <div className="career-field">
              <label>03 / LEVEL</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="career-field">
              <label>04 / LANGUAGE</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Hinglish</option>
              </select>
            </div>
          </div>

          <div className="career-field">
            <label>05 / ADDITIONAL DETAILS</label>
            <textarea
              value={details}
              maxLength={4000}
              onChange={(e) => setDetails(e.target.value)}
              placeholder={config.detailsPlaceholder}
            />

            <div className="career-input-hint">
              <span>More details help improve your result.</span>
              <span>{details.length}/4000</span>
            </div>
          </div>

          {error && (
            <div className="career-error">{error}</div>
          )}

          <button
            className="career-generate"
            disabled={loading || (!topic.trim() && !details.trim())}
            onClick={generateResult}
          >
            {loading ? (
              <>
                <span className="career-spinner" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate with AI
                <ArrowUpRight size={17} />
              </>
            )}
          </button>

          <div className="career-powered">
            <Sparkles size={13} />
            POWERED BY DOZIO AI
          </div>
        </div>

        <div className="career-result-panel">
          <div className="career-result-heading">
            <div>
              <span>YOUR PERSONAL WORKSPACE</span>
              <h2>AI Result</h2>
            </div>

            <div className="career-result-icon">
              <Sparkles size={21} />
            </div>
          </div>

          <div className="career-result-body">
            {loading ? (
              <div className="career-empty">
                <div className="career-empty-icon career-pulse">
                  <WandSparkles size={32} />
                </div>
                <h3>Preparing your result</h3>
                <p>DOZIO AI is working on your request.</p>
              </div>
            ) : result ? (
              <div className="career-output">
                <div className="career-output-label">
                  {activeModule} · {language}
                </div>

               <div className="career-generated-text">{cleanAIText(result)}</div>

                <button
                  className="career-copy"
                  onClick={copyResult}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied successfully" : "Copy result"}
                </button>
              </div>
            ) : (
              <div className="career-empty">
                <div className="career-empty-icon">
                  <WandSparkles size={32} />
                </div>
                <h3>Your workspace is ready.</h3>
                <p>
                  Choose a module, describe your requirements
                  and generate your AI result.
                </p>
              </div>
            )}
          </div>

          <div className="career-result-footer">
            <span><Sparkles size={12} /> DOZIO AI</span>
            <span>CREATE · LEARN · GROW</span>
          </div>
        </div>
      </div>
    </section>
  );
}