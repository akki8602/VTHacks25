export default function GoalSidebar({ goals, onSelect }) {
  return (
    <div className="w-64 bg-white shadow p-4">
      <h2 className="text-lg font-bold mb-4">Your Goals</h2>
      <ul>
        {goals.map((g, idx) => (
          <li key={idx} className="mb-2">
            <button
              className="text-blue-600 hover:underline"
              onClick={() => onSelect(g)}
            >
              {g.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
