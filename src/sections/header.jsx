import Navbar from "../component/navbar";
import {AiOutlineHeart} from 'react-icons/ai'
import {TbShoppingCart} from 'react-icons/tb';
import SearchBar from "../component/searchBar";
import img from "../img/img.png"
const Header  = () => {
    return ( 
        <div class=" flex h-45 mb-20">
            <div class="flex m-auto space-x-2 pt-10 bg-[#F9F1E7] w-2/3 h-30 py-10 px-10 justify-center">
                
                <section className="flex gap-2  font-medium mr-14">
                <Navbar item="Man" className="font-bold"> </Navbar>
                <Navbar item="Woman"></Navbar>
                <Navbar item="Kid"></Navbar>
                <Navbar item="Home"></Navbar>
                </section>
                <SearchBar></SearchBar>
          </div>
            
          <div className="flex bg-[#F9F1E7] w-1/3 h- justify-center gap-6 py-10">
            
              <a href=""><AiOutlineHeart size={30}></AiOutlineHeart></a>
              <a href=""><TbShoppingCart size={30}></TbShoppingCart></a>
              <a href=""><img src={img} alt="" style={{widt:"40px", height:"40px"}}/></a>

          </div>
          
         
        </div>

     );
}
 
export default Header ;