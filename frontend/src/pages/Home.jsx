"use client"
import { useEffect, useRef, useState, useContext } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import axios from "axios"
import { ArrowDownNarrowWideIcon as ArrowDownWide } from "lucide-react"

import LocationSearchPanel from "../components/LocationSearchPanel"
import VehiclePanel from "../components/VehiclePanel"
import ConfirmRide from "../components/ConfirmRide"
import LookingForDriver from "../components/LookingForDriver"
import WaitingForDriver from "../components/WaitingForDriver"
import { UserDataContext } from "../context/UserContext"
import { useNavigate } from "react-router-dom"
import { SocketContext } from "../context/SocketContext"
import LiveTracking from "../components/LiveTracking"

const Home = () => {
    const [pickup, setPickup] = useState("")
    const [destination, setDestination] = useState("")
    const [panelOpen, setPanelOpen] = useState(false)
    const vehiclePanelRef = useRef(null)
    const confirmRidePanelRef = useRef(null)
    const vehicleFoundRef = useRef(null)
    const waitingForDriverRef = useRef(null)
    const panelRef = useRef(null)
    const panelCloseRef = useRef(null)
    const [vehiclePanel, setVehiclePanel] = useState(false)
    const [confirmRidePanel, setConfirmRidePanel] = useState(false)
    const [vehicleFound, setVehicleFound] = useState(false)
    const [waitingForDriver, setWaitingForDriver] = useState(false)
    const [pickupSuggestions, setPickupSuggestions] = useState([])
    const [destinationSuggestions, setDestinationSuggestions] = useState([])
    const [activeField, setActiveField] = useState(null)
    const [fare, setFare] = useState({})
    const [vehicleType, setVehicleType] = useState(null)
    const [ride, setRide] = useState(null)
    const navigate = useNavigate()
    const { user } = useContext(UserDataContext)
    const { socket } = useContext(SocketContext)

    useEffect(() => {
        console.log(user)
        socket.emit("join", { userType: "user", userId: user._id })
    }, [user])

    socket.on("ride-confirmed", (ride) => {
        setVehicleFound(false)
        setWaitingForDriver(true)
        setRide(ride)
    })

    socket.on("ride-started", (ride) => {
        setWaitingForDriver(false)
        navigate("/riding", { state: { ride } })
    })

    const handlePickupChange = async (e) => {
        const value = e.target.value
        setPickup(value)
        if (value.length < 3) {
            setPickupSuggestions([])
            return
        }
        try {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`, {
                params: { input: value },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            })
            setPickupSuggestions(response.data)
        } catch (error) {
            console.error("Error fetching pickup suggestions:", error)
            setPickupSuggestions([])
        }
    }

    const handleDestinationChange = async (e) => {
        const value = e.target.value
        setDestination(value)
        if (value.length < 3) {
            setDestinationSuggestions([])
            return
        }
        try {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`, {
                params: { input: value },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            })
            setDestinationSuggestions(response.data)
        } catch (error) {
            console.error("Error fetching destination suggestions:", error)
            setDestinationSuggestions([])
        }
    }

    const submitHandler = (e) => {
        e.preventDefault()
    }

    useGSAP(() => {
        if (panelOpen) {
            gsap.to(panelRef.current, {
                height: "70%",
                padding: 24,
                duration: 0.3,
                visibility: "visible",
                pointerEvents: "auto",
            })
            gsap.to(panelCloseRef.current, {
                opacity: 1,
                duration: 0.3,
            })
        } else {
            gsap.to(panelRef.current, {
                height: "0%",
                padding: 0,
                duration: 0.3,
                visibility: "hidden",
                pointerEvents: "none",
            })
            gsap.to(panelCloseRef.current, {
                opacity: 0,
                duration: 0.3,
            })
        }
    }, [panelOpen])

    useGSAP(() => {
        const panels = [
            { ref: vehiclePanelRef, state: vehiclePanel },
            { ref: confirmRidePanelRef, state: confirmRidePanel },
            { ref: vehicleFoundRef, state: vehicleFound },
            { ref: waitingForDriverRef, state: waitingForDriver },
        ]
        panels.forEach(({ ref, state }) => {
            if (ref.current) {
                gsap.to(ref.current, {
                    y: state ? "0%" : "100%",
                    duration: 0.5,
                    ease: "power3.out",
                    visibility: state ? "visible" : "hidden",
                    pointerEvents: state ? "auto" : "none",
                })
            }
        })
    }, [vehiclePanel, confirmRidePanel, vehicleFound, waitingForDriver])

    async function findTrip() {
        setVehiclePanel(true)
        setPanelOpen(false)
        try {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/get-fare`, {
                params: { pickup, destination },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            })
            console.log(response.data)
            setFare(response.data)
        } catch (error) {
            console.error("Error fetching fare:", error)
        }
    }

    async function createRide() {
        console.log("Sending ride data:", {
            pickup,
            destination,
            vehicleType,
        })
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_BASE_URL}/rides/create`,
                {
                    pickup,
                    destination,
                    vehicleType,
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                },
            )
            setRide(response.data)
            console.log("Ride created:", response.data)
        } catch (error) {
            console.error("Error creating ride:", error.response?.data || error.message)
        }
    }

    return (
        <div className="h-screen relative overflow-hidden bg-black text-white">
            <div className="h-screen w-screen">
                <LiveTracking />
            </div>
            <div className=" flex flex-col justify-end h-screen absolute top-0 w-full">
                <div className="h-[30%] p-6 bg-gray-950 relative rounded-t-2xl shadow-2xl border-t border-gray-800">
                    <button
                        ref={panelCloseRef}
                        onClick={() => {
                            setPanelOpen(false)
                        }}
                        className="absolute opacity-0 left-1/2 -translate-x-1/2 top-6 text-2xl cursor-pointer text-gray-300 hover:text-white transition-colors"
                        aria-label="Close panel"
                    >
                        <ArrowDownWide className="h-6 w-6" />
                    </button>
                    <h4 className="text-2xl font-semibold text-white mb-4">Find a trip</h4>
                    <form
                        className="relative py-3"
                        onSubmit={(e) => {
                            submitHandler(e)
                        }}
                    >
                        <input
                            onClick={() => {
                                setPanelOpen(true)
                                setActiveField("pickup")
                            }}
                            value={pickup}
                            onChange={handlePickupChange}
                            className="bg-gray-800 px-12 py-3 text-lg rounded-xl w-full text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-700 shadow-inner"
                            type="text"
                            placeholder="Add a pick-up location"
                        />
                        <input
                            onClick={() => {
                                setPanelOpen(true)
                                setActiveField("destination")
                            }}
                            value={destination}
                            onChange={handleDestinationChange}
                            className="bg-gray-800 px-12 py-3 text-lg rounded-xl w-full mt-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-700 shadow-inner"
                            type="text"
                            placeholder="Enter your destination"
                        />
                    </form>
                    <button
                        onClick={findTrip}
                        className="bg-purple-600 text-white font-bold px-4 py-2 rounded-lg mt-3 w-full text-lg hover:bg-purple-700 transition-colors shadow-md border-none"
                    >
                        Find Trip
                    </button>
                </div>
                <div ref={panelRef} className="bg-gray-950 h-0 overflow-hidden text-white">
                    <LocationSearchPanel
                        suggestions={activeField === "pickup" ? pickupSuggestions : destinationSuggestions}
                        setPanelOpen={setPanelOpen}
                        setVehiclePanel={setVehiclePanel}
                        setPickup={setPickup}
                        setDestination={setDestination}
                        activeField={activeField}
                    />
                </div>
            </div>
            <div
                ref={vehiclePanelRef}
                className="fixed w-full z-10 bottom-0 translate-y-full bg-gray-950 px-3 py-10 pt-12 text-white rounded-t-2xl shadow-2xl border-t border-gray-800"
            >
                <VehiclePanel
                    selectVehicle={setVehicleType}
                    fare={fare}
                    setConfirmRidePanel={setConfirmRidePanel}
                    setVehiclePanel={setVehiclePanel}
                />
            </div>
            <div
                ref={confirmRidePanelRef}
                className="fixed w-full z-10 bottom-0 translate-y-full bg-gray-950 px-3 py-6 pt-12 text-white rounded-t-2xl shadow-2xl border-t border-gray-800"
            >
                <ConfirmRide
                    createRide={createRide}
                    pickup={pickup}
                    destination={destination}
                    fare={fare}
                    vehicleType={vehicleType}
                    setConfirmRidePanel={setConfirmRidePanel}
                    setVehicleFound={setVehicleFound}
                />
            </div>
            <div
                ref={vehicleFoundRef}
                className="fixed w-full z-10 bottom-0 translate-y-full bg-gray-950 px-3 py-6 pt-12 text-white rounded-t-2xl shadow-2xl border-t border-gray-800"
            >
                <LookingForDriver
                    createRide={createRide}
                    pickup={pickup}
                    destination={destination}
                    fare={fare}
                    vehicleType={vehicleType}
                    setVehicleFound={setVehicleFound}
                />
            </div>
            <div
                ref={waitingForDriverRef}
                className="fixed w-full z-10 bottom-0 translate-y-full bg-gray-950 px-3 py-6 pt-12 text-white rounded-t-2xl shadow-2xl border-t border-gray-800"
            >
                <WaitingForDriver
                    ride={ride}
                    setVehicleFound={setVehicleFound}
                    setWaitingForDriver={setWaitingForDriver}
                    waitingForDriver={waitingForDriver}
                />
            </div>
        </div>
    )
}

export default Home
