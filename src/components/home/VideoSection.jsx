import {videoTn} from '/src/utils/assets';
import CommonButtonTwo from '../CommonButtonTwo';

const VideoSection = () => {
  return (
    <div className='min-height min-h-screen md:h-dvh relative pt-14'>
        <div>
            <h1 className='heading pb-2'>Our company video</h1>
            <h2 className='sub-heading'>Witness the journey from vision to industry-leading solutions</h2>
        </div>
        <div className='py-10'>
            <img draggable='false' src={videoTn} className='h-80 w-full object-cover' alt="" />
        </div>
        <CommonButtonTwo text={'Learn more about our company and  the values we bring to the table'} buttonText={'Learn More'}/>
    </div>
  )
}

export default VideoSection