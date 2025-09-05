import Header from "../maincomponent/Header";

export default function Featured() {
  return (
    <div className="container mx-auto mt-5 lg:my-10 lg:mt-20 md:mt-20 border-b-2 pb-16 border-gray-200">
      <div className="flex flex-col gap-5 px-3">
        <Header name={"Featured"}/>
        <h2 className="lg:text-4xl md:text-3xl  text-xl font-semibold pb-3 ps-4 ">New Arrival</h2>
      </div>
      <div className="container mx-7 mt-20 grid lg:grid-cols-2 md:grid-cols-2 grid-cols-2 gap-5">
        <div className="">
        <img src="https://assets-prd.ignimgs.com/2024/03/09/ps5thumb-1709995577903.png" alt="" />
            </div>
            <div className="grid lg:grid-rows-2 md:grid-rows-2 grid-rows-2 gap-2">
                <div className="">
                <img src="https://e0.pxfuel.com/wallpapers/220/477/desktop-wallpaper-smoking-girl-dark-women-smoke.jpg" alt="" />
                </div>
                <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-2">
                    <div className="">
                    <img src="https://wallpaperset.com/w/full/8/5/0/154098.jpg" alt="" />
                    </div>
                    <div className="">
                    <img src="https://mir-s3-cdn-cf.behance.net/project_modules/disp/0d122a140931963.624aebad5c2dc.jpg" alt="" />
                    </div>
                </div>

            </div>
       </div>
       </div>
  )
}
