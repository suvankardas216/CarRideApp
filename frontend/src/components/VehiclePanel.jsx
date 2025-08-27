"use client"
import { useState } from "react"
import { ChevronDown, Users } from "lucide-react"

export default function VehiclePanel(props) {
    const [selectedVehicleType, setSelectedVehicleType] = useState(null)
    const handleVehicleSelect = (type) => {
        setSelectedVehicleType(type)
        props.selectVehicle(type)
        props.setConfirmRidePanel(true)
    }
    const vehicles = [
        {
            type: "car",
            name: "UberGo",
            capacity: 4,
            timeAway: "2 mins away",
            description: "Affordable, compact rides",
            imageUrl:
                "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_552,w_552/v1555367310/assets/30/51e602-10bb-4e65-b122-e394d80a9c47/original/Final_UberX.png",
            fareKey: "car",
        },
        {
            type: "moto",
            name: "Moto",
            capacity: 1,
            timeAway: "3 mins away",
            description: "Affordable motorcycle rides",
            imageUrl:
                "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_638,w_956/v1649231091/assets/2c/7fa194-c954-49b2-9c6d-a3b8601370f5/original/Uber_Moto_Orange_312x208_pixels_Mobile.png",
            fareKey: "moto",
        },
        {
            type: "auto",
            name: "UberAuto",
            capacity: 3,
            timeAway: "3 mins away",
            description: "Affordable Auto rides",
            imageUrl:
                "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1648431773/assets/1d/db8c56-0204-4ce4-81ce-56a11a07fe98/original/Uber_Auto_558x372_pixels_Desktop.png",
            fareKey: "auto",
        },
    ]
    return (
        <div className="relative p-4 sm:p-6 bg-gray-950 text-white rounded-t-2xl shadow-2xl max-w-md mx-auto w-full border-t border-gray-800">
            <button
                className="absolute top-4 left-1/2 -translate-x-1/2 p-2 rounded-full bg-gray-900 text-gray-300 hover:bg-gray-800 transition-colors"
                onClick={() => props.setVehiclePanel(false)}
                aria-label="Close vehicle selection"
            >
                <ChevronDown className="h-8 w-8" />
            </button>
            <h3 className="text-2xl font-semibold mb-6 text-center pt-12 text-white">Choose a Vehicle</h3>
            <div className="grid gap-3">
                {vehicles.map((vehicle) => (
                    <div
                        key={vehicle.type}
                        className={`flex items-center justify-between p-4 cursor-pointer transition-all duration-200 rounded-xl border-2 bg-gray-900 ${selectedVehicleType === vehicle.type
                                ? "border-purple-500 ring-2 ring-purple-500 shadow-md"
                                : "border-gray-800"
                            } hover:border-gray-700 hover:bg-gray-800`}
                        onClick={() => handleVehicleSelect(vehicle.type)}
                    >
                        <img
                            className="h-10 w-16 object-contain mr-4"
                            src={vehicle.imageUrl || "/placeholder.svg?height=40&width=60&query=vehicle"}
                            alt={`${vehicle.name} vehicle`}
                            width={60}
                            height={40}
                        />
                        <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-base flex items-center gap-1 text-white">
                                {vehicle.name} <Users className="h-4 w-4 inline-block text-gray-400" />
                                {vehicle.capacity}
                            </h4>
                            <h5 className="font-medium text-sm text-gray-400">{vehicle.timeAway}</h5>
                            <p className="font-normal text-xs text-gray-400 truncate">{vehicle.description}</p>
                        </div>
                        <h2 className="text-xl font-bold ml-4 whitespace-nowrap text-purple-300">₹{props.fare[vehicle.fareKey]}</h2>
                    </div>
                ))}
            </div>
        </div>
    )
}

