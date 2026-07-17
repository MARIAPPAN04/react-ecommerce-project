import {Outlet} from "react-router-dom"
import Header from "../components/Header"
import NavBar from "../components/NavBar"
import Footer from "../components/Footer"

import {UserContext} from "../components/UserContext"

import {useState,useReducer} from "react"

import {products} from "../data/products"

import {cartReducer} from "../reducers/cartReducer"

const initialState=products.map((product)=>({
id:product.id,
qty:1
}))

const MyLayout=()=>{

const [totallikes,setTotallikes]=useState(0)

const [quantity,dispatch]=useReducer(
cartReducer,
initialState
)

return(

<UserContext.Provider
value={{
totallikes,
setTotallikes,
quantity,
dispatch
}}
>

<Header/>

<NavBar/>

<Outlet/>

<Footer/>

</UserContext.Provider>

)
}

export default MyLayout