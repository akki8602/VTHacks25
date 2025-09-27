export default function RecommendationCard({ recommendation, onClick, onAdd }) {
  return (
    <div className="p-4 bg-white shadow rounded-lg flex justify-between items-center">
      <div>
        <h3 className="font-bold">{recommendation.title}</h3>
        <p className="text-sm text-gray-600">{recommendation.impact}</p>
      </div>
      <div className="flex space-x-2">
        <button onClick={onClick} className="text-blue-500">View</button>
        <button onClick={onAdd} className="text-green-600">Add</button>
      </div>
    </div>
  );
}
