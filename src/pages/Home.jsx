import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";

function Home()
{
    const [products,setProducts] = useState([]);

    const [category,setCategory] = useState('');
    const [search,setSearch] = useState('');

   

    let  query = 'https://dummyjson.com/products'

     if(category)
    {
      query  = `https://dummyjson.com/products/category/${category}`
    }

    else if(search)
    {
            query = `https://dummyjson.com/products/search?q=${search}`
    }
  

    const fetchProducts = async ()=>{
        const res = await fetch(query);
  
        const data = await res.json();

        setProducts(data.products);
       

    }

    useEffect(()=>{
        fetchProducts();
    },[category,search])
    return(
        <div className="container mt-4">
            <SearchBar setSearch = {setSearch}/>

            <CategoryFilter setCategory={setCategory} />
                <div className="row mt-4">

                    {products.map(product=>(
                        <ProductCard product={product} key={product.id}/>

                    ))}

                </div>


        </div>
    )
}
export default Home