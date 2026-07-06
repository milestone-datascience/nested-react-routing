import { NavLink, Outlet, Link } from "react-router";

export function Courses() {
    return (
        <>
            <h1 className="heading">Courses Page</h1>
            <Link className="heading" to="/">Go to Home Page</Link>
            <ul className="courses">
                <li><NavLink className="course-link" to="">Python Programming Language</NavLink></li>
                <li><NavLink className="course-link" to="java">Java</NavLink></li>
                <li><NavLink className="course-link" to="javascript">Javascript</NavLink></li>
                <li><NavLink className="course-link" to="html-css">HTML CSS</NavLink></li>
            </ul>
            <div className="courses-container">
                <Outlet />
            </div>
        </>
    )
}