import ProtectedRoute from "./ProtectedRoute";
export default function DonorRoute({ children }) {
  return <ProtectedRoute roles={["donor"]}>{children}</ProtectedRoute>;
}