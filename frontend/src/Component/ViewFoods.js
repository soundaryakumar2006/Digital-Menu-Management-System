import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
//import { Link } from 'react-router-dom';

export default function ViewFoods() {

    const [list, setList] = useState([]);
    const [search, setSearch] = useState("");
    const [quantity, setQuantities] = useState({});
    const [totalAmount, setTotalAmount] = useState(0);
    const [date, setDate] = useState("");

    console.log(totalAmount)

    function GetFoods() {
        axios.get('http://localhost:8080/GetFoods')
            .then((res) => {
                setList(res.data);
            });
    }

    const [show, setShow] = useState(false);
    const [selectedFood, setSelectedFood] = useState(null);

    const handleClose = () => setShow(false);
    const handleShow = (food) => {
        setSelectedFood(food);
        setShow(true);
    };


    const filteredData = list.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );


    useEffect(() => {
        GetFoods();
    }, []);


    useEffect(() => {
        if (selectedFood) {
            const updatedTotal = (quantity[selectedFood.id] || 0) * selectedFood.price;
            setTotalAmount(updatedTotal);
        }
    }, [quantity, selectedFood]);

    // Handle increasing or decreasing quantity
    const handleQuantityChange = (foodId, price, delta) => {
        const currentQuantity = quantity[foodId] || 0;
        const newQuantity = Math.max(currentQuantity + delta, 0);
        setQuantities({ ...quantity, [foodId]: newQuantity });
    };

    // Add food to cart
    const addToCart = (e) => {

        e.preventDefault();
        debugger;
        const qty = quantity[selectedFood.id] || 0;
        const amount = qty * selectedFood.price;
        const useremail = sessionStorage.getItem("UserId");
        const data = { quantity: qty, date, totalamount: amount };

        axios.post(`http://localhost:8080/AddCarts/${selectedFood.foodid}/${useremail}`, data)
            .then((res) => {
                alert(res.data);
                handleClose()
                setDate("");
                setQuantities("")
            })
            .catch((err) => {
                alert("Error: " + err.message);
            });
    };



    return (
        <div>
            <div className='container'>
                <div className='card mt-4'>
                    <div className='card-header text-center bg-success text-white'>
                        <h4>View Foods</h4>
                    </div>
                </div>

                <div className='card mt-3'>
                    <div className='card-header' style={{ backgroundColor: 'rgb(248, 248, 248)' }}>
                        <h4 className='card-title text-center'>Search Foods</h4>
                    </div>
                    <div className='card-body'>
                        <form>
                            <div className="form-group mt-3">
                                <label className="form-label">Search Here</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </form>
                    </div>
                </div>

                <div className='card mt-5'>
                    <h4 className='text-center text-danger mt-3'>View Foods</h4>
                    <div className="row container">
                        {filteredData.map((food, index) => (
                            <div key={index} className="align-items-center col-sm-4">
                                <div className="card shadow mb-5 cardcss">
                                    <img src={food.image} alt="noimage" className='foodimage' width={'auto'} height={'300px'} />
                                    <div className=" text-center py-2">
                                        <h5 className='text-center'>Name: {food.name}</h5>
                                        <h5 className='text-center'>Price: <span>&#8377;</span>{food.price} </h5>
                                        <p className='text-center'><span className='fw-bold'>Category:</span> {food.category?.category}</p>
                                        <p className='text-center'><span className='fw-bold'>Food Type:</span> {food.foodtype?.type}</p>
                                        <div>
                                            {food.availability==="Currently Unavailable" ? (
                                                <p className='text-danger fs-5 fw-bold'>Currently Unavailable</p>
                                                
                                            ) : (
                                                <Button className='btn btn-secondary' onClick={() => handleShow(food)}>Add Cart</Button>
                                            )}
                                        </div>
                                        <Modal show={show} onHide={handleClose} animation={false}>
                                            <Modal.Header closeButton>
                                                <Modal.Title>Add Cart</Modal.Title>
                                            </Modal.Header>
                                            <Modal.Body>

                                                <div className="form-outline mb-1">
                                                    <label className='form-label'>Date</label>

                                                    <input
                                                        type="date"
                                                        className="form-control"
                                                        value={date}
                                                        onChange={(e) => setDate(e.target.value)}
                                                        required

                                                    />

                                                </div>

                                                {selectedFood && (
                                                    <>
                                                        <div className=" mt-3 d-flex justify-content-center align-items-center">
                                                            <span className='fw-bold me-3'>Quantity:</span>
                                                            <button
                                                                className="btn btn-outline-danger"
                                                                onClick={() => handleQuantityChange(selectedFood.id, selectedFood.price, -1)}
                                                            >
                                                                -
                                                            </button>
                                                            <span className="mx-3">{quantity[selectedFood.id] || 0}</span>
                                                            <button
                                                                className="btn btn-outline-success"
                                                                onClick={() => handleQuantityChange(selectedFood.id, selectedFood.price, 1)}
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                        <div className="text-center mt-3">
                                                            <h5>Total Amount: {totalAmount} &#8377;</h5>
                                                        </div>
                                                    </>
                                                )}
                                            </Modal.Body>
                                            <Modal.Footer>
                                                <Button variant="secondary" onClick={handleClose}>
                                                    Close
                                                </Button>
                                                <Button variant="primary" onClick={addToCart}>
                                                    Add to Cart
                                                </Button>
                                            </Modal.Footer>
                                        </Modal>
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
