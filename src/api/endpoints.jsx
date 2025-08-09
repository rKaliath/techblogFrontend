import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8000/api/';


const CATEGORY_URL = `${BASE_URL}`;
const BLOGPOSTS_URL = `${BASE_URL}categories/`;
const BLOGDETAIL_URL = `${BASE_URL}blog_posts/`;

export const get_categories = async () => {
    try
    {
        const response = await axios.get(CATEGORY_URL);
        return response.data;
    }
    catch (error)
    {
        console.error("Fetching notes failed: ", error);
        return [];
    }
};

export const get_blogposts = async (category_id) => {

        if(!category_id) return [];
        try
        {
            const response = await axios.get(`${BLOGPOSTS_URL}${category_id}/`);
            return response.data;
        }
        catch (error)
        {
            console.error("Fetching notes failed: ", error);
            return [];
        }
};

export const get_blog_detail = async (post_id)=> {

    if(!post_id) return null;
    try
    {
        const response = await axios.get(`${BLOGDETAIL_URL}${post_id}/`);
        return response.data;
    }
    catch (error)
    {
        console.error("Fetching notes failed: ", error);
        return null;
    }
}


