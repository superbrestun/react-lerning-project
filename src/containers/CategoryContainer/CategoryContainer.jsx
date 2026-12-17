import { Container, Row, Col, Card } from 'react-bootstrap';
import './CategoryContainer.scss';
import '../../components/CategoryCard/CategoryCard.jsx'
import CategoryCard from "../../components/CategoryCard/CategoryCard.jsx";
import {useEffect, useState} from "react";
import {Bounce, toast} from 'react-toastify';

const CategoryContainer = () => {
    const API_URL = 'https://dummyjson.com/products/categories';
    
    const [categories, setCategories] = useState([]);
    const[loading, setLoading] = useState(true);

    useEffect(() => {

        (async () => {
            try{
                const response = await fetch(API_URL);
                
                if(!response.ok){
                    throw new Error("Failed to fetch categories.");
                }
                
                const data = await response.json();
                setCategories(data);
            }
            catch(error){
                toast(error);
            }
            finally {
                setLoading(false);
            }
        })()
        
    }, []);
    
    if (loading) return (
    <div className="Loading-container">
        <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading ...< /span>
        </div>
        <p>Loading data ...< /p>
    </div>);
    
    
    return (
        <section className="category-section">
            <Container>
                <div className="category-header">
                    <h2>Shop by Category</h2>
                    <p>Explore our popular product categories.</p>
                </div>

                <Row className="category-row g-4">
                    {
                        categories.map((category) => (
                            <CategoryCard 
                                key={category.id}
                                title={category.name}/>
                        ))
                    }
                </Row>
            </Container>
        </section>
    );
};

export default CategoryContainer;