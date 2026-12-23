import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';

export default function Viewitems() {

    const [list, setList] = useState([]);
    const [clist, setCList] = useState({});

    const cemail = sessionStorage.getItem("UserId");


    function getCarts() {
        axios.get('http://localhost:8080/getCarts')
            .then((res) => {
                setList(res.data);
            })
            .catch((err) => {
                console.error("Error fetching cart data:", err);
            });
    }


    function getchefsbyEmail() {
        axios.get(`http://localhost:8080/getchefsbyEmail/${cemail}`)
            .then((res) => {
                setCList(res.data);  // Assuming res.data is an array or single chef object
            })
            .catch((err) => {
                console.error("Error fetching chef data:", err);
            });
    }


    function OrderPre(cartid) {
        const currentDate = new Date().toISOString().split('T')[0];
        const data = { date: currentDate };
        axios
            .post(`http://localhost:8080/AddFoodpredetails/${cartid}/${cemail}`, data)
            .then((res) => {
                alert(res.data);
                getCarts();
            })
            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
    }


    function FoodorderCompleted(cart) {
        axios.put(`http://localhost:8080/FoodorderCompletedByCartid/${cart}`)
            .then((res) => {
                alert(res.data);
                getCarts();
            })
            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
    }


    useEffect(() => {
        getCarts();
        getchefsbyEmail();
    }, []);

    
    const filteredList = list.filter((lst) =>
        (lst.status === "Order" || lst.status === "Preparing.....") &&
        (clist.categorys?.category === lst.food?.category?.category)
    );

    return (
        <div>
            <div className='container'>
                <div className='card mt-4'>
                    <div className='card-header text-center bg-success text-white'>
                        <h4>View Order</h4>
                    </div>
                </div>

                <div className='card mt-5'>
                    
                    <div className="row container">
                        {filteredList.length > 0 ? (
                            filteredList.map((item, index) => (
                                <div key={item.id || index} className="col-sm-12 mb-5"> {/* Use item.id if available */}
                                    <div className="card shadow">
                                        <div className="row">
                                            <div className="col-sm-5">
                                                <img src={item.food?.image} alt="noimage" width={'100%'} height={'250px'} />
                                            </div>

                                            <div className="col-sm-6 ms-5 mt-3">
                                                <div className="py-2">
                                                    <div className='d-flex justify-content-between'>
                                                        <h5>Name: {item.food?.name}</h5>
                                                        <h5 className='float-end'>Price: <span>&#8377;</span>{item.food?.price}</h5>
                                                    </div>
                                                    <hr />
                                                    <h5><span >Total Quantity:</span> {item.quantity} <span className='fw-bold ms-5'>Total Amount:</span> {item.totalamount}</h5>
                                                    <hr />
                                                    <h5>Status: {item.status}</h5>
                                                    <hr />
                                                    <div className='text-center'>
                                                        {
                                                            item.status === "Order" ?
                                                                <>
                                                                    <Button className='btn btn-danger me-5' onClick={() => OrderPre(item.cartid)}>Preparing....</Button>
                                                                    <Button className='btn btn-success' disabled >Completed</Button>
                                                                </> :
                                                                <>
                                                                    <Button className='btn btn-danger me-5' disabled>Preparing</Button>
                                                                    <Button className='btn btn-success' onClick={() => FoodorderCompleted(item.cartid)}>Completed</Button>
                                                                </>
                                                        }

                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-sm-12 py-2 text-center fs-5">
                                <h5 className="text-muted">No orders Available</h5>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
