
import {useNavigate} from 'react-router-dom';
import {useParams} from 'react-router-dom';
import {useEffect, useState} from 'react';
import React from 'react';
import {Card, Row, Col} from 'react-bootstrap';
import { get_blogposts } from '../api/endpoints';

type BlogpostsType = {
    id: number;
    image: string;
    title: string;
    content: string;
};

const Category = () => {

    const {category_id} = useParams();

    const [blogposts, setBlogPosts] = useState<BlogpostsType[]>([]);

    const nav = useNavigate();

    useEffect(() => {
        const fetchBlogPosts = async () => {
            const categories = await get_blogposts(category_id);
            setBlogPosts(categories);
        };
        fetchBlogPosts();
    }, [category_id])

    const handleNavigate = (post_id: number) =>{
        nav(`blog_posts/${post_id}`)
    }
    return (
        <div>
            <Row className="g-4">
            {
            blogposts.map(blogpost =>(
            <Card className="card2" key = {blogpost.id} style={{ width: '18rem' }} onClick={() =>handleNavigate(blogpost.id)}>
            <Card.Img variant="top" src={blogpost.image} />
            <Card.Body>
                <Card.Title>{blogpost.title}</Card.Title>
                <Card.Text>
                    {blogpost.content}
                </Card.Text>
            </Card.Body>
            </Card>
            ))}
            </Row>
        </div>
    );
}

export default Category;

