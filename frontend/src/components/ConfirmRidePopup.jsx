"use client"
import { useState, useRef } from "react"
import { ArrowDownNarrowWideIcon as ArrowDownWide, MapPin, IndianRupee, Route } from "lucide-react"
import axios from "axios" // Assuming axios is available
import { useNavigate } from "react-router-dom"

const ConfirmRidePopUp = (props) => {
    // Change otp state to an array of 6 empty strings for individual digits
    const [otp, setOtp] = useState(["", "", "", "", "", ""])
    // Create refs for each input box to manage focus
    const inputRefs = useRef([])
    const navigate = useNavigate()

    const submitHander = async (e) => {
        e.preventDefault()
        const fullOtp = otp.join("") // Join the array to get the full OTP string
        try {
            // Simulating API call for v0 preview. In a real app, VITE_BASE_URL would be process.env.NEXT_PUBLIC_VITE_BASE_URL
            // and localStorage would be handled carefully for SSR/CSR.
            const response = await axios.get(
                `${import.meta.env.VITE_BASE_URL || "http://localhost:3000/api"}/rides/start-ride`,
                {
                    params: {
                        rideId: props.ride._id,
                        otp: fullOtp, // Use the joined OTP string
                    },
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token") || "mock-token"}`,
                    },
                },
            )
            if (response.status === 200) {
                props.setConfirmRidePopupPanel(false)
                props.setRidePopupPanel(false)
                navigate("/captain-riding", { state: { ride: props.ride } })
            }
        } catch (error) {
            console.error("Error confirming ride:", error)
            // Handle error, e.g., show a toast message
        }
    }

    // Handle input change for each OTP digit box
    const handleOtpChange = (e, index) => {
        const { value } = e.target
        // Only allow single digit input
        if (!/^\d*$/.test(value) || value.length > 1) {
            return
        }

        const newOtp = [...otp]
        newOtp[index] = value

        setOtp(newOtp)

        // Move focus to the next input if a digit was entered and it's not the last input
        if (value && index < 5) {
            inputRefs.current[index + 1].focus()
        }
    }

    // Handle backspace to move focus to previous input
    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus()
        }
    }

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
            <h3 className="text-center text-2xl font-bold mb-6 text-white">Confirm this ride to Start</h3>

            {/* User Info & Distance */}
            <div className="flex items-center justify-between p-4 bg-[#4D3300] rounded-xl mb-6 text-white border border-[#805C00]">
                <div className="flex items-center gap-4">
                    <img
                        className="h-14 w-14 rounded-full object-cover border-2 border-[#FFCC66] shadow-sm"
                        src={props.ride?.user?.avatar || "https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg"}
                        alt="User Avatar"
                    />
                    <h2 className="text-xl font-semibold capitalize text-[#FFDDAA]">
                        {props.ride?.user?.fullname
                            ? `${props.ride.user.fullname.firstname} ${props.ride.user.fullname.lastname}`
                            : "Driver"}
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

            {/* Form for OTP and Buttons */}
            <form onSubmit={submitHander} className="mt-6 w-full space-y-4">
                <div className="flex flex-col items-center justify-center py-3 mb-4 bg-[#36004D] border border-[#5C0080] rounded-xl shadow-inner mx-auto w-fit px-6">
                    <p className="text-xs font-medium text-purple-300 mb-2">Enter OTP</p>
                    <div className="flex gap-2">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)} // Assign ref to each input
                                type="text" // Use text to allow backspace on empty field
                                maxLength="1"
                                value={digit}
                                onChange={(e) => handleOtpChange(e, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                className="w-10 h-12 flex items-center justify-center text-center bg-[#260036] border border-[#5C0080] rounded-md text-2xl font-bold text-[#E0B3FF] shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                                aria-label={`OTP digit ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full text-lg flex justify-center bg-green-600 text-white font-semibold p-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                    Confirm
                </button>
                <button
                    type="button" // Changed to type="button" to prevent form submission
                    onClick={() => {
                        props.setConfirmRidePopupPanel(false)
                        props.setRidePopupPanel(false)
                    }}
                    className="w-full bg-red-600 text-lg text-white font-semibold p-3 rounded-lg hover:bg-red-700 transition-colors"
                >
                    Cancel
                </button>
            </form>
        </div>
    )
}


export default ConfirmRidePopUp
