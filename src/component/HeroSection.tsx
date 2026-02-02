import { ChevronRight } from "lucide-react";

const Herosection: React.FC = () => {
    return (
        // Ensure the container is full width and has a min-height for better mobile presence
        <div className="w-full bg-gradient-to-b from-[#fefefe] via-[#f3f5f5] to-[#f2f4f3] min-h-fit">
            <div className="text-center py-12 px-6 max-w-7xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
                    Amplify Your Customer <br className="hidden md:block"/> Enablement Efforts
                </h1>
                <p className="text-base mt-4 text-[#9e9e9e] max-w-md mx-auto">
                    TruecallerID protects your brand, boosts contact rates, and improves experiences.
                </p>
                <div className="flex flex-col sm:flex-row justify-center mt-8 gap-4">
                    <button className="bg-[#d8acf3] text-[#706f8c] font-bold flex items-center justify-center rounded-lg px-6 py-3 transition-transform hover:scale-105">
                        Book a Demo
                        <ChevronRight className="ml-1" />
                    </button>
                    <button className="border-2 border-[#cccdcd] rounded-lg px-6 py-3 font-semibold hover:bg-white transition-colors">
                        Connect with us
                    </button>
                </div>
                <div className="mt-12 w-full">
                    <img src="/hero-img.png" alt="hero image" className="w-full  mx-auto h-auto object-contain" />
                </div>
            </div>
        </div>
    );
};

export default Herosection;