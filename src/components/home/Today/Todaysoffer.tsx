import { Link } from "react-router-dom";
import Header from "../maincomponent/Header";
import Timer from "./Timer";
import Slide from "./Slide";


export default function Todaysoffer() {
  return (
    <div className="container mx-auto mt-5 lg:my-10 lg:mt-20 md:mt-20 border-b-2 pb-9 border-gray-200">
      <div className="flex flex-col gap-5 px-3">
        <Header name={"Today's"}/>
      </div>
      <div className="flex flex-row items-center justify-between px-7 py-3">
     <div className="mt-20">
      <h1 className="lg:text-4xl md:text-3xl  text-xl font-semibold pb-3 ps-4 ">Flash Sales</h1>
      </div> 
      <Timer/>
      </div>
      <div className="mt-20">
        <Slide start={4} end={8}/>
      </div>
      <div className="text-white w-full flex flex-row justify-center">
        <Link to='/products' className="bg-red-500 px-10 py-3 rounded-md mt-3">View All Products</Link>
      </div>
       
    </div>
  )
}
