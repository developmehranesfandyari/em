import { createContext,useEffect, useState } from 'react';
import './App.css';
import LoginPage from './components/login/Login';
import axios from 'axios';
import Cookies from "js-cookie"
import Dashboard from './components/login/ِDashboard';
import UserContext from './components/Context/UserContext';
function App() {
  const url = "http://172.16.10.86:8000"
  const [userData, setUserData] = useState(0);
  const logOut = () =>{
  axios.post(url+"/api/v1/auth/logout",
     {},
     {
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${Cookies.get("token")}`
        }
      }).then(resp => {
        console.log(resp);
        Cookies.remove("token")
        setUserData(null);
      }).catch(e => {
        console.log(e);
      });
  }
  useEffect(() => {
    if (Cookies.get("token")) {
      axios.get(url+"/api/auth/me", {
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${Cookies.get("token")}`
        }
      }).then(resp => {
        console.log(resp);
        setUserData(resp.data);
      }).catch(e => {
        console.log(e);
        setUserData(null);
      });
    } else {
      setUserData(null);
    }
  }, []);

  const isLoggIn = () => {
    if (userData === null || userData === undefined) {
      return <LoginPage />;
    } else if (userData === 0) {
      return <h1>loading</h1>;
    } else {
      return <Dashboard />;
    }
  };

  return (
    <UserContext.Provider value={{ userData, setUserData , logOut , url }}>
      <div className="App">
        {isLoggIn()}
      </div>
    </UserContext.Provider>
  );
}

export default App;
