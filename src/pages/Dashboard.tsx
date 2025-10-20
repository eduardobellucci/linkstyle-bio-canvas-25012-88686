import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardHome } from "@/components/dashboard/DashboardHome";
import { Products } from "@/components/dashboard/Products";
import { Orders } from "@/components/dashboard/Orders";
import { Settings } from "@/components/dashboard/Settings";
import { Checkout } from "@/components/dashboard/Checkout";
import { Balance } from "@/components/dashboard/Balance"; // 👈 NOVO
import { Plans } from "@/components/dashboard/Plans"; // 👈 NOVO
import { Admin } from "@/components/dashboard/Admin"; // 👈 NOVO (vamos criar)
import { authService } from "@/services/authService";

type Page = "home" | "products" | "orders" | "balance" | "plans" | "settings" | "checkout" | "admin";

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Verificar se é admin (a verificação de autenticação já é feita pelo ProtectedRoute)
    const user = authService.getUser();
    if (user?.isAdmin) {
      setIsAdmin(true);
    }
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <DashboardHome />;
      case "products":
        return <Products />;
      case "orders":
        return <Orders />;
      case "balance":
        return <Balance />; // 👈 NOVO
      case "plans":
        return <Plans />; // 👈 NOVO
      case "settings":
        return <Settings />;
      case "checkout":
        return <Checkout />;
      case "admin":
        return isAdmin ? <Admin /> : <DashboardHome />; // 👈 NOVO
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        isAdmin={isAdmin} // 👈 NOVO
      />
      
      <DashboardHeader sidebarCollapsed={sidebarCollapsed} />
      
      <main
        className="transition-all duration-300 pt-16"
        style={{
          marginLeft: sidebarCollapsed ? "4rem" : "16rem",
        }}
      >
        <div className="p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;