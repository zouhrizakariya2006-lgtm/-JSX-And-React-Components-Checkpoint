import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Container } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';
import './index.css';
import profileImg from './profile.png';

const firstName = "Zakariya"; // Provide your name here or leave it empty/null

function App() {
  return (
    <Container className="main-container">
      <Card className="glass-card">
        <div className="product-image-container">
          <Image />
        </div>
        <Card.Body className="p-4">
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="greeting-container">
        {firstName && (
          <img src={profileImg} alt="Profile" className="avatar-img" />
        )}
        <h3 className="greeting-text">
          {firstName ? (
            <>Hello, <span className="name-highlight">{firstName}</span>!</>
          ) : (
            "Hello, there!"
          )}
        </h3>
      </div>
    </Container>
  );
}

export default App;
