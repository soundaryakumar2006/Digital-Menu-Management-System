import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function ViewProductsRetails() {

    const [list, setList] = useState([]);

    const remail=sessionStorage.getItem("UserId");

    function GetProducts() {
        axios.get("http://localhost:8080/GetProducts")
            .then((res) => {
                setList(res.data);
                console.log(res.data); 
            })
            .catch((error) => {
                console.error("There was an error fetching the products:", error);
            });
    }

    useEffect(() => {
        GetProducts();
    }, []); // Added empty dependency array to run once on mount

    return (
        <div>
            <div className='col-sm-12 container'>
                <div className="card mt-5">
                    <div className=" text-center bg-danger text-white">
                        <h4 className="text-center mt-2"> View Products</h4>
                    </div>
                </div>
                <div >
                    <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
                        <thead>
                            <tr>
                                <th>Product Type </th>
                                <th>Product Name </th>
                                <th>Quantity </th>
                            </tr>
                        </thead>
                        <tbody>
                            {list.length > 0 ? (
                                list.filter((item)=>item.retailer?.email===remail)
                                .map((lst, index) => (
                                    <tr key={index}>
                                        <td>{lst.ptype}</td>
                                        <td>{lst.name}</td>
                                        <td>{lst.quantity}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3">No products available</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
