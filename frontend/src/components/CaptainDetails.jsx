"use client"
import { useContext } from "react"
import { Timer, Gauge, Star, IndianRupee } from "lucide-react"
import { CaptainDataContext } from "../context/CaptainContext"

const CaptainDetails = () => {
    const { captain } = useContext(CaptainDataContext)

    if (!captain) return null

    return (
        <div className="bg-gray-950 p-6 rounded-2xl shadow-xl max-w-md mx-auto border border-gray-800 text-white">
            {/* Header */}
            <div className="flex items-center gap-4 pb-6 mb-6 border-b border-gray-800">
                <img
                    className="h-16 w-16 rounded-full object-cover border-2 border-purple-500 shadow-md"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdlMd7stpWUCmjpfRjUsQ72xSWikidbgaI1w&s"
                    alt="Captain Avatar"
                />
                <div className="flex-grow">
                    <h4 className="text-xl font-bold capitalize text-white">
                        {captain.fullname.firstname} {captain.fullname.lastname}
                    </h4>
                    <p className="text-sm text-gray-400 mb-2">{captain.email}</p>
                    <div className="flex items-center gap-2 bg-[#003300] p-2 rounded-md w-fit border border-[#005C00]">
                        <IndianRupee className="h-5 w-5 text-[#66FF66]" />
                        <h4 className="text-lg font-extrabold text-[#B3FFB3]">295.20</h4>
                        <p className="text-sm text-gray-400">Earned</p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 text-center pt-6">
                <div className="flex flex-col items-center p-3 bg-[#36004D] rounded-lg transition-all duration-200 hover:bg-[#260036] border border-[#5C0080]">
                    <Timer className="h-7 w-7 mb-2 text-[#E0B3FF]" />
                    <h5 className="text-lg font-semibold text-white">10.2</h5>
                    <p className="text-xs text-gray-400">Hours Online</p>
                </div>
                <div className="flex flex-col items-center p-3 bg-[#4D3300] rounded-lg transition-all duration-200 hover:bg-[#332200] border border-[#805C00]">
                    <Gauge className="h-7 w-7 mb-2 text-[#FFCC66]" />
                    <h5 className="text-lg font-semibold text-white">35</h5>
                    <p className="text-xs text-gray-400">Rides Completed</p>
                </div>
                <div className="flex flex-col items-center p-3 bg-[#4D4D00] rounded-lg transition-all duration-200 hover:bg-[#333300] border border-[#808000]">
                    <Star className="h-7 w-7 mb-2 text-[#FFFF66] fill-[#FFFF66]" />
                    <h5 className="text-lg font-semibold text-white">4.8</h5>
                    <p className="text-xs text-gray-400">Rating</p>
                </div>
            </div>
        </div>
    )
}

export default CaptainDetails
