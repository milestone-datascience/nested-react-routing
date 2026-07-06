import { useState } from "react"
import { Link } from "react-router"
import { Movie } from "../utils/Movie"

export function Movies() {
    const [movie, setMovie] = useState("")
    const [movies, setMovies] = useState([])
    const [isLoading, setLoading] = useState(false)

    async function handleData(e) {
        e.preventDefault();

        let allMovies = [];

        // First request (page 1)
        setLoading(true)
        let res = await fetch(
            `https://www.omdbapi.com/?apikey=851db83e&s=${movie}&page=1`
        );
        let data = await res.json();

        if (data.Response === "False") {
            setMovies([]);
            return;
        }

        const totalResults = parseInt(data.totalResults);
        const totalPages = Math.min(Math.ceil(totalResults / 10), 100);

        // Add first page movies
        allMovies = [...data.Search];

        // Fetch remaining pages
        for (let page = 2; page <= totalPages; page++) {
            let res = await fetch(
                `https://www.omdbapi.com/?apikey=851db83e&s=${movie}&page=${page}`
            );
            let data = await res.json();

            if (data.Search) {
                allMovies = [...allMovies, ...data.Search];
            }
        }
        setLoading(false)
        setMovies(allMovies);
        setMovie("");
    }

    return (<>
        <h1 className="heading">Movies</h1>
        <Link className="heading" to="/">Go to Home Page</Link>
        <form className="search-container" onSubmit={handleData}>
            <input className="search" value={movie} onChange={e => setMovie(e.target.value)} type="text" placeholder="Search Movies .. " />
            <button type="submit" >Search</button>
        </form>
        <div className="movie-container">

            {isLoading ? <h2 style={{ textAlign: "center" }}>Loading...</h2> : movies.map((m, i) => {
                return <Movie key={i} movie={m} />;
            })}
        </div>
    </>
    )
}