"use client"
import { ArrowDownNarrowWideIcon as ArrowDownWide, MapPin, IndianRupee, Route } from "lucide-react"

const RidePopUp = (props) => {
    // Helper to split address (re-using from previous components for consistency)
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

    return (
        <div className="w-full max-w-md mx-auto bg-black backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden p-6 border border-gray-800 text-white">
            {/* Header - Close Button */}
            <div className="flex justify-center relative mb-8">
                <button
                    className="absolute top-0 left-1/2 -translate-x-1/2 p-2 bg-gray-900 shadow-md rounded-full text-gray-300 hover:bg-gray-800 transition"
                    onClick={() => {
                        props.setRidePopupPanel(false)
                    }}
                    aria-label="Close"
                >
                    <ArrowDownWide className="h-5 w-5" />
                </button>
            </div>

            {/* Title */}
            <h3 className="text-center text-2xl font-bold mb-6 text-white">New Ride Available!</h3>

            {/* User Info & Distance */}
            <div className="flex items-center justify-between p-4 bg-[#4D3300] rounded-xl mb-6 text-white border border-[#805C00]">
                <div className="flex items-center gap-4">
                    <img
                        className="h-14 w-14 rounded-full object-cover border-2 border-[#FFCC66] shadow-sm"
                        src={props.ride?.user?.avatar || "https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg"}
                        alt="User Avatar"
                    />
                    <h2 className="text-xl font-semibold capitalize text-[#FFDDAA]">
                        {props.ride?.user?.fullname?.firstname + " " + props.ride?.user?.fullname?.lastname || "New User"}
                    </h2>
                </div>
                <div className="flex items-center gap-2 text-[#FFCC66]">
                    <Route className="h-5 w-5" />
                    <h5 className="text-lg font-bold">{props.ride?.distance || "2.2"} KM</h5>
                </div>
            </div>

            {/* Ride Details Section */}
            <div className="space-y-4 mb-6">
                {/* Pickup */}
                <div className="flex items-start gap-4 bg-[#001A4D] p-3 rounded-lg border border-[#002B80]">
                    <MapPin className="h-5 w-5 text-[#66B3FF] mt-1" />
                    <div>
                        <h3 className="text-base font-semibold text-[#B3D9FF]">{pickupInfo.title}</h3>
                        <p className="text-sm text-gray-400">{pickupInfo.details}</p>
                    </div>
                </div>
                {/* Destination */}
                <div className="flex items-start gap-4 bg-[#4D0000] p-3 rounded-lg border border-[#800000]">
                    <MapPin className="h-5 w-5 text-[#FF6666] mt-1" />
                    <div>
                        <h3 className="text-base font-semibold text-[#FFB3B3]">{destinationInfo.title}</h3>
                        <p className="text-sm text-gray-400">{destinationInfo.details}</p>
                    </div>
                </div>
                {/* Fare */}
                <div className="flex items-center gap-4 bg-[#003300] p-3 rounded-lg border border-[#005C00]">
                    <IndianRupee className="h-5 w-5 text-[#66FF66]" />
                    <div>
                        <h3 className="text-lg font-semibold text-[#B3FFB3]">₹{props.ride?.fare || 0}</h3>
                        <p className="text-sm text-gray-400">Cash Payment</p>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 w-full space-y-3">
                <button
                    onClick={() => {
                        props.setConfirmRidePopupPanel(true)
                        props.confirmRide()
                    }}
                    className="bg-green-600 w-full text-white font-semibold p-3 rounded-lg text-lg hover:bg-green-700 transition-colors"
                >
                    Accept
                </button>
                <button
                    onClick={() => {
                        props.setRidePopupPanel(false)
                    }}
                    className="w-full bg-gray-700 text-white font-semibold p-3 rounded-lg text-lg hover:bg-gray-600 transition-colors"
                >
                    Ignore
                </button>
            </div>
        </div>
    )
}

export default RidePopUp
