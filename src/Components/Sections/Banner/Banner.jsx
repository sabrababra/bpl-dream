import React from 'react';
import banner from '../../../assets/images/banner-main.png'
import bgShadow from '../../../assets/images/bg-shadow.png';


const Banner = ({handleAddCredit}) => {
    return (
        <div
         className="relative text-center mt-10 rounded-lg overflow-hidden py-10 w-11/12 mx-auto "
            style={{
                backgroundColor:"black",
                backgroundImage: `url(${bgShadow})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className='text-center mt-10'>
            <div className='flex mx-auto justify-center'>
                <img src={banner} alt="" />
            </div>
            <h1 className='text-[40px] font-bold mt-2 text-white'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className='font-medium text-[24px] mt-2 mb-5 text-[rgb(255,255,255,70%)]'>Beyond Boundaries Beyond Limits</p>
            <span className="outline-1 outline-offset-4 outline-[#E7FE29] rounded-[8px]">
                <button 
                onClick={handleAddCredit}
                className='btn  text-[16px] font-bold  bg-[#E7FE29] px-8 py-3 rounded-[8px]'>Claim Free Credit</button>
            </span>

        </div>
        </div>
    );
};

export default Banner;