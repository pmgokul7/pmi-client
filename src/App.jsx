import "reshaped/themes/slate/theme.css"; // Import a theme (e.g., slate)
import { Login } from "./pages/login/login";
import { Signup } from "./pages/signup/signup";
import { Routes, Route, Link } from "react-router-dom";
import { useEffect,useState } from "react";
import { Home } from "./pages/home/home";


const App = () => {

    const [googleLoaded, setGoogleLoaded] = useState(false);

   useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => setGoogleLoaded(true); // Script loaded
    document.body.appendChild(script);
  }, []);


  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
         <Route path="/home" element={<Home />} />
      </Routes>
    </div>
  );
};

export default App;
