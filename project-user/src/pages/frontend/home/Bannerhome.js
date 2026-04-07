import React from "react";
import { useEffect, useState } from "react";
import {Zoom } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css'
import sliderservice from "../../../service/SliderService";
import { urlImage } from "../../../config";
const divStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundSize: 'cover',
    height: '400px',
    backgroundPosition: 'center'
}
function Bannerhome() {
    const [slider, setSlider] = useState([]);
    const [limit, ] = useState(3);
    const [type, ] = useState(1);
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
    }, [limit]); 
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])
    return (
        <div className="slide-container">
            <Zoom>
                {slider.map(function (item, index) {
                    return (
                        <div key={index}>
                            <div style={{ ...divStyle, 'backgroundImage': `url(${urlImage + 'slider/' + item.image})` }}>
                               
                            </div>
                        </div>
                    )
                })}

            </Zoom>
        </div>

    );
}
export default Bannerhome;
