import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { HomePage } from "../pages/HomePage";
import { HabitDetailPage } from "../pages/HabitDetailPage";

export function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/habits/:id" element={<HabitDetailPage />} />
      </Routes>
    </AnimatePresence>
  );
}
