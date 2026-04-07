import React from "react";
import Bannerhome from "../../pages/frontend/home/Bannerhome";
import Feature from "../../pages/frontend/home/Feature";
import Product1 from "../../pages/frontend/home/Product1"
import Banner from "../../pages/frontend/home/Banner"
import Product2 from "../../pages/frontend/home/Product2";
import Banner3 from "../../pages/frontend/home/Banner3";
import Newsletter from "../../pages/frontend/home/Newsletter";
import Product3 from "../../pages/frontend/home/Product3";

function Home(props) {
  return (
    <>
    <Bannerhome/>
    <Feature/>
    <Product1/>
    <Banner/>
    <Product2/>
    <Product3/>
    <Banner3/>
    <Newsletter/>
    </>
  );
}

export default Home;
