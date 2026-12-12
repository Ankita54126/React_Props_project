import React from "react";
const ProductCard=(props)=>{
    console.log(props);
    return(
        <>
       <div className="card">
        <img
        src={props.productImage}
        height={"200px"}
        width={"200px"}
        alt=""/>
        <h2>Name:{props.productName}</h2>
        <h3>Price:{props.productPrice}</h3>
        <button>BUY NOW</button>
       </div>

        </>
    )
}
export default ProductCard