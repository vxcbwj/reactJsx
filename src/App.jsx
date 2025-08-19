import React from "react";
import { Container, Card, Button } from "react-bootstrap";
import Name from "/src/components/name";
import Price from "/src/components/price";
import Description from "/src/components/description";
import Image from "/src/components/image";

const firstName = "Sarah";
function App() {
  const product = {
    name: "Wireless Noise-Canceling Headphones",
    price: 129.99,
    description:
      "Lightweight over-ear headphones with active noise cancelation, 30-hour battery life, and fast USB-C charging.",
    image:
      "https://images.unsplash.com/photo-1518441902112-f026bd7ef2c5?q=80&w=1200&auto=format&fit=crop",
  };

  return (
    <Container className="mt-4">
      <h1 className="mb-4">Featured Product</h1>

      <Card style={{ width: "18rem" }} className="shadow-lg">
        <Image src={product.image} alt={product.name} />
        <Card.Body>
          <Name name={product.name} />
          <Description description={product.description} />
          <Price price={product.price} />
          <Button variant="primary">Add to Cart</Button>
        </Card.Body>
      </Card>

      <p className="mt-3 fs-5">Hello, {firstName ? firstName : "there"}!</p>
      {firstName && (
        <img
          src="https://via.placeholder.com/150"
          alt="Profile"
          className="mt-2 rounded shadow"
        />
      )}
    </Container>
  );
}

export default App;
