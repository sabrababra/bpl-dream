import React from 'react';
import remove from '../../../assets/images/Frame.png';

const Selected = ({ selectPlayers,handleDelete,setSelected }) => {
    return (
        <div className='w-11/12 mx-auto '>
            {
                selectPlayers.map(selectPlayer =>

                    <div className='border-1 border-[rgb(19,19,19,10%)] rounded-[16px] flex items-center justify-between p-5 mt-8' >
                        <div className='flex items-center gap-5 '>
                            <div className='w-16 '>
                                <img className='rounded-[16px]' src={selectPlayer.image} alt="" />
                            </div>
                            <div>
                                <h1 className='font-semibold text-[24px]'>{selectPlayer.Name}</h1>
                                <p className='text-[16px] text-[rgb(19,19,19,60%)]'>{selectPlayer.style}</p>
                            </div>
                        </div>
                        <div onClick={()=>handleDelete(selectPlayer.id)}>
                            <img src={remove} alt="" />
                        </div>
                    </div>
                )
            }
            <div className='mt-8'
            onClick={() => setSelected("available")}
            >
                <span className="outline-1 outline-offset-4 outline-black rounded-[8px]">
                <button className='btn  text-[16px] font-bold  bg-[#E7FE29] px-8 py-3 rounded-[8px]'>Add More Player</button>
            </span>
            </div>
        </div>
    );
};

export default Selected;