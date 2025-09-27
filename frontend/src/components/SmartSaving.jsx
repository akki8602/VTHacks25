import { useState } from "react";
import RecommendationCard from "./RecommendationCard";
import GoalSidebar from "./GoalSidebar";
import GraphModal from "./GraphModal";
import GoalProgress from "./GoalProgress";

export default function SmartSaving({ recommendations }) {
  const [goals, setGoals] = useState([]);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [modalGoal, setModalGoal] = useState(null);

  const handleAddGoal = (goal) => {
    if (!goals.find((g) => g.title === goal.title)) {
      setGoals([...goals, goal]);
    }
  };

  return (
    <div className="flex h-full">
      {/* Left sidebar */}
      <GoalSidebar goals={goals} onSelect={setSelectedGoal} />

      {/* Main content */}
      <div className="flex-1 p-6">
        <h2 className="text-xl font-bold mb-4">Recommendations</h2>
        <div className="grid grid-cols-2 gap-4">
          {recommendations.map((r, idx) => (
            <RecommendationCard
              key={idx}
              recommendation={r}
              onClick={() => setModalGoal(r)}
              onAdd={() => handleAddGoal(r)}
            />
          ))}
        </div>

        {/* Selected goal progress */}
        {selectedGoal && (
          <div className="mt-6">
            <h3 className="font-bold mb-2">{selectedGoal.title}</h3>
            <GoalProgress goal={selectedGoal} />
          </div>
        )}
      </div>

      {/* Modal for graph */}
      {modalGoal && (
        <GraphModal goal={modalGoal} onClose={() => setModalGoal(null)} />
      )}
    </div>
  );
}
