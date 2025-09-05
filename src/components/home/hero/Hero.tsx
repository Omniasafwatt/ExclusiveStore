import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { BsArrowRightShort } from "react-icons/bs";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

export default function Hero() {
    const [links, setLinks] = useState({})
    const[link]= useSelector((state:any)=>state.cate)
    useEffect(()=>{
        setLinks(link);
    },[link])    
  return (
    <div className="container grid grid-cols-4 mx-auto my-10">
        {/* 2xl:py-20 xl:py-10 py-0 */}
        <div className=" flex-col  hidden gap-10 justify-center border-r-2 me-20 ps-0 md:me-10 lg:ps-20 md:flex 2xl:py-20 xl:py-10 py-0">
            {
                Array.isArray(links)
                ?links.map((item):any=>{
                    return(
                        <div>
                            <div className="flex ">
                                <Link to={`/products/${item}`} className="font-semibold" >
                                {item.toUpperCase()}
                                </Link>
                            </div>
                            <div className=" ms-1 text-xl pt-[0.25rem]">
                                    <BsArrowRightShort />
                            </div>
                        </div>
                    )
                }):<div className="text-center w-full">
                <div role="status">
                    <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                    </svg>
                    <span className="sr-only">Loading...</span>
                </div>
            </div> 
            }
        </div>
        {/* <div className="lg:col-span-3 md:col-span-3 col-span-4 container object-contain mx-auto lg:my-10 md:my-10 mt-[-40px] lg:mt-0 sm:mt-[65px] max-sm:mt-[152px] bg-black "> */}
            {/* <Carousel>
                <div>
                <img src="https://wallpaperaccess.com/full/5894380.jpg" alt="slide 1" className=" h-96 sm:h-52 xl:h-80 2xl:h-96" />
                </div>
                <div className="">
                <img src="https://marketplace.canva.com/EAF1maxO6zE/1/0/1600w/canva-brown-productivity-desktop-wallpaper-UfKuV62vvWE.jpg" alt="slide 2"  className=" h-96 sm:h-52 xl:h-80 2xl:h-96"/>
                </div>
                <div>
                <img src="https://c0.wallpaperflare.com/preview/583/859/760/flat-lay-photography-of-silver-apple-products.jpg" alt="slide 3"  className=" h-96 sm:h-52 xl:h-80 2xl:h-96"/>
                </div>
            </Carousel> */}
        {/* </div> */}
        <div className="h-96 sm:h-52 xl:h-80 2xl:h-96 object-contain container mx-auto lg:my-10 md:my-10 mt-[-40px] lg:col-span-3 md:col-span-3 col-span-4 rounded-lg ">
        <Swiper
    //   spaceBetween={50}
    //   slidesPerView={3}
    //   width={4}
    //   onSlideChange={() => console.log('slide change')}
    //   onSwiper={(swiper) => console.log(swiper)}
    navigation={true}
    pagination={true}
    modules={[Navigation]}
    >
      <SwiperSlide >                
        <img src="https://wallpaperaccess.com/full/5894380.jpg" alt="slide 1" className=" h-96 sm:h-52 xl:h-80 2xl:h-96 " />
      </SwiperSlide>
      <SwiperSlide >                
        <img src="https://marketplace.canva.com/EAF1maxO6zE/1/0/1600w/canva-brown-productivity-desktop-wallpaper-UfKuV62vvWE.jpg" alt="slide 2"  className=" h-96 sm:h-52 xl:h-80 2xl:h-96 "/>
      </SwiperSlide>
      <SwiperSlide >                
        <img src="https://c0.wallpaperflare.com/preview/583/859/760/flat-lay-photography-of-silver-apple-products.jpg" alt="slide 3"  className=" h-96 sm:h-52 xl:h-80 2xl:h-96  "/>
      </SwiperSlide>
    </Swiper>
        </div>
        
    </div>
  )
}
