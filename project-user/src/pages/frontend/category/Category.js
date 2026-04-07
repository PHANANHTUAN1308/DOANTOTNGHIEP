import React from "react";
import { useEffect, useState } from "react";
import categoryservice from "../../../service/CategorySevice";


function Category({ HandleFilterChange, category }) {
    const [categorys, setCategorys] = useState([]);
    useEffect(function () {
        const delayFetch = setTimeout(async function () {
            await categoryservice.getAll()
                .then(function (result) {
                    setCategorys(result.data.data);
                });
        }, 1500);

        return function cleanup() {
            clearTimeout(delayFetch);
        };
    }, [categorys]);
    return (
        <div>
            <div>
                <h2 className="sidebar-title">Phân loại</h2>
                <div className="sidebar-category">
                    <label className="sidebar-label-container">
                        <input type="radio" name="test" onChange={() => HandleFilterChange(null, "category")} checked={category === null} />
                        <span className="checkmark"></span>Tất cả
                    </label>
                    {categorys.filter(item => item.parent_id !== 0).map(function (item, index) {
                        return (
                            <label className="sidebar-label-container" key={index}>
                                <input type="radio" name="test" onChange={() => HandleFilterChange(item.id, "category")} checked={category === item.id} />
                                <span className="checkmark"></span><div>{item.name}</div>
                            </label>
                        )
                    })}
                </div>
            </div>

        </div>


    );
}
export default Category;
