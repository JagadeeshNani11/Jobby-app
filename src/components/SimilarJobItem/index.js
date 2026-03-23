import {GiRoundStar} from 'react-icons/gi'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import './index.css'

const SimilarJobItem = props => {
  const {jobDetails} = props
  console.log(jobDetails)

  return (
    <li className="similar-job-details-card">
      <div className="similar-job-image-and-role-container">
        <img
          src={jobDetails?.companyLogoUrl}
          alt="similar job company logo"
          className="similar-job-company-logo-img"
        />
        <div className="similar-job-role-and-rating-container">
          <h1 className="similar-job-title">{jobDetails?.title}</h1>
          <div className="similar-job-rating-container">
            <GiRoundStar className="similar-job-star-icon" />
            <p className="similar-job-rating">{jobDetails?.rating}</p>
          </div>
        </div>
      </div>
      <div className="similar-job-description-container">
        <h1 className="similar-job-description-text">Description</h1>
        <p className="similar-job-description">{jobDetails?.jobDescription}</p>
      </div>
      <div className="similar-job-location-and-role-container">
        <div className="similar-job-location-container">
          <MdLocationOn className="similar-job-location-icon" />
          <p className="similar-job-location-text">{jobDetails?.location}</p>
        </div>
        <div className="similar-job-role-container">
          <BsBriefcaseFill className="similar-job-role-icon" />
          <p className="similar-job-role-text">{jobDetails?.employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobItem
