import { AiFillHeart, AiOutlineSearch, AiOutlineShoppingCart } from 'react-icons/ai'
import { Link } from 'react-router-dom'

export default function DesktopView() {
  return (
    <div className="lg:block md:block hidden border-b-2 pb-8">
      {/* Discount Nav */}
      <div className="w-screen h-[48px] bg-black text-center text-white">
        <p className="pt-3">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! ShopNow</p>
      </div>
      {/* Main Nav */}
    <nav className="container flex items-center justify-evenly p-4 bg-white mx-auto h-[38px] mt-8">
      {/* Logo */}
      <Link to='/' >
        <h1 className="font-semibold text-3xl font-inter">Exclusive</h1>
      </Link>

      {/* Links */}
      <div className="flex flex-row lg:gap-10 md:gap-4 gap-0 pt-2">
        <Link to='/home' className="Links_over">Home</Link>
        <Link to='/contact' className="Links_over">Contact</Link>
        <Link to='/home' className="Links_over">About</Link>
        <Link to='/home' className="Links_over">SignUp</Link>
      </div>

      {/* Search Bar */}
      <div className="flex space-x-7 items-center">
        <div className="search flex items-center space-x-2 rounded-lg bg-[#f5f5f5]">
        <input 
          type="text" 
          placeholder="What are you looking for" 
          className="h-[38px] lg:w-[243px] md:w-[190px] w-full bg-[#f5f5f5] p-1 px-2 rounded-l-lg border-2"
        />
        <div className="bg-[#f5f5f5] text-3xl p-1 px-2 rounded-r-lg">
          <AiOutlineSearch />
        </div>
      </div>
       {/* Icons */}
       <div className="text-3xl flex flex-row gap-5 pt-1">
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
    </nav>
    </div>
  )
}
