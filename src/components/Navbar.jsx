import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
// import '../App.css'

function Navbar() {
    const [open, setOpen] = useState(false);

    const closeMenu = () => setOpen(false);
    return (
        <div>
            <nav className="shadow-md fixed top-0 left-0 w-full z-50">
                <div className="mx-auto px-5 py-5 flex md:items-center md:justify-center bg-bg-main">

                    {/* Logo */}
                    {/* <Link to="/" className="text-2xl font-bold text-blue-600">
                        MyBrand
                    </Link> */}

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex gap-8 items-center  justify-center text-white font-semibold text-base text-uppercase">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive ? "text-red font-semibold " : "text-white hover:text-red transition-all duration-300"
                            }
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/productListing"
                            className={({ isActive }) =>
                                isActive ? "text-red font-semibold" : " text-white hover:text-red transition-all duration-300"
                            }
                        >
                            Products
                        </NavLink>   
                    </ul>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
                        {open ? <X size={28} className="" /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden bg-white shadow-lg transition-all duration-300 overflow-hidden 
        ${open ? "max-h-60 py-4" : "max-h-0"}`}
                >
                    <ul className="flex flex-col gap-4 px-6 text-black font-semibold text-base text-uppercase">

                        <NavLink
                            to="/"
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                isActive ? "text-base font-semibold" : "hover:text-red transition-all duration-300 font-semibold"
                            }
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/productListing"
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                isActive ? " text-base font-semibold" : "hover:text-red  transition-all duration-300 font-semibold"
                            }
                        >
                            Products
                        </NavLink>

                       
                    </ul>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
