import { useEffect, useState } from "react";
import { useParams } from "react-router";

export function MoviesDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://www.omdbapi.com/?apikey=851db83e&i=${id}&plot=full`)
            .then(res => res.json())
            .then(data => {
                setMovie(data);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (!movie || movie.Response === "False") {
        return <h2>Movie Not Found</h2>;
    }

    return (
        <div className="details-wrapper">
            <div className="details-card">

                <div className="poster-section">
                    <img
                        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}
                        alt={movie.Title}
                    />
                </div>

                <div className="info-section">
                    <h1>{movie.Title} <span>({movie.Year})</span></h1>

                    <p className="genre">{movie.Genre}</p>

                    <div className="badges">
                        <span>{movie.Rated}</span>
                        <span>{movie.Runtime}</span>
                        <span>{movie.Released}</span>
                    </div>

                    <p><strong>Director:</strong> {movie.Director}</p>
                    <p><strong>Writer:</strong> {movie.Writer}</p>
                    <p><strong>Actors:</strong> {movie.Actors}</p>
                    <p><strong>Language:</strong> {movie.Language}</p>
                    <p><strong>Country:</strong> {movie.Country}</p>
                    <p><strong>Awards:</strong> {movie.Awards}</p>
                    <p><strong>Box Office:</strong> {movie.BoxOffice}</p>

                    <h3>IMDb Rating: {movie.imdbRating}</h3>

                    <div className="ratings">
                        {movie.Ratings?.map((rating, index) => (
                            <div key={index} className="rating-box">
                                <p>{rating.Source}</p>
                                <strong>{rating.Value}</strong>
                            </div>
                        ))}
                    </div>

                    <h3>Plot</h3>
                    <p className="plot">{movie.Plot}</p>

                </div>
            </div>
        </div>
    );
}