
import { Routes, Route, Navigate } from "react-router-dom";

import GuestRoute from "./GuestRoute";
import ProtectedRoute from "./ProtectedRoute";

import Landing from "../pages/Landing";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import Sidebar from "../components/Sidebar";
import ChatArea from "../components/ChatArea";

import { useAuth } from "../context/AuthContext";

import DashboardLayout from "../layout/DashboardLayout.jsx";
import MainLayout from "../layout/MainLayout";
import AuthLayout from "../layout/AuthLayout";

function AppRoutes() {
    const { isLoggedIn } = useAuth();

    return (
        <Routes>

            {/* Guest only routes */}

            <Route element={<GuestRoute />}>
                <Route element={<MainLayout />}>

                    <Route path="/" element={<Landing />} />
                
                </Route>
                
                <Route element={<AuthLayout />}>

                    <Route path="/login" element={<Login/>}/>

                    <Route path="/register" element={ <Register />}/>

                </Route>

            </Route>

            {/* Protected only routes */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/dashboard"
                    element={<DashboardLayout />}
                />

            </Route>

            {/* Unknown routes */}

            <Route
                path="*"
                element={
                    isLoggedIn
                        ? <Navigate to="/dashboard" replace />
                        : <Navigate to="/" replace />
                }
            />

        </Routes>
    );
}

export default AppRoutes;
