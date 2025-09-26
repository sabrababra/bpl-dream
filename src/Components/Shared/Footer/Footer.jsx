import React from 'react';
import footerLogo from '../../../assets/images/logo-footer.png'
import buttonBg from '../../../assets/images/Frame 11.png'

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-[#06091A]  pb-10  pt-40">
            <aside className='px-10'>
                <img src={footerLogo} alt="" />
            </aside>
            <div className='grid lg:grid-cols-3  md:grid-cols-2 sm:grid-cols-1 items-center justify-center gap-5 px-10'>
                <div className='space-y-3'>
                    <h1 className="font-semibold text-[18px} text-white">About us</h1>
                    <p className='text-[16px] text-[rgb(255,255,255,60%)]'>We are a passionate team dedicated to providing the best services to our customers.</p>
                </div>
                <div className='space-y-3'>
                    <h1 className="font-semibold text-[18px} text-white">Quick Links</h1>
                    <ul className='text-[16px] text-[rgb(255,255,255,60%)] list-disc text-start space-y-2'>
                        <li>Home</li>
                        <li>Services</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </div>
                <div className='space-y-3'>
                    <h1 className="font-semibold text-[18px} text-white">Subscribe</h1>
                    <p className='text-[16px] text-[rgb(255,255,255,60%)]'>Subscribe to our newsletter for the latest updates.</p>
                    <div className="join">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="placeholder-[rgb(19,19,19,40%)] input join-item" />
                        <button
                        className="relative text-center  overflow-hidden btn  join-item "
                                    style={{
                                        backgroundImage: `url(${buttonBg})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                    }}
                    >Subscribe</button>
                    </div>

                </div>
            </div>
            <hr className='text-[rgb(255,255,255,15%)] w-full' />
            <p className='text-[rgb(255,255,255,60%)] text-[16px]' >@2024 Your Company All Rights Reserved.</p>
        </footer>
    );
};

export default Footer;