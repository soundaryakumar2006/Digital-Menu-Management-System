import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link, Outlet } from 'react-router-dom'
import '../Component/css/chef.css'

export default function ChefDashboard() {
  return (
    <div>
      <Navbar data-bs-theme="dark" bg='dark'>
       
          <Navbar.Brand to='/' className='fs-4 ms-5'>Digital Menu</Navbar.Brand>
          
          <Nav className="ms-auto">
            <Nav.Link as={Link} to='/ChefDashboard/Viewitems' className=' text-white'>View Items </Nav.Link>
            <Nav.Link as={Link} to='/ChefDashboard/ViewFoodItems' className=' text-white'> List of Items </Nav.Link>
            <Nav.Link as={Link} to='/ChefDashboard/RequestProducts' className=' text-white'>Request Required Products </Nav.Link>
            <Nav.Link as={Link} to='/ChefDashboard/ViewProduct' className=' text-white'>View Products </Nav.Link>
            <Nav.Link as={Link} to='/ChefDashboard/ViewStocks' className=' text-white'>View Stocks </Nav.Link>
            <Nav.Link as={Link} to='/ChefDashboard/UpdateChefPassword' className=' text-white'>Update Password</Nav.Link>
            <Nav.Link as={Link} to='/ChefDashboard/updateChefprofile' className=' text-white'>Update Profile</Nav.Link>

            <Nav.Link as={Link} to='/' className='me-5 text-white'>Logout  </Nav.Link>

          </Nav>
       
      </Navbar>
      <Outlet />
    </div>
  )
}
