import {BrowserRouter, Routes, Route, useNavigate} from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/login";
import Navbar from "./Navbar";
import Submit from "./Submit";
import Signup2 from "./pages/Signup-2";
import Signupcom from "./pages/Signupcom.jsx";
import Web from "./pages/web.jsx";

function App(){
return(    
        
   <BrowserRouter>
   <div>
      <Navbar />
   </div>
   
   <Routes>
    <Route path = "Signup" element={<Signup />} />
    <Route path = "/" element={<Login />} />
    <Route path = "Signup2" element={<Signup2 />} />
    <Route path ="Signupcom" element={<Signupcom />} />
    <Route path ="Web" element={<Web />} />
   </Routes>

   
   </BrowserRouter>
   
);
}
export default App;