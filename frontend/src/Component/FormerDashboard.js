import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link, Outlet } from 'react-router-dom'
import '../Component/css/admin.css'

export default function FormerDashboard() {
  return (
    <div>
       <Navbar data-bs-theme="dark" bg='dark'>
        <Container>
          <Navbar.Brand to='/' className='fs-5'>Digital Menu</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to='/FormerDashboard/ApproveproductsFormer' className='fs-0 text-white'> Approve Products </Nav.Link>
            <Nav.Link as={Link} to='/FormerDashboard/ViewProductFormer' className='fs-0 text-white'> Logs </Nav.Link>
            <Nav.Link as={Link} to='/FormerDashboard/UpdateFormerPassword' className='fs-0 text-white'> Update Password</Nav.Link>
            <Nav.Link as={Link} to='/FormerDashboard/UpdateFormerProfile' className='fs-0 text-white'> Update Profile</Nav.Link>
            <Nav.Link as={Link} to='/' className='fs-0 text-white'>Logout </Nav.Link>

          </Nav>
        </Container>
      </Navbar>
      <Outlet/>
    </div>
  )
}
