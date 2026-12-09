import { useState } from "react";
import {
  Sparkles,
  Send,
  Mail,
  MessageSquare,
  Copy,
  Check,
  LoaderCircle,
} from "lucide-react";
function cleanAIText(text) {
  return text
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}
export default function MessageStudio() {
  const [messageType, setMessageType] = useState("Professional Email");
  const [tone, setTone] = useState("Professional");
  const [language, setLanguage] = useState("English");
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const types = [
    "Professional Email",
    "WhatsApp Message",
    "Formal Application",
    "Social Media Reply",
    "Business Message",
  ];

  const generateMessage = async () => {
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setError("");
    setResult("");
    setCopied(false);

    try {
      const response = await fetch("https://dozio-ai.onrender.com/api/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          messageType,
          tone,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setResult(data.result);
    } catch (err) {
      setError(
        err.message || "Unable to connect to DOZIO AI. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
    } catch {
      setError("Unable to copy. Please select and copy the text manually.");
    }
  };

  return (
    <div className="studio-page">
      <div className="studio-heading">
        <div className="welcome-tag">
          <Sparkles size={14} /> DOZIO AI MESSAGE STUDIO
        </div>

        <h1>Words that make an impact.</h1>
        <p>Create clear, professional and engaging messages with AI.</p>
      </div>

      <div className="studio-layout">
        <section className="studio-form">
          <h2>
            <MessageSquare size={19} />
            Create your message
          </h2>

          <label>Message type</label>

          <div className="type-grid">
            {types.map((type) => (
              <button
                key={type}
                className={
                  messageType === type
                    ? "type-option selected"
                    : "type-option"
                }
                onClick={() => setMessageType(type)}
              >
                {type}
              </button>
            ))}
          </div>

          <label>Describe what you need</label>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: Write a polite message asking about course fees..."
          />

          <label>Tone</label>

          <select value={tone} onChange={(e) => setTone(e.target.value)}>
            <option>Professional</option>
            <option>Friendly</option>
            <option>Casual</option>
            <option>Formal</option>
            <option>Confident</option>
          </select>

          <label>Language</label>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Hinglish</option>
          </select>

          <button
            className="generate-button"
            disabled={!prompt.trim() || loading}
            onClick={generateMessage}
          >
            {loading ? (
              <>
                <LoaderCircle size={17} className="spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={17} />
                Generate Message
                <Send size={16} />
              </>
            )}
          </button>
        </section>

        <section className="studio-result">
          <div className="result-top">
            <div>
              <span className="result-label">YOUR RESULT</span>
              <h2>AI-generated message</h2>
            </div>

            <div className="result-icon">
              <Mail size={21} />
            </div>
          </div>

          {loading ? (
            <div className="result-empty">
              <div className="result-empty-icon">
                <LoaderCircle size={30} className="spin" />
              </div>
              <h3>Creating your message...</h3>
              <p>DOZIO AI is working on your request.</p>
            </div>
          ) : error ? (
            <div className="result-empty">
              <h3>Something went wrong</h3>
              <p>{error}</p>
            </div>
          ) : result ? (
            <div className="result-content">
              <p>{cleanAIText(result)}</p>
            </div>
          ) : (
            <div className="result-empty">
              <div className="result-empty-icon">
                <Sparkles size={30} />
              </div>
              <h3>Your message will appear here</h3>
              <p>
                Describe your requirements and generate your first message.
              </p>
            </div>
          )}

          <div className="result-footer">
            <span>
              <MessageSquare size={14} />
              {tone} · {language}
            </span>

            <button
              disabled={!result}
              onClick={copyResult}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}