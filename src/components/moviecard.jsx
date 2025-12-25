function Moviecard({movie}){
    function onfavourite(){
        alert("clicked")
    }
    return <div classname="moviecard">
        <div classname="movie-poster">
            <img src={movie.url} alt={movie.title}/>
            <div classname="movie-overlay">
                <button classname="favorite-btn" onClick={onfavourite}>
                    🤍
                </button>
            </div>
        </div>
        <div classname="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.release_date}</p>

        </div>

    </div>

}
export default Moviecard