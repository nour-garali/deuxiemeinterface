import { useState } from "react";
import logoImage from "figma:asset/725548cbc5990fd3f00c5d22c1574357e008da09.png";

import {
  Eye,
  EyeOff,
  User,
  Lock,
  Mail,
  CheckCircle2,
  Circle,
} from "lucide-react";

interface RegisterPageProps {
  onRegister?: (data: {
    name: string;
    email: string;
    password: string;
  }) => void;
  onLoginRedirect?: () => void;
}

export function RegisterPage({
  onRegister,
  onLoginRedirect,
}: RegisterPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<
    string | null
  >(null);

  const validation = {
    hasMinLength: formData.password.length >= 8,
    hasSymbolOrNumber: /[0-9!@#$%^&*(),.?":{}|<>]/.test(
      formData.password,
    ),
    doesNotContainInfo:
      formData.password.length > 0 &&
      (!formData.name ||
        !formData.password
          .toLowerCase()
          .includes(formData.name.toLowerCase())),
    passwordsMatch:
      formData.password === formData.confirmPassword &&
      formData.password !== "",
  };

  const isFormValid = () => {
    if (!formData.name.trim()) return false;
    if (!formData.email.trim() || !formData.email.includes("@"))
      return false;
    if (!validation.hasMinLength) return false;
    if (!validation.hasSymbolOrNumber) return false;
    if (!validation.doesNotContainInfo) return false;
    if (!validation.passwordsMatch) return false;
    return true;
  };

  const handleRegister = async () => {
    if (!isFormValid()) {
      setErrorMessage("Please fill all fields correctly");
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    // Simuler un appel API
    setTimeout(() => {
      setIsLoading(false);
      if (onRegister) {
        onRegister({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });
      } else {
        console.log("Registration successful:", formData);
        alert("Registration successful!");
      }
    }, 1000);
  };

  return (
    <div className="px-6 pt-10 pb-6 bg-white min-h-full">
      {/* Header avec Logo Image */}
      <div className="flex flex-col items-center mb-10">
        <img
          src={logoImage}
          alt="Monex Logo"
          className="w-20 h-auto mb-2 object-contain"
        />
        <h1 className="text-[28px] font-black text-[#1E293B] tracking-tight">
          monex
        </h1>
      </div>

      <div className="space-y-4">
        <InputField
          icon={<User size={22} />}
          placeholder="Full Name"
          value={formData.name}
          onChange={(v: string) =>
            setFormData({ ...formData, name: v })
          }
        />

        <InputField
          icon={<Mail size={22} />}
          placeholder="Email Address"
          type="email"
          value={formData.email}
          onChange={(v: string) =>
            setFormData({ ...formData, email: v })
          }
        />

        <InputField
          icon={<Lock size={22} />}
          placeholder="Password"
          type={showPassword ? "text" : "password"}
          value={formData.password}
          onChange={(v: string) =>
            setFormData({ ...formData, password: v })
          }
          suffix={
            <button
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          }
        />

        <InputField
          icon={<Lock size={22} />}
          placeholder="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
          value={formData.confirmPassword}
          onChange={(v: string) =>
            setFormData({ ...formData, confirmPassword: v })
          }
          suffix={
            <button
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          }
        />

        {/* Password Requirements */}
        <div className="py-2 px-3 space-y-2">
          <RequirementRow
            text="Must not contain your name or email"
            isMet={validation.doesNotContainInfo}
          />
          <RequirementRow
            text="At least 8 characters"
            isMet={validation.hasMinLength}
          />
          <RequirementRow
            text="Contains a symbol or a number"
            isMet={validation.hasSymbolOrNumber}
          />
          <RequirementRow
            text="Passwords match"
            isMet={validation.passwordsMatch}
          />
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="px-3">
            <p className="text-red-500 text-[13px]">
              {errorMessage}
            </p>
          </div>
        )}

        {/* Register Button */}
        <button
          onClick={handleRegister}
          disabled={isLoading}
          className="w-full h-[56px] bg-[#1644FF] text-white rounded-[16px] font-bold tracking-widest shadow-lg shadow-[#1644FF]/30 mt-4 hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
          ) : (
            "REGISTER"
          )}
        </button>

        {/* Login Redirect */}
        <div className="text-center pt-4">
          <p className="text-[14px] text-[#8B92A5]">
            Already have an account?{" "}
            <button
              onClick={
                onLoginRedirect ||
                (() => console.log("Redirect to login"))
              }
              className="font-bold text-[#1644FF] hover:underline"
            >
              Login here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// Composant InputField réutilisable
function InputField({
  icon,
  placeholder,
  type = "text",
  value,
  onChange,
  suffix,
}: any) {
  return (
    <div className="relative">
      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
        {icon}
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="w-full h-[60px] bg-[#F6F7F9] rounded-full pl-14 pr-12 text-[15px] outline-none focus:ring-2 focus:ring-[#1D4ED8] transition-all border-none"
      />
      {suffix && (
        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9CA3AF] cursor-pointer">
          {suffix}
        </div>
      )}
    </div>
  );
}

// Composant RequirementRow réutilisable
function RequirementRow({
  text,
  isMet,
}: {
  text: string;
  isMet: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 ${isMet ? "text-[#1E293B]" : "text-[#9CA3AF]"}`}
    >
      {isMet ? (
        <CheckCircle2 size={16} className="text-[#1D4ED8]" />
      ) : (
        <Circle size={16} />
      )}
      <span
        className={`text-[12px] ${isMet ? "font-semibold" : "font-normal"}`}
      >
        {text}
      </span>
    </div>
  );
}