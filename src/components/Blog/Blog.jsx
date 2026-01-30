import React from 'react';
import './Blog.css';
import BlogImage from '../../assets/blog/blog.jpg';

export default function Blog() {
    return (
        <>
            <section id="blog">
                <div className="container">
                    <div className="blog_wrapper">
                        <div className="blog_col">
                            <h3>WE HELP BUSINESSES LAUNCH, GROW AND SUCCEED</h3>
                            <p>Our agency specializes in helping modern businesses achieve long-term success through customized strategies and data-driven insights. We partner with you to navigate complex challenges, optimize your operations, and build a lasting presence in your industry globally.</p>
                            <div className="btn_wrapper">
                                <a className="btn" href="/">Get Started</a>
                            </div>
                        </div>
                        <div className="blog_col">
                            <div className="blog_image">
                                <img src={BlogImage} alt="Blog" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}