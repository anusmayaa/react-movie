import { Link } from "react-router-dom";

function NavBar() {
    return <nav classname="navbar">
       <div classname="navbar-brand">
        <Link to="/">Movie App</Link>
       </div>
       <div classname="navbar-links">
        <Link to="/" classname="nav-link">Home</Link>
        <Link to="/favourites" classname="nav-link">Favourites</Link>
       </div>
    </nav>
}
export default NavBar