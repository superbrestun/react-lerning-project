import './CategoryCard.scss';
import { Card, Col } from 'react-bootstrap';

const CategoryCard = (props) => {
    return (
        <Col xs={6} md={4} lg={3}>
            <Card className="category-card">
                <Card.Img
                    variant="top"
                    src={props.imgSrc ?? '/assets/images/default-category.png'}
                    alt={props.imgAlt}
                />
                <Card.Body>
                    <Card.Title>{props.title}</Card.Title>
                    <Card.Text>
                        {props.description}
                    </Card.Text>
                    <a href={props.href} className="category-link">
                        Explore category →
                    </a>
                </Card.Body>
            </Card>
        </Col>
    );
};

export default CategoryCard;