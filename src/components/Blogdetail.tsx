
import {useParams} from 'react-router-dom';
import {useEffect, useState} from 'react';
import React from 'react';
import Card from 'react-bootstrap/Card';
import { get_blog_detail } from '../api/endpoints';

type BlogDetailType = {
    id: number;
    title: string;
    pdf: string;

};
const BlogDetail = () =>
{
    const {post_id} = useParams();
    const [blogDetail, setBlogDetail] = useState<BlogDetailType>();

    useEffect(() => {
        const fetchBlogDetail = async () => {
            if ( !post_id) return;
            const result = await get_blog_detail(post_id);
            console.log('API Result:', result);
            setBlogDetail(result);

        };
        fetchBlogDetail();
    }, [post_id]);

    return (
        <div>
            {blogDetail ? (
                <div key={blogDetail.id}>
                    <h3 className="move-text">{blogDetail.title}</h3>
                    {blogDetail.pdf ? (
                        <a className="move-text"
                            href={`http://127.0.0.1:8000/${blogDetail.pdf}`} 
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                         {blogDetail.title} PDF
                        </a>
                    ) : (
                        <p>No PDF available.</p>
                    )}
                </div>
            ) : (
                <p>Loading or not found.</p>
            )}
        </div>
    );
};

export default BlogDetail;