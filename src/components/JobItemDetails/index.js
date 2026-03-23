import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {GiRoundStar} from 'react-icons/gi'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiExternalLink} from 'react-icons/fi'
import Header from '../Header'
import Skills from '../Skills'
import SimilarJobItem from '../SimilarJobItem'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    similarJobs: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getFormattedData = data => ({
    companyLogoUrl: data.company_logo_url,
    companyWebsiteUrl: data.company_website_url,
    employmentType: data.employment_type,
    id: data.id,
    jobDescription: data.job_description,
    lifeAtCompany: {
      description: data.life_at_company.description,
      imageUrl: data.life_at_company.image_url,
    },
    location: data.location,
    packagePerAnnum: data.package_per_annum,
    rating: data.rating,
    title: data.title,
    skills: data.skills.map(eachSkill => ({
      imageUrl: eachSkill.image_url,
      name: eachSkill.name,
    })),
  })

  getJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      // console.log(data)
      const updatedData = this.getFormattedData(data.job_details)

      const similarJobsData = data.similar_jobs.map(jobData => ({
        companyLogoUrl: jobData.company_logo_url,
        employmentType: jobData.employment_type,
        id: jobData.id,
        jobDescription: jobData.job_description,
        location: jobData.location,
        rating: jobData.rating,
        title: jobData.title,
      }))
      this.setState({
        jobDetails: updatedData,
        similarJobs: similarJobsData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderJobDetails = () => {
    const {jobDetails, similarJobs} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
      title,
      skills,
    } = jobDetails
    console.log(skills)

    return (
      <div className="job-details-container">
        <div className="job-details-card">
          <div className="job-details-image-and-role-container">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="job-details-company-logo-img"
            />
            <div className="job-details-role-and-rating-container">
              <h1 className="job-details-title">{title}</h1>
              <div className="job-details-rating-container">
                <GiRoundStar className="job-details-star-icon" />
                <p className="job-details-rating">{rating}</p>
              </div>
            </div>
          </div>
          <div className="job-details-location-and-type-package-container">
            <div className="job-details-location-and-role-container">
              <div className="job-details-location-container">
                <MdLocationOn className="job-details-location-icon" />
                <p className="job-details-location-text">{location}</p>
              </div>
              <div className="job-details-job-role-container">
                <BsBriefcaseFill className="job-details-job-role-icon" />
                <p className="job-details-job-role-text">{employmentType}</p>
              </div>
            </div>
            <div>
              <p className="job-details-package-text">{packagePerAnnum}</p>
            </div>
          </div>
          <hr className="job-details-horizontal-line" />
          <div className="job-details-description-container">
            <div className="job-details-description-text-and-website-link">
              <h1 className="job-details-description-text">Description</h1>
              <a href={companyWebsiteUrl} className="visit">
                Visit
                <FiExternalLink className="visit-link" />
              </a>
            </div>
            <p className="job-details-description">{jobDescription}</p>
          </div>
          <div className="skills-container">
            <h1 className="skills-heading">Skills</h1>
            <ul className="skills-list-container">
              {skills.map(eachSkill => (
                <Skills skillDetails={eachSkill} key={eachSkill.name} />
              ))}
            </ul>
          </div>
          <div className="life-at-company-container">
            <h1 className="life-at-company-heading">Life at Company</h1>
            <div className="life-at-company-description-and-image">
              <p className="life-at-company-description">
                {lifeAtCompany?.description}
              </p>
              <img
                src={lifeAtCompany?.imageUrl}
                alt="life at company"
                className="life-at-company-img"
              />
            </div>
          </div>
        </div>
        <h1 className="similar-jobs-heading">Similar Jobs</h1>
        <ul className="similar-jobs-container">
          {similarJobs.map(eachJob => (
            <SimilarJobItem jobDetails={eachJob} key={eachJob.id} />
          ))}
        </ul>
      </div>
    )
  }

  onRetryJobs = () => {
    this.getJobDetails()
  }

  renderFailureView = () => (
    <div className="failure-contianer">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We cannot seem to find the page you are looking for.
      </p>
      <div className="failure-button-contianer">
        <button
          type="button"
          className="retry-button"
          onClick={this.onRetryJobs}
        >
          Retry
        </button>
      </div>
    </div>
  )

  renderLoadingView = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="ThreeDots" color="ffffff" height="50" width="50" />
    </div>
  )

  renderJobDetailsPage = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobDetails()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        {this.renderJobDetailsPage()}
      </>
    )
  }
}

export default JobItemDetails
