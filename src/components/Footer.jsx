import {logoL,videoTn} from '../utils/assets';
import {navlists,socialLogo, contact} from '../utils/constants';
import CommonButton from './CommonButton';
import { ArrowUpRightIcon} from '@heroicons/react/24/solid';
import {NavLink, Link} from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import useMeasure from 'react-use-measure';
import {motion} from 'motion/react';
import { ChevronDownIcon } from '@heroicons/react/24/solid'





const Footer = () => {
    const [year, setYear] = useState('');
    useEffect(() => {
        setYear(new Date().getFullYear());
      }, []);
    
  return (
    <div className='min-h-[calc(100vh-3.5rem)] z-[7] relative bg-black text-white-100'>
        <div className='screen-max-width h-full add-padding  flex flex-col'>
            <div className='w-full justify-between flex py-4'>
                <div>
                    <img draggable='false' src={logoL} alt="" />
                </div>
                <div className='flex gap-4 max-[840px]:hidden'>
                    {
                        socialLogo.map((element, index)=>(
                            <img draggable='false' className='h-10' src={element} alt="" key={index}/>
                        ))
                    }
                </div>
                <div className='max-[540px]:hidden'>
                <NavLink draggable='false' to='/contact' className='text-xl max-sm:text-base font-semibold'>
                    <CommonButton lightButton={true} buttonText='Enquire Now' className='rounded-full w-max h-12 max-sm:h-12'>
                        <ArrowUpRightIcon className='text-white stroke-white h-[40%]'/>
                    </CommonButton>
                </NavLink>
                </div>
            </div>
            <div className='w-full flex max-[840px]:flex-col-reverse items-center py-3 gap-5'>
                <div>
                    <p className='text-white text-xl max-[1000px]:text-lg'>
                    We are a leading manufacturer of EOT cranes, electric wire rope hoists, and turnkey projects for induction furnaces.  Our  products are designed to meet the highest quality standards and ensure efficient operation.
                    </p>
                </div>
                <div>
                    <img  draggable='false' className='rounded-lg min-w-[500px] max-[1000px]:min-w-[400px] max-[840px]:max-h-[200px]' src={videoTn} alt="" />
                </div>
            </div>
            <div className='max-[840px]:hidden'>
            <hr className='my-2'/>
            <div className='w-full flex justify-between '>
                <div>
                    <div className='footer-links-header' ><p>Quick Links</p></div>
                    <div className='flex flex-col gap-1'>
                        {
                            navlists.map((item, index)=>(
                                <NavLink className='footer text-white-900' draggable='false' to={item.navPath} key={index}>
                                    <div className='hover:text-white' >{item.navItem}</div>
                                </NavLink>
                            ))
                        }
                    </div>
                </div>
                <div>
                    <Link draggable='false' to={navlists[2].navPath}><div className='footer-links-header'><p>Discover</p></div></Link>
                    <div className='flex flex-col gap-1'>
                        {
                            navlists[2].navlists.map((item, index)=>(
                                <NavLink draggable='false' to={item.navPath} key={index}>
                                    <div className='text-white-900 hover:text-white'>{item.navItem}</div>
                                </NavLink>
                            ))
                        }
                    </div>
                </div>
                <div>
                    <Link draggable='false' to={navlists[1].navPath}><div className='footer-links-header'><p>Products</p></div></Link>
                    <div className='flex flex-col gap-1'>
                        {
                            navlists[1].navlists.map((item, index)=>(
                                <NavLink className='footer text-white-900' draggable='false' to={item.navPath} key={index}>
                                    <div className=' hover:text-white'>{item.navItem}</div>
                                </NavLink>
                            ))
                        }
                    </div>
                </div>
                <div>
                    <Link draggable='false' to='/contact'><div className='footer-links-header mb-1'><p>Contact</p></div></Link>
                    <div>
                        <ContactElement className='text-white-900 hover:text-white' icon={contact['mapLogo']}>
                            {
                                contact['address'].map((element, index)=>(
                                    <div key={index}>{element}</div>
                                ))
                            }
                        </ContactElement>
                        <ContactElement className='text-white-900 hover:text-white' icon={contact['gstLogo']}>
                            <div>{contact['gst']}</div>
                        </ContactElement>
                        <ContactElement icon={contact['emailLogo']}>
                            {
                                contact['email'].map((element, index)=>(
                                    <div className='text-white-900 hover:text-white' key={index}>{element}</div>
                                ))
                            }
                        </ContactElement>
                        <ContactElement className='text-white-900 hover:text-white' icon={contact['mobileLogo']}>
                            <div>{contact['mobile']}</div>
                        </ContactElement>
                    </div>
                </div>
            </div>
            </div>

            <div className='min-[840px]:hidden'>
            <hr className='my-2'/>
            <div className='w-full flex flex-col justify-between '>
                <div>
                    <Expandable heading={'Quick Links'}>
                        <div className='flex flex-col gap-1'>
                            {
                                navlists.map((item, index)=>(
                                    <NavLink draggable='false' to={item.navPath} key={index}>
                                        <div className='text-white-900 hover:text-white' >{item.navItem}</div>
                                    </NavLink>
                                ))
                            }
                        </div>
                    </Expandable>
                    <hr className='my-2'/>
                </div>
                <div>
                    <Expandable heading={'Discover'}>
                        <div className='flex flex-col gap-1'>
                            {
                                navlists[2].navlists.map((item, index)=>(
                                    <NavLink draggable='false' to={item.navPath} key={index}>
                                        <div className='text-white-900 hover:text-white'>{item.navItem}</div>
                                    </NavLink>
                                ))
                            }
                        </div>
                    </Expandable>
                    <hr className='my-2'/>
                </div>
                <div>
                    <Expandable heading={'Products'}>
                        <div className='flex flex-col gap-1'>
                            {
                                navlists[1].navlists.map((item, index)=>(
                                    <NavLink draggable='false' to={item.navPath} key={index}>
                                        <div className='text-white-900 hover:text-white'>{item.navItem}</div>
                                    </NavLink>
                                ))
                            }
                        </div>
                    </Expandable>
                    <hr className='my-2'/>
                </div>
                <div>
                    <Expandable heading={'Contact'}>
                        <div className='flex flex-col gap-1 mt-2'>
                        <ContactElement className='text-white-900 hover:text-white' icon={contact['mapLogo']}>
                            {
                                contact['address'].map((element, index)=>(
                                    <div key={index}>{element}</div>
                                ))
                            }
                        </ContactElement>
                        <ContactElement className='text-white-900 hover:text-white' icon={contact['gstLogo']}>
                            <div>{contact['gst']}</div>
                        </ContactElement>
                        <ContactElement icon={contact['emailLogo']}>
                            {
                                contact['email'].map((element, index)=>(
                                    <div className='text-white-900 hover:text-white' key={index}>{element}</div>
                                ))
                            }
                        </ContactElement>
                        <ContactElement className='text-white-900 hover:text-white' icon={contact['mobileLogo']}>
                            <div>{contact['mobile']}</div>
                        </ContactElement>
                        </div>
                    </Expandable>
                </div>
            </div>
            </div>
            <div>
            <hr className='my-2'/>
                <div className='w-full flex max-[690px]:flex-col justify-between text-white text-sm mb-2'>
                    <p>
                        Copyright © {year} MP Crane. All rights reserved.
                    </p>
                    <p>
                        Developed by : Achal Mehta.
                    </p>
                </div>
            </div>
        </div>
    </div>
  )
}

const ContactElement =({icon, children, className})=>{
    return(
        <div className={`${className} flex gap-5 mb-4`}>
            <img draggable='false' className='h-6 w-6' src={icon} alt="" />
            <div>
                {
                    children
                }
            </div>
        </div>
    )
}

const Expandable =({children, heading})=>{
    const [isExpanded, setIsExpanded] = useState(false);
    let [ref, { height }] = useMeasure();
    return(
        <motion.div  className='overflow-hidden'>
            <div onClick={()=>{setIsExpanded(!isExpanded)}} className='flex items-center justify-between'>
                <span className='footer-links-header'>{heading}</span>
                <motion.span className='h-5' animate={{rotateX: isExpanded ? 180 : 0}} transition={{ease:[0.16,1,0.3,1]}}><ChevronDownIcon className='h-5 stroke-white'/></motion.span>
            </div>
            <motion.div animate={{height}} >
                {isExpanded && (
                    <div ref={ref}>
                        {children}
                    </div>
                )}
            </motion.div>
        </motion.div>
    )
}

export default Footer