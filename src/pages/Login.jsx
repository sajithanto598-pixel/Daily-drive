import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login(props)
{
        
        const navigate = useNavigate()
        const [eun,seteun] = useState("")
        const [ep,setep] = useState("")
        const [ruser,setRuser] = useState(true)
        const userfound = false
        const users = props.users

function checkUser() {
    let userfound = false;

    users.forEach((item) => {
        if (item.username === eun && item.pass === ep) {
            userfound = true;
            navigate("/landing", {
                state: { user: eun }
            });
        }
    });

    if (!userfound) {
        console.log("Login Failed");
        setRuser(false);
    }
}

        function handleIun(evt){
                seteun(evt.target.value)
        }

        function handleIp(evt){
                setep(evt.target.value)
        }
    return(
        <div className = "bg-black p-10">
            <div className = "bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className ="text-3xl font-medium"> Hey Hi...</h1>
                {ruser?<p>I help you to manage your activities after you login </p>:<p className = "text-red-500    ">Please Sign in before you Login !!</p>}
                
                <div className = "flex flex-col gap-2 my-2">
                    <input 
                    type="text" 
                    className = "w-52 border-black p-1 bg-transparent border rounded-md"
                    placeholder="Username" onChange = {handleIun}></input>

                    <input 
                    type="text" 
                    className = "w-52 border-black p-1 bg-transparent border rounded-md"
                    placeholder="Password" onChange = {handleIp}></input>


                    <button className = "bg-[#FCA201] w-24 p-1 rounded-md" onClick = {checkUser}>Login</button>
                    <p>Already Have an account ? <Link to = {"/signup"} className = "underline">Sign Up</Link></p>
                </div>
                </div>
        </div>
    )
}
export default Login;