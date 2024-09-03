import {discover} from '../utils/constants';
import {Link} from "react-router-dom";


const Discover = () => {
  return (
    <>
      <div>
        <ul>
            {discover.map((ele, index)=>(
              <li key={index}>
                <Link to={`/discover#${ele.path}`}>{ele.navItem}</Link>
              </li>
            ))}
        </ul>
      </div>
      <div id="about-us" className="h-svh">About Us</div>
      <div id="services" className="h-svh">Services</div>
      <div id="clients" className="h-svh">Our Clients</div>
      <div id="certifications" className="h-svh">Certifications</div>
      <div id="applications" className="h-svh">Applications</div>
    </>
  )
}

export default Discover