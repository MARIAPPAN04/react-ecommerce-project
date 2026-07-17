import Product from "../components/Product"
import {products} from "../data/products"

const Books=()=>{

const filtered=products.filter(
(item)=>item.category==="books"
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

export default Books