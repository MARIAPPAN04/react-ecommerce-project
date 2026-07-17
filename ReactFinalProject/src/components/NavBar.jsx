import {NavLink} from "react-router-dom"

const NavBar=()=>{

return(
<nav>

<ul>

<li>
<NavLink
to="/"
className={({isActive})=>isActive ? "navStyle" : ""}
>
HOME
</NavLink>
</li>

<li>
<NavLink
to="/homeAppl"
className={({isActive})=>isActive ? "navStyle" : ""}
>
HOME APPL
</NavLink>
</li>

<li>
<NavLink
to="/mens"
className={({isActive})=>isActive ? "navStyle" : ""}
>
MEN'S WEAR
</NavLink>
</li>

<li>
<NavLink
to="/womens"
className={({isActive})=>isActive ? "navStyle" : ""}
>
WOMEN'S WEAR
</NavLink>
</li>

<li>
<NavLink
to="/books"
className={({isActive})=>isActive ? "navStyle" : ""}
>
BOOKS
</NavLink>
</li>

</ul>

</nav>
)
}

export default NavBar