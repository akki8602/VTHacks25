export default function Tabs({ activeTab, onChange }) {
  return (
    <div className="flex border-b bg-white">
      <button
        className={`flex-1 py-3 ${activeTab === "saving" ? "font-bold border-b-2 border-blue-500" : ""}`}
        onClick={() => onChange("saving")}
      >
        Smart Saving
      </button>
      <button
        className={`flex-1 py-3 ${activeTab === "spending" ? "font-bold border-b-2 border-blue-500" : ""}`}
        onClick={() => onChange("spending")}
      >
        Smart Spending
      </button>
    </div>
  );
}
