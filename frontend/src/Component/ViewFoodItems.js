import axios from 'axios';
import React, { useEffect, useState } from 'react';

export default function ViewFoodItems() {

  const [list, setList] = useState([]);

  const chefemail = sessionStorage.getItem("UserId");

  const GetFoodPrepare = () => {
    axios
      .get(`http://localhost:8080/GetFoodPrepare/${chefemail}`)
      .then((res) => {
        setList(res.data);
      })
      .catch((err) => {
        console.error("Error fetching food preparation data:", err);
      });
  };

  useEffect(() => {
    GetFoodPrepare();

  }, []);
  return (
    <div className="container">
      <div className="card mt-4">
        <div className="card-header text-center bg-success text-white">
          <h4>View Items</h4>
        </div>
      </div>

      <div className="card mt-5">
        <div className="row container">
          {list

            .map((item, index) => (
              <div key={index} className="col-sm-12 mb-5">
                <div className="card shadow">
                  <div className="row">
                    <div className="col-sm-5">
                      <img
                        src={item.cart?.food?.image || "default-image-url"}
                        alt="Food Item"
                        width="100%"
                        height="250px"
                      />
                    </div>
                    <div className="col-sm-6 ms-5 mt-3">
                      <div className="py-2">
                        <div className="d-flex justify-content-between">
                          <h5>Name: {item.cart?.food?.name || "N/A"}</h5>
                          <h5 className="float-end">
                            Price: <span>&#8377;</span>{item.cart?.food?.price || 0}
                          </h5>
                        </div>
                        <hr />
                        <h5>
                          <span>Total Quantity:</span> {item.cart?.quantity || 0}
                          <span className=" ms-5">Total Amount:</span>{' '}
                          {item.cart?.totalamount || 0}
                        </h5>
                        <hr />
                        <h5>Status: {item.cart?.status || "N/A"}</h5>
                        <hr />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
