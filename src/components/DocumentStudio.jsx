import {
  FileText,
  Mail,
  BriefcaseBusiness,
  ClipboardList,
  FileBarChart,
  BookOpen,
} from "lucide-react";

import StudioBuilder from "./StudioBuilder";

const config = {
  type: "Document",
  heading: "Every document.",
  subheading: "Made more effortless.",
  description:
    "Create professional documents, applications and written work with AI.",

  subjectPlaceholder: "Example: Education, Business, Personal...",
  topicPlaceholder: "Example: Leave Application, Project Report...",
  detailsPlaceholder:
    "Describe the purpose, recipient, required information, format and other instructions...",

  modules: [
    {
      name: "Formal Application",
      icon: FileText,
      description: "Create formal applications.",
      instruction:
        "Write a properly structured formal application with recipient, subject, respectful greeting, body and closing. Use placeholders for missing personal details.",
    },
    {
      name: "Professional Letter",
      icon: Mail,
      description: "Write clear professional letters.",
      instruction:
        "Create a polished professional letter with an appropriate greeting, clear purpose, organized body and professional closing.",
    },
    {
      name: "Resume / CV",
      icon: BriefcaseBusiness,
      description: "Prepare a professional resume.",
      instruction:
        "Create an ATS-friendly resume structure. Never invent qualifications, experience or achievements. Use placeholders for missing details.",
    },
    {
      name: "Assignment",
      icon: BookOpen,
      description: "Prepare organized assignments.",
      instruction:
        "Create a well-structured assignment with a suitable introduction, main sections and conclusion. Match the requested academic level.",
    },
    {
      name: "Report Writing",
      icon: FileBarChart,
      description: "Create structured reports.",
      instruction:
        "Write a professional report with title, purpose, sections, findings and conclusion. Do not invent data or research findings.",
    },
    {
      name: "Text Summarizer",
      icon: ClipboardList,
      description: "Make long text easier to understand.",
      instruction:
        "Summarize the supplied material while preserving its key meaning, facts and terminology. Do not add unsupported information.",
    },
  ],
};

export default function DocumentStudio() {
  return <StudioBuilder config={config} />;
}