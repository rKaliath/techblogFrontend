
import {useNavigate} from 'react-router-dom';
import {useEffect, useState} from 'react';
import React from 'react';
import {Card, Row, Col, CardImgOverlay} from 'react-bootstrap';
import { get_categories } from '../api/endpoints';

type CategoryType = {
    id: number;
    image: string;
    title: string;
};
const quotes = [
    "“The only limit to our realization of tomorrow is our doubts of today.” – Franklin D. Roosevelt",
    "“Do what you can, with what you have, where you are.” – Theodore Roosevelt",
    "“Success is not final, failure is not fatal: It is the courage to continue that counts.” – Winston Churchill",
    "“Believe you can and you're halfway there.” – Theodore Roosevelt",
    "“What you get by achieving your goals is not as important as what you become by achieving your goals.” – Zig Ziglar"
  ];

function QuoteModal({ quote, onClose }) {
    return (
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)", display: "flex",
        justifyContent: "center", alignItems: "center",
        zIndex: 1000,
      }}>
        <div style={{
          backgroundColor: "pink", padding: "20px", borderRadius: "8px",
          maxWidth: "4000px", textAlign: "center",
        }}>
          <p>{quote}</p>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

const Category = () => {

    const [categories, setCategories] = useState<CategoryType[]>([]);

    const nav = useNavigate();

    const [showModal, setShowModal] = useState(false);
    const [quote, setQuote] = useState("");

    useEffect(() => {
      // Pick a random quote on mount
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setQuote(quotes[randomIndex]);
      setShowModal(true);
    }, []);

    useEffect(() => {
      setShowModal(true);
    }, []);

    useEffect(() => {
        const fetchBlogPosts = async () => {
            const categories = await get_categories();
            
            setCategories(categories);
        };
        fetchBlogPosts();
    }, [])

    const handleNavigate = (id: number) =>{
        nav(`/categories/${id}`)
    }
    
    return (

        <div>
             {showModal && <QuoteModal quote={quote} onClose={() => setShowModal(false)} />}
            <Row className="g-4">
            {
            
            categories.map(categorie =>(
            <Col key={categorie.id} xs={12} sm={6} md={4} lg={3}>
            <Card bg = "info" border="primary" background-color= "red"
            className="card1"  key = {categorie.id} style={{ width: '18rem' }} onClick={() =>handleNavigate(categorie.id)}>
            <Card.Img variant="top" background-color="red" />
            <CardImgOverlay />
            <Card.Body>
                <Card.Title>{categorie.title}</Card.Title>
            </Card.Body>
            </Card>
            </Col>
            ))}
            </Row>
        </div>
    );
}

export default Category;

