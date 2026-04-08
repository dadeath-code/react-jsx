import React from 'react'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

const Products = () => {
    return (
        <div>
            <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLBqqyD7E8zhkbJcZBDnPDRYHf18EZoUqi2Q&s" />
                <Card.Body>
                    <Card.Title>Ferrari</Card.Title>
                    <Card.Text>
                       The ferrari is a luxury sports car that is known for its speed, performance, and sleek design. It is one of the most iconic and prestigious car brands in the world, with a rich history of racing and innovation. The ferrari is often associated with wealth, success, and exclusivity, making it a highly sought-after vehicle for car enthusiasts and collectors alike.
                    </Card.Text>
                    <Button variant="primary" className='align-middle'>Order Now</Button>
                </Card.Body>
            </Card>
        </div>
    )
}

export default Products