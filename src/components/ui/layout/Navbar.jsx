import { Link } from "react-router-dom";
import {Menu, CircleUserRound } from  "lucide-react";

export default function Navbar() {
    return (
        <header className="fixed top-0 w-full z-50 bg-surface/1 backdrop-blur-md">
            <div className="flex justify-center items-center px-4 h-12 w-full max-w-7xl mx-auto my-1">
                {/* <button className="text-primary hover:opacity-80 active:scale-95 transition-all duration-200">
                    <Menu size={24} />
                </button> */}

               <Link to="/" aria-label="Cinewatch homepage">
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="font-display font-extrabold text-3xl tracking-wide text-primary-container hover:opacity-80 active:scale-95 transition-all duration-200">
                        Cinewatch
                    </button>

                    
                </Link>

                {/* <button className="text-primary hover:opacity-80 active:scale-95 transition-all duration-200">
                    <CircleUserRound size={24} />
                </button> */}

            </div>
        </header>
    )
}