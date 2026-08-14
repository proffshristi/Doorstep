
import React from "react";
import {BrowserRouter as Router , Routes , Route} from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import ContactUs from "./pages/contactus"
import Disclaimer from "./pages/disclamer"
import ReturnPolicy from "./pages/returnpolicy"
import Shipping from "./pages/shipping"
import ProductDetail from "./pages/productDetail"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import Orders from "./pages/Orders"
import Profile from "./pages/Profile"
import TrackOrder from "./pages/TrackOrder"
import AdminDashboard from "./admin/AdminDashboard"
import NotFound from "./pages/NotFound"





function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <div className="app-content">
          <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='/shop' element={<Shop />}></Route>
            <Route path='/contact' element={<ContactUs />}></Route>
            <Route path='/disclaimer' element={<Disclaimer />}></Route>
            <Route path='/returns' element={<ReturnPolicy />}></Route>
            <Route path='/shipping' element={<Shipping />}></Route>
            <Route path='/product/:id' element={<ProductDetail />}></Route>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/register' element={<Register />}></Route>
            <Route path='/cart' element={<Cart />}></Route>
            <Route path='/checkout' element={<Checkout />}></Route>
            <Route path='/orders' element={<Orders />}></Route>
            <Route path='/profile' element={<Profile />}></Route>
            <Route path='/track-order' element={<TrackOrder />}></Route>
            <Route path='/admin' element={<AdminDashboard />}></Route>
            <Route path='*' element={<NotFound />}></Route>

          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
