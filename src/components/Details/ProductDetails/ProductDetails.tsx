import { useEffect, useState } from "react";
import { CiHeart } from "react-icons/ci";
import { TbTruckDelivery } from "react-icons/tb";
import { TfiReload } from "react-icons/tfi";
import { useSelector } from "react-redux"

export default function ProductDetails() {
  const product = useSelector((state:any)=>state.products[0]);
  const [quant, setQuant] = useState(0)
  // const [product, setProducts] = useState('')
  // console.log(productt);
  useEffect(()=>{
  },[])
  
  return (
    
    <div className="conatiner mx-auto lg:my-10 lg:mt-32 md:my-10 md:mt-20 my-3 mt-20 pb-10">
      { product?
      <div className="flex flex-col lg:flex-row md:flex-row gap-10 justify-center">
        <div className="my-auto mx-auto">
              <img src={product?.image} className="xl:ms-[200px] lg:ms-[30px] md:ms-[60px] w-[350px] h-[400px] lg:w-[500px] lg:h-[600px] md:w-[350px] md:h-[450px]" alt="" />
        </div>
        <div className="flex flex-col xl:ms-20 lg:ms-17 md:ms-12 ms-2 pb-5 lg:w-[38%] mx-auto md:w-[70%] w-[100%]">
          <div className="flex flex-col gap-2 border-b-2 pb-5 p-5">
            <h2 className="font-semibold text-3xl my-2">{product?.title}</h2>
            <h2 className="font-semibold text-xl">Rate : {product?.rating?.rate}</h2>
            <span className="font-semibold text-xl">${product?.price}</span>
            <p className="text-lg">{product?.description}</p>
          </div>
        <div className="p-5">
          <h2 className="my-1 text-2xl">Category : {product?.category}</h2>
          <div className="flex xl:flex-row flex-col gap-5 mt-5 justify-center content-center">
            <div className="flex flex-row justify-center content-center">
              <button className="px-[15px] py-[6px] text-2xl border-2 rounded-l-lg border-gray-400 cursor-pointer" onClick={()=>{quant>1 && setQuant(quant-1)}}>-</button>
              <span className="border-2 px-[45px] py-[6px] text-2xl border-gray-400">{quant}</span>
              <button className="px-[15px] py-[6px] text-2xl border-2 rounded-r-lg border-red-500 bg-red-500 cursor-pointer" onClick={()=>setQuant(quant+1)}>+</button>
            </div>
            <div className="mx-auto">
            <button className="w-[165px] py-[11px] bg-red-500 rounded">Buy Now</button>
            </div>
            <div className="mx-auto">
            <button className="border-2 border-gray-400 rounded px-[7px] w-[50px] py-[6px]"><CiHeart className="text-3xl"/></button>
            </div>
          </div>
        </div>
        <div className="m-5 flex flex-col border-2 border-gray-400 mt-5">
          <div className="flex flex-row gap-8 p-10 border-b-2 border-gray-400">
              <div>
                  <TbTruckDelivery className="text-5xl"/>
              </div>
              <div className="flex flex-col">
                  <h2>Free Delivery</h2>
                  <span>Enter your postal code for Delivery Availability</span>
              </div>
          </div>  
          <div className="flex flex-row gap-8 p-10">
              <div>
              <TfiReload className="text-5xl"/>
              </div>
              <div className="flex flex-col">
                  <h2>Return Delivery</h2>
                  <span>Free 30 Days Delivery Returns. Details</span>
              </div>
          </div>  
      </div>
        </div>
      </div>:
      <div className="text-center w-full">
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
      
  )
}
