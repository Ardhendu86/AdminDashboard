import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { MdOutlineMenuOpen } from "react-icons/md";
import Button from '@mui/material/Button';
import SearchBox from '../SearchBox';
import { MdOutlineLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";
import { MdOutlineShoppingCart } from "react-icons/md";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaRegBell } from "react-icons/fa";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';
import { FaShieldAlt } from "react-icons/fa";
import Divider from '@mui/material/Divider';
import { MyContext } from '../../App';

import { MdMenu } from "react-icons/md";


export default function Header() {

  const [anchorEl, setAnchorEl] = useState(null);
  const [notification, setNotification] = useState(false);
  const open = Boolean(anchorEl);
  const opennotification = Boolean(notification);


const context = useContext(MyContext);


  /* My Account */
  const handleOpenMyAccountDrop = (event) => {
    setAnchorEl(event.currentTarget);
  }

  const handleCloseMyAccountDrop = () => {
    setAnchorEl(null);
  };


  /* Notification */
  const handleOpenNotification = (event) => {
    //alert('okkkk');
    setNotification(event.currentTarget);
  }

  const handleCloseNotificationDrop = () => {
    setNotification(null);
  };

  return (
    <header className='d-flex align-items-center'>
      <div className='container-fluid w-100'>
        <div className='row d-flex align-items-center w-100'>
          {/* Loog */}
          <div className='col-sm-2 part1'>
            <Link to="" className='d-flex align-items-center logo'>
              <img src='' />
              <span className='ml-2'>Logo</span>
            </Link>
          </div>

          <div className='col-sm-3 d-flex align-items-center part2 pl-4'>
            <Button className="rounded-circle mr-3" onClick={()=>context.setisTogglesidebar(!context.isTogglesidebar)}>
            
            {
              context.isTogglesidebar===false ? <MdOutlineMenuOpen /> : <MdMenu />
            }
            </Button>
            <SearchBox />
          </div>

          <div className='col-sm-7 d-flex align-items-center justify-content-end part3'>
            <Button className="rounded-circle mr-3"><MdOutlineLightMode /></Button>
            <Button className="rounded-circle mr-3"><MdOutlineShoppingCart /></Button>

            <Button className="rounded-circle mr-3"><MdOutlineMailOutline /></Button>
            <Button className="rounded-circle mr-3" onClick={handleOpenNotification}><FaRegBell /></Button>

            <div className='myAccWrapper'>
              <Button className='myacc d-flex align-items-center' onClick={handleOpenMyAccountDrop}>
                <div className='userImg'>
                  <span className='rounded-circle'>
                    <img src='https://mironcoder-hotash.netlify.app/images/avatar/01.webp' />
                  </span>
                </div>

                <div className='userInfo'>
                  <h4>Sourav Bag</h4>
                  <p className='mb-0'>sourav@gmail.com </p>
                </div>
              </Button>

              {/* Notification */}
              <Menu
                anchorEl={notification}
                id="notification dropdown_list"
                open={opennotification}
                onClose={handleCloseNotificationDrop}
                onClick={handleCloseNotificationDrop}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >
               <div className='head pl-3 pb-0 notification-header'>
                  <h6 className='ml-2'>Notification (12)</h6>
                </div>
                <Divider className='mb-3' />

                <div className='scroll'>
                  <MenuItem onClick={handleCloseNotificationDrop}>
                    <div className='d-flex'>
                      <div>
                        <div className='userImg'>
                          <span className='rounded-circle'>
                            <img src='https://mironcoder-hotash.netlify.app/images/avatar/01.webp' />
                          </span>
                        </div>
                      </div>

                      <div className='dropdowninfo'>
                        <h4>
                          <span>
                            <b>Subhajit </b> add to his favorite list
                            <b>Leather belt steve madden </b>
                          </span>
                        </h4>
                        <p className='text-sky mb-0'>few seconds ago</p>
                      </div>

                    </div>
                  </MenuItem>

                  <MenuItem onClick={handleCloseNotificationDrop}>
                    <div className='d-flex'>
                      <div>
                        <div className='userImg'>
                          <span className='rounded-circle'>
                            <img src='https://mironcoder-hotash.netlify.app/images/avatar/01.webp' />
                          </span>
                        </div>
                      </div>

                      <div className='dropdowninfo'>
                        <h4>
                          <span>
                            <b>Subhajit </b> add to his favorite list
                            <b>Leather belt steve madden </b>
                          </span>
                        </h4>
                        <p className='text-sky mb-0'>few seconds ago</p>
                      </div>

                    </div>
                  </MenuItem>

                  <MenuItem onClick={handleCloseNotificationDrop}>
                    <div className='d-flex'>
                      <div>
                        <div className='userImg'>
                          <span className='rounded-circle'>
                            <img src='https://mironcoder-hotash.netlify.app/images/avatar/01.webp' />
                          </span>
                        </div>
                      </div>

                      <div className='dropdowninfo'>
                        <h4>
                          <span>
                            <b>Subhajit </b> add to his favorite list
                            <b>Leather belt steve madden </b>
                          </span>
                        </h4>
                        <p className='text-sky mb-0'>few seconds ago</p>
                      </div>

                    </div>
                  </MenuItem>

                  <MenuItem onClick={handleCloseNotificationDrop}>
                    <div className='d-flex'>
                      <div>
                        <div className='userImg'>
                          <span className='rounded-circle'>
                            <img src='https://mironcoder-hotash.netlify.app/images/avatar/01.webp' />
                          </span>
                        </div>
                      </div>

                      <div className='dropdowninfo'>
                        <h4>
                          <span>
                            <b>Subhajit </b> add to his favorite list
                            <b>Leather belt steve madden </b>
                          </span>
                        </h4>
                        <p className='text-sky mb-0'>few seconds ago</p>
                      </div>

                    </div>
                  </MenuItem>

                  <MenuItem onClick={handleCloseNotificationDrop}>
                    <div className='d-flex'>
                      <div>
                        <div className='userImg'>
                          <span className='rounded-circle'>
                            <img src='https://mironcoder-hotash.netlify.app/images/avatar/01.webp' />
                          </span>
                        </div>
                      </div>

                      <div className='dropdowninfo'>
                        <h4>
                          <span>
                            <b>Subhajit </b> add to his favorite list
                            <b>Leather belt steve madden </b>
                          </span>
                        </h4>
                        <p className='text-sky mb-0'>few seconds ago</p>
                      </div>

                    </div>
                  </MenuItem>

                  <MenuItem onClick={handleCloseNotificationDrop}>
                    <div className='d-flex dropdown_list'>
                      <div>
                        <div className='userImg'>
                          <span className='rounded-circle'>
                            <img src='https://mironcoder-hotash.netlify.app/images/avatar/01.webp' />
                          </span>
                        </div>
                      </div>

                      <div className='dropdowninfo'>
                        <h4>
                          <span>
                            <b>Subhajit </b> add to his favorite list
                            <b>Leather belt steve madden </b>
                          </span>
                        </h4>
                        <p className='text-sky mb-0'>few seconds ago</p>
                      </div>

                    </div>
                  </MenuItem>
                </div> 

                <div className='pl-3 pr-3 w-100 pt-2 pb-1 notification-footer'>
                  <Button className='btn-blue w-100'>view all notification</Button>
                </div>

              </Menu>


              {/*Account profile */}
              <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={open}
                onClose={handleCloseMyAccountDrop}
                onClick={handleCloseMyAccountDrop}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >

                <MenuItem onClick={handleCloseMyAccountDrop}>
                  <ListItemIcon>
                    <PersonAdd fontSize="small" />
                  </ListItemIcon>
                  My Account
                </MenuItem>
                <MenuItem onClick={handleCloseMyAccountDrop}>
                  <ListItemIcon>
                    <FaShieldAlt />
                  </ListItemIcon>
                  Reset Password
                </MenuItem>
                <MenuItem onClick={handleCloseMyAccountDrop}>
                  <ListItemIcon>
                    <Logout fontSize="small" />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
            </div>

          </div>

        </div>
      </div>

    </header>
  )
}
