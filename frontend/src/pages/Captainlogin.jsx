import React from 'react'
import { Link } from "react-router-dom"
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { CaptainDataContext } from '../context/CaptainContext'

const Captainlogin = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const {captain ,setCaptain} = React.useContext(CaptainDataContext)
    const navigate = useNavigate()


    const submitHandler = async(e) => {
        e.preventDefault()
        const captain = {
            email: email,
            password: password
        } 
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/login`, captain)

        if (response.status === 200) {

            const data = response.data
            setCaptain(data.captain)
            localStorage.setItem('token', data.token)
            navigate('/captain-home')
        }
        
        setEmail('')
        setPassword('')
    }
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-between p-4">
            <div className="p-5 bg-amber-300 rounded-lg w-full max-w-md">
                {/* driver */}
                <div className='flex mb-5 flex-row items-center gap-1'>
                    <h1 className="text-4xl drop-shadow-lg">
                        Ridey
                    </h1>
                    <svg viewBox="0 0 16 16" className='w-10' xmlns="http://www.w3.org/2000/svg"><polygon fillRule="evenodd" points="10.586 9 2 9 2 7 10.586 7 7.293 3.707 8.707 2.293 14.414 8 8.707 13.707 7.293 12.293 10.586 9" /></svg>
                </div>
                <form onSubmit={(e) => {
                    submitHandler(e)
                }} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-lg font-medium text-gray-700 mb-2">
                            What's your email
                        </label>
                        <input
                            id="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="email@example.com"
                            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-[#eeeeee] focus:border-black text-base"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-lg font-medium text-gray-700 mb-2">
                            Enter Password
                        </label>
                        <input
                            id="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            placeholder="Password"
                            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-[#eeeeee] focus:border-black text-base"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-black"
                    >
                        Login
                    </button>

                    <p className='text-md text-center'>Want to Join a Fleet? <Link to="/captain-signup" className='text-md text-blue-700 '>Register as a Driver</Link></p>
                </form>
            </div>
            <div className='px-5 rounded-lg w-full max-w-md'>
                <Link to="/login" className='w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-green-500 mb-5'>
                    Sign In as User
                </Link>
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

export default Captainlogin
