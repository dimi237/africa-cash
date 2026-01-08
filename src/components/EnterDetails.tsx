import { ArrowDownUp, ChevronDown } from "lucide-react";
import { Dispatch, useState } from "react";
import { useWallet } from "../contexts/WalletContext";
import { detectCameroonOperator } from "../utils/phoneDetector";
import { pay } from "@base-org/account";

interface EnterDetailsProps {
  onNext: () => void;
  data: any;
  setData: Dispatch<any>;
}

export default function EnterDetails({
  onNext,
  data,
  setData,
}: EnterDetailsProps) {
  const [phone, setPhone] = useState("+237673569047");
  const { address, ensName } = useWallet();
  const provider = detectCameroonOperator(phone);

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const displayName = ensName || (address ? formatAddress(address) : "");
  const isButtonDisabled =
    !phone.trim() ||
    provider === null ||
    /^(?:\+237|237)?6\d{8}$/.test(phone) === false;

  const onProcess = async () => {
    setData({
      ...data,
      phoneNumber: phone,
    });

    try {
      const payment = await pay({
        amount: `${data.cryptoAmount}`,
        to: "0x194D00B6D79246c4d96e4Ca03866994fE902DA97",
        payerInfo: {
          requests: [{ type: "email", optional: false }],
          // callbackURL: "https://your-api.com/validate",
        },
      });

      console.log(`Payment sent! Transaction ID: ${payment.id}`);

      if (payment.payerInfoResponses) {
        console.log("Email:", payment.payerInfoResponses.email);

        if (payment.payerInfoResponses.phoneNumber) {
          console.log("Phone:", payment.payerInfoResponses.phoneNumber.number);
          console.log(
            "Country:",
            payment.payerInfoResponses.phoneNumber.country
          );
        }

        if (payment.payerInfoResponses.physicalAddress) {
          const address = payment.payerInfoResponses.physicalAddress;
          console.log("Address:", address.address1);
          console.log("City:", address.city);
          console.log("State:", address.state);
          console.log("Postal Code:", address.postalCode);
          console.log(
            "Recipient Name:",
            `${address?.name?.firstName} ${address?.name?.familyName}`
          );
        }
        onNext();
      }
    } catch (error: any) {
      console.error(`Payment failed: ${error.message}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-[#8A2BE2]">Swap</h1>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#8A2BE2] rounded-full flex items-center justify-center text-white text-xs">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm font-medium text-gray-700">
            {displayName}
          </span>
        </div>
      </div>

      <div className="relative">
        <div className="bg-gray-100 rounded-2xl p-5 space-y-2 opacity-60 pointer-events-none">
          <div className="text-xs text-gray-500 font-medium">Pay</div>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-3xl font-semibold text-gray-900">
                {data.cryptoAmount.toLocaleString()}
              </div>
              <div className="text-xs text-gray-400 mt-1">~$0.008</div>
            </div>
            <div className="text-right space-y-1">
              <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-200">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  $
                </div>
                <span className="font-semibold text-gray-900">USDC</span>
                <ChevronDown size={16} className="text-gray-400" />
              </div>
              <div className="text-xs text-gray-500">Balance: 1,690</div>
            </div>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-[calc(100%+12px)] z-10">
          <div className="w-12 h-12 bg-[#8A2BE2] rounded-full flex items-center justify-center shadow-lg opacity-60">
            <ArrowDownUp size={20} className="text-white" />
          </div>
        </div>

        <div className="bg-gray-100 rounded-2xl p-5 space-y-2 mt-6 opacity-60 pointer-events-none">
          <div className="text-xs text-gray-500 font-medium">Receive</div>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-3xl font-semibold text-gray-900">
                ~650,000
              </div>
              <div className="text-xs text-gray-400 mt-1">
                ~{data.fiatAmount.toLocaleString()} XAF
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-200">
              <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-r from-green-600 via-red-600 to-yellow-500" />
              </div>
              <span className="font-semibold text-gray-900">XAF</span>
              <ChevronDown size={16} className="text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-2xl p-5 space-y-4">
        <div className="text-sm font-semibold text-gray-900">
          Enter Your Details
        </div>

        <div className="space-y-2">
          <div className="relative">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8A2BE2] focus:border-transparent text-gray-900 font-medium"
              placeholder="+237 673569047"
            />
            {provider && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <img
                  src={`/${provider.toLowerCase()}.png`}
                  alt={provider}
                  className="h-8 w-auto"
                />
              </div>
            )}
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            Make sure your details are correct. We will not reimburse your funds
            in case of any mistake.
          </p>
        </div>
      </div>

      <button
        onClick={onProcess}
        disabled={isButtonDisabled}
        className={`w-full font-semibold py-4 rounded-2xl transition-colors ${
          isButtonDisabled
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-[#8A2BE2] hover:bg-[#7B27C9] text-white"
        }`}
      >
        Confirm Swap
      </button>
    </div>
  );
}
