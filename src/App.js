import React from 'react';
import { Container, Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

function App() {
  const firstName = "Islem"; // tu peux mettre "" pour tester le message alternatif

  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
      {/* Card contenant toutes les parties du produit */}
      <Card style={{ width: '18rem', padding: '1rem', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      {/* Message conditionnel */}
      <div className="mt-3 text-center">
        {firstName 
          ? (
              <>
                <h3>Hello, {firstName}!</h3>
                <img src="https://via.placeholder.com/100" alt="Profile" />
              </>
            )
          : <h3>Hello, there!</h3>
        }
      </div>
    </Container>
  );
}

export default App;

