import React from 'react';
import bgShadow from '../../../assets/images/bg-shadow.png'
import buttonBg from '../../../assets/images/Frame 11.png'

const Subscribe = () => {
    return (
        <div className='bg-[#FFFFFF1a] border-1 border-white relative mt-30 rounded-lg w-11/12 mx-auto -mb-[130px] p-5 '>
            <div
            className='flex flex-col gap-5 py-10 w-full h-full bg-white rounded-lg border-[1px] border-[#eee]'
            style={{
                backgroundImage: `url(${bgShadow})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}>
            <h1 className='text-[32px] font-bold text-center'>Subscribe to our Newsletter</h1>
            <p className='text-[20px] font-medium text-[rgb(19,19,19,70%)] text-center' >Get the latest updates and news right in your inbox!</p>

            <div className='flex flex-row justify-center items-center gap-5'>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="placeholder-[rgb(19,19,19,40%)] input" />
                <button
                    className="relative text-center  overflow-hidden btn"
                    style={{
                        backgroundImage: `url(${buttonBg})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >Subscribe</button>
            </div>

        </div>
        </div>
    );
};

export default Subscribe;