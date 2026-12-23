import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function ViewProduct() {

    const [list, setList] = useState([]);

    function Getrequestproducts() {
        axios.get('http://localhost:8080/Getrequestproducts')
          .then((res) => {
            setList(res.data);
          });
      }
    
      useEffect(() => {
        Getrequestproducts();
      }, []); // Add empty dependency array to run only on component mount
    

  return (
    <div>
      <div className='container col-sm-12 mt-4'>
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
                    <th>Chef Name</th>
                    <th>Product Type</th>
                    <th>Product Name</th>
                    <th>Quantity</th>
                    <th>Date</th>
                    

                  </tr>
                </thead>
                <tbody>
                  {list
                    .map((lst, index) => (
                      <tr key={index}>
                        <td>{lst.chefs?.name}</td>
                        <td>{lst.ptype}</td>
                        <td>{lst.name}</td>
                        <td>{lst.quantity}</td>
                        <td>{lst.date}</td>
                       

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
