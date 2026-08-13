
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Add from './pages/Add'
import Lists from './pages/Lists'
import Orders from './pages/Orders'
import Login from './pages/Login'
import { useContext } from 'react'
import { adminDataContext } from './context/AdminContext'
import Nav from './component/Nav'

function App() {
  
  let { adminData } = useContext(adminDataContext);

  return (
    <div>
      {!adminData ? <Login /> :
      <>
      <Nav/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/add" element={<Add/>} />
        <Route path="/lists" element={<Lists/>} />
        <Route path="/orders" element={<Orders/>} />
        <Route path="/login" element={<Login/>} />
      </Routes>
      </>
      }
    </div>
  )
}

export default App
