import { useState } from "react";

const EXAMS = [
  { id: "ap-bio", label: "AP Biology", type: "AP" },
  { id: "ap-history", label: "AP US History", type: "AP" },
  { id: "ap-english", label: "AP English Literature", type: "AP" },
  { id: "ib-history", label: "IB History HL", type: "IB" },
  { id: "ib-english", label: "IB English A HL", type: "IB" },
  { id: "ib-math", label: "IB Math AA HL", type: "IB" },
];

export default function ExamPrepView() {
  const [selected, setSelected] = useState("");
  const [started, setStarted] = useState(false);

  if (started && selected) {
    return <PrepResults examId={selected} onBack={() => setStarted(false)} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-12 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Exam Prep Zone</h1>
      <p className="text-muted-foreground mb-8">
        Select your exam. We'll analyze past paper patterns and give you
        targeted practice.
      </p>
      <div className="grid grid-cols-1 gap-3 mb-8">
        {EXAMS.map((exam) => (
          <button
            key={exam.id}
            onClick={() => setSelected(exam.id)}
            className={`w-full text-left px-5 py-4 rounded-xl border transition-all
              ${
                selected === exam.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card hover:border-primary/50"
              }`}
          >
            <span className="font-medium">{exam.label}</span>
            <span className="ml-3 text-xs text-muted-foreground">
              {exam.type}
            </span>
          </button>
        ))}
      </div>
      <button
        disabled={!selected}
        onClick={() => setStarted(true)}
        className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold
          disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
      >
        Analyze Past Papers →
      </button>
    </div>
  );
}

function PrepResults({
  examId,
  onBack,
}: {
  examId: string;
  onBack: () => void;
}) {
  const exam = EXAMS.find((e) => e.id === examId);
  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-12 max-w-2xl mx-auto">
      <button
        onClick={onBack}
        className="text-sm text-muted-foreground hover:text-foreground mb-6 flex items-center gap-1"
      >
        ← Back
      </button>
      <h2 className="text-2xl font-bold mb-1">{exam?.label}</h2>
      <p className="text-muted-foreground mb-8">
        Pattern analysis coming soon. AI integration in progress.
      </p>
      <div className="grid gap-4">
        {[
          "Most Frequent Question Types",
          "High-Yield Topics",
          "Practice Session",
        ].map((section) => (
          <div
            key={section}
            className="rounded-xl border border-border bg-card px-5 py-4"
          >
            <p className="font-medium">{section}</p>
            <p className="text-sm text-muted-foreground mt-1">
              — AI integration coming soon
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
