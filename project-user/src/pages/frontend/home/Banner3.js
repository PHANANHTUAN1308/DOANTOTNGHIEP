import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import sliderservice from "../../../service/SliderService";

function Banner3() {
    const [slider, setSlider] = useState([]);
    const [limit, ] = useState(3);
    const [type, ] = useState(0);
    useEffect(() => {
        const fetchData = async () => {
            await sliderservice.getSlider(type,limit)
                .then(function (result) {
                    setSlider(result.data.slider);
                });
        };
        const delayFetch = setTimeout(async () => {
            fetchData();
        }, 1800);
        return () => {
            clearTimeout(delayFetch);
        };
    }, []);
return (
    <section className="banner3">
        {slider.map((item, index) => (
            
            <Link
                className="banner-box"
                to={item.link}
                style={{
                    backgroundImage: `url(http://localhost/doan/public/images/slider/${item.image})`
                }}
                key={index}
            >
                <h2>{item.title}</h2>
                <h3>{item.content}</h3>
            </Link>
        ))}
    </section>

);
}


export default Banner3;
