import { AiFillCopyrightCircle, AiOutlineInstagram, AiOutlineTwitter } from "react-icons/ai";
import { BiLogoFacebook, BiLogoLinkedin } from "react-icons/bi";
import { BsGooglePlay } from "react-icons/bs";
import { IoLogoAppleAppstore } from "react-icons/io5";

export default function FooterMobileView() {
  return (
    <div className="w-screen bg-black lg:hidden md:hidden flex flex-col relative">
        {/* <div className="flex flex-col w-full mx-auto justify-evenly"> */}
        <div className=" flex flex-col text-white container gap-6 mx-auto justify-evenly p-4 pt-14">
             {/* Exclusive */}
            <div className="flex flex-col gap-6 lg:w-[15%] md:w-[18%] w-full relative">
                <h2 className="text-3xl font-semibold text-white">Exclusive</h2>
                <h6 className="text-2xl font-semibold text-white">Subscribe</h6>
                <p className=" font-semibold text-white">Get 10% off your first order</p>
            </div>
            {/* Support */}
            <div className="flex flex-col gap-4 lg:w-[15%] md:w-[18%] w-full relative">
                    <h1 className="font-semibold text-2xl font-inter ">Support</h1>
                    <p>111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</p>
                    <a href="mailto:omnia.safwat100@gmail.com" className="break-words">omnia.safwat100@gmail.com</a>
                    <a href="tel:+88015-88888-9999">+88015-88888-9999</a>
                </div>
                {/* Account */}
                <div className="flex flex-col gap-4 lg:w-[15%] md:w-[18%] w-full">
                    <h1 className="font-semibold text-2xl font-inter">Account</h1>
                    <a>My Account</a>
                    <a>Login / Register</a>
                    <a>Cart</a>
                    <a>WishList</a>
                    <a>Shop</a>
                </div>
                {/* Quick link */}
                <div className="flex flex-col gap-4 lg:w-[15%] md:w-[18%] w-full">
                    <h1 className="font-semibold text-2xl font-inter">Quick Link</h1>
                    <a>Privacy Policy</a>
                    <a>Terms Of Use</a>
                    <a>FAQ</a>
                    <a>Contact</a>
                </div>
                {/* Downloand App */}

            <div className="flex flex-col gap-4 lg:w-[15%] md:w-[18%] w-full">
                <h1 className="font-semibold text-2xl font-inter">Download App</h1>
                <p>Save $3 with App New User Only</p>
                <div className="flex flex-row gap-3 text-center justify-between">
                    <a href="/" className="flex flex-col gap-2 border-[1px] w-[49%] hover:text-red-500 border-[#3d3d3d] justify-center lg:p-2 md:p-1 p-1  rounded-lg">
                    <a href="/" className="mx-auto lg:text-2xl *:text-xl">
                        <BsGooglePlay />
                    </a>
                    <p className="lg:text-lg md:text-base text-base">Google Play</p>
                    </a>
                    <a href="/" className="flex flex-col gap-2 border-[1px] w-[49%] hover:text-red-500 border-[#3d3d3d] justify-center lg:p-2 md:p-1 p-1 rounded-lg">
                    <a href="/" className="mx-auto lg:text-2xl *:text-xl">
                    <IoLogoAppleAppstore />
                    </a>
                    <p className="lg:text-lg md:text-base text-base">App Store</p>
                    </a>
                </div>
                <div className="flex flex-row justify-around text-2xl">
                        <a href="/">
                            <BiLogoFacebook />
                        </a>
                        <a href="/">
                            <AiOutlineTwitter />
                        </a>
                        <a href="/">
                            <AiOutlineInstagram />
                        </a>
                        <a href="/">
                            <BiLogoLinkedin />
                        </a>
                    </div>

            </div>
        </div>
        <div className="flex flex-row w-screen text-[#3d3d3d] bottom-0 relative ">
                <div className="flex flex-row text-center w-screen justify-center p-4 border-t-2 border-[#3d3d3d]">
                    <div className="pt-[0.30rem]">
                        <AiFillCopyrightCircle/> 
                    </div>
                    <p> Copyright Kerlos Magdy 2024. All right reserved </p>
                </div>
            </div>
    </div>
  )
}
