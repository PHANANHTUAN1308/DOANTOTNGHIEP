import React from "react";
import { useEffect, useState } from "react";
import { FaOpencart } from "react-icons/fa6";
import Category from "./Category";
import Price from "./Price";
import Grid from "./Grid";
import List from "./List";
import Outline from "./Outline";
import Search from "./Search";


function Sidebar() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])
    const defaultFilters = {
        category: null,
        priceRange: null
    }
    const [filters, setFilters] = useState(defaultFilters);
    const [listView, setListView] = useState(false);
    const [mobileSidebar, setMobileSidebar] = useState(false);
    const [wordEntered, setWordEntered] = useState("");

    const HandleFilterChange = (e, name) => {
        setFilters((prev) => ({...prev, [name] : e}));
    }

    return (
        <>

            <div className="section-category">

                <div className="category-container" >
                    <section className="sidebar">
                    <input type="text" name="keyword" className="form-control" autoComplete="off" placeholder="Nhập sản phẩm cần tìm..." onChange={(e) => setWordEntered(e.target.value)} value={wordEntered} />
                        <Outline listView={listView} setListView={setListView} />
                        <Category HandleFilterChange={HandleFilterChange} category={filters.category}/>
                        <Price HandleFilterChange={HandleFilterChange}/>
                    </section>
                    <section className="sidebar-mobile">
                        <div className={`${!mobileSidebar ? "sidebar-mobile-container" : "sidebar-mobile-container-show"} bg-sidebar`}>
                            <Outline listView={listView} setListView={setListView} />
                            <Category HandleFilterChange={HandleFilterChange}/>
                            <Price HandleFilterChange={HandleFilterChange}/>
                        </div>

                        <div className="sidebar-mobile-button"><button onClick={() => setMobileSidebar(!mobileSidebar)}><FaOpencart /></button></div>
                    </section>
                    <div className="product1">
                        {!listView ? <Grid filters={filters} wordEnter={wordEntered}/> : <List filters={filters}/>}
                    </div>
                </div>
            </div>

        </>

    );
}
export default Sidebar;
