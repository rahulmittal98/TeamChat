import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import './App.css'
import Sidebar from './components/Sidebar'
import ChatArea from './components/ChatArea'
import Login from './components/Login'
import Register from './components/Register'
import Landing from './pages/Landing'

function GuestRoute({ isLoggedIn, children }){
  if(isLoggedIn){
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {

  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  async function fetchCurrentUser(){
    const token = localStorage.getItem("token");

    if(!token){
      setCurrentUser(null);
      setIsLoggedIn(false);
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/auth/profile",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const result = await response.json();

    console.log("Profile API response:", result);

    if(!response.ok){
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setCurrentUser(null);
      throw new Error(result.message || "Unable to fetch profile");
    }

    const user = result.data?.user || result.data || result.user

    setCurrentUser(user)
    setIsLoggedIn(true)

  }
  

  useEffect(() =>{
    async function checkAuth(){
      const token = localStorage.getItem("token");

      if(!token){
        setIsCheckingAuth(false);
        return;
      }

      try{

        await fetchCurrentUser()

      }catch(error){
        console.error("Authorization check failed: ", error);
      }finally{
        setIsCheckingAuth(false);
      }
    }

    checkAuth();

  }, []);

  const handleLoginSuccess = async () => {

    try{
      await fetchCurrentUser()
      navigate("/dashboard");
    }catch(error){
      console.error("Profile fetch after login failed: ", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setCurrentUser(null);
    navigate("/")
  };

  if(isCheckingAuth){
    return <p>Checking authentication...</p>;
  }

  return (
    <div className={`app ${window.location.pathname === "/dashboard" ? "dashboard-layout" : ""}`}>
      <Routes>

        <Route 
          path='/'
          element={
            <GuestRoute isLoggedIn={isLoggedIn} >
              <Landing />
            </GuestRoute>
          }
        />

        <Route
          path='/login'
          element={
            <GuestRoute isLoggedIn={isLoggedIn} >
              <Login
                onLoginSuccess={handleLoginSuccess}
                onShowRegister={()=> navigate("/register")}
                />
            </GuestRoute>
          }
        />


        <Route
          path='/register'
          element={
            <GuestRoute isLoggedIn={isLoggedIn} >
              <Register 
                onRegisterSuccess={()=> navigate("/login")}
                onShowLogin={()=> navigate("/login")}
              />
            </GuestRoute> 
          }
        />

        <Route 
          path='/dashboard'
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn} >
              <>
                <Sidebar 
                  onLogout={handleLogout}
                  currentUser={currentUser}
                 />
                <ChatArea />

              </>
            </ProtectedRoute>
          }
        />

        <Route 
          path='*'
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </div>
  )
}

export default App
