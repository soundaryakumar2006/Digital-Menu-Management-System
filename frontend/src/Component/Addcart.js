import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';

export default function Addcart() {
    const [list, setList] = useState([]);

    const uemail = sessionStorage.getItem("UserId")

    function Foodorder(oid) {
        debugger;
        axios.put(`http://localhost:8080/FoodorderById/${oid}`)
            .then((res) => {
                alert(res.data)
                getCarts();
            })
            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
    }


    function RemoveCart(id) {
        axios.delete(`http://localhost:8080/Deletecart/${id}`)
            .then((res) => {
                alert(res.data)
                getCarts();
            })
            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
    }


    function getCarts() {
        axios.get('http://localhost:8080/getCarts')
            .then((res) => {
                setList(res.data);
            })
            .catch((err) => {
                console.error("Error fetching cart data:", err);
            });
    }

    useEffect(() => {
        getCarts();
    }, []);

    return (
        <div>
            <div className='container'>
                <div className='card mt-4'>
                    <div className='card-header text-center bg-success text-white'>
                        <h4>View Carts</h4>
                    </div>
                </div>

                <div className='card mt-5'>

                    <div className="row container">
                        {list.filter((lst) => lst.status == "Pending" && lst.user?.email == uemail)
                            .map((item, index) => (
                                <div key={item.id || index} className="col-sm-12 mb-3"> {/* Use item.id if available */}
                                    <div className="card shadow mt-3">
                                        <div className="row">
                                            <div className="col-sm-5">
                                                <img src={item.food?.image} alt="noimage" width={'100%'} height={'250px'} />
                                            </div>

                                            <div className="col-sm-6 ms-5 mt-3">
                                                <div className=" py-2">
                                                    <div className='d-flex justify-content-between'>
                                                        <h5>Name: {item.food?.name}</h5>
                                                        <h5 className='float-end'>Price: <span>&#8377;</span>{item.food?.price}</h5>
                                                    </div>
                                                    {/* <p><span className='fw-bold'>Category:</span> {item.food?.category?.category}</p>
                                                <p><span className='fw-bold'>Food Type:</span> {item.food?.foodtype?.type}</p> */}
                                                    <hr />
                                                    <h5><span className='fw-bold'>Total Quantity:</span> {item.quantity} <span className='fw-bold ms-5'>Total Amount:</span> {item.totalamount}</h5>

                                                    <hr />
                                                    <div className='text-center'>
                                                        <Button className='btn btn-danger me-5' onClick={(() => RemoveCart(item.cartid))}>Remove</Button>
                                                        <Button className='btn btn-success' onClick={(() => Foodorder(item.cartid))}>Order</Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
