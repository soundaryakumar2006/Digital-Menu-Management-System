import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

export default function Registration() {

    const UserType = ["Farmer", "Retailer", "User"];
    const [user, setUser] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [error, setError] = useState("");

    function Reigistration(e) {

        debugger
        e.preventDefault();

        const data = { name, password, phone, email, address }

        if(user==="Farmer")
        {

            axios
            .post("http://localhost:8080/AddFormer", data)
            .then((res) => {
               
                alert(res.data);
                clearAll()
            })

            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
        }

        else if(user==="Retailer")  
        {

            axios
            .post("http://localhost:8080/AddRetailer", data)
            .then((res) => {
                console.log(res.data)
                alert(res.data);
                clearAll()
            })

            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
        }

        else
        {

            axios
            .post("http://localhost:8080/AddUser", data)
            .then((res) => {
                console.log(res.data)
                alert(res.data);
                clearAll()
            })

            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
        }

    }

    function clearAll() {
        setName("");
        setPassword("");
        setPhone("");
        setEmail("");
        setAddress("");
        setUser([]);

    }


    const emailPattern = /^(?=[a-zA-Z]*[a-zA-Z])[a-zA-Z0-9._%+-]{5,}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);
        if (emailPattern.test(value)) {
            setError('');
        } else {
            setError('Email must contain at least 5 alphabetic characters before the "@" symbol.');
        }
    };



    return (
        <div>
            <div className='reg'>
                <div className="reg-box">
                    <div className="col-sm-12">
                        <div className=''>
                            <div className="">
                                <h3 className='text-center text-white'>Register Now</h3>
                            </div>
                            <hr className='text-white' />

                            <form onSubmit={Reigistration}>
                                <div className="card-body">

                                    <div className="form-group py-2">

                                        <select
                                            className="form-select  text-center "
                                            value={user}
                                            onChange={(e) => setUser(e.target.value)}

                                            required
                                        >
                                            <option selected value="" hidden>
                                                ----Select Usertype ----
                                            </option>
                                            {UserType.map((user, index) => {
                                                return (
                                                    <option key={index} value={user}>
                                                        {user}
                                                    </option>
                                                );
                                            })}
                                        </select>
                                    </div>

                                    <div className="form-outline py-2">

                                        <input
                                            type="text"
                                            className="form-control"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder='Enter Name'
                                            required
                                        />

                                    </div>
                                    <div className="form-outline py-2">

                                        <input
                                            type="email"
                                            className="form-control"
                                            value={email}
                                            onChange={handleEmailChange}
                                            placeholder='Enter Emailid'
                                            required
                                        />
                                        {error && <p className="text-danger">{error}</p>}

                                    </div>
                                    <div className="form-outline py-2">

                                        <input
                                            type="text"
                                            className="form-control"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder='Enter Password'
                                            required
                                            pattern="^(?=.*[a-zA-Z]{3})(?=.*\d{3}).{8,}$"
                                            title="Password must have at least 8 characters with 3 alphabets and 3 digits and 1 Uppercase and 1 special character"
                                        />

                                    </div>
                                    <div className="form-outline py-2">

                                        <input
                                            type="text"
                                            className="form-control"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder='Enter Phone'
                                            pattern="[6-9][0-9]{9}"
                                            title="Phone number must start with a digit from 6 to 9 and contain exactly 10 digits."
                                            required
                                        />
                                    </div>
                                    <div className="form-outline py-2">

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder='Enter Address'
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}

                                            required
                                        />
                                    </div>


                                    <div className="mt-3">
                                        <button className="btn btn-primary w-100" type="submit">
                                            Submit
                                        </button>
                                        <Link className="btn btn-danger w-100 p-2 py-2 mt-2" to='/'>Back</Link>
                                    </div>

                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
