import ProtectedRoute from "./ProtectedRoute";
export default function FoundationRoute({ children }) {
  return <ProtectedRoute roles={["foundation"]}>{children}</ProtectedRoute>;
}