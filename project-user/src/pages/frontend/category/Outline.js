import React from "react";
import { IoGrid } from "react-icons/io5";
import { MdViewList } from "react-icons/md";
function Outline({listView, setListView}) {

    return (
        <div>
            <div>
                <h2 className="sidebar-title outline-title">Giao diện</h2>
                <div className="sidebar-category">
                    <label onClick={() => setListView(!listView)} className="sidebar-label-container">
                        <div>{!listView ? <IoGrid /> : <MdViewList />}</div>
                    </label>
                    
                </div>
            </div>

        </div>


    );
}
export default Outline;
