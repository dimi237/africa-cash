import { ArrowDownUp, ChevronDown, Info } from 'lucide-react';
import { Dispatch, useState } from 'react';
import { useWallet } from '../contexts/WalletContext';

interface SwapReviewProps {
  onNext: () => void;
  data: any;
  setData: Dispatch<any>;
}

export default function SwapReview({ onNext, data, setData }: SwapReviewProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [payAmount, setPayAmount] = useState('1000');
  const [receiveAmount, setReceiveAmount] = useState('650000');
  const exchangeRate = 656;
  const { address, ensName } = useWallet();

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const displayName = ensName || (address ? formatAddress(address) : '');

  const handlePayAmountChange = (value: string) => {
    const numericValue = value.replace(/[^0-9.]/g, '');
    setPayAmount(numericValue);
    if (numericValue) {
      const calculated = (parseFloat(numericValue) * exchangeRate).toString();
      setReceiveAmount(calculated);
    } else {
      setReceiveAmount('');
    }
  };

  const handleReceiveAmountChange = (value: string) => {
    const numericValue = value.replace(/[^0-9.]/g, '');
    setReceiveAmount(numericValue);
    if (numericValue) {
      const calculated = (parseFloat(numericValue) / exchangeRate).toFixed(2);
      setPayAmount(calculated);
    } else {
      setPayAmount('');
    }
  };

  const onSwap = () => {
    setData({
      ...data,
      fiatAmount: parseFloat(receiveAmount),
      cryptoAmount: parseFloat(payAmount),
    });
    onNext();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-[#8A2BE2]">Swap</h1>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#8A2BE2] rounded-full flex items-center justify-center text-white text-xs">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-gray-700">{displayName}</span>
          </div>
       
      </div>

      <div className="relative">
        <div className="bg-gray-50 rounded-2xl p-5 space-y-2">
          <div className="text-xs text-gray-500 font-medium">Pay</div>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <input
                type="text"
                value={payAmount}
                onChange={(e) => handlePayAmountChange(e.target.value)}
                className="w-full text-4xl font-semibold text-gray-900 bg-transparent border-none outline-none focus:ring-0 p-0"
                placeholder="0"
              />
              <div className="text-xs text-gray-400 mt-1">~$0.008</div>
            </div>
            <div className="text-right space-y-1">
              <button className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-200 hover:border-gray-300 transition-colors">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  $
                </div>
                <span className="font-semibold text-gray-900">USDC</span>
                <ChevronDown size={16} className="text-gray-400" />
              </button>
              <div className="text-xs text-gray-500">Balance: 1,690</div>
            </div>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-[calc(100%+12px)] z-10">
          <button className="w-12 h-12 bg-[#8A2BE2] hover:bg-[#7B27C9] transition-colors rounded-full flex items-center justify-center shadow-lg">
            <ArrowDownUp size={20} className="text-white" />
          </button>
        </div>

        <div className="bg-gray-50 rounded-2xl p-5 space-y-2 mt-6">
          <div className="text-xs text-gray-500 font-medium">Receive</div>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <input
                type="text"
                value={receiveAmount}
                onChange={(e) => handleReceiveAmountChange(e.target.value)}
                className="w-full text-4xl font-semibold text-gray-900 bg-transparent border-none outline-none focus:ring-0 p-0"
                placeholder="0"
              />
              <div className="text-xs text-gray-400 mt-1">~$0.008</div>
            </div>
            <button className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-200 hover:border-gray-300 transition-colors">
              <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-r from-green-600 via-red-600 to-yellow-500" />
              </div>
              <span className="font-semibold text-gray-900">XAF</span>
              <ChevronDown size={16} className="text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Info size={16} className="text-gray-400" />
            <span className="text-sm text-gray-700">1 USDC = 656 XAF</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">0.20%</span>
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform ${showDetails ? 'rotate-180' : ''}`}
            />
          </div>
        </button>

        {showDetails && (
          <div className="space-y-2 px-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Slippage</span>
              <span className="text-gray-900 font-medium">0.10%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Network Fees</span>
              <span className="text-gray-900 font-medium">0.01 USDC</span>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={onSwap}
        className="w-full bg-[#8A2BE2] hover:bg-[#7B27C9] text-white font-semibold py-4 rounded-2xl transition-colors"
      >
        Swap
      </button>
    </div>
  );
}
