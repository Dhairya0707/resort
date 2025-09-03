import React from "react";
import { LogOut, Palmtree } from "lucide-react";
import { authController } from "../controllers/AuthController";

interface LayoutProps {
  children: React.ReactNode;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onLogout }) => {
  const currentUser = authController.getCurrentUser();

  const handleLogout = () => {
    authController.logout();
    onLogout();
  };

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden text-white">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-2xl animate-pulse"></div>
        <div
          className="absolute top-40 right-10 w-72 h-72 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-2xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-0 left-1/3 w-80 h-80 bg-gradient-to-r from-blue-400/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-slate-900/50 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-cyan-400 to-blue-500 p-3 rounded-xl shadow-lg">
                  <Palmtree className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    Paradise Resort
                  </h1>
                  <p className="text-xs text-slate-400">Management System</p>
                </div>
              </div>

              {currentUser && (
                <div className="flex items-center space-x-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-white">
                      {currentUser.name}
                    </p>
                    <p className="text-xs text-slate-400 capitalize">
                      {currentUser.role}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-white/5 hover:bg-red-500/20 text-slate-300 hover:text-red-300 border border-white/10 hover:border-red-500/30 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-2"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden md:inline">Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-transparent border-t border-white/10 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-slate-500">
              <p className="text-sm">
                &copy; {new Date().getFullYear()} Paradise Resort. All rights
                reserved.
              </p>
              <p className="text-xs mt-1">
                Experience tropical luxury at its finest.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
// import React from 'react';
// import { LogOut, Palmtree } from 'lucide-react';
// import { authController } from '../controllers/AuthController';

// interface LayoutProps {
//   children: React.ReactNode;
//   onLogout: () => void;
// }

// export const Layout: React.FC<LayoutProps> = ({ children, onLogout }) => {
//   const currentUser = authController.getCurrentUser();

//   const handleLogout = () => {
//     authController.logout();
//     onLogout();
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-300 via-pink-300 to-blue-400">
//       {/* Header */}
//       <header className="bg-white/90 backdrop-blur-sm shadow-lg border-b border-orange-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-16">
//             <div className="flex items-center space-x-3">
//               <div className="bg-gradient-to-r from-orange-500 to-pink-500 p-2 rounded-lg">
//                 <Palmtree className="h-6 w-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
//                   Paradise Resort
//                 </h1>
//                 <p className="text-xs text-gray-600">Management System</p>
//               </div>
//             </div>

//             {currentUser && (
//               <div className="flex items-center space-x-4">
//                 <div className="text-right">
//                   <p className="text-sm font-medium text-gray-700">{currentUser.name}</p>
//                   <p className="text-xs text-gray-500 capitalize">{currentUser.role}</p>
//                 </div>
//                 <button
//                   onClick={handleLogout}
//                   className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-2"
//                 >
//                   <LogOut className="h-4 w-4" />
//                   <span>Logout</span>
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {children}
//       </main>

//       {/* Footer */}
//       <footer className="bg-white/80 backdrop-blur-sm border-t border-orange-200 mt-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//           <div className="text-center text-gray-600">
//             <p>&copy; 2025 Paradise Resort. All rights reserved.</p>
//             <p className="text-xs mt-1">Experience tropical luxury at its finest</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };
