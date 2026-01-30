import React from 'react';
import './Services.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode, faChartBar, faCopy, faMarker, faUserGear, faCoins } from '@fortawesome/free-solid-svg-icons';

export default function Services() {

    // Icons
    const faLaptopCodeIcon = <FontAwesomeIcon icon={faLaptopCode} />
    const faChartBarIcon = <FontAwesomeIcon icon={faChartBar} />
    const faCopyIcon = <FontAwesomeIcon icon={faCopy} />
    const faMarkerIcon = <FontAwesomeIcon icon={faMarker} />
    const faUserGearIcon = <FontAwesomeIcon icon={faUserGear} />
    const faCoinsIcon = <FontAwesomeIcon icon={faCoins} />
    return (
        <>
            <div id="services">
                <div className="container">
                    <div className="title_headling">
                        <h3>What's Services We Are Offering to Our Customers</h3>
                        <p>Our team delivers innovative digital strategies tailored to drive your brand's market growth.</p>
                    </div>
                    <div className="service_wrapper">
                        <div className="service_box">
                            <div className="service_icon blue_icon">{faLaptopCodeIcon}</div>
                            <h4 className="number">01</h4>
                            <div className="service_content">
                                <h5>Cloud Computing</h5>
                                <p>We provide secure cloud storage and scalable infrastructure to help your business manage data efficiently.</p>
                                <a href="/" className="read">Read more</a>
                            </div>
                        </div>
                        <div className="service_box">
                            <div className="service_icon">{faChartBarIcon}</div>
                            <h4 className="number">02</h4>
                            <div className="service_content">
                                <h5>Business Strategy</h5>
                                <p>Our experts develop comprehensive business strategies to help your brand achieve long-term growth and success.</p>
                                <a href="/" className="read">Read more</a>
                            </div>
                        </div>
                        <div className="service_box">
                            <div className="service_icon green_icon">{faCopyIcon}</div>
                            <h4 className="number">03</h4>
                            <div className="service_content">
                                <h5>Reports Analysis</h5>
                                <p>We analyze your business data to provide detailed reports that help you make better decisions.</p>
                                <a href="/" className="read">Read more</a>
                            </div>
                        </div>
                        <div className="service_box">
                            <div className="service_icon">{faMarkerIcon}</div>
                            <h4 className="number">04</h4>
                            <div className="service_content">
                                <h5>Decision Maker</h5>
                                <p>Empowering leaders with the right tools and insights to make confident and highly effective decisions.</p>
                                <a href="/" className="read">Read more</a>
                            </div>
                        </div>
                        <div className="service_box">
                            <div className="service_icon green_icon">{faUserGearIcon}</div>
                            <h4 className="number">05</h4>
                            <div className="service_content">
                                <h5>Customer Oriented</h5>
                                <p>Our services focus on providing exceptional customer experiences that build lasting loyalty and drive business.</p>
                                <a href="/" className="read">Read more</a>
                            </div>
                        </div>
                        <div className="service_box">
                            <div className="service_icon blue_icon">{faCoinsIcon}</div>
                            <h4 className="number">06</h4>
                            <div className="service_content">
                                <h5>Solution Focused</h5>
                                <p>We deliver practical and innovative solutions tailored to solve your most complex and challenging problems.</p>
                                <a href="/" className="read">Read more</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}