import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import './index.css'

const SimilarJobItem = props => {
  const {similarDetails} = props

  return (
    <li className="similar-list-container">
      <div className="role-container">
        <img
          src={similarDetails.companyLogoUrl}
          alt="similar job company logo"
          className="logo-image"
        />
        <div className="role-text-container">
          <h1 className="role-heading">{similarDetails.title}</h1>
          <p className="rating-1">
            <FaStar className="star-icon-1" />
            {similarDetails.rating}
          </p>
        </div>
      </div>
      <h1 className="description-heading-1">Description</h1>
      <p className="description-text-1">{similarDetails.jobDescription}</p>
      <div className="location-container-1">
        <p className="location-text-1">
          <MdLocationOn className="location-icon-1" />
          {similarDetails.location}
        </p>
        <p className="location-text-1">
          <BsBriefcaseFill className="location-icon-1" />
          {similarDetails.employmentType}
        </p>
      </div>
    </li>
  )
}

export default SimilarJobItem
