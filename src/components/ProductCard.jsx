import { Link } from "react-router-dom";
function ProductCard({product}) {
    return (
        
            <div class="card" style={{width: '15rem'}}>
                <img src={product.thumbnail} class="card-img-top" alt="{product.title}"/>
                    <div class="card-body">
                        <h5 class="card-title">{product.title}</h5>
                        <p class="card-text"> Price {product.price}</p>
                        <p class="card-text"> Rating {product.rating}</p>

                       


                        <Link to={`/product/${product.id}`} class="btn btn-primary">Go somewhere</Link>
                    </div>
            </div>

        
    )
}
export default ProductCard;