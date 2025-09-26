import React, { useEffect, useState } from 'react';
import Player from '../Player/Player';
import Selected from '../Selected/Selected';
import { toast } from 'react-toastify';

const Players = ({addCredit,setAddCredit}) => {
     const [selected,setSelected]=useState("available");
    const [players, setPlayers] = useState([]);
    const [selectPlayers,setSelectPlayers]=useState([]);
    useEffect(() => {
        fetch("player.json")
            .then(res => res.json())
            .then(data => setPlayers(data))
    }, [])

    const handleSelectPlayer=(data)=>{
        const playerPrice=Number(data.Price.replace("$","").replaceAll(",",""));
        if(playerPrice > addCredit ){
            toast("Insufficient balance");
            return;
        }
        setAddCredit(addCredit-playerPrice)
        const filterData=selectPlayers.find(item=>item.id === data.id)
        if(selectPlayers.length>5){
            toast("Already select 6 players");
            return;
        }
        if(filterData?.id){
            setSelectPlayers([...selectPlayers])
            toast("This Player is already selected")
        }else{
            setSelectPlayers([...selectPlayers,data])
        }

    }

    const handleDelete=(id)=>{
        const updatePlayers=selectPlayers.filter(data=>data.id !== id)
        setSelectPlayers(updatePlayers);
        toast("Deleted")
    }
    return (
        <>
            <div className='flex justify-between items-center mt-10 w-11/12 mx-auto'>
                <div>
                    {
                        selected === "available" ? <h1 className='font-bold text-[28px]'>Available Players</h1> : <h1 className='font-bold text-[28px]'>Selected Players ({selectPlayers.length}/6)</h1>
                    }
                </div>
                <div>
                    <button
                        onClick={() => setSelected("available")}
                        className={`btn ${selected === 'available' ? "bg-[#E7FE29]" : "bg-white text-[rgb(19,19,19,60%)]"} font-bold text-[16px]`}>Available</button>
                    <button onClick={() => setSelected("selected")}
                        className={`btn ${selected === "selected" ? "bg-[#E7FE29]" : "bg-white text-[rgb(19,19,19,60%)]"} text-[16px]`}>Selected({selectPlayers.length})</button>
                </div>

            </div>
            {
                selected === "available" ?
                <div className='mt-15 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-11/12 mx-auto'>
                {
                    players.map(player => <Player
                        key={player.id}
                        player={player}
                        handleSelectPlayer={handleSelectPlayer}
                        addCredit={addCredit}
                    />)
                }
            </div>
            : <Selected 
                selectPlayers={selectPlayers}
                handleDelete={handleDelete}
                setSelected={setSelected}
            />
            }
        </>
    );
};

export default Players;