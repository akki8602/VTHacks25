import { useState } from "react";

export default function StepOnboarding({ onComplete }) {
  // Static questions (replaceable later)
  const questions = [
    { key: "name", text: "Hi! What's your name?" },
    { key: "income", text: "What's your monthly income?" },
    { key: "expense", text: "What's your biggest expense?" },
    { key: "goal", text: "What's one financial goal you'd like to achieve?" }
  ];

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [input, setInput] = useState("");

  const handleNext = () => {
    if (!input.trim()) return;

    const currentKey = questions[step].key;
    setAnswers((prev) => ({ ...prev, [currentKey]: input }));

    if (step + 1 < questions.length) {
      setStep(step + 1);
      setInput("");
    } else {
      // ✅ All done → pass collected JSON up
      if (onComplete) {
        onComplete({ ...answers, [currentKey]: input });
      }
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-md text-center">
        <h2 className="text-xl font-bold mb-6">{questions[step].text}</h2>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg mb-4"
          placeholder="Type your answer..."
        />

        <button
          onClick={handleNext}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          {step + 1 < questions.length ? "Next ➡️" : "Finish 🎉"}
        </button>

        {/* Progress indicator */}
        <div className="mt-4 text-sm text-gray-500">
          Step {step + 1} of {questions.length}
        </div>
      </div>
    </div>
  );
}
