import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link, Outlet } from 'react-router-dom'
import '../Component/css/admin.css'

export default function RetailerDashbaord() {
  return (
    <div>
       <Navbar data-bs-theme="dark" bg='dark'>
                <Container>
                    <Navbar.Brand to='/' className='fs-4'>Digital Menu</Navbar.Brand>
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to='/RetailerDashbaord/Approveproducts' className=' text-white'>Approve Products </Nav.Link>
                        <Nav.Link as={Link} to='/RetailerDashbaord/ViewProductsRetails' className=' text-white'>Logs </Nav.Link>
                        <Nav.Link as={Link} to='/RetailerDashbaord/UpdateRetailerPassword' className=' text-white'>Update  Password </Nav.Link>
                        <Nav.Link as={Link} to='/RetailerDashbaord/UpdateRetailerProfile' className=' text-white'>Update  Profile </Nav.Link>
                        
                        <Nav.Link as={Link} to='/' className=' text-white'>Logout  </Nav.Link>

                    </Nav>
                </Container>
            </Navbar>
            <Outlet />
    </div>
  )
}
