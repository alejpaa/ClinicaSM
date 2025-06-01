import { useEffect, useRef, useState } from "react";

const images = [
    "../src/assets/img_pediatria.png",
    "../src/assets/img_consulta1.png"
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
        }, 6000)

        return () => {
            clearInterval(intervalRef.current);
        }
    }, [currentIndex])

    return ( 
        <div class="relative w-full h-260 p-4 mx-auto overflow-hidden rounded-lg shadow-lg shadow-blue-200 m-4">
            <div class="w-full h-0 pb-[44%] relative">
                <img
                    key={currentIndex}
                    src={images[currentIndex]} 
                    alt={`Image ${currentIndex + 1}`} 
                    class="w-full h-260 object-cover rounded-lg"
                />
            </div>
            <button 
                onClick={toPrev} 
                class="absolute top-1/2 left-4 transform -translate-y-1/2 bg-blend-color text-blue-800 rounded-2xl p-2 shadow-lg hover:bg-blue-200">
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
                class="absolute top-1/2 right-4 transform -translate-y-1/2 bg-blend-color text-blue-800 rounded-full p-2 shadow-lg hover:bg-blue-200">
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