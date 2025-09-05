import Category from "./category/Category";
import Electronics from "./electronics/Electronics";
import Featured from "./Featured/Featured";
import Hero from "./hero/Hero";
import OurCome from "./OurCome/OurCome";
import OurProducts from "./OurProducts/OurProducts";
import ThisMonth from "./ThisMonth/ThisMonth";
import Todaysoffer from "./Today/Todaysoffer";


export default function Home() {
  return (
    <div>
    <Hero/>
    <Todaysoffer/>
    <Category/>
    <ThisMonth/>
    <Electronics/>
    <OurProducts/>
    <Featured/>
    <OurCome/>
    </div>
  )
}
