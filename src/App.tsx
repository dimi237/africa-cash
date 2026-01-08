import { useState } from "react";
import SwapReview from "./components/SwapReview";
import EnterDetails from "./components/EnterDetails";
import SuccessConfirmation from "./components/SuccessConfirmation";
import FlagBackground from "./components/FlagBackground";

type Step = "review" | "details" | "success";

function App() {
  const [currentStep, setCurrentStep] = useState<Step>("review");
  const [data, setData] = useState<any>({
    fiatAmount: 0,
    cryptoAmount: 0,
    phoneNumber: "",
  });

  const handleRestart = () => {
    setCurrentStep("review");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0033] via-[#2d1b4e] to-[#190033] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <FlagBackground />

      <div className="relative z-10 w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white tracking-tight">
            Fast. Borderless.
          </h1>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {currentStep === "review" && (
            <SwapReview
              onNext={() => setCurrentStep("details")}
              data={data}
              setData={setData}
            />
          )}
          {currentStep === "details" && (
            <EnterDetails
              onNext={() => setCurrentStep("success")}
              data={data}
              setData={setData}
            />
          )}
          {currentStep === "success" && (
            <SuccessConfirmation
              onRestart={handleRestart}
              data={data}
              setData={setData}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
