import React from 'react';
import avatar from '../../../assets/images/avatar.jpg'
import { PiFlagDuotone } from "react-icons/pi";
const Player = ({ player,handleSelectPlayer }) => {
    const { image, Name, country, role, Rating,style,Price } = player
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <img
                    className='w-11/12 h-5/12 object-cover rounded-3xl'
                    src={image}
                    alt="Shoes" />
            <div className="card-body p-0 mt-5 w-full">

                <div className="avatar flex items-center gap-4 space-y-3">
                    <div className="w-12 rounded-full ">
                        <img src={avatar} />

                    </div>
                    <h2 className="text-[20px] font-semibold">{Name}</h2>
                </div>
                <div className='flex items-center justify-between' >
                    <div className='flex items-center gap-2'>
                        <PiFlagDuotone />
                        <p className='text-[black] opacity-[50%] text-[16px]'>{country}</p>
                    </div>
                    <button className='py-2 px-5 bg-[rgb(19,19,19,5%)] rounded-[8px]'>{role}</button>

                </div>
                <hr className='text-[rgb(19,19,19,10%)]' />
                <div className='flex items-center justify-between w-full mt-3 space-y-1'>
                    <span className='font-bold text-[16px]'>Rating </span>
                    <span className='text-[16px] text-[rgb(19,19,19,70%)]'>{Rating}</span>
                </div>
                <div className='flex items-center justify-between w-full space-y-1'>
                    <span className='font-bold text-[16px]'>
                        Style
                    </span>
                    <span className='text-[16px] text-[rgb(19,19,19,70%)]'>{style}</span>
                </div>
                <div className='flex items-center justify-between w-full space-y-1'>
                    <span className='font-bold text-[16px]'>
                        Price:{Price}
                    </span>
                    <button 
                    onClick={()=>handleSelectPlayer(player)}
                    className='btn text-14px'>Choose Player</button>
                </div>
            </div>
        </div>
    );
};

export default Player;