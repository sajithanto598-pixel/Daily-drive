import Header from "./components/Header";
import Card from "./components/Card";
import Todocontainer from "./components/Todocontainer"
import Login from "./pages/Login";
import Signup from "./pages/Signup";  
import Landing from "./pages/Landing";
import { useState } from "react";
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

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



