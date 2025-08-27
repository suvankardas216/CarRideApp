"use client"
import { ArrowDownNarrowWideIcon as ArrowDownWide, MapPin, IndianRupee } from "lucide-react"

const WaitingForDriver = (props) => {
    // This default is now less critical as the mockRide will provide the image
    const defaultVehicleImage = "https://cdn0.iconfinder.com/data/icons/isometric-city-basic-transport/480/car-taxi-front-01-1024.png"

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
    const otpString = String(props.ride?.otp || "000000")
        .padStart(6, "0")
        .slice(0, 6)

    return (
        <div className="w-full max-w-md mx-auto bg-black backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden p-6 border border-gray-800 text-white">
            {/* Header - Close Button */}
            <div className="flex justify-center relative mb-8">
                <button
                    className="absolute top-0 left-1/2 -translate-x-1/2 p-2 bg-gray-900 shadow-md rounded-full text-gray-300 hover:bg-gray-800 transition"
                    onClick={() => {
                        props.waitingForDriver(false)
                    }}
                    aria-label="Close"
                >
                    <ArrowDownWide className="h-5 w-5" />
                </button>
            </div>

            {/* Driver/Vehicle Info Section */}
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-gray-800">
                <div className="flex items-center gap-4">
                    <img
                        className="h-16 w-16 rounded-full object-cover border-2 border-gray-700 shadow-sm"
                        src={
                            props.ride?.captain?.avatar ||
                            "https://cdn2.iconfinder.com/data/icons/circle-icons-1/64/profle-1024.png" ||
                            "/placeholder.svg" ||
                            "/placeholder.svg"
                        }
                        alt="Captain Avatar"
                    />
                    <div>
                        <h2 className="text-xl font-bold capitalize text-white">
                            {props.ride?.captain?.fullname
                                ? `${props.ride.captain.fullname.firstname} ${props.ride.captain.fullname.lastname}`
                                : "Driver"}
                        </h2>
                        <h4 className="text-lg font-semibold text-gray-200">
                            {props.ride?.captain?.vehicle?.plate || "Pending vehicle..."}
                        </h4>
                        <p className="text-sm text-gray-400">{props.ride?.captain?.vehicle?.type || "Vehicle Type"}</p>
                    </div>
                </div>
                <div className="text-right">
                    <img
                        className="h-16 w-16 object-contain rounded-full border-2 border-gray-400"
                        src={props.ride?.captain?.vehicle?.image || defaultVehicleImage}
                        alt="Vehicle"
                    />
                </div>
            </div>

            {/* OTP Section - Each digit in individual box */}
            <div className="flex flex-col items-center justify-center py-3 mb-4 bg-purple-950 border border-purple-800 rounded-xl shadow-inner mx-auto w-fit px-6">
                <p className="text-xs font-medium text-purple-300 mb-2">Your Ride OTP</p>
                <div className="flex gap-2">
                    {otpString.split("").map((digit, index) => (
                        <div
                            key={index}
                            className="w-10 h-12 flex items-center justify-center bg-gray-900 border border-purple-700 rounded-md text-2xl font-bold text-purple-300 shadow-sm"
                        >
                            {digit}
                        </div>
                    ))}
                </div>
            </div>

            {/* Ride Details Section */}
            <div className="space-y-4">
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
        </div>
    )
}

// Default props for Next.js environment
WaitingForDriver.defaultProps = {
    ride: {
        captain: {
            fullname: {
                firstname: "Jane",
                lastname: "Smith",
            },
            avatar: "https://cdn2.iconfinder.com/data/icons/circle-icons-1/64/profle-1024.png",
            vehicle: {
                plate: "DL 12 AB 3456",
                type: "Sedan",
                image: "/images/white-car-on-white-background.png", // Updated to use the new image
            },
        },
        otp: "123456",
        pickup: "123 Main St, Downtown, City",
        destination: "456 Oak Ave, Uptown, City",
        fare: 250.5,
    },
    waitingForDriver: (status) => console.log(`Waiting for driver status: ${status}`),
}

export default WaitingForDriver
