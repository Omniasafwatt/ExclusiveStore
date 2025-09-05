import { Outlet, useParams } from 'react-router-dom'
import './App.css'
import Navbar from './components/common/Navbar/Navbar'
import { useDispatch } from 'react-redux'
import { useEffect, useRef } from 'react'
import { getCategories } from './Redux/Reducers/Category'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { getProduct, getProducts } from './Redux/Reducers/Products'
import Footer from './components/common/Footer/Footer'


function App() {
  const dispatch:any = useDispatch()
  const {id} = useParams<{id:any}>();
  useEffect(()=>{
    dispatch(getCategories());
    dispatch(getProducts());
 
      dispatch(getProduct(id));

  },[id,dispatch])

  return (
    <>
      <Navbar/>
      <Outlet/>
      <Footer/>
    </>
  )
}
export default App;
