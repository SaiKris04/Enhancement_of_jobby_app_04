import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const JobCardData = props => {
  const {jobCardDetails} = props
  const {id, title, employmentType, companyLogoUrl} = jobCardDetails
  const {rating, location, packagePerAnnum, jobDescription} = jobCardDetails

  return (
    <Link to={`/jobs/${id}`} className="link-text">
      <li className="card-list-container">
        <div className="company-logo-container">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="title-container">
            <h1 className="title">{title}</h1>
            <p className="rating">
              <FaStar className="star-icon" />
              {rating}
            </p>
          </div>
        </div>
        <div className="location-salary-container">
          <div className="location-container">
            <p className="location location-1">
              <MdLocationOn className="location-icon" />
              {location}
            </p>
            <p className="location location-1">
              <BsBriefcaseFill className="location-icon" />
              {employmentType}
            </p>
          </div>
          <p className="salary-package">{packagePerAnnum}</p>
        </div>
        <hr className="horizontal-line" />
        <h1 className="description">Description</h1>
        <p className="location">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobCardData
