import axios from 'axios';
import React, { useEffect, useState } from 'react'
//import { Link } from 'react-router-dom';

export default function Viewrequestproduct() {

    
    const [list, setList] = useState([]);

    
    function Getrequestproducts() {
        axios.get("http://localhost:8080/Getrequestproducts")
            .then((res) => {
                setList(res.data);
                console.log(res.data); 
            })
            .catch((error) => {
                console.error("There was an error fetching the Getrequestproducts:", error);
            });
    }


    useEffect(() => {
        Getrequestproducts();
    }, []); 


    return (
        <div>
           <div className='container'>
           <div className="card mt-5">
                    <div className=" text-center bg-danger text-white">
                    <h4 className='py-1'>View Request Product</h4>
                    </div>
                </div>
           <div className='card mt-3 py-1 mt-2 mb-4'>
                <div className='card-body'>
                   
                    <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
                        <thead>
                            <tr>
                                <th>Product Type</th>
                                <th>Product Name</th>
                                <th>Quantity</th>
                               

                            </tr>
                        </thead>
                        <tbody>
                            {list.filter((item)=>item.status==="Approved")
                            .map((lst, index) => (
                                <tr key={index}>
                                    <td>{lst.ptype}</td>
                                    <td>{lst.name}</td>
                                    <td>{lst.quantity}</td>
                                  
                                  
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
           </div>
        </div>
    )
}
