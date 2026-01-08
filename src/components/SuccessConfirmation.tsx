import { Check } from "lucide-react";
import { Dispatch } from "react";

interface SuccessConfirmationProps {
  onRestart: () => void;
  data: any;
  setData: Dispatch<any>;
}

export default function SuccessConfirmation({
  onRestart,
  data
}: SuccessConfirmationProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-[#8A2BE2]">Swap</h1>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#8A2BE2] rounded-full flex items-center justify-center text-white text-xs">
            T
          </div>
          <span className="text-sm font-medium text-gray-700">
            tierno.base.eth
          </span>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-12 space-y-6">
        <div className="w-32 h-32 bg-[#1A8917] rounded-full flex items-center justify-center shadow-lg">
          <Check size={64} className="text-white" strokeWidth={3} />
        </div>

        <div className="text-center space-y-2">
          <h2 className="text-4xl font-bold text-gray-900">Congratulations!</h2>
          <p className="text-xl text-gray-600">Your money is on the way!</p>
        </div>
      </div>

      <button
        onClick={onRestart}
        className="w-full bg-[#8A2BE2] hover:bg-[#7B27C9] text-white font-semibold py-4 rounded-2xl transition-colors"
      >
        Start Another Swap
      </button>
    </div>
  );
}
