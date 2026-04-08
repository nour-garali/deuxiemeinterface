import { ChevronLeft, Check } from "lucide-react";

interface SuccessViewProps {
  onBackToLogin?: () => void;
  showBackButton?: boolean;
}

export function SuccessView({
  onBackToLogin,
  showBackButton = true,
}: SuccessViewProps) {
  return (
    <div className="px-8 pt-6 pb-10 flex flex-col h-full bg-white font-sans">
      {/* Back Button - Positionné plus précisément */}
      {showBackButton && (
        <div className="mb-4">
          <button
            onClick={onBackToLogin || (() => {})}
            className="w-10 h-10 border border-[#F1F2F4] rounded-full inline-flex items-center justify-center text-[#1E283D] transition-colors hover:bg-gray-50"
          >
            <ChevronLeft size={20} strokeWidth={2} />
          </button>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center items-center -mt-10">
        {/* Illustration unifiée */}
        <div className="relative w-full flex justify-center items-center mb-10">
          {/* Cercle de fond gris très clair */}
          <div className="w-[160px] h-[160px] bg-[#F4F7FA] rounded-full flex items-center justify-center">
            {/* Silhouette téléphone bleue plus fine */}
            <div className="w-[80px] h-[120px] border-[2.5px] border-[#1644FF] rounded-xl bg-transparent"></div>
          </div>

          {/* Points décoratifs repositionnés comme sur l'image */}
          <div className="absolute top-[25%] left-[32%] w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
          <div className="absolute top-[28%] right-[32%] w-1.5 h-1.5 bg-green-400 rounded-full"></div>
          <div className="absolute bottom-[35%] left-[30%] w-1.5 h-1.5 bg-red-400 rounded-full"></div>

          {/* Badge de confirmation - Exactement à cheval sur le bord du téléphone */}
          <div className="absolute bottom-[30%] right-[22%] bg-white py-1.5 px-3 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex items-center gap-2 border border-gray-50">
            <div className="bg-[#1644FF] rounded-full p-0.5">
              <Check
                size={12}
                className="text-white"
                strokeWidth={4}
              />
            </div>
            <span className="text-[14px] font-bold text-[#1E283D] tracking-[3px]">
              ****
            </span>
          </div>
        </div>

        {/* Success Text */}
        <h2 className="text-[26px] font-bold text-[#1E293B] text-center mb-3 tracking-tight">
          Password updated!
        </h2>
        <p className="text-[16px] text-[#8B92A5] text-center px-4 leading-relaxed">
          Your password has been setup successfully
        </p>
      </div>

      {/* Back to Login Button - Arrondi plus large (2xl) et ombre douce */}
      <button
        onClick={onBackToLogin || (() => {})}
        className="w-full h-[60px] bg-[#1644FF] text-white rounded-2xl font-bold tracking-wider text-[15px] shadow-[0_10px_20px_rgba(22,68,255,0.25)] hover:bg-blue-700 transition-all active:scale-[0.98]"
      >
        BACK TO LOGIN
      </button>
    </div>
  );
}