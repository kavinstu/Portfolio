import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isAuthed, checking } = useAuth();

  if (checking) {
    return (
      <div className="min-h-screen grid place-items-center bg-bg">
        <div className="flex items-center gap-3 font-mono text-sm text-muted">
          <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
          checking session…
        </div>
      </div>
    );
  }

  if (!isAuthed) return <Navigate to="/admin/login" replace />;
  return children;
}
