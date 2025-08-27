import { Link } from "react-router-dom"

const Start = () => {
    return (
        <div
            className="bg-cover bg-center h-screen pt-8 w-full flex justify-between flex-col 
        bg-[url('https://i.pinimg.com/736x/e5/e3/43/e5e343364af04e380b9aa62c392e10b0.jpg')] 
        lg:bg-[url('https://i.pinimg.com/736x/cc/10/bf/cc10bf7b913167bb0af01b1e53cd4f3b.jpg')]"
        >
            <div className="relative w-fit animate-slide-in-left ml-5">
                {/* SVG base */}
                <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" className="w-[300px] h-[300px]">
                    <g transform="scale(-1,1) translate(-512,0)">
                        <path d="M176 480C148.6 480 128 457.6 128 432v-352c0-25.38 20.4-47.98 48.01-47.98c8.686 0 17.35 2.352 25.02 7.031l288 176C503.3 223.8 512 239.3 512 256s-8.703 32.23-22.97 40.95l-288 176C193.4 477.6 184.7 480 176 480z" fill="black" />
                    </g>
                </svg>

                {/* Text on top */}
                <Link to="/login" className="absolute pl-8 pt-2 top-0 left-0 w-fit h-full flex items-center justify-center text-white z-10">
                    <h1 className="text-4xl font-bold drop-shadow-lg animate-entry-then-swing">
                        Lets Ridey
                    </h1>
                </Link>
            </div>


            {/* Bottom section */}
            <div className="bg-white py-4 px-4">
                <h2 className="text-2xl font-bold">Get started with Ridey</h2>
                <Link to="/login" className="flex items-center justify-center w-full bg-black text-white py-3 rounded mt-5 ">
                    Continue
                </Link>
            </div>
        </div>
    )
}

export default Start
