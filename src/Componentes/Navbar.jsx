import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import './Navbar.css' 
function BasicExample() {
  return ( 
    
    <Navbar  expand="lg" variant="dark" className="navbar"/*o expand serve para responsividade, o variant para o react bootstrap saber que 
     o site é escuro, isso faz com que ele mude o texto para uma cor clara facilitando a leitura.*/>
      <Container>
        <Navbar.Brand className="titulo" href="#home">CONHECENDO O ESPAÇO</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="elementos">
          
            <NavDropdown title="Gostou? Conheça mais com a NASA!" id="basic-nav-dropdown">
              <NavDropdown.Item href="https://api.nasa.gov/" target="_blank">API utilizada</NavDropdown.Item>
              <NavDropdown.Item href="https://www.nasa.gov/" target="_blank">
                Site oficial da NASA
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar> 
    
  );
}

export default BasicExample;