import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

export default function ApproveproductsFormer() {


    const [list, setList] = useState([]);

    function Approveproducts(item) {
        debugger;
        const data = { pid: item.pid }
        const productid = item.pid;
        const email = sessionStorage.getItem('UserId');
        axios.put(`http://localhost:8080/ApproveProductsByFormerEmail/${email}`, data)
            .then((res) => {
                Addpstocks(productid);
                alert(res.data);
                GetProducts();
            })
            .catch((err) => {
                alert("Error")
            })
    }


    function Addpstocks(productid) {
        debugger
        const currentDate = new Date();
        const toDate = currentDate.toISOString().split('T')[0];
        const data = { date: toDate }

        axios
            .post(`http://localhost:8080/Addpstocks/${productid}`, data)
            .then((res) => {
                console.log(res.data)
                alert(res.data);
                GetProducts()

            })
            .catch((error) => {

                alert(error.response.data);
            });
    }

    function GetProducts() {
        axios.get('http://localhost:8080/GetProducts')
            .then((res) => {
                setList(res.data);
            });
    }

    useEffect(() => {
        GetProducts();
    })

    return (
        <div>
            <div className='col-sm-12 container'>
                <div className="card mt-5">
                    <div className=" text-center bg-danger text-white">
                        <h4 className="text-center mt-2"> Approve Products</h4>
                    </div>
                </div>
                <div >
                    <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
                        <thead>
                            <tr>
                                <th>Product Type </th>
                                <th>Product Name </th>
                                <th>Quantity </th>
                                <th>Status </th>
                                <th>Approve</th>

                            </tr>
                        </thead>
                        <tbody>
                            {list.filter((item) => item.status == "Pending" && item.ptype == "Vegetables")
                                .map((lst, index) => (
                                    <tr key={index}>

                                        <td>{lst.ptype}</td>
                                        <td>{lst.name}</td>
                                        <td>{lst.quantity}</td>
                                        <td>{lst.status}</td>
                                        <td>
                                            <Link className='btn btn-success' onClick={(() => Approveproducts(lst))}>Approve</Link>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
