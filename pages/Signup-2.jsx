import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup2.css";
function Signup2(){
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const [islogin, setIslogin] = useState(true);
    const navigate = useNavigate()
    
            
    
    const submit = () => {
        if(user && password){
            setPassword ("");
            setUser ("");
            setIslogin(false);
            setError(false);
        }else{
            setError(true);
        }
    }
    const next =()=>{
        if(!islogin){
        navigate("/Signupcom")
        }
    }
    return(
        <div className="min">
        <div className="contaainer">
            <span>Extra</span>
            <input type="text" placeholder="Input User Name" value={user} onChange={(e)=>setUser(e.target.value)}></input>
            <input type="number" placeholder="Input Your age" value={password} onChange={(e)=>setPassword(e.target.value)}></input>
            <button onClick={submit} style={{border:"1px solid black",cursor:"pointer"}}>Submit</button>
            
            <button disabled={islogin}
             style={{border:"1px solid black"}} onClick={next} id="ex">Next</button>
            
            { error && (
        <p>⚠️ Please Input Both Feilds</p>
      )}
        </div>
        </div>
        
    );
}
export default Signup2;