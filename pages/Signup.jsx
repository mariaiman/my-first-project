import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css";
function Signup(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const [islogin, setIslogin] = useState(true);
    const [special, setSpecial] = useState(false);
    const [store, setStore] = useState([]);
    const navigate = useNavigate()
    
            
    
    const submit = () => {
         const newstore = {email , password};
         const inn = [...store, newstore];
         setStore(inn);
         localStorage.setItem("users", JSON.stringify(inn));
        if(email && password){
            setPassword ("");
            setEmail ("");
            setIslogin(false);
            setError(false);
        }else{
            setError(true);
        }
        if(email.includes("@")){
            setSpecial(false);
        }else{
            setSpecial(true);
            setIslogin(true)
        }
    }
    const next =()=>{
        if(!islogin){
        navigate("/Signup2")
        }
    }
    return(
        <div className="main">
        <div className="contaiiner">
            <span>Create Your Account</span>
            <input type="email" placeholder="Input User Gmail" value={email} onChange={(e)=>setEmail(e.target.value)}></input>
            <input type="password" placeholder="Input Your Password" value={password} onChange={(e)=>setPassword(e.target.value)}></input>
            <button onClick={submit} style={{border:"1px solid black",cursor:"pointer",}}>Submit</button>
            
            <button disabled={islogin}
             style={{border:"1px solid black"}} onClick={next} id="nex">Next</button>
            
            { error && (
        <p>⚠️ Please Input Both Feilds</p>
      )}
      { special && (
        <p>⚠️ Please Enter Valid Gmail Adress with "@"</p>
      )}
        </div>
        </div>
    );
}
export default Signup;