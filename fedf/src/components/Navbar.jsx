import {Link} from 'react-route-dom';
import './Navbar.css'
function Navbar(){
    return(
        <nav>
            <Link to="/">Home</Link>
            <Link to="/Login">Login</Link>
            <Link to="/register">Register</Link>
        </nav>
    );
}
export default Navbar;