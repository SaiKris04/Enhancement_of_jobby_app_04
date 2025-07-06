import Header from '../Header'

import './index.css'

const Home = props => {
  const findJobsClick = () => {
    const {history} = props
    history.replace('/jobs')
  }

  return (
    <>
      <Header />
      <div className="home-section">
        <div className="home-container">
          <h1 className="home-heading">Find The Job That Fits Yours Life</h1>
          <p className="home-description">
            Millions of people are searching for jobs, salary information,
            company reviews. Find the job that fits your abilities and
            potential.
          </p>
          <button type="button" onClick={findJobsClick} className="jobs-button">
            Find Jobs
          </button>
        </div>
      </div>
    </>
  )
}

export default Home
