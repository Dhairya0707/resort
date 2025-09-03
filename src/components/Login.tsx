import React, { useState } from "react";
import { Eye, EyeOff, Palmtree, User, Lock, Shield, Star } from "lucide-react";
import { authController } from "../controllers/AuthController";

// interface LoginProps {
//   onLogin: (user: any) => void;
// }

export const Login = ({ onLogin }: any) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const user = authController.login(username, password);
      if (user) {
        onLogin(user);
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const demoCredentials = [
    {
      role: "Guest",
      username: "johnsmith",
      password: "guest123",
      icon: User,
      color: "from-blue-500 to-blue-600",
    },
    {
      role: "Receptionist",
      username: "sarahw",
      password: "staff123",
      icon: Star,
      color: "from-green-500 to-green-600",
    },
    {
      role: "Manager",
      username: "michaelb",
      password: "manager123",
      icon: Shield,
      color: "from-purple-500 to-purple-600",
    },
    {
      role: "Housekeeper",
      username: "lisad",
      password: "house123",
      icon: Palmtree,
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-xl animate-pulse"></div>
        <div
          className="absolute top-60 right-32 w-48 h-48 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-32 left-1/3 w-40 h-40 bg-gradient-to-r from-orange-400/20 to-red-500/20 rounded-full blur-xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative z-10 min-h-screen flex">
        {/* Left Side - Branding */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 text-white">
          <div className="max-w-lg text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mb-6 shadow-2xl">
                <Palmtree className="h-12 w-12 text-white" />
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Paradise Resort
              </h1>
              <p className="text-xl text-slate-300 font-light">
                Luxury Management System
              </p>
            </div>

            <div className="space-y-4 text-slate-400">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                <span>Streamlined Operations</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>Enhanced Guest Experience</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Professional Excellence</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="lg:hidden text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mb-4 shadow-xl">
                <Palmtree className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Paradise Resort
              </h1>
            </div>

            {/* Login Card */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">
                  Welcome Back
                </h2>
                <p className="text-slate-400">
                  Sign in to access your dashboard
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="block text-sm font-medium text-slate-300 mb-2">
                    Username
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
                    </div>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="block w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300"
                      placeholder="Enter your username"
                    />
                  </div>
                </div>

                <div>
                  <div className="block text-sm font-medium text-slate-300 mb-2">
                    Password
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="block w-full pl-12 pr-12 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300"
                      placeholder="Enter your password"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          handleSubmit(e);
                        }
                      }}
                    />
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-cyan-400 transition-colors duration-200"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-500/20 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl text-sm backdrop-blur-sm">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  {loading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Signing in...</span>
                    </div>
                  ) : (
                    "Sign In"
                  )}
                </button>
              </div>
            </div>

            {/* Demo Credentials */}
            <div className="mt-8 bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 text-center">
                Demo Accounts
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {demoCredentials.map((cred, index) => {
                  const IconComponent = cred.icon;
                  return (
                    <div
                      key={index}
                      onClick={() => {
                        setUsername(cred.username);
                        setPassword(cred.password);
                      }}
                      className="group bg-white/5 hover:bg-white/10 p-4 rounded-xl cursor-pointer transition-all duration-300 border border-white/10 hover:border-white/20 transform hover:scale-105"
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-8 h-8 bg-gradient-to-r ${cred.color} rounded-lg flex items-center justify-center`}
                        >
                          <IconComponent className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-white text-sm group-hover:text-cyan-300 transition-colors">
                            {cred.role}
                          </div>
                          <div className="text-xs text-slate-400 truncate">
                            {cred.username}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 text-center mt-4">
                Click any account to auto-fill credentials
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    // <div className="min-h-screen bg-gradient-to-br from-orange-300 via-pink-300 to-blue-400 flex items-center justify-center px-4">
    //   <div className="max-w-md w-full space-y-8">
    //     {/* Logo and Title */}
    //     <div className="text-center">
    //       <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full mb-4 shadow-lg">
    //         <Palmtree className="h-10 w-10 text-white" />
    //       </div>
    //       <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
    //         Paradise Resort
    //       </h1>
    //       <p className="mt-2 text-gray-600">Management System</p>
    //     </div>

    //     {/* Login Form */}
    //     <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/50">
    //       <form onSubmit={handleSubmit} className="space-y-6">
    //         <div>
    //           <label
    //             htmlFor="username"
    //             className="block text-sm font-medium text-gray-700 mb-2"
    //           >
    //             Username
    //           </label>
    //           <div className="relative">
    //             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    //               <User className="h-5 w-5 text-gray-400" />
    //             </div>
    //             <input
    //               id="username"
    //               type="text"
    //               required
    //               value={username}
    //               onChange={(e) => setUsername(e.target.value)}
    //               className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
    //               placeholder="Enter your username"
    //             />
    //           </div>
    //         </div>

    //         <div>
    //           <label
    //             htmlFor="password"
    //             className="block text-sm font-medium text-gray-700 mb-2"
    //           >
    //             Password
    //           </label>
    //           <div className="relative">
    //             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    //               <Lock className="h-5 w-5 text-gray-400" />
    //             </div>
    //             <input
    //               id="password"
    //               type={showPassword ? "text" : "password"}
    //               required
    //               value={password}
    //               onChange={(e) => setPassword(e.target.value)}
    //               className="block w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
    //               placeholder="Enter your password"
    //             />
    //             <button
    //               type="button"
    //               onClick={() => setShowPassword(!showPassword)}
    //               className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-orange-600 transition-colors duration-200"
    //             >
    //               {showPassword ? (
    //                 <EyeOff className="h-5 w-5" />
    //               ) : (
    //                 <Eye className="h-5 w-5" />
    //               )}
    //             </button>
    //           </div>
    //         </div>

    //         {error && (
    //           <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
    //             {error}
    //           </div>
    //         )}

    //         <button
    //           type="submit"
    //           disabled={loading}
    //           className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 px-4 rounded-xl font-medium hover:from-orange-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
    //         >
    //           {loading ? "Signing in..." : "Sign In"}
    //         </button>
    //       </form>
    //     </div>

    //     {/* Demo Credentials */}
    //     <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/50">
    //       <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
    //         Demo Credentials
    //       </h3>
    //       <div className="grid grid-cols-2 gap-3 text-sm">
    //         {demoCredentials.map((cred, index) => (
    //           <div
    //             key={index}
    //             onClick={() => {
    //               setUsername(cred.username);
    //               setPassword(cred.password);
    //             }}
    //             className="bg-white/60 p-3 rounded-lg cursor-pointer hover:bg-white/80 transition-colors duration-200 border border-gray-200"
    //           >
    //             <div className="font-medium text-gray-800">{cred.role}</div>
    //             <div className="text-xs text-gray-600 mt-1">
    //               {cred.username} / {cred.password}
    //             </div>
    //           </div>
    //         ))}
    //       </div>
    //       <p className="text-xs text-gray-600 text-center mt-3">
    //         Click any card to auto-fill credentials
    //       </p>
    //     </div>
    //   </div>
    // </div>
  );
};
