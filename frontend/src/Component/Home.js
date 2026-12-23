import React from 'react'
import { Carousel, Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import bg from '../Images/bg1.jpeg';
import bg1 from '../Images/bg2.jpg';
import bg2 from '../Images/bg3.jpg';
import bg3 from '../Images/bg4.jpg';
import s1 from '../Images/dosa.jpg';
import s2 from '../Images/idli.jpg';
import s3 from '../Images/biryani.jpg';
import s4 from '../Images/s4.jpg';
import s5 from '../Images/s5.jpeg';
import s6 from '../Images/s6.jpeg';
import '../Component/css/Homecss.css'

export default function Home() {
  return (
    <div>

      <Navbar data-bs-theme="dark" bg='dark' className='custom-navbar'>
        <Container>
          <Navbar.Brand to='/' className='fs-4'>Digital Menu</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to='/Registration' className='fs-0 text-white'> Registration </Nav.Link>
            <Nav.Link as={Link} to='/login' className='fs-0 text-white'>Login </Nav.Link>

          </Nav>
        </Container>
      </Navbar>

      <div>
        <marquee class="animated-text">Digital Dining Redefined – Fast, Fresh, Flawless!</marquee>
      </div>


      <div>
        <Carousel fade>

          <Carousel.Item>

            <img src={bg} width="100%" height="550" alt="Background Image 1" />
          </Carousel.Item>

          <Carousel.Item>

            <img src={bg1} width="100%" height="550" alt="Background Image 2" />
          </Carousel.Item>

          <Carousel.Item>

            <img src={bg2} width="100%" height="550" alt="Background Image 3" />
          </Carousel.Item>

          <Carousel.Item>

            <img src={bg3} width="100%" height="550" alt="Background Image 4" />
          </Carousel.Item>

        </Carousel>
      </div>


      <div>
        <div className="container py-2">
          <h2 className='col-sm-12 py-3 header text-center'>Your Order, Just a Tap Away!</h2>

          <Carousel indicators={false}>
            <Carousel.Item>
              <div className="row">
                <div className="col-4">
                  <img src={s1} className="img-fluid img-fixed shadow homeimage" style={{ height: "200px", objectFit: "cover" }} alt="Image 1" />
                </div>
                <div className="col-4">
                  <img src={s2} className="img-fluid img-fixed shadow homeimage" style={{ height: "200px", objectFit: "cover" }} alt="Image 2" />
                </div>
                <div className="col-4">
                  <img src={s3} className="img-fluid img-fixed shadow homeimage" style={{ height: "200px", objectFit: "cover" }} alt="Image 3" />
                </div>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="row">
                <div className="col-4">
                  <img src={s4} className="img-fluid img-fixed shadow homeimage" style={{ height: "200px", objectFit: "cover" }} alt="Image 4" />
                </div>
                <div className="col-4">
                  <img src={s5} className="img-fluid img-fixed shadow homeimage" style={{ height: "200px", objectFit: "cover" }} alt="Image 5" />
                </div>
                <div className="col-4">
                  <img src={s6} className="img-fluid img-fixed shadow homeimage" style={{ height: "200px", objectFit: "cover" }} alt="Image 6" />
                </div>
              </div>
            </Carousel.Item>
          </Carousel>
        </div>
      </div>

    </div>
  )
}
