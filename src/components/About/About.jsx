import React from 'react';
import './About.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBusinessTime, faChartPie, faTruckFast, faUserClock, faHouseLaptop, faPhone } from '@fortawesome/free-solid-svg-icons';
import AboutImage from '../../assets/about/about_img.jpg';

export default function About() {
    // Icons
    const faBusinessIcon = <FontAwesomeIcon icon={faBusinessTime} />
    const faChartPieIcon = <FontAwesomeIcon icon={faChartPie} />
    const faTruckFastIcon = <FontAwesomeIcon icon={faTruckFast} />
    const faUserClockIcon = <FontAwesomeIcon icon={faUserClock} />
    const faHouseLaptopIcon = <FontAwesomeIcon icon={faHouseLaptop} />
    const faPhoneIcon = <FontAwesomeIcon icon={faPhone} />

    return (
        <>
            <section id="about">
                <div class="container">
                    <div className="title_headling">
                        <h3>We Provides Shortage Remarkable Ideas!</h3>
                        <p>Our team provides innovative strategies to help your brand achieve great success.</p>
                    </div>
                    <div className="about_box_wrapper">
                        <div className="about_box">
                            <div className="about_icon">
                                {faBusinessIcon}
                            </div>
                            <div className="about_content">
                                <h5>Development</h5>
                                <p>We build advanced digital solutions tailored to your unique needs to help your business grow and thrive.</p>
                            </div>
                        </div>
                        <div className="about_box">
                            <div className="about_icon green_icon">
                                {faChartPieIcon}
                            </div>
                            <div className="about_content">
                                <h5>Integration</h5>
                                <p>Our experts integrate seamless systems into your workflow to improve efficiency and drive better business results.</p>
                            </div>
                        </div>
                        <div className="about_box">
                            <div className="about_icon blue_icon">
                                {faTruckFastIcon}
                            </div>
                            <div className="about_content">
                                <h5>Branding</h5>
                                <p>We create impactful brand identities that connect with your customers and build a strong market presence globally.</p>
                            </div>
                        </div>
                    </div>

                    <div className="about_box_details">
                        <div className="about_col">
                            <div className="about_image">
                                <img src={AboutImage} alt="about" className="about_main" />
                            </div>
                            <div className="img_info__box">
                                <h6 className="img_info__title">GET A PRICE QUOTE TODAY!</h6>
                                <p>Contact our expert team today to receive <br /> a personalized and competitive price quote.</p>
                                <a href="/">{faPhoneIcon} <span>1-800-654-3210</span></a>
                            </div>
                        </div>
                        <div className="about_col more_space">
                            <h3>We have business skills that will increase your earnings</h3>
                            <p>Our team provides professional expertise and strategic guidance to help you optimize operations and maximize your profits in today's competitive market.</p>

                            <div className="grid_info">
                                <div className="icon">{faUserClockIcon}</div>
                                <div className="detail">
                                    <h4>Start your own business in minutes</h4>
                                    <p>Launch your brand quickly with our streamlined setup process and expert guidance.</p>
                                </div>
                            </div>
                            <div className="grid_info">
                                <div className="icon green_icon">{faHouseLaptopIcon}</div>
                                <div className="detail">
                                    <h4>Open a business account online</h4>
                                    <p>Easily manage your company finances by opening a professional business account online today.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}