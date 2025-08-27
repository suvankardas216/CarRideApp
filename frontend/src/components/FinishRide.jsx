"use client"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { IndianRupee, MapPin, ArrowDownNarrowWideIcon as ArrowDownWide } from "lucide-react"

const FinishRide = (props) => {
    const navigate = useNavigate()

    const splitAddress = (address) => {
        if (!address) return { title: "Unknown", details: "" }
        const parts = address.split(/,(.*)/s)
        return {
            title: parts[0].trim(),
            details: parts.length > 1 ? parts[1].trim() : "",
        }
    }

    const pickupInfo = splitAddress(props.ride?.pickup)
    const destinationInfo = splitAddress(props.ride?.destination)

    async function endRide() {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_BASE_URL}/rides/end-ride`,
                {
                    rideId: props.ride._id,
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                },
            )
            if (response.status === 200) {
                navigate("/captain-home") 
            }
        } catch (error) {
            console.error("Error ending ride:", error)
        }
    }

    return (
        <div className="w-full max-w-md mx-auto bg-gray-950 p-6 rounded-t-2xl shadow-2xl border-t border-gray-800 text-white">
            {/* Close Button (Arrow Down) */}
            <div className="flex justify-center relative mb-6">
                <button
                    className="p-2 bg-gray-800 shadow-md rounded-full text-gray-300 hover:bg-gray-700 transition"
                    onClick={() => props.setFinishRidePanel(false)}
                    aria-label="Close"
                >
                    <ArrowDownWide className="h-5 w-5" />
                </button>
            </div>

            <h3 className="text-center text-2xl font-bold mb-8 text-white">Finish this Ride</h3>

            {/* User Info & Distance */}
            <div className="flex items-center justify-between p-4 bg-yellow-900 rounded-xl mb-6 text-white border border-yellow-800">
                <div className="flex items-center gap-4">
                    <img
                        className="h-14 w-14 rounded-full object-cover border-2 border-yellow-700 shadow-sm"
                        src={props.ride?.user?.avatar || "https://cdn2.iconfinder.com/data/icons/circle-icons-1/64/profle-1024.png"}
                        alt="User Avatar"
                    />
                    <h2 className="text-xl font-semibold capitalize">
                        {props.ride?.user?.fullname?.firstname + " " + props.ride?.user?.fullname?.lastname || "User"}
                    </h2>
                </div>
                <h5 className="text-lg font-bold text-yellow-300">{props.ride?.distance || "2.2"} KM</h5>
            </div>

            {/* Ride Details Section */}
            <div className="space-y-4 mb-8">
                {/* Pickup */}
                <div className="flex items-start gap-4 bg-blue-950 p-3 rounded-lg border border-blue-800">
                    <MapPin className="h-5 w-5 text-blue-400 mt-1" />
                    <div>
                        <h3 className="text-base font-semibold text-blue-200">{pickupInfo.title}</h3>
                        <p className="text-sm text-gray-400">{pickupInfo.details}</p>
                    </div>
                </div>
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
                        <h3 className="text-lg font-semibold text-green-200">₹{props.ride?.fare || 0}</h3>
                        <p className="text-sm text-gray-400">Cash Payment</p>
                    </div>
                </div>
            </div>

            {/* Finish Ride Button */}
            <div className="w-full">
                <button
                    onClick={endRide}
                    className="w-full bg-green-500 text-white font-bold py-3 rounded-lg text-xl shadow-lg hover:bg-green-600 transition-colors"
                >
                    Finish Ride
                </button>
            </div>
        </div>
    )
}

// Default props for Next.js environment (still useful for standalone testing/mocking)
FinishRide.defaultProps = {
    ride: {
        _id: "ride123",
        fare: 320.75,
        distance: "2.2",
        user: {
            fullname: {
                firstname: "Alice",
                lastname: "Wonder",
            },
            avatar: "https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg",
        },
        pickup: "123 Main St, Downtown",
        destination: "456 Elm St, Uptown",
    },
    setFinishRidePanel: (status) => console.log(`Finish ride panel status: ${status}`),
}

export default FinishRide
