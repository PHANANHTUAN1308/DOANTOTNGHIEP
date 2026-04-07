import React from "react";
const priceRange = [
    { value1: 0, value2: 500000, label: "0₫ - 500k ₫" },
    { value1: 500000, value2: 1000000, label: "500k ₫ - 1000k ₫" }, 
    { value1: 1000000, value2: 5000000, label: "1000k ₫ - 5000k ₫" }, 
    { value1: 5000000, value2: 10000000, label: "1000k ₫ - 10000k ₫" },
    { value1: 10000000, value2: null, label: "Hơn 10000k ₫" }
];



function Price({ HandleFilterChange }) {

    return (
        <div>
           <div>
            <h2 className="sidebar-title price-title">Giá</h2>
            <div className="sidebar-category">
                <label className="sidebar-label-container">
                <input type="radio" name="test2" onChange={() => HandleFilterChange({start: null, end: null}, "priceRange")}  value ={null} />
                    <span className="checkmark"></span>Tất cả
                </label>
                {priceRange.map((item, index)=> (
                    <label className="sidebar-label-container" key={index}>
                    <input type="radio" onChange={() => HandleFilterChange({start: item.value1, end: item.value2}, "priceRange")} value={{start: item.value1, end: item.value2}} name="test2" />
                    <span className="checkmark"></span>{item.label}
                </label>
                ))}
                
            </div>
           </div>
           
        </div>


    );
}
export default Price;
