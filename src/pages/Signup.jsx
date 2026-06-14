import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup(props) {

    const users = props.users
    const setUsers = props.setUsers
    const navigate = useNavigate()
    const [eun, seteun] = useState("")
    const [ep, setep] = useState("")

    function handleIun(evt) {
        seteun(evt.target.value)
    }

    function handleIp(evt) {
        setep(evt.target.value)
    }
    function addUser(){
        setUsers([...users,{username:eun,pass:ep}])
        navigate("/")
    }

    return (
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium"> Hey Hi...</h1>
                <p>Sign up here </p>
                <div className="flex flex-col gap-2 my-2">
                    <input
                        type="text"
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        placeholder="Username" onChange = {handleIun}></input>

                    <input
                        type="text"
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        placeholder="Password" onChange = {handleIp}></input>

                    <input
                        type="text"
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        placeholder="Confirm password"></input>

                    <button className="bg-[#8272DA] w-24 p-1 rounded-md" onClick = {addUser}>Sing Up</button>
                    <p>Don't Have an account ? <Link to={"/"} className="underline">Login</Link></p>
                </div>
            </div>
        </div>
    )
}
export default Signup;