import { useState } from "react";
import StepOnboarding from "./components/StepOnboarding";
import Recommendations from "./pages/Recommendations";

// Mock data for now (later will come from backend or LLM)
const mockData = {
  recommendations: {
    goals: [
      { title: "Cut coffee spending", impact: "Save $120 in 6 months", progress: 0.25 },
      { title: "Skip Uber rides", impact: "Save $240 in a year", progress: 0.1 }
    ],
    smart_spending: []
  }
};

function App() {
  const [finishedData, setFinishedData] = useState(null);

  const handleComplete = (answers) => {
    console.log("Collected answers:", answers);
    setFinishedData({ ...mockData, user: answers }); // attach answers + mock recs
  };

  return (
    <>
      {!finishedData ? (
        <StepOnboarding onComplete={handleComplete} />
      ) : (
        <Recommendations data={finishedData} />
      )}
    </>
  );
}

export default App;
