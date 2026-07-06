import { Outlet } from "react-router";
import { Btn } from "./Btn";

export function Navbar() {
    return (<>
        <div className="navbar">
            <div className="logo">
                <img src="https://cdn-icons-png.flaticon.com/128/825/825477.png" alt="" />
            </div>
            <div className="links">
                <ul>
                    <li><Btn path="/" content="Home" /></li>
                    <li><Btn path="/about" content="About Us" /></li>
                    <li><Btn path="/courses" content="Courses" /></li>
                    <li><Btn path="/movies" content="Movies" /></li>
                    <li><Btn path="/contact" content="Contact Us" /></li>
                </ul>
            </div>

        </div>
        <Outlet />
    </>




    )
}