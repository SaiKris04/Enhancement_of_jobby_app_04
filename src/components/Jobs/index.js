import {Component} from 'react'

import {BsSearch} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import JobCardData from '../JobCardData'

import Header from '../Header'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    profileDetails: {},
    jobsDetails: [],
    apiStatus: apiStatusConstants.initial,
    employmentTypes: [],
    salaryRangeType: '',
    searchInput: '',
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobsDetails()
  }

  getProfileDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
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
        profileDetails: data.profile_details,
      }
      const {profileDetails} = formatData
      const updatedData = {
        name: profileDetails.name,
        profileImageUrl: profileDetails.profile_image_url,
        shortBio: profileDetails.short_bio,
      }
      this.setState({
        profileDetails: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  getJobsDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {searchInput, employmentTypes, salaryRangeType} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const employmentParams =
      employmentTypes.length > 0 ? employmentTypes.join() : ''
    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentParams}&minimum_package=${salaryRangeType}&search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const {jobs} = data
      const updatedData = jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      this.setState({
        jobsDetails: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailure = () => (
    <div className="retry">
      <button
        type="button"
        className="retry-button"
        onClick={() => this.getProfileDetails()}
      >
        Retry
      </button>
    </div>
  )

  renderProfile = () => {
    const {profileDetails} = this.state
    return (
      <div className="profile-container">
        <img
          src={profileDetails.profileImageUrl}
          alt="profile"
          className="profile-image"
        />
        <h1 className="profile-name">{profileDetails.name}</h1>
        <p className="profile-title">{profileDetails.shortBio}</p>
      </div>
    )
  }

  renderFailureView1 = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-text">
        We cannot seem to find the page you are looking for
      </p>
      <button
        type="button"
        onClick={() => this.getJobsDetails()}
        className="retry-button"
      >
        Retry
      </button>
    </div>
  )

  renderNoJobs = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="failure-image"
      />
      <h1 className="failure-heading">No Jobs Found</h1>
      <p className="failure-text">
        We could not find any jobs. Try other filters.
      </p>
    </div>
  )

  renderJobs = () => {
    const {jobsDetails} = this.state

    if (jobsDetails.length === 0) {
      return this.renderNoJobs()
    }

    return (
      <ul className="jobs-container">
        {jobsDetails.map(eachCard => (
          <JobCardData key={eachCard.id} jobCardDetails={eachCard} />
        ))}
      </ul>
    )
  }

  renderProfileDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderProfile()
      case apiStatusConstants.failure:
        return this.renderFailure()
      case apiStatusConstants.inProgress:
        return this.renderLoading()
      default:
        return null
    }
  }

  renderJobsDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobs()
      case apiStatusConstants.failure:
        return this.renderFailureView1()
      case apiStatusConstants.inProgress:
        return this.renderLoading()
      default:
        return null
    }
  }

  employTypeClick = event => {
    const {employmentTypes} = this.state

    if (employmentTypes.includes(event.target.value) === false) {
      this.setState(
        {employmentTypes: [...employmentTypes, event.target.value]},
        this.getJobsDetails,
      )
    } else {
      const filteredData = employmentTypes.filter(
        eachItem => eachItem !== event.target.value,
      )
      this.setState({employmentTypes: filteredData}, this.getJobsDetails)
    }
  }

  onClickSalary = event => {
    this.setState({salaryRangeType: event.target.value}, this.getJobsDetails)
  }

  onSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onEnter = () => {
    this.getJobsDetails()
  }

  render() {
    const {searchInput} = this.state
    // console.log(employmentTypes.join())
    // console.log(salaryRangeType)
    // console.log(searchInput)

    return (
      <>
        <Header />
        <div className="jobs-section">
          <div className="profile-section">
            <>{this.renderProfileDetails()}</>
            <hr className="hr-line" />
            <h1 className="employment-heading">Types of Employment</h1>
            <ul className="employ-list-container">
              {employmentTypesList.map(eachEmploy => (
                <li className="employ-list" key={eachEmploy.employmentTypeId}>
                  <input
                    type="checkbox"
                    id={eachEmploy.employmentTypeId}
                    className="checkbox-input"
                    onClick={this.employTypeClick}
                    value={eachEmploy.employmentTypeId}
                  />
                  <label
                    htmlFor={eachEmploy.employmentTypeId}
                    className="checkbox-label"
                  >
                    {eachEmploy.label}
                  </label>
                </li>
              ))}
            </ul>
            <hr className="hr-line" />
            <h1 className="employment-heading">Salary Range</h1>
            <ul className="employ-list-container">
              {salaryRangesList.map(eachEmploy => (
                <li className="employ-list" key={eachEmploy.salaryRangeId}>
                  <input
                    type="radio"
                    id={eachEmploy.salaryRangeId}
                    className="checkbox-input"
                    name="salary"
                    onClick={this.onClickSalary}
                    value={eachEmploy.salaryRangeId}
                  />
                  <label
                    htmlFor={eachEmploy.salaryRangeId}
                    className="checkbox-label"
                  >
                    {eachEmploy.label}
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="jobs-search-section">
            <div className="search-container">
              <input
                type="search"
                placeholder="Search"
                onChange={this.onSearchInput}
                value={searchInput}
                className="search-input"
                onKeyDown={e => e.key === 'Enter' && this.onEnter()}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-button"
                onClick={this.onEnter}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            <>{this.renderJobsDetails()}</>
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
