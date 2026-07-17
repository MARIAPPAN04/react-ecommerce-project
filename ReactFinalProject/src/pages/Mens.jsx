import Product from "../components/Product"
import {products} from "../data/products"

const Mens=()=>{

const filtered=products.filter(
(item)=>item.category==="mens"
)

return(

<div id="wrapper">

<div id="container">

{
filtered.map((product)=>(
<Product
key={product.id}
product={product}
/>
))
}

</div>

</div>

)
}

export default Mens