const Service = ({icon,service,text}) => {
    return ( 
        <section className="bg-[#F9F1E7] py-10" >
        <div className="max-w-6xl mx-auto flex justify-around gap-6"  >
            <img src={icon} alt="" />
                <div >
                    <p className="font-bold">{service}</p>
                    <p>{text}</p>
                </div>
            
            
        </div>
        </section>
     );
}
 
export default Service;