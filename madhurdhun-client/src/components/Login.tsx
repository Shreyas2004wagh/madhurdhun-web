import React, { useState } from 'react';

interface LoginProps {
  onLoginSuccess: (data: {
    token: string;
    user: {
      id: string;
      mobile: string;
      role: string;
      preferredGenres: string[];
      profile: {
        name: string;
        bio: string;
        avatar: string;
      };
    };
    action: string;
  }) => void;
}

interface AuthResponse {
  token: string;
  user: {
    id: string;
    mobile: string;
    role: string;
    preferredGenres: string[];
    profile: {
      name: string;
      bio: string;
      avatar: string;
    };
  };
  action: string;
  message?: string;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ text: string; type: 'error' | 'success' } | null>(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '');
  const isApiConfigured = Boolean(API_BASE);

  const getErrorMessage = (error: unknown) => (error instanceof Error ? error.message : 'Something went wrong. Please try again.');

  if (!isApiConfigured) {
    return (
      <div className="flex justify-center items-center min-h-screen w-full relative bg-[radial-gradient(circle_at_top_left,#2c1a4d_0%,#0d0c15_100%)] overflow-hidden text-gray-200 font-sans p-4 box-border">
        <div className="absolute rounded-full blur-[80px] opacity-15 pointer-events-none w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] bg-purple-600 top-[-100px] left-[-100px] animate-float-1"></div>
        <div className="absolute rounded-full blur-[80px] opacity-15 pointer-events-none w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] bg-blue-500 bottom-[-50px] right-[-50px] animate-float-2"></div>

        <div className="w-full max-w-[520px] p-8 sm:p-10 rounded-[24px] bg-slate-900/65 backdrop-blur-[20px] border border-amber-500/20 shadow-[0_20px_40px_rgba(0,0,0,0.5)] z-10 text-left relative animate-[fadeIn_0.4s_ease-in-out] m-4">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-amber-300 mb-3">
            Configuration missing
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            VITE_API_BASE_URL is not set
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-6 mb-4">
            The login screen cannot reach the auth API until the client environment variable is configured.
          </p>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-gray-300">
            Add <code className="text-amber-300">VITE_API_BASE_URL</code> to <code className="text-amber-300">madhurdhun-client/.env</code>, for example:
            <div className="mt-3 rounded-xl bg-black/30 border border-white/10 p-3 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto">
              VITE_API_BASE_URL=http://localhost:5000/api/auth
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Handle phone submission (Request OTP)
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobile || mobile.length < 10) {
      setAlert({ text: 'Please enter a valid 10-digit mobile number', type: 'error' });
      return;
    }

    setLoading(true);
    setAlert(null);

    const fullMobile = `+91${mobile}`; // Defaulting to Indian country code (+91)

    try {
      const response = await fetch(`${API_BASE}/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: fullMobile }),
      });

      const data: { message?: string } = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to send OTP');
      }

      setAlert({ text: 'OTP sent! Please check your terminal/console.', type: 'success' });
      setStep('otp');
    } catch (error: unknown) {
      setAlert({ text: getErrorMessage(error), type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP verification
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      setAlert({ text: 'Please enter a valid 6-digit OTP', type: 'error' });
      return;
    }

    setLoading(true);
    setAlert(null);

    const fullMobile = `+91${mobile}`;

    try {
      const response = await fetch(`${API_BASE}/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: fullMobile, otp }),
      });

      const data: AuthResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid OTP code');
      }

      // Success callback
      onLoginSuccess(data);
    } catch (error: unknown) {
      setAlert({ text: getErrorMessage(error), type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen w-full relative bg-[radial-gradient(circle_at_top_left,#2c1a4d_0%,#0d0c15_100%)] overflow-hidden text-gray-200 font-sans p-4 box-border">
      {/* Background blobs for premium neon ambiance */}
      <div className="absolute rounded-full blur-[80px] opacity-15 pointer-events-none w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] bg-purple-600 top-[-100px] left-[-100px] animate-float-1"></div>
      <div className="absolute rounded-full blur-[80px] opacity-15 pointer-events-none w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] bg-blue-500 bottom-[-50px] right-[-50px] animate-float-2"></div>

      <div className="w-full max-w-[420px] p-8 sm:p-10 rounded-[24px] bg-slate-900/65 backdrop-blur-[20px] border border-purple-500/15 shadow-[0_20px_40px_rgba(0,0,0,0.5)] z-10 text-center relative transition-all duration-300 hover:border-purple-500/30 hover:shadow-[0_20px_40px_rgba(170,59,255,0.1),0_25px_50px_rgba(0,0,0,0.6)] animate-[fadeIn_0.4s_ease-in-out] m-4">
        {/* Decorative Musical Vinyl Record */}
        <div className="mb-6 flex flex-col items-center relative">
          <div className="w-[75px] h-[75px] sm:w-[90px] sm:h-[90px] rounded-full bg-[radial-gradient(circle,#1a1a1a_40%,#0d0d0d_41%,#1a1a1a_42%,#000_48%,#111_60%,#000_100%)] shadow-[0_8px_16px_rgba(0,0,0,0.4),0_0_0_4px_rgba(170,59,255,0.2)] flex justify-center items-center relative animate-rotate-disk">
            <div className="w-6 h-6 rounded-full bg-purple-600 border-[4px] border-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"></div>
          </div>
          <h2 className="text-2xl sm:text-[28px] font-bold mt-4 mb-1 tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-purple-400">Madhurdhun</h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-6">Where melodies find their rhythm</p>
        </div>

        {alert && (
          <div className={`p-3 px-4 rounded-xl text-sm mb-5 leading-normal flex items-center justify-center text-center border ${
            alert.type === 'error' 
              ? 'bg-red-500/10 border-red-500/30 text-red-300' 
              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
          }`}>
            {alert.text}
          </div>
        )}

        {step === 'phone' ? (
          <form onSubmit={handleSendOtp}>
            <div className="mb-5 text-left">
              <label htmlFor="mobile" className="block text-[11px] sm:text-xs font-semibold text-emerald-300 mb-2 uppercase tracking-[0.8px]">Mobile Number</label>
              <div className="flex items-center bg-slate-950/50 border border-white/10 rounded-xl px-4 transition-all duration-300 focus-within:border-purple-600 focus-within:shadow-[0_0_10px_rgba(170,59,255,0.2)]">
                <span className="font-semibold text-purple-400 pr-3 border-r border-white/10">+91</span>
                <input
                  type="tel"
                  id="mobile"
                  className="flex-1 bg-transparent border-none text-white text-sm sm:text-base font-medium py-3.5 px-3 outline-none tracking-wide w-full placeholder-gray-700"
                  placeholder="Enter 10-digit number"
                  value={mobile}
                  onChange={(e) => {
                    const cleanValue = e.target.value.replace(/\D/g, ''); // digit only
                    if (cleanValue.length <= 10) setMobile(cleanValue);
                  }}
                  autoFocus
                  required
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-violet-600 text-white border-none rounded-xl sm:rounded-2xl p-3.5 text-sm sm:text-base font-semibold cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(170,59,255,0.3)] flex justify-center items-center gap-2 hover:translate-y-[-2px] hover:shadow-[0_6px_20px_rgba(170,59,255,0.45)] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:bg-gray-800 disabled:shadow-none" disabled={loading || mobile.length < 10}>
              {loading ? (
                <>
                  <span className="w-[18px] h-[18px] border-2 border-white/30 border-t-white rounded-full animate-spin"></span> Sending OTP...
                </>
              ) : (
                'Get OTP'
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="animate-[fadeIn_0.4s_ease-in-out]">
            <div className="mb-5 text-left">
              <label htmlFor="otp" className="block text-[11px] sm:text-xs font-semibold text-emerald-300 mb-2 uppercase tracking-[0.8px]">Enter 6-Digit OTP</label>
              <div className="flex justify-center my-4 mb-6">
                <input
                  type="text"
                  id="otp"
                  className="w-full max-w-[200px] sm:max-w-[240px] bg-slate-950/50 border-2 border-white/15 rounded-xl text-2xl sm:text-3xl font-bold text-white tracking-[6px] sm:tracking-[8px] p-2.5 sm:p-3 text-center outline-none transition-all duration-300 focus:border-purple-600 focus:shadow-[0_0_12px_rgba(170,59,255,0.3)] focus:bg-slate-950/70"
                  maxLength={6}
                  placeholder="------"
                  value={otp}
                  onChange={(e) => {
                    const cleanValue = e.target.value.replace(/\D/g, '');
                    setOtp(cleanValue);
                  }}
                  autoFocus
                  required
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-violet-600 text-white border-none rounded-xl sm:rounded-2xl p-3.5 text-sm sm:text-base font-semibold cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(170,59,255,0.3)] flex justify-center items-center gap-2 hover:translate-y-[-2px] hover:shadow-[0_6px_20px_rgba(170,59,255,0.45)] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:bg-gray-800 disabled:shadow-none" disabled={loading || otp.length !== 6}>
              {loading ? (
                <>
                  <span className="w-[18px] h-[18px] border-2 border-white/30 border-t-white rounded-full animate-spin"></span> Verifying...
                </>
              ) : (
                'Verify & Login'
              )}
            </button>

            <div className="mt-6 text-sm">
              <button
                type="button"
                className="text-xs sm:text-sm text-gray-400 bg-none border-none cursor-pointer font-medium underline hover:text-purple-400 transition-colors py-1 px-2"
                onClick={() => {
                  setStep('phone');
                  setOtp('');
                  setAlert(null);
                }}
              >
                Change Phone Number
              </button>
            </div>
          </form>
        )}

        {/* Decorative Equalizer visualizer */}
        <div className="flex justify-center items-end h-5 sm:h-6 gap-[3px] mt-5 pointer-events-none">
          <div className="w-[3px] bg-purple-600 rounded-sm transition-[height] duration-100 ease-out h-1 animate-equalizer [animation-delay:0.1s]"></div>
          <div className="w-[3px] bg-purple-700 rounded-sm transition-[height] duration-100 ease-out h-4 animate-equalizer [animation-delay:0.3s]"></div>
          <div className="w-[3px] bg-purple-400 rounded-sm transition-[height] duration-100 ease-out h-5 animate-equalizer [animation-delay:0.6s]"></div>
          <div className="w-[3px] bg-purple-500 rounded-sm transition-[height] duration-100 ease-out h-2 animate-equalizer [animation-delay:0.2s]"></div>
          <div className="w-[3px] bg-purple-800 rounded-sm transition-[height] duration-100 ease-out h-[18px] animate-equalizer [animation-delay:0.4s]"></div>
          <div className="w-[3px] bg-purple-600 rounded-sm transition-[height] duration-100 ease-out h-3 animate-equalizer [animation-delay:0.7s]"></div>
        </div>
      </div>
    </div>
  );
};
