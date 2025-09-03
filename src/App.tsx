import { useState, useEffect } from "react";
import { Login } from "./components/Login";
import { Layout } from "./components/Layout";
import { GuestDashboard } from "./components/dashboards/GuestDashboard";
import { ReceptionistDashboard } from "./components/dashboards/ReceptionistDashboard";
import { ManagerDashboard } from "./components/dashboards/ManagerDashboard";
import { HousekeepingDashboard } from "./components/dashboards/HousekeepingDashboard";
import { authController, User } from "./controllers/AuthController";

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const user = authController.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-300 via-pink-300 to-blue-400 flex items-center justify-center">
        <div className="text-white text-xl font-semibold">
          Loading Paradise Resort...
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  const renderDashboard = () => {
    switch (currentUser.role) {
      case "guest":
        return <GuestDashboard />;
      case "receptionist":
        return <ReceptionistDashboard />;
      case "manager":
        return <ManagerDashboard />;
      case "housekeeper":
        return <HousekeepingDashboard />;
      default:
        return (
          <div className="bg-white/90 rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Welcome to Paradise Resort
            </h2>
            <p className="text-gray-600">
              Unknown user role. Please contact system administrator.
            </p>
          </div>
        );
    }
  };

  return <Layout onLogout={handleLogout}>{renderDashboard()}</Layout>;
}

export default App;
