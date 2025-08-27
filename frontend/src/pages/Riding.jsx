import { Link, useLocation } from "react-router-dom"
import { Home, MapPin, IndianRupee } from "lucide-react" 
import { SocketContext } from "../context/SocketContext"
import { useEffect, useContext } from "react"
import { useNavigate } from "react-router-dom"
import LiveTracking from "../components/LiveTracking"

const Riding = (props) => {
    const location = useLocation()
    const rideData = location.state?.ride || props.ride

    const splitAddress = (address) => {
        if (!address) return { title: "Unknown", details: "" }
        const parts = address.split(/,(.*)/s)
        return {
            title: parts[0].trim(),
            details: parts.length > 1 ? parts[1].trim() : "",
        }
    }

    const destinationInfo = splitAddress(rideData?.destination)

    const { socket } = useContext(SocketContext)
    const navigate = useNavigate()

    useEffect(() => {
    if (!socket) return;

    const handleRideEnded = () => {
        console.log("Ride has ended")
        navigate("/home")
    }

    socket.on("ride-ended", handleRideEnded)
    
    return () => {
        socket.off("ride-ended", handleRideEnded)
    }
}, [socket, navigate])


    return (
        <div className="h-screen relative flex flex-col bg-black text-white">
            {/* Header - Home Button */}
            <div className="fixed top-0 right-0 p-4 z-10">
                <Link
                    to="/home"
                    className="h-10 w-10 bg-gray-800 flex items-center justify-center rounded-full text-gray-300 shadow-md hover:bg-gray-700 transition-colors"
                    aria-label="Go to Home"
                >
                    <Home className="h-5 w-5" />
                </Link>
            </div>

            {/* Live Tracking Placeholder (top half) */}
            <div className="h-1/2 w-full bg-gray-800 flex items-center justify-center text-gray-400 text-xl">
                <LiveTracking/>
            </div>

            {/* Bottom Panel - Ride Info and Payment Button */}
            <div className="h-1/2 p-6 bg-gray-950 border-t border-gray-800 flex flex-col justify-between">
                {/* Driver/Vehicle Info Section */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-800">
                    <img
                        className="h-16 w-16 rounded-full object-cover border-2 border-gray-700 shadow-sm"
                        src={rideData?.captain?.vehicle?.image || "https://cdn0.iconfinder.com/data/icons/isometric-city-basic-transport/480/car-taxi-front-01-1024.png"}
                        alt="Vehicle"
                    />
                    <div className="text-right">
                        <h2 className="text-xl font-bold capitalize text-white">
                            {rideData?.captain?.fullname
                                ? `${rideData.captain.fullname.firstname} ${rideData.captain.fullname.lastname}`
                                : "Driver"}
                        </h2>
                        <h4 className="text-lg font-semibold text-gray-200">
                            {rideData?.captain?.vehicle?.plate || "Plate Number"}
                        </h4>
                        <p className="text-sm text-gray-400">{rideData?.captain?.vehicle?.type || "Vehicle Type"}</p>
                    </div>
                </div>

                {/* Ride Details Section */}
                <div className="flex flex-col gap-4 flex-grow">
                    {/* Destination */}
                    <div className="flex items-start gap-4 bg-red-950 p-3 rounded-lg border border-red-800">
                        <MapPin className="h-5 w-5 text-red-400 mt-1" />
                        <div>
                            <h3 className="text-base font-semibold text-red-200">{destinationInfo.title}</h3>
                            <p className="text-sm text-gray-400">{destinationInfo.details}</p>
                        </div>
                    </div>
                    {/* Fare */}
                    <div className="flex items-center gap-4 bg-green-950 p-3 rounded-lg border border-green-800">
                        <IndianRupee className="h-5 w-5 text-green-400" />
                        <div>
                            <h3 className="text-lg font-semibold text-green-200">₹{rideData?.fare || 0}</h3>
                            <p className="text-sm text-gray-400">Cash Payment</p>
                        </div>
                    </div>
                </div>

                {/* Make a Payment Button */}
                <button className="w-full mt-5 bg-purple-600 text-white font-bold py-3 rounded-lg text-xl shadow-lg hover:bg-purple-700 transition-colors">
                    Make a Payment
                </button>
            </div>
        </div>
    )
}


export default Riding
