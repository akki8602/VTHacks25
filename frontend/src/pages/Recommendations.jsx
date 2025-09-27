import { useState } from "react";
import Tabs from "../components/Tabs";
import SmartSaving from "../components/SmartSaving";
import SmartSpending from "../components/SmartSpending";

export default function Recommendations({ data }) {
  const [activeTab, setActiveTab] = useState("saving");

  return (
    <div className="h-screen flex flex-col">
      <Tabs activeTab={activeTab} onChange={setActiveTab} />

      <div className="flex-1 bg-gray-100 p-4">
        {activeTab === "saving" ? (
          <SmartSaving recommendations={data.recommendations?.goals || []} />
        ) : (
          <SmartSpending />
        )}
      </div>
    </div>
  );
}
