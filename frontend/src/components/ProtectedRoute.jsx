import { Outlet } from 'react-router-dom';

// Temporary pass-through until HttpOnly cookie JWT authentication is implemented.
function ProtectedRoute() {
  return <Outlet />;
}

export default ProtectedRoute;
