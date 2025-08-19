
import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import "./loginn.css";
function Login(){
      const [email, setEmail ] = useState("");
  const [password, setPassword] = useState("");
  const[error, setError] = useState(false);
  const[see , setSee] = useState(true);
  const [right , setRight] = useState(false);
  const[my, setMy] = useState([]);
  const navigate = useNavigate();
  useEffect(() =>{
    const getdata = JSON.parse(localStorage.getItem("users")) || [];
    setMy(getdata);
  },[])
  const mew = () => {
    if(email && password){
      const chk = my.find((e)=>e.email === email && e.password === password);
      if(chk){
        setRight(false);
        setSee(false);

      }else{
        setRight(true)
      }
      setError(false);
      setEmail("");
      setPassword("");
    }else{
      setError(true);
    }
    }
    const neew = () => {
      if(!see){
        navigate("/Web");
      }
    }
  return(
    <div className="main">
    <div className = 'container'>
      <span>Login Page</span>
      <input placeholder="Input Your Gmail" type="email" value={email} onChange={(e)=>setEmail(e.target.value)}></input><br></br>
      <input placeholder="Input Your Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)}></input><br></br>
      <button onClick={mew}>Submit</button>
      <button onClick={neew} disabled={see} id="ext">Next</button>
      <Link to = "/Signup"><button id="next">Creat Your New Account</button></Link>

      
      

        <span id="password">Forget Password</span>
        { right &&  (
        <p>⚠️ Invalid Gmail or password</p>
      )}
      { error && (
        <p>⚠️ Please Input Both Feilds</p>
      )}
      </div>
      </div>
      );
}
export default Login;