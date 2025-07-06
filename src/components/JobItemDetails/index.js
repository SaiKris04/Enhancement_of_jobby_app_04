import {Component} from 'react'

import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiExternalLink} from 'react-icons/fi'

import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import SimilarJobItem from '../SimilarJobItem'
import Header from '../Header'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    oneJobDetails: {},
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getOneJobDetails()
  }

  getOneJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const url = `https://apis.ccbp.in/jobs/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const formatData = {
        jobDetails: data.job_details,
        lifeAtCompany: data.job_details.life_at_company,
        similarJobs: data.similar_jobs,
      }
      const {jobDetails, similarJobs, lifeAtCompany} = formatData
      const formattedData1 = {
        companyLogoUrl: jobDetails.company_logo_url,
        companyWebsiteUrl: jobDetails.company_website_url,
        employmentType: jobDetails.employment_type,
        id: jobDetails.id,
        jobDescription: jobDetails.job_description,
        skills: jobDetails.skills.map(eachItem => ({
          imageUrl: eachItem.image_url,
          name: eachItem.name,
        })),
        location: jobDetails.location,
        packagePerAnnum: jobDetails.package_per_annum,
        rating: jobDetails.rating,
        title: jobDetails.title,
      }
      const formattedData2 = similarJobs.map(eachItem => ({
        companyLogoUrl: eachItem.company_logo_url,
        employmentType: eachItem.employment_type,
        id: eachItem.id,
        jobDescription: eachItem.job_description,
        location: eachItem.location,
        rating: eachItem.rating,
        title: eachItem.title,
      }))

      const formattedData3 = {
        description: lifeAtCompany.description,
        imageUrl: lifeAtCompany.image_url,
      }

      const updatedData = {
        jobDetails: formattedData1,
        lifeAtCompany: formattedData3,
        similarJobs: formattedData2,
      }

      this.setState({
        oneJobDetails: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderOneJobDetails = () => {
    const {oneJobDetails} = this.state
    const {jobDetails, lifeAtCompany, similarJobs} = oneJobDetails
    console.log(similarJobs)
    console.log(jobDetails)
    console.log(lifeAtCompany)

    return (
      <div className="job-item-details-section">
        <div className="job-item-container">
          <div className="logo-container">
            <img
              src={jobDetails.companyLogoUrl}
              alt="job details company logo"
              className="company-logo-image"
            />
            <div className="title-container">
              <h1 className="title">{jobDetails.title}</h1>
              <p className="rating">
                <FaStar className="star-icon" />
                {jobDetails.rating}
              </p>
            </div>
          </div>
          <div className="salary-range-container">
            <div className="location-container">
              <p className="location-text">
                <MdLocationOn className="location-icon" />
                {jobDetails.location}
              </p>
              <p className="location-text">
                <BsBriefcaseFill className="location-icon" />
                {jobDetails.employmentType}
              </p>
            </div>
            <p className="salary-text">{jobDetails.packagePerAnnum}</p>
          </div>
          <hr className="horizontal" />
          <div className="description-heading-container">
            <h1 className="description-heading">Description</h1>
            <a
              href={jobDetails.companyWebsiteUrl}
              className="visit-link-text"
              target="_blank"
              rel="noreferrer"
            >
              <button type="button" className="visit-button">
                Visit
              </button>
              <FiExternalLink className="link-icon" />
            </a>
          </div>
          <p className="description-text">{jobDetails.jobDescription}</p>
          <h1 className="skills-heading">Skills</h1>
          <ul className="skills-list-container">
            {jobDetails.skills.map(eachItem => (
              <li className="skills-container" key={eachItem.name}>
                <img
                  src={eachItem.imageUrl}
                  alt={eachItem.name}
                  className="skills-image"
                />
                <p className="skills-text">{eachItem.name}</p>
              </li>
            ))}
          </ul>
          <h1 className="life-heading">Life at Company</h1>
          <div className="life-at-company-container">
            <p className="life-text">{lifeAtCompany.description}</p>
            <img
              src={lifeAtCompany.imageUrl}
              alt="life at company"
              className="life-image"
            />
          </div>
        </div>
        <div className="similar-jobs-section">
          <h1 className="similar-jobs-heading">Similar Jobs</h1>
          <ul className="similar-cards-list">
            {similarJobs.map(eachItem => (
              <SimilarJobItem key={eachItem.id} similarDetails={eachItem} />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  renderFailureView = () => (
    <div className="failure-container-1">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image-1"
      />
      <h1 className="failure-heading-1">Oops! Something Went Wrong</h1>
      <p className="failure-text-1">
        We cannot seem to find the page you are looking for
      </p>
      <button
        type="button"
        onClick={() => this.getOneJobDetails()}
        className="retry-button"
      >
        Retry
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div className="loader-container-1" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobItemDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderOneJobDetails()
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
        <>{this.renderJobItemDetails()}</>
      </>
    )
  }
}

export default JobItemDetails
