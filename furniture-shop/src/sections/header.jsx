import Navbar from "../component/navbar";
import SearchBar from "../component/searchBar";

const Header  = () => {
    return ( 
        <div >
            <Navbar item={"Funiro"}></Navbar>
            <Navbar item={"Products"}></Navbar>
            <Navbar item={"Rooms"}></Navbar>
            <Navbar item={"Inpspiration"}></Navbar>
            <SearchBar></SearchBar>
        </div>

     );
}
 
export default Header ;