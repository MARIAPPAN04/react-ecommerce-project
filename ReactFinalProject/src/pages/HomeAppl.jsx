import Product from "../components/Product"
import {products} from "../data/products"

const HomeAppl=()=>{

const filtered=products.filter(
(item)=>item.category==="home"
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

export default HomeAppl