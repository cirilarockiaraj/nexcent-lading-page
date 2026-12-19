import "./Header.css"
import logo from '../../assets/Logo.svg'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='header'>
      <img src={logo} alt="logo" />
      <div className="right-menu">
        <ul className='header-menu'>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/features">Features</Link></li>
            <li><Link to="/community">Community</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
        </ul>
        <button>Register Now <i className="fa-solid fa-arrow-right-long"></i></button>
      </div>
    </div>
  )
}

export default Header
