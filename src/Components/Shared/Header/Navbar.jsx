import React from 'react';
import logo from '../../../assets/images/logo.png'
import { CiBitcoin } from "react-icons/ci";
import currency from '../../../assets/images/Currency.png'

const Navbar = ({addCredit}) => {
    return (
        <div className="navbar mt-5 w-11/12 mx-auto">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><a>Home</a></li>
                        <li><a>Fixture</a></li>
                        <li><a>Teams</a></li>
                        <li><a>Schedules</a></li>
                        <li><a className="btn">
                            <span className='font-semibold text-[16px]'>{addCredit} Coin</span>
                            <CiBitcoin className='' />
                        </a> </li>
                    </ul>
                </div>
                <a className="btn btn-ghost text-xl">
                    <img src={logo} alt="" />
                </a>
            </div>
            <div className="navbar-end hidden lg:flex">
                <ul className="flex items-center gap-7 text-end px-1">
                    <li><a>Home</a></li>
                    <li><a>Fixture</a></li>
                    <li><a>Teams</a></li>
                    <li><a>Schedules</a></li>
                    <li><a className="btn">
                        <span className='font-semibold text-[16px]'>{addCredit} Coin</span>
                        <img src={currency} alt="" />
                    </a> </li>
                </ul>
            </div>

        </div>
    );
};

export default Navbar;