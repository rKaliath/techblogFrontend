
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'

import Category from './components/Category'
import BlogPosts from './components/BlogPosts'
import Blogdetail from './components/Blogdetail'

function App()
{
  return(
      <Router>
        <Routes>
          <Route path="/" element={<Category/>}/>
          <Route path="categories/:category_id" element={<BlogPosts/>}/>
          <Route path="categories/:category_id/blog_posts/:post_id" element={<Blogdetail/>}/>
        </Routes>
      </Router>
  )
}

export default App;