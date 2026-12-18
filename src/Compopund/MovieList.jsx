
import React from "react";
import { movies } from "../assets/Data";
import "./MovieList.css";

function MovieList() {

    return (
        <div className="movie-page">

            {/* Navbar */}
            <nav className="movie-navbar">
                <h2 className="brand">CINE<span>MAX</span></h2>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#movies">Movies</a>
                    <a href="#popular">Popular</a>
                </div>

                <button className="nav-btn">Explore Now</button>
            </nav>

            {/* Hero Section */}
            <section className="hero-section" id="home">
                <div className="hero-content">
                    <p className="hero-tag">YOUR ENTERTAINMENT DESTINATION</p>

                    <h1>
                        Discover Your Next
                        <span> Favourite Movie</span>
                    </h1>

                    <p className="hero-description">
                        Explore amazing movies, discover new stories
                        and enjoy the world of cinema.
                    </p>

                    <a href="#movies" className="hero-btn">
                        Explore Movies →
                    </a>
                </div>
            </section>

            {/* Movie Section */}
            <section className="movie-section" id="movies">

                <div className="section-heading">
                    <div>
                        <p className="section-tag">HANDPICKED FOR YOU</p>
                        <h2>Trending Movies</h2>
                    </div>

                    <span className="movie-count">
                        {movies.length} Movies
                    </span>
                </div>

                <div className="movie-grid">

                    {movies.map((movie) => (

                        <div className="movie-card" key={movie.id}>

                            <div className="poster-container">

                                <img
                                    src={movie.image}
                                    alt={movie.name}
                                    className="movie-poster"
                                />

                                <div className="poster-overlay">
                                    <button className="watch-btn">
                                        ▶ Watch Now
                                    </button>
                                </div>

                                <span className="rating-badge">
                                    ★ {movie.rating}
                                </span>

                            </div>

                            <div className="movie-details">
                                <h3>{movie.name}</h3>

                                <div className="movie-info">
                                    <span>{movie.genre}</span>
                                    <span className="quality">HD</span>
                                </div>
                            </div>

                        </div>

                    ))}

                </div>
            </section>

            {/* Footer */}
            <footer className="movie-footer">
                <h2 className="brand">CINE<span>MAX</span></h2>
                <p>Experience the magic of cinema.</p>
                <p>© 2026 CINEMAX. All Rights Reserved.</p>
            </footer>

        </div>
    );
}

export default MovieList;
