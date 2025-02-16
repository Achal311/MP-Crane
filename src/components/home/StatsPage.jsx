import React from 'react';
import {homeStats,homeCards} from '/src/utils/constants.js';
import CommonButton from '../CommonButton';
import { ArrowUpRightIcon, ArrowDownTrayIcon} from '@heroicons/react/24/solid';
import {statsImage} from '/src/utils/assets';




const StatsPage = () => {
  return (
    <div className='min-height min-h-screen md:h-dvh relative pt-14'>
      <div className='screen-max-width flex items-center'>
        <div className='bg-grey-300 min-height h-[90%] w-full max-xl:m-4 rounded-3xl flex flex-col gap-5 p-5'>
            <div className='w-full flex-grow rounded-3xl flex gap-5 max-md:flex-col max-md:h-[50%]' >
              <div className='relative rounded-3xl  min-h-40 overflow-hidden '>
                <img src={statsImage} className='object-cover h-full w-full' alt="" />
                <p className='text-white absolute bottom-0 text-7xl font-semibold p-4 max-[955px]:text-6xl max-[825px]:text-5xl' >WHO WE ARE</p>
              </div>
              <div className='rounded-3xl max-w-[35%] flex md:flex-col gap-5 max-[1130px]:max-w-[40%] max-md:max-w-full max-md:flex-wrap'>
                {
                    homeCards.map((element, index)=>(
                        <Cards key={index} element={element} />
                    ))
                }
                
              </div>
            </div>
            <div className='w-full rounded-3xl flex justify-center gap-10 max-md:flex-wrap'>
              {
                homeStats.map((element, index)=>(
                  <Stats key={index} element={element}/>
                ))
              }             
            </div>
        </div>
      </div>
    </div>
  )
}

const Cards = ({element})=>{
    return(
      <div className='flex-grow bg-white rounded-3xl p-4 flex flex-col justify-between'>
          <div>
            <h3 className='text-2xl font-semibold max-[900px]:text-xl'>
            {element.heading}
            </h3>
            <p className='text-xl font-medium max-[900px]:text-lg'>{element.content}</p>
          </div>
          <div>
          <CommonButton buttonText={element.button} className='rounded-full w-max h-12 max-[900px]:h-10 max-md:mt-2'>
            {
              element.button === 'DOWNLOAD' ? 
              <ArrowDownTrayIcon className='text-black stroke-black h-[40%]'/> :
              <ArrowUpRightIcon className='text-black stroke-black h-[40%]'/>
            }
            
          </CommonButton>
          </div>
      </div>
    )
  }
  
  const Stats = ({element}) =>{
    return(
      <div className='flex items-center gap-4 min-h-fit' >
        <img src={element.img} alt="" className='h-20 max-[1020px]:h-16' />
        <div>
          <div className='text-3xl font-bold max-[1020px]:text-2xl' >{element.number}{element.numbersuffix}</div>
          <div className='text-lg font-medium max-[1020px]:text-base'>{element.name}</div>
        </div>
      </div>
    )
  }

export default StatsPage