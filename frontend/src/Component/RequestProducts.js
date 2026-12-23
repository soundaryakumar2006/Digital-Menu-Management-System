import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function RequestProducts() {

  const type = ["Vegetables", "Grocery"];
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [quantity, setQuantity] = useState("");
  const [ptype, setPtype] = useState("");
  const [list, setList] = useState([]);

  const chefemail = sessionStorage.getItem("UserId");
  function Requestproducts(e) {
    e.preventDefault();


    const data = { name, date, quantity, ptype };

    axios
      .post(`http://localhost:8080/Requestproducts/${chefemail}`, data)
      .then((res) => {
        console.log(res.data);
        alert(res.data);
        Getrequestproducts();
        clearAll();
      })
      .catch((error) => {
        console.log(error);
        alert("Failed");
      });
  }

  function Getrequestproducts() {
    axios.get('http://localhost:8080/Getrequestproducts')
      .then((res) => {
        setList(res.data);
      });
  }



  function clearAll() {
    setName("");
    setDate("");
    setQuantity("");
    setPtype("");
  }

  useEffect(() => {
    Getrequestproducts();
  }, []); // Add empty dependency array to run only on component mount

  return (
    <div>
      <div className='container'>
        <div className="col-sm-12 mt-5 ">
          <div className='card'>
            <h3 className='text-center mt-2'>Requirest Required Products</h3>
            <hr />
            <form onSubmit={Requestproducts}>
              <div className="card-body">
                <div className="form-group">
                  <label className="form-label">Select Product Type</label>
                  <select
                    className="form-select mb-3 text-center "
                    value={ptype}
                    onChange={(e) => setPtype(e.target.value)}
                    required
                  >
                    <option value="" hidden>
                      ----Select----
                    </option>
                    {type.map((item, index) => {
                      return (
                        <option key={index} value={item}>
                          {item}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="form-outline mb-1">
                  <label className='form-label'>Enter Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-outline mb-1">
                  <label className='form-label'>Enter Quantity</label>
                  <input
                    type="text"
                    className="form-control"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                  />
                </div>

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

                <div className="mt-2 d-flex justify-content-end">
                  <button className="btn btn-primary" type="submit">
                    Submit
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className='col-sm-12 mt-4'>
          <div className="card">
            <div className="text-center bg-danger text-white">
              <h4 className="text-center mt-2">View Products</h4>
            </div>
          </div>

          <div className='card mt-3 py-1 mb-4'>
            <div className='card-body'>
              <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
                <thead>
                  <tr>
                    <th>Product Type</th>
                    <th>Product Name</th>
                    <th>Quantity</th>
                    <th>Date</th>
                    <th>Status</th>

                  </tr>
                </thead>
                <tbody>
                  {list.filter((item) => item.chefs?.email == chefemail)
                    .map((lst, index) => (
                      <tr key={index}>
                        <td>{lst.ptype}</td>
                        <td>{lst.name}</td>
                        <td>{lst.quantity}</td>
                        <td>{lst.date}</td>
                        <td>{lst.status}</td>

                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
