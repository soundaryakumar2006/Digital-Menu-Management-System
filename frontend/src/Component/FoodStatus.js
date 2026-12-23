import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function FoodStatus() {
    const [list, setList] = useState([]);

    function GetFoods() {
        axios.get('http://localhost:8080/GetFoods')
            .then((res) => {
                setList(res.data);
            })
            .catch((err) => {
                console.error("Error fetching foods:", err);
            });
    }

    function FoodUnAvailable(id) {
        const status = "Currently Unavailable";
        const data = { availability: status };
        axios.put(`http://localhost:8080/FoodstatusUnavailable/${id}`, data)
            .then((res) => {
                alert(res.data);
                GetFoods();
            })
            .catch((err) => {
                console.error("Error updating food status:", err);
                alert("Error updating status");
            });
    }

    function FoodAvailable(id) {
        const status = "Available";
        const data = { availability: status };
        axios.put(`http://localhost:8080/Foodstatusavailable/${id}`, data)
            .then((res) => {
                alert(res.data);
                GetFoods();
            })
            .catch((err) => {
                console.error("Error updating food status:", err);
                alert("Error updating status");
            });
    }

    useEffect(() => {
        GetFoods();
    }, []);

    return (
        <div>
            <div className='container mt-5'>
                <div className='col-sm-12'>
                    <div className="card">
                        <div className="text-center bg-danger text-white">
                            <h4 className="text-center mt-2">Food Status</h4>
                        </div>
                    </div>
                    <div>
                        <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
                            <thead>
                                <tr>
                                    <th>Category</th>
                                    <th>Food Type</th>
                                    <th>Food Name</th>
                                    <th>Price</th>
                                    <th>Date</th>
                                    <th>Image</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {list.map((lst, index) => (
                                    <tr key={index}>
                                        <td>{lst.category?.category}</td>
                                        <td>{lst.foodtype?.type}</td>
                                        <td>{lst.name}</td>
                                        <td>{lst.price}</td>
                                        <td>{lst.date}</td>
                                        <td>
                                            <img src={lst.image} width={'100px'} height={'100px'} alt={lst.name} />
                                        </td>
                                        <td>
                                            {lst.availability === "Available" ? (
                                                <>
                                                    <Link
                                                        className='btn btn-danger'
                                                        onClick={() => FoodUnAvailable(lst.foodid)}
                                                    >
                                                        Currently Unavailable
                                                    </Link>
                                                    <span> </span>
                                                    <Link
                                                        className='btn btn-success disabled'
                                                        onClick={() => FoodAvailable(lst.foodid)}
                                                    >
                                                        Available
                                                    </Link>
                                                </>
                                            ) : (
                                                <>
                                                    <Link
                                                        className='btn btn-danger disabled'
                                                        onClick={() => FoodUnAvailable(lst.foodid)}
                                                    >
                                                        Currently Unavailable
                                                    </Link>
                                                    <span> </span>
                                                    <Link
                                                        className='btn btn-success'
                                                        onClick={() => FoodAvailable(lst.foodid)}
                                                    >
                                                        Available
                                                    </Link>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
