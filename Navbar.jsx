import { useState } from "react";
import "./pages/navbar.css"
import { Link } from "react-router-dom"
function Navbar(){
    return(
        <div >
            <nav className="con">
                <Link to ="/"><li>Home</li></Link>
                <Link to = "/"><li>Login</li></Link>
                <Link to = "Signup"><li>Signup</li></Link>

            </nav>
        </div>
    );
}
export default Navbar;
