"use client"
import { ArrowDownNarrowWideIcon as ArrowDownWide, MapPin, MapPinOff, IndianRupee } from "lucide-react"

const LookingForDriver = (props) => {
    const vehicleImages = {
        car: "https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg",
        auto: "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1648431773/assets/1d/db8c56-0204-4ce4-81ce-56a11a07fe98/original/Uber_Auto_558x372_pixels_Desktop.png",
        moto: "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_638,w_956/v1649231091/assets/2c/7fa194-c954-49b2-9c6d-a3b8601370f5/original/Uber_Moto_Orange_312x208_pixels_Mobile.png",
    }

    // Helper to split address
    const splitAddress = (address) => {
        if (!address) return { title: "Unknown", details: "" }
        const parts = address.split(/,(.*)/s)
        return {
            title: parts[0].trim(),
            details: parts.length > 1 ? parts[1].trim() : "",
        }
    }

    const pickupInfo = splitAddress(props.pickup)
    const destinationInfo = splitAddress(props.destination)
    const vehicleImage = vehicleImages[props.vehicleType] || vehicleImages.car

    return (
        <div className="w-full max-w-md mx-auto bg-black backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden p-4 border border-gray-800 text-white">
            {/* Header */}
            <div className="flex justify-center relative">
                <button
                    className="absolute top-0 left-1/2 -translate-x-1/2 p-2 bg-gray-900 shadow-md rounded-full text-gray-300 hover:bg-gray-800 transition"
                    onClick={() => props.setVehicleFound(false)}
                    aria-label="Close"
                >
                    <ArrowDownWide className="h-5 w-5" />
                </button>
            </div>
            {/* Title */}
            <h3 className="text-center text-2xl font-bold mt-10 mb-6 text-white">Finding Your Driver...</h3>

            {/* Horizontal Loading Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-purple-900 overflow-hidden rounded-full">
                <div className="h-full bg-purple-500 animate-pulse-horizontal"></div>
            </div>

            {/* Vehicle Image with Loading Bar */}
            <div className="relative flex p-2 rounded-lg justify-center mb-6">
                <img src={vehicleImage || "/placeholder.svg"} alt="Selected Vehicle" className="h-24 w-36 object-contain" />
            </div>

            {/* Details Section */}
            <div className="space-y-4">
                {/* Pickup */}
                <div className="flex items-start gap-4 bg-[#001A4D] p-3 rounded-lg border border-[#002B80]">
                    <MapPin className="h-5 w-5 text-[#66B3FF] mt-1" />
                    <div>
                        <h4 className="text-base font-semibold text-[#B3D9FF]">{pickupInfo.title}</h4>
                        <p className="text-sm text-gray-400">{pickupInfo.details}</p>
                    </div>
                </div>
                {/* Destination */}
                <div className="flex items-start gap-4 bg-[#4D0000] p-3 rounded-lg border border-[#800000]">
                    <MapPinOff className="h-5 w-5 text-[#FF6666] mt-1" />
                    <div>
                        <h4 className="text-base font-semibold text-[#FFB3B3]">{destinationInfo.title}</h4>
                        <p className="text-sm text-gray-400">{destinationInfo.details}</p>
                    </div>
                </div>
                {/* Fare */}
                <div className="flex items-center gap-4 bg-[#003300] p-3 rounded-lg border border-[#005C00]">
                    <IndianRupee className="h-5 w-5 text-[#66FF66]" />
                    <div>
                        <h4 className="text-lg font-semibold text-[#B3FFB3]">₹{props.fare[props.vehicleType]}</h4>
                        <p className="text-sm text-gray-400">Pay with Cash</p>
                    </div>
                </div>
            </div>
        </div>
    )
}


export default LookingForDriver
