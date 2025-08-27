"use client"
import { ChevronDown, MapPin, IndianRupee } from "lucide-react" // Using Lucide React for icons

const ConfirmRide = (props) => {
    const vehicleImages = {
        car: "https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg",
        auto: "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1648431773/assets/1d/db8c56-0204-4ce4-81ce-56a11a07fe98/original/Uber_Auto_558x372_pixels_Desktop.png",
        moto: "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_638,w_956/v1649231091/assets/2c/7fa194-c954-49b2-9c6d-a3b8601370f5/original/Uber_Moto_Orange_312x208_pixels_Mobile.png",
    }
    const selectedImage = vehicleImages[props.vehicleType]

    return (
        <div className="relative p-4 sm:p-6 bg-gray-950 text-white rounded-t-2xl shadow-2xl max-w-md mx-auto w-full border-t border-gray-800">
            <button
                className="absolute top-4 left-1/2 -translate-x-1/2 p-2 rounded-full bg-gray-900 text-gray-300 hover:bg-gray-800 transition-colors"
                onClick={() => {
                    props.setConfirmRidePanel(false)
                }}
                aria-label="Close confirmation panel"
            >
                <ChevronDown className="h-8 w-8" />
            </button>
            <h3 className="text-2xl font-semibold mb-6 text-center pt-12 text-white">Confirm your Ride</h3>

            <div className="flex flex-col items-center gap-6">
                <img className="h-24 object-contain" src={selectedImage || "/placeholder.svg"} alt="Selected Vehicle" />
                <div className="w-full space-y-4">
                    {/* Pickup */}
                    <div className="flex items-center gap-4 p-3 rounded-lg border bg-[#001A4D] border-[#002B80]">
                        <MapPin className="h-5 w-5 text-[#66B3FF]" />
                        <div>
                            <p className="text-sm text-gray-400">Pickup Location</p>
                            <p className="font-medium text-base text-[#B3D9FF]">{props.pickup}</p>
                        </div>
                    </div>

                    {/* Destination */}
                    <div className="flex items-center gap-4 p-3 rounded-lg border bg-[#4D0000] border-[#800000]">
                        <MapPin className="h-5 w-5 text-[#FF6666]" />
                        <div>
                            <p className="text-sm text-gray-400">Destination</p>
                            <p className="font-medium text-base text-[#FFB3B3]">{props.destination}</p>
                        </div>
                    </div>

                    {/* Fare */}
                    <div className="flex items-center gap-4 p-3 rounded-lg border bg-[#003300] border-[#005C00]">
                        <IndianRupee className="h-5 w-5 text-[#66FF66]" />
                        <div>
                            <h3 className="text-lg font-semibold text-[#B3FFB3]">₹{props.fare[props.vehicleType]}</h3>
                            <p className="text-sm text-gray-400">Cash Payment</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={() => {
                        props.setVehicleFound(true)
                        props.setConfirmRidePanel(false)
                        props.createRide()
                    }}
                    className="w-full mt-5 bg-green-600 text-white font-semibold p-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                    Confirm Ride
                </button>
            </div>
        </div>
    )
}


export default ConfirmRide
