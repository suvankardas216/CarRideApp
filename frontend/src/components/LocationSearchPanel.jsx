"use client"
import { MapPin } from "lucide-react" // Using Lucide React for icons

const LocationSearchPanel = ({
    suggestions,
    setVehiclePanel,
    setPanelOpen,
    setPickup,
    setDestination,
    activeField,
}) => {
    const handleSuggestionClick = (suggestion) => {
        if (activeField === "pickup") {
            setPickup(suggestion)
        } else if (activeField === "destination") {
            setDestination(suggestion)
        }
        // setVehiclePanel(true) // Commented out as per original code
        // setPanelOpen(false) // Commented out as per original code
    }
    return (
        <div className="p-4 bg-gray-950 text-white">
            {/* Display fetched suggestions */}
            {suggestions.map((elem, idx) => {
                const parts = elem.description.split(/,(.*)/s) // Split by first comma, capture rest
                const title = parts[0].trim()
                const details = parts.length > 1 ? parts[1].trim() : ""
                return (
                    <div
                        key={idx}
                        onClick={() => handleSuggestionClick(elem.description)}
                        className="flex gap-4 border border-gray-800 p-3 rounded-lg items-start my-2 justify-start cursor-pointer bg-gray-900 hover:bg-gray-800 transition-colors duration-200"
                    >
                        <div className="bg-gray-800 h-10 w-10 flex-shrink-0 flex items-center justify-center rounded-full text-gray-400">
                            <MapPin className="h-6 w-6" />
                        </div>
                        <h4 className="flex flex-col min-w-0">
                            <span className="font-bold text-lg leading-tight whitespace-nowrap overflow-hidden text-ellipsis text-white">
                                {title}
                            </span>
                            {details && (
                                <span className="text-base text-gray-400 whitespace-nowrap overflow-hidden text-ellipsis leading-tight">
                                    {details}
                                </span>
                            )}
                        </h4>
                    </div>
                )
            })}
        </div>
    )
}



export default LocationSearchPanel
