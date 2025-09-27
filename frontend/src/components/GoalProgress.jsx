export default function GoalProgress({ goal }) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-4">
      <div
        className="bg-green-500 h-4 rounded-full"
        style={{ width: `${(goal.progress || 0.3) * 100}%` }}
      ></div>
    </div>
  );
}
