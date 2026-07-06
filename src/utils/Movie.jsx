import { Link } from "react-router"

export function Movie({ movie }) {
    const { Type, Title, Year, Poster, imdbID } = movie
    return (<div>
        <Link to={`${imdbID}`}>
            <div className="container">
                <img
                    src={Poster !== "N/A" ? Poster : "https://upload.wikimedia.org/wikipedia/commons/c/c2/No_image_poster.png"}
                    alt={Title}
                    onError={(e) => {
                        e.target.onerror = null; // prevents infinite loop
                        e.target.src = "https://upload.wikimedia.org/wikipedia/commons/c/c2/No_image_poster.png";
                    }}
                />
                <div className="des">
                    <div className="title">{Title}</div>
                    <div className="type">Type : {Type.charAt(0).toUpperCase() + Type.slice(1)}</div>
                    <div className="year">Released Year : {Year}</div>
                </div>
            </div>
        </Link>
    </div>)
}