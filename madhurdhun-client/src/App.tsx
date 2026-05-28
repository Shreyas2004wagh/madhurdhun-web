import { useState, useEffect } from 'react';
import { Login } from './components/Login';

interface User {
  id: string;
  mobile: string;
  role: string;
  preferredGenres: string[];
  profile: {
    name: string;
    bio: string;
    avatar: string;
  };
}

function App() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loginAction, setLoginAction] = useState<string | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLoginSuccess = (data: { token: string; user: User; action: string }) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    setLoginAction(data.action);

    // Auto clear welcome notification after 5 seconds
    setTimeout(() => {
      setLoginAction(null);
    }, 5000);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setLoginAction(null);
  };

  if (!token || !user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="flex justify-center items-center min-h-screen w-full relative bg-[radial-gradient(circle_at_top_left,#2c1a4d_0%,#0d0c15_100%)] overflow-hidden text-gray-200 font-sans p-4 box-border">
      {/* Glow blobs */}
      <div className="absolute rounded-full blur-[80px] opacity-15 pointer-events-none w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] bg-purple-600 top-[-100px] left-[-100px] animate-float-1"></div>
      <div className="absolute rounded-full blur-[80px] opacity-15 pointer-events-none w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] bg-blue-500 bottom-[-50px] right-[-50px] animate-float-2"></div>

      <main className="flex justify-center items-center w-full p-4 sm:p-5 z-10 box-border">
        <div className="w-full max-w-[420px] p-8 sm:p-10 rounded-[24px] bg-slate-900/65 backdrop-blur-[20px] border border-purple-500/15 shadow-[0_20px_40px_rgba(0,0,0,0.5)] text-center relative transition-all duration-300 hover:border-purple-500/30 hover:shadow-[0_20px_40px_rgba(170,59,255,0.1),0_25px_50px_rgba(0,0,0,0.6)] animate-[fadeIn_0.4s_ease-in-out]">
          {/* Decorative Vinyl Record */}
          <div className="mb-7 flex flex-col items-center">
            <div className="w-[75px] h-[75px] sm:w-[90px] sm:h-[90px] rounded-full bg-[radial-gradient(circle,#1a1a1a_40%,#0d0d0d_41%,#1a1a1a_42%,#000_48%,#111_60%,#000_100%)] shadow-[0_8px_16px_rgba(0,0,0,0.4),0_0_0_4px_rgba(170,59,255,0.2)] flex justify-center items-center relative animate-rotate-disk">
              <div className="w-6 h-6 rounded-full bg-purple-600 border-[4px] border-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"></div>
            </div>
            <h1 className="text-2xl sm:text-[28px] font-bold mt-4 mb-0 tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-purple-400">Madhurdhun</h1>
          </div>

          <div className="mb-8">
            {loginAction ? (
              <div className="inline-block px-4 py-1.5 text-xs sm:text-sm font-semibold text-emerald-300 bg-emerald-500/10 rounded-full border border-emerald-500/20 mb-5">
                {loginAction === 'signup' ? '🎉 Welcome! Account Created' : '👋 Welcome Back!'}
              </div>
            ) : (
              <div className="inline-block px-4 py-1.5 text-xs sm:text-sm font-semibold text-purple-300 bg-purple-500/10 rounded-full border border-purple-500/20 mb-5">
                🔒 Secure Session Active
              </div>
            )}

            <p className="text-xs sm:text-sm text-gray-400 mb-2">You are authenticated with mobile number:</p>
            <h3 className="text-lg sm:text-2xl font-bold text-white tracking-wide">{user.mobile}</h3>
            <div className="mt-2 text-xs text-gray-400">
              Role: <span className="text-purple-400 font-semibold uppercase">{user.role}</span>
            </div>
          </div>

          <button onClick={handleLogout} className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white border-none rounded-xl sm:rounded-2xl p-3.5 text-sm sm:text-base font-semibold cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(239,68,68,0.2)] hover:translate-y-[-2px] hover:shadow-[0_6px_20px_rgba(239,68,68,0.35)] hover:bg-gradient-to-r hover:from-red-400 hover:to-red-500 active:translate-y-0">
            Log Out Securely
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
