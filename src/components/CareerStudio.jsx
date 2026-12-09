import { useState } from "react";
import {
  Sparkles,
  FileText,
  Users,
  BookOpen,
  ClipboardList,
  CalendarDays,
  Compass,
  Copy,
  Check,
  ArrowUpRight,
  WandSparkles,
} from "lucide-react";

import "./CareerStudio.css";

const modules = [
  {
    name: "Resume Builder",
    icon: FileText,
    description: "Create a professional resume and CV.",
  },
  {
    name: "Interview Prep",
    icon: Users,
    description: "Practice interview questions and answers.",
  },
  {
    name: "Exam Preparation",
    icon: BookOpen,
    description: "Prepare for competitive examinations.",
  },
  {
    name: "Practice MCQs",
    icon: ClipboardList,
    description: "Generate topic-wise practice questions.",
  },
  {
    name: "Study Planner",
    icon: CalendarDays,
    description: "Build a personalized study timetable.",
  },
  {
    name: "Career Guidance",
    icon: Compass,
    description: "Explore courses and career opportunities.",
  },
];

const exams = [
  "UPSC",
  "SSC",
  "Banking",
  "Railway",
  "NEET",
  "CUET",
  "Assam State Exams",
  "Other",
];

export default function CareerStudio() {
  const [activeModule, setActiveModule] = useState("Exam Preparation");
  const [exam, setExam] = useState("UPSC");
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [details, setDetails] = useState("");
  const [language, setLanguage] = useState("English");
  const [level, setLevel] = useState("Beginner");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedModule = modules.find(
    (item) => item.name === activeModule
  );

  function buildInstruction() {
    const common = `
      Selected module: ${activeModule}.
      Exam: ${exam}.
      Subject: ${subject || "Not specified"}.
      Topic: ${topic || "Not specified"}.
      Student level: ${level}.
      Language: ${language}.
      Additional details: ${details || "None"}.
    `;

    const instructions = {
      "Resume Builder": `
        Create a professional and ATS-friendly resume draft.
        Include suitable sections such as profile summary, education,
        skills, projects, experience and achievements.
        Do not invent personal details, qualifications or work experience.
        Use clear placeholders wherever information is missing.
      `,
      "Interview Prep": `
        Prepare an interview practice session.
        Provide relevant questions, sample answers, tips and common mistakes.
        Keep answers clear, practical and suitable for the selected level.
      `,
      "Exam Preparation": `
        Create a structured exam preparation guide.
        Include important concepts, topic-wise preparation,
        suggested revision strategy, study approach and practice advice.
        Keep information relevant to the selected exam and subject.
        Do not claim that any question is guaranteed to appear in an exam.
      `,
      "Practice MCQs": `
        Create 10 multiple-choice practice questions on the selected topic.
        Each question must have four options labelled A, B, C and D.
        Provide the correct answer and a short explanation after the questions.
        Keep questions appropriate for the selected exam and level.
      `,
      "Study Planner": `
        Create a realistic daily and weekly study timetable.
        Include learning sessions, revision, practice questions and breaks.
        Adapt the plan to the selected exam, subject and available details.
        Do not assume a study duration if the user has not specified one.
      `,
      "Career Guidance": `
        Provide career guidance based on the user's interests and details.
        Explain suitable career paths, required skills, education,
        eligibility considerations and possible next steps.
        Clearly mention when eligibility details should be verified
        from the official institution or recruitment notification.
      `,
    };

    return `${common}\n\n${instructions[activeModule]}\n\nUser's request: ${details || topic || "Please create a useful guide for me."}`;
  }

  async function generateResult() {
    setError("");
    setResult("");
    setCopied(false);

    if (
      activeModule !== "Resume Builder" &&
      !topic.trim() &&
      !details.trim()
    ) {
      setError("Please enter a topic or describe what you need.");
      return;
    }

    if (activeModule === "Resume Builder" && !details.trim()) {
      setError("Please enter your education, skills or other details.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: buildInstruction(),
          messageType: activeModule,
          tone: "Clear and helpful",
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "AI generation failed.");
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
    <section className="career-studio">
      <div className="career-hero">
        <div className="career-eyebrow">
          <Sparkles size={14} />
          DOZIO AI <span>/</span> CAREER & EXAM WORKSPACE
        </div>

        <div className="career-hero-row">
          <div>
            <h1>
              Your next chapter
              <br />
              <span>starts with preparation.</span>
            </h1>

            <p>
              Prepare smarter, build your skills and move
              towards your goals with AI.
            </p>
          </div>

          <div className="career-hero-icon">
            <GraduationCapIcon />
          </div>
        </div>
      </div>

      <div className="career-module-heading">
        <div>
          <h2>Explore your workspace</h2>
          <p>Choose what you want to work on.</p>
        </div>
        <span>06 MODULES</span>
      </div>

      <div className="career-module-grid">
        {modules.map((module) => {
          const Icon = module.icon;
          const active = activeModule === module.name;

          return (
            <button
              type="button"
              key={module.name}
              className={`career-module ${active ? "active" : ""}`}
              onClick={() => {
                setActiveModule(module.name);
                setError("");
                setResult("");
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

              <ArrowUpRight size={17} className="career-module-arrow" />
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
              <p>{selectedModule?.description}</p>
            </div>
          </div>

          <div className="career-field">
            <label>01 / SELECT EXAM</label>
            <select
              value={exam}
              onChange={(e) => setExam(e.target.value)}
            >
              {exams.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="career-field">
            <label>02 / SUBJECT</label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Example: Physics, History, Reasoning..."
            />
          </div>

          <div className="career-field">
            <label>03 / TOPIC OR AREA</label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Example: Indian Polity, Genetics, Algebra..."
            />
          </div>

          <div className="career-settings">
            <div className="career-field">
              <label>04 / LEVEL</label>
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
              <label>05 / LANGUAGE</label>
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
            <label>06 / ADDITIONAL DETAILS</label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              maxLength={4000}
              placeholder={
                activeModule === "Resume Builder"
                  ? "Enter your education, skills, projects, achievements and experience. Do not include private information."
                  : "Tell AI exactly what you want to prepare or learn..."
              }
            />
            <div className="career-input-hint">
              <span>Give details for a better result.</span>
              <span>{details.length}/4000</span>
            </div>
          </div>

          {error && (
            <div className="career-error">{error}</div>
          )}

          <button
            className="career-generate"
            onClick={generateResult}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="career-spinner" />
                Preparing your result...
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
                <h3>Working on your request</h3>
                <p>DOZIO AI is preparing your result.</p>
              </div>
            ) : result ? (
              <div className="career-output">
                <div className="career-output-label">
                  {activeModule} · {language}
                </div>

                <div className="career-generated-text">
                  {result}
                </div>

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

                <h3>Your progress starts here.</h3>
                <p>
                  Select a module, enter your details and
                  generate your personalized AI result.
                </p>
              </div>
            )}
          </div>

          <div className="career-result-footer">
            <span><Sparkles size={12} /> DOZIO AI</span>
            <span>LEARN · PREPARE · GROW</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function GraduationCapIcon() {
  return <BookOpen size={43} />;
}