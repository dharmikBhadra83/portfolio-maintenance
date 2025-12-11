import './Maintenance.css'

function Maintenance() {
  return (
    <div className="maintenance-container">
      <div className="maintenance-content">
        <div className="maintenance-icon">
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.3" />
            <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.2" />
            <path
              d="M50 20 L50 30 M50 70 L50 80 M20 50 L30 50 M70 50 L80 50"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M35 35 L42 42 M58 42 L65 35 M35 65 L42 58 M58 58 L65 65"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.8" />
            <circle cx="50" cy="50" r="4" fill="currentColor" />
          </svg>
        </div>
        
        <h1 className="maintenance-title">We'll be back soon!</h1>
        
        <p className="maintenance-description">
          We're currently performing some maintenance to improve your experience.
          <br />
          We'll be back up and running in no time.
        </p>
        
        <div className="maintenance-status">
          <div className="status-dot"></div>
          <span>Maintenance in progress</span>
        </div>
      </div>
      
      <div className="maintenance-footer">
        <p>Thank you for your patience</p>
      </div>
    </div>
  )
}

export default Maintenance

