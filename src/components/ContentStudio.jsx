import { useState } from "react";
import {
  Sparkles,
  Camera,
  PlayCircle,
  UserRound,
  Clapperboard,
  Copy,
  WandSparkles,
  Check,
  ArrowUpRight,
} from "lucide-react";

import "./ContentStudio.css";

const contentTypes = [
  { name: "Instagram Caption", icon: Camera },
  { name: "Reel Script", icon: Clapperboard },
  { name: "YouTube Description", icon: PlayCircle },
  { name: "Instagram Bio", icon: UserRound },
];
function cleanAIText(text) {
  return text
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}
export default function ContentStudio() {
  const [type, setType] = useState("Instagram Caption");
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("Creative");
  const [language, setLanguage] = useState("Hinglish");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function generateContent() {
    if (!prompt.trim()) {
      setError("Please describe the content you want.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");
    setCopied(false);

    try {
      const response = await fetch("https://dozio-ai.onrender.com/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          messageType: type,
          tone,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Generation failed.");
      }

      setResult(data.result);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
    } catch {
      setError("Unable to copy. Please copy the text manually.");
    }
  }

  return (
    <section className="content-studio">
      <div className="cs-header">
        <div className="cs-eyebrow">
          <Sparkles size={14} />
          DOZIO AI <span>/</span> CONTENT WORKSPACE
        </div>

        <div className="cs-title-row">
          <div>
            <h1>
              Create content that
              <br />
              <span>makes an impact.</span>
            </h1>

            <p>
              From a simple idea to something worth sharing.
              Let AI do the creative heavy lifting.
            </p>
          </div>

          <div className="cs-hero-icon">
            <WandSparkles size={43} />
          </div>
        </div>
      </div>

      <div className="cs-workspace">
        <div className="cs-form-panel">
          <div className="cs-panel-heading">
            <div className="cs-heading-icon">
              <WandSparkles size={19} />
            </div>

            <div>
              <h2>Build your content</h2>
              <p>Customize your creative direction.</p>
            </div>
          </div>

          <div className="cs-field">
            <label>01 / CONTENT FORMAT</label>

            <div className="cs-type-grid">
              {contentTypes.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    type="button"
                    key={item.name}
                    className={
                      type === item.name
                        ? "cs-type-option selected"
                        : "cs-type-option"
                    }
                    onClick={() => setType(item.name)}
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                    {type === item.name && (
                      <Check size={14} className="cs-type-check" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="cs-field">
            <label htmlFor="cs-prompt">02 / YOUR IDEA</label>

            <textarea
              id="cs-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your idea in detail...

Example: Create a stylish Instagram caption for a premium streetwear collection."
            />

            <div className="cs-input-hint">
              <span>Be as descriptive as you like.</span>
              <span>{prompt.length}/5000</span>
            </div>
          </div>

          <div className="cs-settings">
            <div className="cs-field">
              <label htmlFor="cs-tone">03 / TONE</label>
              <select
                id="cs-tone"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
              >
                <option>Creative</option>
                <option>Professional</option>
                <option>Funny</option>
                <option>Friendly</option>
                <option>Motivational</option>
                <option>Minimal</option>
              </select>
            </div>

            <div className="cs-field">
              <label htmlFor="cs-language">04 / LANGUAGE</label>
              <select
                id="cs-language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Hinglish</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="cs-error">
              {error}
            </div>
          )}

          <button
            className="cs-generate-button"
            onClick={generateContent}
            disabled={loading || !prompt.trim()}
          >
            {loading ? (
              <>
                <span className="cs-spinner" />
                Creating your content...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate content
                <ArrowUpRight size={17} />
              </>
            )}
          </button>

          <div className="cs-form-note">
            <Sparkles size={13} />
            Powered by DOZIO AI
          </div>
        </div>

        <div className="cs-result-panel">
          <div className="cs-result-top">
            <div>
              <span className="cs-result-eyebrow">YOUR CREATIVE SPACE</span>
              <h2>Your result</h2>
            </div>

            <div className="cs-result-symbol">
              <Sparkles size={21} />
            </div>
          </div>

          <div className="cs-result-content">
            {loading ? (
              <div className="cs-empty">
                <div className="cs-empty-icon cs-loading-icon">
                  <WandSparkles size={31} />
                </div>
                <h3>Creating something amazing</h3>
                <p>Your content is being generated. Just a moment.</p>
              </div>
            ) : result ? (
              <div className="cs-output">
                <div className="cs-output-meta">
                  <span>{type}</span>
                  <span>{language}</span>
                </div>

                <div className="cs-generated-text">
                  {cleanAIText(result)}
                </div>

                <button
                  className="cs-copy-button"
                  onClick={copyResult}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied successfully" : "Copy content"}
                </button>
              </div>
            ) : (
              <div className="cs-empty">
                <div className="cs-empty-icon">
                  <WandSparkles size={31} />
                </div>

                <h3>Your next big idea starts here.</h3>

                <p>
                  Choose a format, describe your idea and
                  your AI-generated content will appear here.
                </p>

                <div className="cs-empty-decoration">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          <div className="cs-result-bottom">
            <span><Sparkles size={12} /> DOZIO AI STUDIO</span>
            <span>CREATIVITY, SIMPLIFIED.</span>
          </div>
        </div>
      </div>
    </section>
  );
}