import { useEffect, useRef, useState } from "react";
import imagen_1 from "@assets/img_logo_nombre.png";
import imagen_2 from "@assets/img_pediatria.png";
import imagen_3 from "@assets/img_consulta1.png";

const images = [
    imagen_1,
    imagen_2,
    imagen_3
]

const CarruselImage = () => {

    const [currentIndex, setCurrentIndex] = useState(0)
    const intervalRef = useRef(null)

    const toNext = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        )
    }

    const toPrev = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        )
    }

    useEffect(() => {
        if (intervalRef.current) clearInterval(intervalRef.current)

        intervalRef.current = setInterval(() => {
            toNext()
        }, 8000)

        return () => {
            clearInterval(intervalRef.current);
        }
    }, [currentIndex])

    return ( 
        <div className="relative w-auto h-140 overflow-hidden rounded-3xl shadow-lg shadow-blue-200 m-4">
            <div className="w-full h-0 pb-[44%] relative">
                <img
                    key={currentIndex}
                    src={images[currentIndex]} 
                    alt={`Image ${currentIndex + 1}`} 
                    className="w-full h-140 object-cover rounded-3xl"
                />
            </div>
            <button 
                onClick={toPrev} 
                className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-blend-color text-blue-800 rounded-2xl p-2 shadow-lg hover:bg-blue-200">
                <svg xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-gray-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}>
                    <path strokeLinecap="round" 
                        strokeLinejoin="round" 
                        d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <button 
                onClick={toNext} 
                className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-blend-color text-blue-800 rounded-2xl p-2 shadow-lg hover:bg-blue-200">
                <svg xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-gray-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}>
                    <path strokeLinecap="round" 
                        strokeLinejoin="round" 
                        d="M9 5l7 7-7 7" />
                </svg>
            </button>
        </div>
    );
}

export default CarruselImage;