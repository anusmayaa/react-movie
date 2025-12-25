import Moviecard from "../components/moviecard";
import {useState} from "react";
function Home(){
    
    const [searchQuery,setSearchQuery]=useState("");
    const movies=[
        {id: 1, title: "terminator", release_date: "2020"},
        {id: 2, title: "matrix", release_date: "2019"},
        {id: 3, title: "interstellar", release_date: "2018"},
        {id: 4, title: "inception", release_date: "2017"},
    ];
    const handlesearch=()=>{
        e.preventDefault()
        alert(searchQuery)
        setSearchQuery("")
    };
    

    return (
        <div classname="home">
            <form onSubmit={handlesearch} classname="search-form">
                <input 
                type="text" 
                placeholder="search for movies" 
                classname="search-input"
                value={searchQuery}
                onChange={(e)=> setSearchQuery(e.target.value)}
                />
                <button type="submit" class-name="search-button">search</button>
            </form>
            <div classname="movies-grid">
                {movies.map((movie) => movie.title.toLowerCase().startsWith(searchQuery) && 
                    ( 
                   <Moviecard movie={movie} key={movie.id} />
                    ))}

            </div>
        </div>
    );
    
}
export default Home