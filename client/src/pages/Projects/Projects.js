import './Projects.css'

const projects = () => {
  return (
    <>
    <div className="project" id="projects">
      <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">top rescent projects</h2>
      <hr />
      <p className="pb-3 text-center textup">👉 Here Are My Rescent Projects With Live deployed link and the gitHub source code </p>
      <div className="row" id="ads">
        <div className="col-md-6">
          <div className="card rounded">
            <div className="card-image">
              <span className="card-notify-badge">
                Full Stack
              </span>
              <img src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?cs=srgb&dl=pexels-victorfreitas-841130.jpg&fm=jpg" alt="project 1" className="img-fluid"/>
            </div>
            <div className="card-image-overly m-auto mt-3">
              <span className="card-detail-badge">Node</span>
              <span className="card-detail-badge">Express</span>
              <span className="card-detail-badge">React</span>
              <span className="card-detail-badge">MongoDB</span>
            </div>
            <div className="card-body text-center">
              <div className="ad-title m-auto">
                <h5 className="text-uppercase hi-baby">
                  Fitness Tracker WebApp
                </h5>
              </div>
              <a className="ad-btn" href="https://fitness-tracker-webapp-project.onrender.com">View</a>
              <a className="ad-btn" href="https://github.com/chaitanyakulkarni21-cloud/Fitness-Tracker-WebApp">Source Code</a>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card rounded">
            <div className="card-image">
              <span className="card-notify-badge">
                Full Stack
              </span>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeg_77x1L1yyCmyAh8wWtTNkG5o6MFCHnS8w&s" alt="project 2"  className="img-fluid" />
            </div>
            <div className="card-image-overly m-auto mt-3">
              <span className="card-detail-badge">Node</span>
              <span className="card-detail-badge">Express</span>
              <span className="card-detail-badge">React</span>
              <span className="card-detail-badge">MongoDB</span>
            </div>
            <div className="card-body text-center">
              <div className="ad-title m-auto">
                <h5 className="text-uppercase hi-baby">BloodBank WebApp</h5>
              </div>
              <a className="ad-btn" href="https://blood-bank-webapp-6p4m.onrender.com">View</a>
              <a className="ad-btn" href="https://github.com/chaitanyakulkarni21-cloud/Blood-Bank-Webapp">source code</a>
            </div>
          </div>
        </div>
        

      </div>
    </div>
    
    </>
  )
}

export default projects


