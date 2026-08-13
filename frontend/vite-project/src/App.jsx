import { useState, useContext } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Registration from './pages/Registration'
import Login from './pages/Login'
import Home from './pages/Home'
import Nav from './components/Nav'
import { UserDataContext } from './context/Context'
import About from './pages/About'
import Collections from './pages/Collections'
import Contact from './pages/Contact'
import Product from './pages/Product'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import PlaceOrder from './pages/PlaceOrder'
import Order from './pages/Order'

function App() {
  
  let { userData } = useContext(UserDataContext)
  const location = useLocation();


  
  return (
    <div style={{ 
      minHeight: '100vh', 
      width: '100%',
      backgroundColor: '#ffffff',
      position: 'relative',
      zIndex: 1
    }}>
      {userData && <Nav/>}
      <Routes>
        
        <Route path='/login' element={userData ? (<Navigate to={location.state?.from || "/"}/>) : (<Login/>)} />
        <Route path='/signup' element={userData ? (<Navigate to={location.state?.from || "/"}/>) : (<Registration/>)} />
        <Route path='/' element={userData ? <Home/> : <Navigate to="/login" state={{from: location.pathname}}/>} />


        <Route path='/about' element={userData ? <About/> : <Navigate to="/login" state={{from: location.pathname}}/>} />
        <Route path='/collection' element={userData ? <Collections/> : <Navigate to="/login" state={{from: location.pathname}}/>} />
        <Route path='/contact' element={userData ? <Contact/> : <Navigate to="/login" state={{from: location.pathname}}/>} />
        <Route path='/product' element={userData ? <Product/> : <Navigate to="/login" state={{from: location.pathname}}/>} />
        <Route path='/productdetail/:productId' element={userData ? <ProductDetail/> : <Navigate to="/login" state={{from: location.pathname}}/>} />
        <Route path='/cart' element={userData ? <Cart/> : <Navigate to="/login" state={{from: location.pathname}}/>} />
        <Route path='/placeorder' element={userData ? <PlaceOrder/> : <Navigate to="/login" state={{from: location.pathname}}/>} />
        <Route path='/order' element={userData ? <Order/> : <Navigate to="/login" state={{from: location.pathname}}/>} />

      </Routes>
    </div>
  )
}

export default App
