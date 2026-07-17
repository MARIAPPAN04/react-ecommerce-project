import {FaHeart,FaPlus,FaMinus,FaRupeeSign} from 'react-icons/fa'
import {useState,useContext} from 'react'
import {UserContext} from './UserContext'

const Product=({product})=>{

const [liked,setLiked]=useState(false)

const {
totallikes,
setTotallikes,
quantity,
dispatch
}=useContext(UserContext)

const currentItem=quantity.find(
(item)=>item.id===product.id
)

const handleLike=()=>{

setLiked(!liked)

if(!liked)
{
setTotallikes(totallikes+1)
}
else
{
setTotallikes(totallikes-1)
}
}

return(

<div className="product-card">

<img src={product.image}/>

<h2>{product.name}</h2>

<p>
<FaRupeeSign/>
{product.price}
</p>

<div className="actions">

<FaHeart
onClick={handleLike}
className={liked ? "heart active" : "heart"}
/>

<div className="qty-box">

<FaMinus
onClick={()=>
currentItem &&
dispatch({
type:"DECREASE",
id:product.id
})}/>

<span>{currentItem ? currentItem.qty : 1}</span>

<FaPlus
onClick={()=>
currentItem &&
dispatch({
type:"INCREASE",
id:product.id
})}/>

</div>

</div>

<button>Add To Cart</button>

</div>
)
}

export default Product