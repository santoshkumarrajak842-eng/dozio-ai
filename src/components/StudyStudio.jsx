import {
  BookOpen,
  ClipboardList,
  Lightbulb,
  CalendarDays,
  FileText,
} from "lucide-react";

import StudioBuilder from "./StudioBuilder";

const config = {
  type: "Study",
  heading: "Learn smarter.",
  subheading: "Grow with knowledge.",
  description:
    "Understand concepts, prepare notes and improve your learning with AI.",

  subjectPlaceholder: "Example: Physics, Biology, Chemistry...",
  topicPlaceholder: "Example: Laws of Motion, Cell Division...",
  detailsPlaceholder:
    "Enter your class, board, chapter requirements or your specific doubt...",

  modules: [
    {
      name: "NCERT Notes",
      icon: BookOpen,
      description: "Create chapter-wise study notes.",
      instruction:
        "Create clear, structured study notes. When a specific NCERT textbook or edition is requested, do not claim exact textbook wording unless verified. Separate textbook-based content from additional explanations.",
    },
    {
      name: "Practice MCQs",
      icon: ClipboardList,
      description: "Practice multiple-choice questions.",
      instruction:
        "Create 10 relevant MCQs with four options each. Give the correct answer and a concise explanation. Avoid ambiguous questions.",
    },
    {
      name: "Doubt Solver",
      icon: Lightbulb,
      description: "Understand difficult concepts step by step.",
      instruction:
        "Explain the user's doubt step by step in simple language. Include examples and formulas where relevant. Show calculations clearly.",
    },
    {
      name: "Chapter Summary",
      icon: FileText,
      description: "Revise important chapter concepts.",
      instruction:
        "Create a concise and organized chapter summary with key concepts, definitions and important points. Do not invent textbook-specific claims.",
    },
    {
      name: "Study Planner",
      icon: CalendarDays,
      description: "Build a personalized study timetable.",
      instruction:
        "Create a realistic study plan. Include learning, revision, practice and breaks. Ask for missing schedule details through clear assumptions rather than presenting them as facts.",
    },
  ],
};

export default function StudyStudio() {
  return <StudioBuilder config={config} />;
}