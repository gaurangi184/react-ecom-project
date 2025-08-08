import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetail()
{
    const {id} = useParams();

    const [product,setProduct] = useState({});

    const fetchProducts = ()=>{
        fetch(`https://dummyjson.com/Products/${id}`)
        .then(resp => resp.json())
        .then(data=>setProduct(data));
    }


useEffect(()=>
{
    fetchProducts();

},[id])

return(
    <div className="container mt-4">

        <h2>{product.title}</h2>
        <img src={product.thumbnail} alt={product.title} className="img-fluid mb-3" />
        <p>{product.description}</p>
         <p>{product.price}</p>


    </div>
)

}

export default ProductDetail