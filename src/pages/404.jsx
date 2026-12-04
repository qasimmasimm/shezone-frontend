import { Link } from "react-router-dom";
import { Container, Button } from "react-bootstrap";

export default function Notfound() {
  return (
    <Container className="d-flex align-items-center justify-content-center min-vh-70">
      <div className="notfound-box d-flex flex-column align-items-center justify-content-center text-center p-4 p-md-5">
        <h1 className="display-1 fw-bold mb-0">
          4<span className="notfound-zero">0</span>4
        </h1>

        <h2 className="h3 fw-semibold mt-3 mb-2">Page Not Found</h2>

        <p className="notfound-text mb-4">
          The page you are looking for cannot be found!{" "}
        </p>
        <Button as={Link} to="/" className="notfound-btn w-100 py-2">
          RETURN TO HOME PAGE
        </Button>
      </div>
    </Container>
  );
}
