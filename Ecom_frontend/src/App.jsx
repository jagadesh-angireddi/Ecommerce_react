import React from 'react'
import{Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Orders from './pages/Orders'
import About from './pages/About'
import Cart from './pages/Cart'
import Collections from './pages/Collections'
import Contact from './pages/Contact'
import PlaceOrder from './pages/PlaceOrder'
import Product from './pages/Product'
const App = () => {
  return (
    <div >
      <Routes>
        <Route path='/' element={<Home/>}/>
        
        <Route path='/about' element={<About/>}/>
        <Route path='cart' element={<Cart/>}/>
        <Route path='collections' element={<Collections/>}/>
        <Route path='contact' element={<Contact/>}/>
        <Route path='/login'element={<Login/>}/>
        <Route path='/orders'element={<Orders/>}/>
        <Route path='/place-order'element={<PlaceOrder/>}/>
        <Route path='/product/:productId' element={<Product/>}/>
        
      </Routes>
    </div>
  )
}

export default App