import { useState } from 'react'
import { AiFillHeart, AiOutlineSearch, AiOutlineShoppingCart } from 'react-icons/ai'
import { FiMenu } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function MobileView() {
    const [menu, setMenu] = useState(false)
  return (
    <div className="lg:hidden md:hidden block border-b-2 pb-8">
      {/* Discount Nav */}
      <div className="w-screen h-[68px] bg-black text-center text-white">
        <p className="pt-3">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! ShopNow</p>
      </div>
      {/* Main Nav */}
    <nav className="flex items-center justify-between px-10 bg-white mx-auto h-[5px] mt-8 relative">
      {/* Logo */}
      <Link to='/' >
        <h1 className="font-semibold text-2xl font-inter">Exclusive</h1>
      </Link>
      <FiMenu className='font-semibold text-3xl font-inter me-4 mt-1' onClick={()=>setMenu(!menu)}/>
        {menu &&       
        <div className="absolute flex flex-col justify-center gap-10 w-full top-[68px] px-5 right-0 left-0">
        {/* Links */}
      <div className="flex flex-col gap-10 pt-2">
        <Link to='/home' className="Links_over">Home</Link>
        <Link to='/home' className="Links_over">Contact</Link>
        <Link to='/home' className="Links_over">About</Link>
        <Link to='/home' className="Links_over">SignUp</Link>
      </div>

      {/* Search Bar */}
      <div className="flex flex-col space-y-9 items-center">
        <div className="search w-full flex items-center space-x-2 rounded-lg bg-[#f5f5f5]">
        <input 
          type="text" 
          placeholder="What are you looking for" 
          className="h-[38px] w-full bg-[#f5f5f5] p-1 px-2 rounded-l-lg border-2"
        />
        <div className="bg-[#f5f5f5] text-3xl p-1 px-2 rounded-r-lg">
          <AiOutlineSearch />
        </div>
      </div>
       {/* Icons */}
       <div className="text-4xl flex flex-row gap-20 py-2">
        <div className="relative">
          <AiFillHeart className="text-red-500 "/>
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">4</span>
        </div>
        <div className="relative">
        <AiOutlineShoppingCart />
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">17</span>
        </div>
        </div>
      </div>
      </div>}


    </nav>
    </div>
  )
}
