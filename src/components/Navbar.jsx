import {logoD} from '../utils/assets'
import {navlists} from '../utils/constants'
import { useState } from "react";
import {NavLink} from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header>
      <nav>
        <NavLink to='/'>
        <img src={logoD} alt="MP crane logo" />
        </NavLink>
        <div>
          <ul>
            {navlists.map((navlist, index) => (
              <li key={index}>
                <NavLink to={navlist.navPath}>{navlist.navItem}</NavLink>
                {isOpen ?
                  <ul>
                    {navlist.navlists?.map((navlist, index)=>(
                      <li key={index}>
                        {navlist.navItem}
                      </li>
                    ))}
                  </ul> : <></>
                }
              </li>
            ))}
          </ul>
          <ul>
            <li>
              <NavLink to='/contact'>Contact</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Navbar