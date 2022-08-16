import Service from '../component/service';
import {GiTrophyCup} from 'react-icons/gi'

const Services = () => {
    return ( 
        <div className=' justify-center mb-40 grid grid-cols-4 gap-8 relative w-4/5 m-auto'>
           <Service  icon={<GiTrophyCup/>} service="High Quality" text="Crafted from top materials"></Service>
           <Service icon={<GiTrophyCup/>} service="Warrant Protection" text="Crafted from top materials"/>
           <Service icon={<GiTrophyCup/>} service="Free Shipping" text="Crafted from top materials"/>
           <Service icon={<GiTrophyCup/>} service="24 / 7 Support" text="Crafted from top materials"/>

        </div>
     );
}
 
export default Services;