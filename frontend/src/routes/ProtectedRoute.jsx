import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute(){

    const {isLoggedIn} = useAuth();
    
    if(!isLoggedIn){

        return <Navigate to="/" replace />
    }
    return < Outlet />;
}

export default ProtectedRoute;