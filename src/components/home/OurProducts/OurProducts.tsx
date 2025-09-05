import Header from "../maincomponent/Header";
import Slide from "../Today/Slide";

export default function OurProducts() {
  return (
    <div className="container mx-auto mt-5 lg:my-10 lg:mt-20 md:mt-20 border-b-2 pb-16 border-gray-200">
      <div className="flex flex-col gap-5 px-3">
        <Header name={"Our Products"}/>
        <h2 className="lg:text-4xl md:text-3xl  text-xl font-semibold pb-3 ps-4 ">Explore Our Products</h2>
      </div>
      <div className="">
        <Slide start={10} end={18}/>
      </div>

    </div>
  )
}
