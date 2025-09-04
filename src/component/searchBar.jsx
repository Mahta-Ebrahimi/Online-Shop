
import { BiSearch } from 'react-icons/bi'
const SearchBar = () => {
    return ( 
        <div className="flex justify-center px-2  rounded-md bg-white h-10" >
            <form action="" className="flex ">
                <BiSearch className='h-10' size={28}/>
                <input type="text" placeholder="Search" className='w-80 h-10' />
                

            </form>
        </div>
     );
}
 
export default SearchBar;