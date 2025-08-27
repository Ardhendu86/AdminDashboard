import React, { useContext, useState } from 'react'
import Button from '@mui/material/Button';
import { RxDashboard } from "react-icons/rx";
import { FaAngleRight } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { AiOutlineLogout } from "react-icons/ai";
import { MyContext } from '../../App';



export default function Sidebar() {

    const [isToggleSubmenu, setIsToggleSubmenu] = useState(false);
    const [activeTab, setActiveTab] = useState(null);

   const context= useContext(MyContext);

    const isOpenSubmenu = (index) => {
        if (activeTab === index) {
            // if same tab clicked → just toggle open/close
            setIsToggleSubmenu(!isToggleSubmenu);
        } else {
            // if new tab clicked → open it
            setActiveTab(index);
            setIsToggleSubmenu(true);
        }
    };



    return (
        <div className='sidebar'>
            <ul>
                <li>
                    <Link to="/">
                        <Button className={`w-100 ${activeTab === 0 ? 'active' : ''}`} onClick={() => isOpenSubmenu(0)}>
                            <span className='icon'><RxDashboard /></span>
                            Dashboard
                            <span className='arrow'><FaAngleRight /></span>
                        </Button>
                    </Link>
                </li>

                <li>
                    <Button className={`w-100 ${activeTab === 1 ? 'active' : ''}`} onClick={() => isOpenSubmenu(1)}>
                        <span className='icon'><RxDashboard /></span>
                        Product
                        <span className='arrow'><FaAngleRight /></span>
                    </Button>
                    <div className={`submenuWrapper ${activeTab === 1 && isToggleSubmenu === true ? 'colapse' : 'colapsed'}`}>
                        <ul className='submenu'>
                            <li><Link to="/">Product List</Link></li>
                            <li><Link to="/">Product View</Link></li>
                            <li><Link to="/">Product Upload</Link></li>
                        </ul>
                    </div>
                </li>


                <li>
                    <Link to="/">
                        <Button className={`w-100 ${activeTab === 2 ? 'active' : ''}`} onClick={() => isOpenSubmenu(2)}>
                            <span className='icon'><RxDashboard /></span>
                            Product
                            <span className='arrow'><FaAngleRight /></span>
                        </Button>
                    </Link>
                </li>

                <li>
                    <Link to="/">
                        <Button className={`w-100 ${activeTab === 3 ? 'active' : ''}`} onClick={() => isOpenSubmenu(3)}>
                            <span className='icon'><RxDashboard /></span>
                            Product
                            <span className='arrow'><FaAngleRight /></span>
                        </Button>
                    </Link>
                </li>

                <li>
                    <Link to="/">
                        <Button className={`w-100 ${activeTab === 4 ? 'active' : ''}`} onClick={() => isOpenSubmenu(4)}>
                            <span className='icon'><RxDashboard /></span>
                            Product
                            <span className='arrow'><FaAngleRight /></span>
                        </Button>
                    </Link>
                </li>


            </ul>

            <br />
            <div className='logoutWrapper'>
                <div className='logoutBox'>
                    
                    <Button variant="contained"> <AiOutlineLogout /> Logout</Button>
                </div>
            </div>

        </div>
    )
}
