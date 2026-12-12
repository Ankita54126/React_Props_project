import React from "react";
import ProductCard from "./components/ProductCard";
const App=()=>{
return(
    <>
    <center><h1>Shoes Collection</h1></center>
    <div className="container">
        <ProductCard productName={"Shoes"}
        productPrice={3000}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsn2hkQCzLw8nb9FFKqVZ_FKZB1bpsx3f2isnoUc5yOw&s=10"}/>
        
        <ProductCard productName={"Shoes"}
        productPrice={5000}
        productImage={"data:image/jpeg;base64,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"}/>

        <ProductCard productName={"Shoes"}
        productPrice={6000}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQssPpg_34eIA_zOdTLIFsdYWjEkelZ7VUsboOPNPjOVA&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={8000}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-dtmyfeijuG9qv8J20YXfXXbyQJL-un7gmos1OdvD0g&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={10000}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP88hEZIGoS46MnycbTDDz_nEokYSmpdWib5JlyqElaQ&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={15000}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAvocGJ9QI59sxpK6u8g8N0rrARqBTLA1KG2JFSafTwg&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={5500}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDoCOBwXxUV3vAX_eBgKfQe_QTZE-3rJtwdHLDho893Q&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={6600}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxIhUwGc4h_SWO_3DZly1Efy-VcP8zqMzVrhvo3pgf-g&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={9000}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0EEZh_wmlcGnOlHiZwEMiSt3PmVCLdFC27mnBdpbXlA&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={9500}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMAk-EXgPC4T4SmUkEXrIxS4mSXzgO6COkxp7R0TIq1w&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={5000}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3NBj31dfWQE94Bgr_sBJSxGrKw_l4lHcoWpPv22E_Ig&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={4500}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4xkvfQsE9wbNIyT8o-e9F29px_Uv8jadm65YQ2HepzA&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={6600}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcczvztgVwVR_-9YgtmbbiEMhki4BnbD0Q2wEbVpj1qw&s=10"}/>

        <ProductCard productName={"Shoes"}
        productPrice={3300}
        productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR85aUolNYBAT5BIOSxYLBssabm_6fB7hOkEetIWgstaA&s=10"}/>
    </div>
    </>
)
}
export default App