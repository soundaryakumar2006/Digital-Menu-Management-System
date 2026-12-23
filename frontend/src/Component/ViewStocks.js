import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function ViewStocks() {

    const [list, setList] = useState([]);

    
    function Getstocks() {
        axios.get("http://localhost:8080/Getstocks")
            .then((res) => {
                setList(res.data);
                console.log(res.data); 
            })
            .catch((error) => {
                console.error("There was an error fetching the Getstocks:", error);
            });
    }

    useEffect(() => {
        Getstocks();
    }, []); // Added empty dependency array to run once on mount

    return (
        <div>
            <div className='col-sm-12 container'>
                <div className="card mt-5">
                    <div className=" text-center bg-danger text-white">
                        <h4 className="text-center mt-2"> View Stocks</h4>
                    </div>
                </div>
                <div >
                    <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
                        <thead>
                            <tr>
                                <th>Product Type </th>
                                <th>Product Name </th>
                                <th>Quantity </th>
                                <th>Date </th>
                            </tr>
                        </thead>
                        <tbody>
                            {list
                                
                                .map((lst, index) => (
                                    <tr key={index}>
                                        <td>{lst.products?.ptype}</td>
                                        <td>{lst.products?.name}</td>
                                        <td>{lst.products?.quantity}</td>
                                        <td>{lst.products?.date}</td>
                                    </tr>
                                ))
                         
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
