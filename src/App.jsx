import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {

  const [users, setUsers] = useState(
    [
      {
        username: "sajith",
        pass: "12345"
      }
    ]
  )

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login users = {users} setUsers = {setUsers}/>}></Route>
          <Route path='/signup' element={<Signup users = {users} setUsers = {setUsers}/>}></Route>
          <Route path='/landing' element={<Landing />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App;



