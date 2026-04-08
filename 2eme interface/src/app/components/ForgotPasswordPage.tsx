import { useState } from "react";
import { Mail, ChevronLeft } from "lucide-react";
import { SuccessView } from "./SuccessView";

interface ForgotPasswordPageProps {
  onBackToLogin?: () => void;
  onSuccess?: () => void;
  titleFontWeight?: number; // Ajout de la prop pour modifier le poids
}

export function ForgotPasswordPage({
  onBackToLogin,
  onSuccess,
  titleFontWeight = 650, // Valeur par défaut : 500 (medium)
}: ForgotPasswordPageProps) {
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<
    string | null
  >(null);

  const handleReset = () => {
    if (!email.trim()) {
      setErrorMessage("Please enter your email");
      return;
    }
    if (!email.includes("@")) {
      setErrorMessage("Invalid email format");
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setEmailSent(true);
      if (onSuccess) onSuccess();
    }, 1000);
  };

  const handleBackToLogin = () => {
    if (onBackToLogin) {
      onBackToLogin();
    } else {
      setEmailSent(false);
    }
  };

  if (emailSent) {
    return (
      <SuccessView
        onBackToLogin={handleBackToLogin}
        showBackButton={true}
      />
    );
  }

  return (
    <div className="px-6 pt-4 pb-6 flex flex-col h-full bg-white">
      {/* Back Button */}
      <div className="mb-8">
        <button
          onClick={
            onBackToLogin || (() => window.history.back())
          }
          className="p-2 border border-[#E5E7EB] rounded-full inline-flex items-center justify-center text-[#1E283D] transition-colors hover:bg-gray-50"
        >
          <ChevronLeft size={18} strokeWidth={2.5} />
        </button>
      </div>

      {/* Title - Poids de gras personnalisable avec style inline */}
      <h1
        className="text-[32px] text-[#1E283D] tracking-[-1px] leading-[1.1] mb-3 whitespace-pre-line"
        style={{ fontWeight: titleFontWeight }}
      >
        {"Forgot Your\nPassword ?"}
      </h1>

      {/* Description */}
      <p className="text-[15px] text-[#8B92A5] leading-[1.5] mb-12">
        Enter your email address below and we'll send you a link
        to reset your password.
      </p>

      {/* Email Input */}
      <div className="relative mb-6">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1E283D]">
          <Mail size={20} />
        </div>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full h-[56px] bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl pl-[44px] pr-4 text-[15px] text-[#1E283D] placeholder-[#B0B7C3] outline-none focus:border-[#1644FF] focus:border-[1.5px] transition-all"
        />
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="mb-3">
          <p className="text-red-500 text-[13px]">
            {errorMessage}
          </p>
        </div>
      )}

      {/* Submit Button */}
      <button
        onClick={handleReset}
        disabled={isLoading}
        className="w-full h-[56px] bg-[#1644FF] text-white rounded-xl font-bold tracking-[1px] text-[16px] shadow-[0_8px_15px_rgba(22,68,255,0.3)] flex justify-center items-center hover:bg-blue-700 transition-colors disabled:opacity-60"
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        ) : (
          "SEND RESET LINK"
        )}
      </button>
    </div>
  );
}