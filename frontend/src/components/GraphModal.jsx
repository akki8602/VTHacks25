export default function GraphModal({ goal, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-6 w-2/3">
        <h3 className="text-lg font-bold mb-4">Projection for {goal.title}</h3>
        <div className="h-64 flex items-center justify-center border">
          📈 Compounding graph goes here
        </div>
        <button
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
