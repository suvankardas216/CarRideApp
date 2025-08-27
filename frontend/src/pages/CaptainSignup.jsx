import React from 'react'
import { Link } from "react-router-dom"
import { useState } from 'react'
import { CaptainDataContext } from '../context/CaptainContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CaptainSignup = () => {

    const navigate = useNavigate()


    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [firstname, setFirstname] = useState('')
    const [lastname, setLastname] = useState('')

    const [vehicleColor, setVehicleColor] = useState('')
    const [vehiclePlate, setVehiclePlate] = useState('')
    const [vehicleCapacity, setVehicleCapacity] = useState('')
    const [vehicleType, setVehicleType] = useState('')

    const [userData, setUserData] = useState({})

    const { captain, setCaptain } = React.useContext(CaptainDataContext)

    const submitHandler = async(e) => {
        e.preventDefault()
        const captainData = {
            fullname: {
                firstname: firstname,
                lastname: lastname
            },
            email: email,
            password: password,
            vehicle: {
                color: vehicleColor,
                plate: vehiclePlate,
                capacity: vehicleCapacity,
                vehicleType: vehicleType
            }
        }

        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/register`, captainData)

        if (response.status === 201) {
            const data = response.data
            setCaptain(data.captain)
            localStorage.setItem('token', data.token)
            navigate('/captain-home')
        }

        setFirstname('')
        setLastname('')
        setEmail('')
        setPassword('')
        setVehicleColor('')
        setVehiclePlate('')
        setVehicleCapacity('')
        setVehicleType('')
    }
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-between p-4 ">
            {/* driver */}
            <div className="p-3 bg-amber-300 rounded-lg w-full max-w-md">
                <div className='flex mb-2 flex-row items-center gap-1'>
                    <h1 className="text-4xl drop-shadow-lg">
                        Ridey
                    </h1>
                    <svg viewBox="0 0 16 16" className='w-10' xmlns="http://www.w3.org/2000/svg"><polygon fillRule="evenodd" points="10.586 9 2 9 2 7 10.586 7 7.293 3.707 8.707 2.293 14.414 8 8.707 13.707 7.293 12.293 10.586 9" /></svg>
                </div>

                <form onSubmit={(e) => {
                    submitHandler(e)
                }} className="space-y-3">
                    <div>
                        <label htmlFor="firstname" className="block text-lg font-medium text-gray-700 mb-1">
                            What's our Driver's name
                        </label>
                        <div className='flex flex-row gap-2'>
                            <input
                                id="name"
                                value={firstname}
                                onChange={(e) => setFirstname(e.target.value)}
                                required
                                type="text"
                                placeholder="First Name"
                                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-[#eeeeee] focus:border-black text-base"
                            />
                            <input
                                id="lastname"
                                value={lastname}
                                onChange={(e) => setLastname(e.target.value)}
                                required
                                type="text"
                                placeholder="Last Name"
                                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-[#eeeeee] focus:border-black text-base"
                            />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-lg font-medium text-gray-700 mb-1">
                            What's our Driver's email
                        </label>
                        <input
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            type="email"
                            placeholder="email@example.com"
                            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-[#eeeeee] focus:border-black text-base"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-lg font-medium text-gray-700 mb-1">
                            Enter Password
                        </label>
                        <input
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            type="password"
                            placeholder="Password"
                            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-[#eeeeee] focus:border-black text-base"
                        />
                    </div>

                    <div className="w-full">
                        <label className="block text-lg font-medium text-gray-700 mb-2">
                            Vehicle Information
                        </label>

                        <div className="flex flex-col gap-3">
                            {/* Left Side */}
                            <div className="flex flex-row w-full gap-4">
                                <select
                                    id="vehicleType"
                                    value={vehicleType}
                                    onChange={(e) => setVehicleType(e.target.value)}
                                    required
                                    className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-[#eeeeee] focus:border-black text-base"
                                >
                                    <option value="" disabled>Vehicle Type</option>
                                    <option value="car">Car</option>
                                    <option value="auto">Auto</option>
                                    <option value="motorcycle">Motorcycle</option>
                                </select>

                                <input
                                    id="vehicleColor"
                                    value={vehicleColor}
                                    onChange={(e) => setVehicleColor(e.target.value)}
                                    required
                                    type="text"
                                    placeholder="Vehicle Color"
                                    className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-[#eeeeee] focus:border-black text-base"
                                />
                            </div>

                            {/* Right Side */}
                            <div className="flex flex-row w-full  gap-4">
                                <input
                                    id="vehiclePlate"
                                    value={vehiclePlate}
                                    onChange={(e) => setVehiclePlate(e.target.value)}
                                    required
                                    type="text"
                                    placeholder="Plate Number"
                                    className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-[#eeeeee] focus:border-black text-base"
                                />

                                <input
                                    id="vehicleCapacity"
                                    value={vehicleCapacity}
                                    onChange={(e) => setVehicleCapacity(e.target.value)}
                                    required
                                    type="number"
                                    placeholder="Vehicle Capacity"
                                    className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-[#eeeeee] focus:border-black text-base"
                                />
                            </div>
                        </div>
                    </div>



                    <button
                        type="submit"
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-black"
                    >
                        Sign Up
                    </button>
                    <p className='text-lg text-center'>Already have an account? <Link to="/captain-login" className='text-lg text-blue-700 '>Log In</Link></p>
                </form>
            </div>

            {/* Terms&Service */}
            <div className=' flex flex-col gap-4'>
                <p className="text-xs text-gray-500 mt-4 leading-snug">
                    By signing up, you agree to our&nbsp;
                    <a href="/terms" className="text-blue-500 underline hover:text-blue-700">
                        Terms of Service
                    </a> and&nbsp;
                    <a href="/privacy" className="text-blue-500 underline hover:text-blue-700">
                        Privacy Policy
                    </a>. We may use your information to provide and improve our services in accordance with our privacy practices.
                </p>

                <p className="text-[10px] text-gray-500 mt-2 leading-tight">
                    This site is protected by reCAPTCHA and the&nbsp;
                    <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 underline hover:text-blue-700"
                    >
                        Google Privacy Policy
                    </a>&nbsp;and&nbsp;
                    <a
                        href="https://policies.google.com/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 underline hover:text-blue-700"
                    >
                        Terms of Service
                    </a>&nbsp;apply.
                </p>

            </div>
        </div>
    )
}

export default CaptainSignup
