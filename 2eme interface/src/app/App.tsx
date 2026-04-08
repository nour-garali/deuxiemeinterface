import { useState } from "react";
import {
  Eye,
  EyeOff,
  User,
  Lock,
  Mail,
  Wifi,
  Battery,
  Signal,
  CheckCircle2,
  Circle,
} from "lucide-react";

// Imports depuis le dossier components
import { SuccessView } from "./components/SuccessView";
import { ForgotPasswordPage } from "./components/ForgotPasswordPage";
import { RegisterPage } from "./components/RegisterPage";

// Image simulée
import logoImage from "figma:asset/725548cbc5990fd3f00c5d22c1574357e008da09.png";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F0F2F5] flex flex-col items-center justify-center p-8 gap-8">
      {/* Première ligne - 2 émulateurs */}
      <div className="flex gap-12 justify-center">
        {/* Écran LOGIN */}
        <div className="flex flex-col items-center">
          <p className="mb-4 font-bold text-gray-500 uppercase tracking-widest text-xs">
            Interface Login
          </p>
          <PhoneEmulator>
            <LoginPage />
          </PhoneEmulator>
        </div>

        {/* Écran REGISTER - Utilisation du composant importé */}
        <div className="flex flex-col items-center">
          <p className="mb-4 font-bold text-blue-600 uppercase tracking-widest text-xs">
            Interface Register
          </p>
          <PhoneEmulator>
            <RegisterPage
              onRegister={(data) =>
                console.log("Registration data:", data)
              }
              onLoginRedirect={() =>
                console.log("Redirect to login")
              }
            />
          </PhoneEmulator>
        </div>
      </div>

      {/* Deuxième ligne - 2 émulateurs */}
      <div className="flex gap-12 justify-center">
        {/* Écran FORGOT PASSWORD */}
        <div className="flex flex-col items-center">
          <p className="mb-4 font-bold text-blue-600 uppercase tracking-widest text-xs">
            Interface Forgot Password
          </p>
          <PhoneEmulator>
            <ForgotPasswordPage
              onBackToLogin={() => console.log("Back to login")}
              onSuccess={() =>
                console.log("Password reset email sent")
              }
            />
          </PhoneEmulator>
        </div>

        {/* Écran SUCCESS (Confirmation) */}
        <div className="flex flex-col items-center">
          <p className="mb-4 font-bold text-green-600 uppercase tracking-widest text-xs">
            Interface Success
          </p>
          <PhoneEmulator>
            <SuccessView
              showBackButton={true}
              onBackToLogin={() => console.log("Back to login")}
            />
          </PhoneEmulator>
        </div>
      </div>
    </div>
  );
}

// Composant Wrapper pour l'aspect Téléphone (Émulateur)
function PhoneEmulator({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-[375px] h-[812px] bg-white rounded-[45px] shadow-2xl overflow-hidden border-[8px] border-[#1C2230] relative flex flex-col font-sans shrink-0">
      {/* Status Bar */}
      <div className="h-12 px-8 flex justify-between items-center w-full bg-white z-10 shrink-0">
        <span className="text-[14px] font-bold text-[#1C2230]">
          9:41
        </span>
        <div className="flex items-center gap-1.5 text-[#1C2230]">
          <Signal size={16} strokeWidth={2.5} />
          <Wifi size={16} strokeWidth={2.5} />
          <Battery size={20} strokeWidth={2.5} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">{children}</div>

      {/* Home Indicator */}
      <div className="h-8 w-full flex justify-center items-center bg-white shrink-0">
        <div className="w-32 h-1.5 bg-gray-200 rounded-full"></div>
      </div>
    </div>
  );
}

// --- PAGE LOGIN ---
function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="px-6 pt-10 bg-white min-h-full">
      <div className="flex flex-col items-center mb-12">
        <img
          src={logoImage}
          className="h-16 mb-4 object-contain"
          alt="logo"
        />
        <h1 className="text-[28px] font-black text-[#1E293B] tracking-tight">
          monex
        </h1>
      </div>
      <div className="space-y-4">
        <InputField
          icon={<User size={22} />}
          placeholder="Username"
        />
        <InputField
          icon={<Lock size={22} />}
          placeholder="Password"
          type={showPassword ? "text" : "password"}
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
        <button className="w-full h-[56px] bg-[#1644FF] text-white rounded-[16px] font-bold tracking-widest shadow-lg shadow-[#1644FF]/30">
          LOGIN
        </button>
        <div className="text-center pt-6">
          <button className="text-[13px] font-bold text-[#8B92A5] tracking-widest uppercase mb-8">
            FORGOT PASSWORD?
          </button>
          <p className="text-[14px] text-[#8B92A5]">
            Don't have an account?{" "}
            <span className="font-bold text-[#1644FF]">
              Register here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

// --- PETITS COMPOSANTS UTILES ---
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