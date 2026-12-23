import { setSelectionRange } from '@testing-library/user-event/dist/utils';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

export default function AddFood() {

  const [list, setList] = useState([]);
  const [typelist, setTypeList] = useState([]);
  const [clist, setClist] = useState([]);
  const [cid, setCid] = useState("");
  const [tid, setTid] = useState("");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [foodid, setFoodid] = useState("");

  function AddFood(e) {

    e.preventDefault();
    const data = { image, name, date, price }

    axios.post(`http://localhost:8080/Addfoods/${tid}/${cid}`, data)
      .then((res) => {
        alert(res.data);
        GetFoods()
        clearAll();
      })
      .catch((err) => {
        alert("Error")
      })

  }

  function GetFoods() {

    axios.get('http://localhost:8080/GetFoods')
      .then((res) => {
        setList(res.data);
      });
  }

  function GetCategory() {

    axios.get('http://localhost:8080/GetCategory')
      .then((res) => {
        setClist(res.data);
      });
  }

  function GetFoodType() {
    axios.get('http://localhost:8080/GetFoodType')
      .then((res) => {
        setTypeList(res.data);
      });
  }

  const Food = (e) => {
    let file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setImage(reader.result);
    };
  };

  function clearAll() {
    setName("");
    setImage("");
    setDate("");


  }

  function EditFoods() {
    const data = { image, name, date, price }

    axios.put(`http://localhost:8080/EditFoods/${foodid}/${cid}/${tid}`, data)
      .then((res) => {
        alert("Food Updated Successfully");
        GetFoods()
        clearAll();
      })
      .catch((err) => {
        alert("Error")
      })
  }

  function deleteproducts(fid) {
    axios.delete(`http://localhost:8080/DeleteFood/${fid}`)
      .then((res) => {
        alert(res.data);
        GetFoods()
        clearAll();
      })
      .catch((err) => {
        alert("Error")
      })
  }

  function Assigndata(item) {
    setName(item.name);
    setPrice(item.price);
    setDate(item.date);
    setCid(item.category?.cid)
    setTid(item.foodtype?.ftid)
    setFoodid(item.foodid)
    setImage(item.image)

  }


  useEffect(() => {
    GetFoodType()
    GetCategory();
    GetFoods();
  }, []);

  return (
    <div>
      <div className='container'>
        <div className="col-sm-12 mt-5">
          <div className='card'>
            <div className="">
              <h3 className='text-center mt-2'>Add Food</h3>
            </div>
            <hr />

            <form onSubmit={foodid ? EditFoods : AddFood}>
              <div className="card-body">

                <div className="form-group">
                  <label className="form-label">Select Food Type</label>

                  <select
                    className="form-select mb-3 text-center "
                    value={tid}
                    onChange={(e) => setTid(e.target.value)}
                    required
                  >
                    <option selected value="" hidden>
                      ----Select----
                    </option>
                    {typelist.map((item, index) => {
                      return (
                        <option key={index} value={item.ftid}>
                          {item.type}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Select Category</label>

                  <select
                    className="form-select mb-3 text-center "
                    value={cid}
                    onChange={(e) => setCid(e.target.value)}
                    required
                  >
                    <option selected value="" hidden>
                      ----Select----
                    </option>
                    {clist.map((item, index) => {
                      return (
                        <option key={index} value={item.cid}>
                          {item.category}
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
                  <label className='form-label'>Enter Price</label>

                  <input
                    type="text"
                    className="form-control"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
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
                <div className="form-outline mb-1 mt-2">

                  <label className='form-label'>Choose Food Image Image</label>
                  <input type="file" className="form-control" onChange={Food} />


                </div>


                <div className="mt-2 d-flex justify-content-end">
                  <button className="btn btn-primary" type="submit">
                    {foodid ? "Update Food" : "Add Food"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className='col-sm-12'>
          <div className="card">
            <div className=" text-center bg-danger text-white">
              <h4 className="text-center mt-2"> View Foods</h4>
            </div>
          </div>
          <div >
            <table className="table table-striped table-hover text-center mt-4 shadow bg-white">
              <thead>
                <tr>
                  <th>Category </th>
                  <th>Food Type </th>
                  <th>Food Name </th>
                  <th>Price </th>
                  <th>Date </th>
                  <th>Image </th>
                  <th colSpan={2}>Action</th>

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
                      <img src={lst.image} width={'100px'} height={'100px'} />
                    </td>

                    <td>
                      <Link className='btn btn-success' onClick={(() => Assigndata(lst))}>Update</Link>
                    </td>
                    <td>
                      <Link className='btn btn-danger' onClick={(() => deleteproducts(lst.foodid))}>Delete</Link>
                    </td>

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
