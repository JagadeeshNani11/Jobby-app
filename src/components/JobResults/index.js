import {GiRoundStar} from 'react-icons/gi'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {Link} from 'react-router-dom'
import './index.css'

const JobResults = props => {
  const {jobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    id,
    jobDescription,
    location,
    rating,
    title,
    packagePerAnnum,
  } = jobDetails
  return (
    <Link to={`/jobs/${id}`} className="link-item">
      <li className="job-list-container">
        <div className="logo-and-title-rating-container">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="role-rating-container">
            <h1 className="job-title">{title}</h1>
            <div className="star-and-rating-container">
              <GiRoundStar className="star-icon" />
              <p className="rating">{rating}</p>
            </div>
          </div>
        </div>
        <div className="location-and-role-package-container">
          <div className="location-and-role-container">
            <div className="location-container">
              <MdLocationOn className="location-icon" />
              <p className="location-text">{location}</p>
            </div>
            <div className="job-role-container">
              <BsBriefcaseFill className="job-role-icon" />
              <p className="job-role-text">{employmentType}</p>
            </div>
          </div>
          <div className="package-container">
            <p className="package-text">{packagePerAnnum}</p>
          </div>
        </div>
        <hr className="jobs-horizontal-line" />
        <div className="description-container">
          <h1 className="description-heading">Description</h1>
          <p className="description">{jobDescription}</p>
        </div>
      </li>
    </Link>
  )
}

export default JobResults
