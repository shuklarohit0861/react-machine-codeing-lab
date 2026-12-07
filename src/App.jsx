import { Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import ExercisePage from "./pages/ExercisePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />

      <Route
        path="/exercises/:slug"
        element={<ExercisePage />}
      />

      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
}