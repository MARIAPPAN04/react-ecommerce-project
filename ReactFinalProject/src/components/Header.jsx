import {useContext} from 'react'
import {UserContext} from './UserContext'
import {FaShoppingCart} from 'react-icons/fa'

const Header=()=>{

const {totallikes}=useContext(UserContext)

return(
<header>

<h1>🛍️ My Shopping Store</h1>

<h2>Total Likes : {totallikes}</h2>

<div className="cart-icon">
<FaShoppingCart/>
</div>

</header>
)
}

export default Header