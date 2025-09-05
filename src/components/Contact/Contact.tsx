import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <div>
            <div className="container md:my-20 my-6 mx-auto px-2">
      <div className="flex flex-col gap-10">
        <div className=" flex flex-row gap-4">
          <Link to={'/home'} className="text-gray-400 text-xl">Home</Link>
          <span className="text-xl text-gray-400">/</span>
          <Link to={'/contact'} className="text-xl">Contact</Link>
        </div>
        </div>
        </div>
    </div>
  )
}
