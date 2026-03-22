import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { NavLink } from "react-router-dom";
import BillBuilderPage from "@/pages/BillBuilderPage";
import BillHistoryPage from "@/pages/BillHistoryPage";

const navClassName = ({ isActive }) =>
  `rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
    isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"
  }`;

function App() {
  return (
    <div className="app-shell min-h-screen">
      <BrowserRouter>
        <header className="no-print border-b border-border/80 bg-white/80 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-8">
            <div className="stagger-reveal">
              <h1 className="font-manrope text-2xl font-extrabold text-primary" data-testid="app-title">
                Bill Shreya Enterprises Bill Maker
              </h1>
              <p className="text-sm text-muted-foreground" data-testid="app-subtitle">
                A5 purchase challan form with preview, save and PDF download
              </p>
            </div>
            <nav className="flex items-center gap-2" data-testid="main-navigation">
              <NavLink to="/" className={navClassName} data-testid="nav-bill-builder-link">
                Bill Builder
              </NavLink>
              <NavLink to="/history" className={navClassName} data-testid="nav-history-link">
                Saved Bills
              </NavLink>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8 md:py-10">
          <Routes>
            <Route path="/" element={<BillBuilderPage />} />
            <Route path="/history" element={<BillHistoryPage />} />
          </Routes>
        </main>

        <Toaster richColors position="top-right" />
      </BrowserRouter>
    </div>
  );
}

export default App;
