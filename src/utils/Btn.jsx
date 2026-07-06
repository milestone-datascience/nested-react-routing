import { NavLink } from "react-router"

export function Btn({ content, path }) {
    return (
        <NavLink className="link" to={path}><button>{content}</button></NavLink>
    )
}