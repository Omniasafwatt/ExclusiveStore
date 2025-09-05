import { Link } from "react-router-dom";
import Header from "../maincomponent/Header";
import Slide from "../Today/Slide";

export default function ThisMonth() {
  return (
    <div className="container mx-auto mt-5 lg:my-10 lg:mt-20 md:mt-20 border-b-2 pb-9 border-gray-200">
      <div className="flex flex-col gap-5 px-3">
        <Header name='This Month'/>
        <div className="flex flex-row items-center justify-between">
            <div className="">
        <h2 className="lg:text-4xl md:text-3xl  text-xl font-semibold pb-3 ps-4 ">Best Selling Products</h2>
        </div>
        <div className="text-black">
        <Link to='/products' className="bg-red-500 px-10 py-3 rounded-md mt-3">View All</Link>
      </div>
        </div>
      </div>
      <div className="mt-20">
        <Slide start={0} end={4}/>
      </div>
        
    </div>
  )
}
