import React from 'react'
import { Nav, Navbar } from 'react-bootstrap'
import { Link, Outlet } from 'react-router-dom'
import '../Component/css/admin.css'

export default function AdminDashboard() {
    return (
        <div>
            <Navbar data-bs-theme="dark" bg='dark'>
    
                    <Navbar.Brand to='/' className='fs-4 ms-1'>Digital Menu</Navbar.Brand>
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to='/AdminDashboard/Foodtype' className=' text-white'>  Type </Nav.Link>
                        <Nav.Link as={Link} to='/AdminDashboard/Category' className='text-white'> Category  </Nav.Link>
                        <Nav.Link as={Link} to='/AdminDashboard/AddFood' className='text-white'> Food  </Nav.Link>
                        <Nav.Link as={Link} to='/AdminDashboard/Addchef' className='text-white'> Chef  </Nav.Link>
                        <Nav.Link as={Link} to='/AdminDashboard/AddProducts' className='text-white'>Required Products  </Nav.Link>
                        <Nav.Link as={Link} to='/AdminDashboard/ApproveRequestproduct' className='text-white'>Approve request   </Nav.Link>
                        <Nav.Link as={Link} to='/AdminDashboard/Viewrequestproduct' className='text-white'>View request </Nav.Link>
                        <Nav.Link as={Link} to='/AdminDashboard/FoodStatus' className='text-white'>Food Status </Nav.Link>
                        <Nav.Link as={Link} to='/AdminDashboard/ViewStocks' className='text-white'> Stocks</Nav.Link>
                        <Nav.Link as={Link} to='/AdminDashboard/UpdatePassword' className='text-white'>Update Password </Nav.Link>
                        <Nav.Link as={Link} to='/' className=' text-white me-1'>Logout  </Nav.Link>

                    </Nav>

            </Navbar>
            <Outlet />
        </div>
    )
}
