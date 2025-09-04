
// import Product from "../component/product";
// const Products = () => {

   
//     return ( 
//         <div>
//             <h1 className="flex text-3xl font-bold justify-center">Our Products</h1>
//             <article className="grid grid-cols-4 gap-4 relative w-4/5 m-auto" >
//                 <Product 
//                 image={"https://fakestoreapi.com/products/1"}
//                 model={"Sylterine"}
//                 description={"Stylish cafe chair"}
//                 price={"2.500.000"}
//                 />
//                 {/* <p {price === 2.500.000 ? :  />  }
//                     ></p> */}
//                     <Product 
//                 image={"https://via.placeholder.com/300/F9F1E7/F9F1E7"}
//                 model={"leviosa"}
//                 description={"Stylish cafe chair"}
//                 price={"2.500.000"}/>
//                 <Product 
//                 image={"https://via.placeholder.com/300/F9F1E7/F9F1E7"}
//                 model={"Lolita"}
//                 description={"Stylish cafe chair"}
//                 price={"2.500.000"}
//                 />
//                 <Product 
//                 image={"https://via.placeholder.com/300/F9F1E7/F9F1E7"}
//                 model={"Respira"}
//                 description={"Stylish cafe chair"}
//                 price={"2.500.000"}/>
             
                
//             </article>
//             <article className="grid grid-cols-4 gap-4 relative hover:box-content w-4/5 m-auto" >
//                  <Product className="bg-slate-300 m-8"
//                 image={"https://via.placeholder.com/300/F9F1E7/F9F1E7"}
//                 model={"Gerifo"}
//                 description={"Stylish cafe chair"}
//                 price={"2.500.000"}/>
//                 <Product 
//                 image={"https://via.placeholder.com/300/F9F1E7/F9F1E7"}
//                 model={"Muggo"}
//                 description={"Stylish cafe chair"}
//                 price={"2.500.000"}/>
//                 <Product 
//                 image={"https://via.placeholder.com/300/F9F1E7/F9F1E7"}
//                 model={"Pingky"}
//                 description={"Stylish cafe chair"}
//                 price={"2.500.000"}/>
//                 <Product 
//                 image={"https://via.placeholder.com/300/F9F1E7/F9F1E7"}
//                 model={"Potty"}
//                 description={"Stylish cafe chair"}
//                 price={"2.500.000"}/>
//             </article>
                
                
            

//         </div>
//      );
// }
 
// export default Products;


import { useState, useEffect } from "react";
import Product from "../component/product";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading products...</p>;

  return (
    <div>
      <h1 className="flex text-3xl font-bold justify-center mb-6">All Products</h1>
      <article className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-4/5 m-auto">
        {products.map((item) => (
          <Product
            key={item.id}
            image={item.image}
            model={item.title}
            description={item.description}
            price={item.price.toLocaleString()} 
          />
        ))}
      </article>
    </div>
  );
};

export default Products;