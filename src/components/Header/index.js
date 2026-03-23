import {AiFillHome} from 'react-icons/ai'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <nav className="nav-container">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="website-logo"
        />
      </Link>
      <ul className="nav-list-lg">
        <Link to="/" className="link-class">
          <li className="nav-list-text">Home</li>
        </Link>
        <Link to="/jobs" className="link-class">
          <li className="nav-list-text">Jobs</li>
        </Link>
        <button type="button" className="logout-button" onClick={onClickLogout}>
          Logout
        </button>
      </ul>
      <ul className="nav-list-sm">
        <Link to="/">
          <li type="button" className="button-icon">
            <AiFillHome className="nav-icon" />
          </li>
        </Link>
        <Link to="/jobs">
          <li type="button" className="button-icon">
            <BsBriefcaseFill className="nav-icon" />
          </li>
        </Link>
        <li type="button" className="button-icon" onClick={onClickLogout}>
          <FiLogOut className="nav-icon" />
        </li>
      </ul>
    </nav>
  )
}

export default withRouter(Header)
