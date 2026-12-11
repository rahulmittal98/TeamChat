import { useAuth } from './context/AuthContext'
import { useLocation } from "react-router-dom";


import './App.css'

import AppRoutes from './routes/AppRoutes'

function App() {

  const {isCheckingAuth}  = useAuth();
  const location = useLocation();


  if(isCheckingAuth){
    return <p>Checking Authentication...</p>
  }

  return <AppRoutes />
}

export default App;

    