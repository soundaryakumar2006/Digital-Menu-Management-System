import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link, Outlet } from 'react-router-dom'
import '../Component/css/admin.css'

export default function UserDashboard() {
  return (
    <div>
      <Navbar data-bs-theme="dark" bg='dark'>
        <Container>
          <Navbar.Brand to='/' className='fs-4'>Digital Menu</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to='/UserDashboard/ViewFoods' className=' text-white'>View Foods </Nav.Link>
            <Nav.Link as={Link} to='/UserDashboard/Addcart' className=' text-white'> View Cart </Nav.Link>
            <Nav.Link as={Link} to='/UserDashboard/Vieworders' className=' text-white'> View orders </Nav.Link>
            <Nav.Link as={Link} to='/UserDashboard/UpdateUserPassword' className=' text-white'> Update Password</Nav.Link>
            <Nav.Link as={Link} to='/UserDashboard/UpdateUserProfile' className=' text-white'> Update Profile</Nav.Link>

            <Nav.Link as={Link} to='/' className=' text-white'>Logout  </Nav.Link>

          </Nav>
        </Container>
      </Navbar>
      <Outlet />
    </div>
  )
}
