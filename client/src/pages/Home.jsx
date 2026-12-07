import {
  Search,
  MapPin,
  ArrowUpRight,
  Briefcase,
  Clock,
  Building2,
  Code2,
  Palette,
  BarChart3,
} from "lucide-react";

const jobs = [
  {
    company: "TechNova",
    role: "Frontend Developer",
    type: "Full-time",
    location: "Remote",
    salary: "₹5–8 LPA",
    icon: Code2,
    color: "blue",
  },
  {
    company: "PixelCraft",
    role: "UI/UX Designer",
    type: "Full-time",
    location: "Bangalore",
    salary: "₹4–7 LPA",
    icon: Palette,
    color: "purple",
  },
  {
    company: "DataSphere",
    role: "Backend Developer",
    type: "Internship",
    location: "Hybrid",
    salary: "₹20–30K/mo",
    icon: BarChart3,
    color: "green",
  },
];

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="status-dot"></span>
            YOUR CAREER STARTS HERE
          </span>

          <h1>
            Find work that
            <br />
            <span>moves you forward.</span>
          </h1>

          <p className="hero-description">
            Discover opportunities, connect with great companies,
            and take the next step in your career.
          </p>

          <div className="search-box">
            <div className="search-field">
              <Search size={20} />
              <input
                type="text"
                placeholder="Job title, keywords or company"
              />
            </div>

            <div className="search-field location-field">
              <MapPin size={20} />
              <input type="text" placeholder="Location" />
            </div>

            <button className="btn btn-primary search-button">
              Search Jobs
            </button>
          </div>

          <div className="popular-searches">
            <span>Popular:</span>
            <a href="#jobs">React Developer</a>
            <a href="#jobs">Frontend Intern</a>
            <a href="#jobs">Remote Jobs</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="floating-card main-card">
            <div className="card-top">
              <span className="company-icon">
                <Briefcase size={23} />
              </span>
              <span className="job-badge">Actively hiring</span>
            </div>

            <h3>Frontend Developer</h3>
            <p>TechNova Technologies</p>

            <div className="card-divider"></div>

            <div className="job-details">
              <span><MapPin size={15} /> Remote</span>
              <span><Clock size={15} /> Full-time</span>
            </div>

            <div className="card-bottom">
              <strong>₹6–9 LPA</strong>
              <span>Sample listing</span>
            </div>
          </div>

          <div className="floating-card notification-card">
            <span className="notification-icon">✓</span>
            <div>
              <strong>Application submitted</strong>
              <p>Your next opportunity awaits.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div>
          <h2>Discover</h2>
          <p>Opportunities across industries</p>
        </div>
        <div>
          <h2>Connect</h2>
          <p>With employers and recruiters</p>
        </div>
        <div>
          <h2>Grow</h2>
          <p>Build your professional future</p>
        </div>
      </section>

      <section className="jobs-section" id="jobs">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE OPPORTUNITIES</span>
            <h2>Featured opportunities</h2>
            <p>Explore sample roles from our demo job listings.</p>
          </div>

          <a href="#jobs" className="view-all">
            View all jobs <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="jobs-grid">
          {jobs.map((job) => {
            const JobIcon = job.icon;

            return (
              <article className="job-card" key={job.role}>
                <div className="job-card-top">
                  <span className={`company-logo ${job.color}`}>
                    <JobIcon size={23} />
                  </span>
                  <button
                    className="icon-button"
                    aria-label={`View ${job.role}`}
                  >
                    <ArrowUpRight size={19} />
                  </button>
                </div>

                <h3>{job.role}</h3>
                <p className="company-name">
                  <Building2 size={15} />
                  {job.company}
                </p>

                <div className="job-tags">
                  <span>{job.type}</span>
                  <span>{job.location}</span>
                </div>

                <div className="job-card-bottom">
                  <strong>{job.salary}</strong>
                  <span>Demo listing</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="cta-section" id="about">
        <div>
          <span className="eyebrow">FOR EMPLOYERS</span>
          <h2>Find the right people for your team.</h2>
          <p>
            Connect with talented candidates and build your
            next great team.
          </p>
        </div>
        <button className="btn btn-primary">
          Start Hiring <ArrowUpRight size={18} />
        </button>
      </section>
    </>
  );
}

export default Home;