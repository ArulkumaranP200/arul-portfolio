import { useState } from 'react'
import './App.css'

const initialPersonalDetails = {
  name: 'Arul Kumaran P',
  title: 'Assistant System Engineer',
  location: 'Chennai / Bangalore, India',
  email: 'aswanth200215@email.com',
  phone: '+91 97917 63711',
  website: '',
  linkedin: 'https://www.linkedin.com/in/arul-kumaran-p-3755ba22a',
  summary:
    'Frontend-focused engineer with hands-on experience building web applications using HTML, CSS, JavaScript, Angular.js, Python, Django and Java Spring Boot. Comfortable working across UI and backend components to deliver functional, user-friendly systems.',
}

const initialExperience = [
  {
    company: 'Tata Consultancy Services',
    role: 'Assistant System Engineer',
    period: 'March 2026 – Present',
    location: 'Bangalore',
    details: [
      'Developed frontend interface for reimbursement web application using HTML, CSS, and Angular.js.',
      'Contributed to backend development using Java and Spring Boot frameworks to ensure application functionality.',
      'Improved user experience and business workflows through responsive UI and backend support.',
    ],
  },
]

const initialEducation = [
  {
    institution: 'SRM University',
    degree: 'Master of Computer Application',
    details: ['CGPA: 8.2', 'June 2023 – April 2025', 'Kattankulathur, Chennai'],
  },
  {
    institution: 'Crescent University',
    degree: 'Bachelor of Computer Application',
    details: ['CGPA: 7.6', 'June 2020 – April 2023', 'Vandalur, Chennai'],
  },
]

const initialSkills = {
  technical:
    'Python (Django, Flask), Java, JavaScript (Angular.js, React.js), HTML/CSS, SQL (PostgreSQL, MySQL)',
  tools: 'Visual Studio Code, MySQL Server',
  soft: 'Leadership, Teamwork, Communication, Versatile, Management',
}

const initialProjects = [
  {
    id: 1,
    title: 'Web Based Movie Recommendation System',
    description:
      'Built a movie recommendation platform that analyzes user preferences and metadata such as genre, actor, and director using matrix vectorization. Real-time IMDb scraping keeps recommendations current.',
    tech: 'HTML, CSS, Python (Flask), MySQL, Pandas, NumPy',
    link: '',
    imageUrl: '',
  },
  {
    id: 2,
    title: 'Optimization of Thermodynamic Metrics for Heat Exchangers',
    description:
      'Developed a web-based tool to compare brine types and maximize heat transfer in brine-to-fluid heat exchangers using Decision Tree regression and system condition analysis.',
    tech: 'HTML, CSS, JavaScript, Python (Django, Scikit-learn), MySQL, Pandas, NumPy',
    link: '',
    imageUrl: '',
  },
  {
    id: 3,
    title: 'New Life Matrimony',
    description:
      'Developing a secure matchmaking platform with Google login, email verification, personalized suggestions, and admin controls for user and content management.',
    tech: 'HTML, CSS, JavaScript, React.js, Python (Django), PostgreSQL',
    link: 'https://nlm-2026.vercel.app/',
    imageUrl: '',
  },
]

const defaultCredentials = {
  username: 'arul',
  password: 'Arul@2026',
  secretQuestion: 'What is your favorite color?',
  secretAnswer: 'blue',
}

function App() {
  const [personal, setPersonal] = useState(initialPersonalDetails)
  const [projects, setProjects] = useState(initialProjects)
  const [credentials, setCredentials] = useState(defaultCredentials)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [authStage, setAuthStage] = useState('home')
  const [authForm, setAuthForm] = useState({ username: '', password: '', answer: '', newPassword: '' })
  const [authError, setAuthError] = useState('')

  const personalInputsDisabled = personal.name.trim().length === 0

  const handlePersonalChange = (field, value) => {
    setPersonal((current) => ({ ...current, [field]: value }))
  }

  const updateProject = (id, field, value) => {
    setProjects((current) =>
      current.map((project) =>
        project.id === id ? { ...project, [field]: value } : project,
      ),
    )
  }

  const handleProjectImageFile = (projectId, file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      updateProject(projectId, 'imageUrl', reader.result)
    }
    reader.readAsDataURL(file)
  }

  const addProject = () => {
    setProjects((current) => [
      ...current,
      {
        id: Date.now(),
        title: 'New project title',
        description: 'Describe the project here.',
        tech: 'Tech stack',
        link: '',
        imageUrl: '',
      },
    ])
  }

  const removeProject = (projectId) => {
    setProjects((current) => current.filter((project) => project.id !== projectId))
  }

  const handleAuthChange = (field, value) => {
    setAuthForm((current) => ({ ...current, [field]: value }))
  }

  const handleLogin = () => {
    setAuthError('')
    if (
      authForm.username === credentials.username &&
      authForm.password === credentials.password
    ) {
      setIsLoggedIn(true)
      setAuthStage('portfolio')
      setAuthForm({ username: '', password: '', answer: '', newPassword: '' })
      return
    }
    setAuthError('Invalid username or password. Please try again.')
  }

  const handlePasswordReset = () => {
    setAuthError('')
    if (authForm.username !== credentials.username) {
      setAuthError('Username does not match our records.')
      return
    }
    if (authForm.answer.trim().toLowerCase() !== credentials.secretAnswer.toLowerCase()) {
      setAuthError('Secret answer is incorrect.')
      return
    }
    if (!authForm.newPassword || authForm.newPassword.length < 6) {
      setAuthError('Enter a new password with at least 6 characters.')
      return
    }
    setCredentials((current) => ({ ...current, password: authForm.newPassword }))
    setAuthError('Password reset successful. Please login with your new password.')
    setAuthStage('login')
    setAuthForm({ username: '', password: '', answer: '', newPassword: '' })
  }

  const renderHomePage = () => (
    <div className="portfolio-shell">
      <header className="portfolio-header">
        <div className="top-row">
          <div className="profile-summary">
            <div className="profile-photo-row">
              <img className="profile-photo" src="/profile.jpeg" alt={personal.name} />
              <div>
                <span className="section-label">Portfolio</span>
                <h1>{personal.name}</h1>
                <p className="role">{personal.title}</p>
              </div>
            </div>
          </div>
          <button className="primary-button home-login-button" type="button" onClick={() => setAuthStage('login')}>
            Login
          </button>
        </div>

        <section className="personal-details-section">
          <div className="detail-card">
            <h2>Personal details</h2>
            <div className="contact-list">
              <p><strong>Location:</strong> {personal.location}</p>
              <p><strong>Email:</strong> {personal.email}</p>
              <p><strong>Phone:</strong> {personal.phone}</p>
              {personal.website && (
                <p><strong>Website:</strong> {personal.website}</p>
              )}
              {personal.linkedin && (
                <p>
                  <strong>LinkedIn:</strong>{' '}
                  <a href={personal.linkedin} target="_blank" rel="noreferrer">
                    {personal.linkedin}
                  </a>
                </p>
              )}
              <p>
                <strong>Resume:</strong>{' '}
                <a href="/Arul-Resume-26.pdf" target="_blank" rel="noreferrer">
                  View Resume (PDF)
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>About me</h2>
          <p>{personal.summary}</p>
        </section>

        <section className="detail-section home-preview-section">
          <div className="detail-column">
            <h2>Experience</h2>
            {initialExperience.map((experience) => (
              <div className="detail-card" key={experience.company}>
                <div className="detail-card-header">
                  <div>
                    <h3>{experience.company}</h3>
                    <p className="role">{experience.role}</p>
                  </div>
                  <div className="meta-text">
                    <p>{experience.period}</p>
                    <p>{experience.location}</p>
                  </div>
                </div>
                <ul>
                  {experience.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="detail-column">
            <h2>Education</h2>
            <div className="timeline">
              {initialEducation.map((education) => (
                <div className="t-item" key={education.institution}>
                  <h3>{education.institution}</h3>
                  <p className="role">{education.degree}</p>
                  <ul>
                    {education.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {renderProjectsSection()}
      </header>
    </div>
  )

  const renderLoginPage = () => (
    <div className="login-shell">
      <div className="login-card">
        <div className="login-header">
          <span className="section-label">Secure Access</span>
          <h1>{authStage === 'login' ? 'Member Login' : 'Reset Password'}</h1>
          <p>
            {authStage === 'login'
              ? 'Sign in to edit project images and profile details.'
              : 'Answer the secret question to reset your password.'}
          </p>
        </div>

        {authStage === 'login' ? (
          <>
            <label>
              Username
              <input
                className="auth-input"
                type="text"
                value={authForm.username}
                onChange={(event) => handleAuthChange('username', event.target.value)}
              />
            </label>
            <label>
              Password
              <input
                className="auth-input"
                type="password"
                value={authForm.password}
                onChange={(event) => handleAuthChange('password', event.target.value)}
              />
            </label>
            {authError && <p className="auth-error">{authError}</p>}
            <div className="auth-actions">
              <button className="primary-button" type="button" onClick={handleLogin}>
                Login
              </button>
              <button className="link-button" type="button" onClick={() => {
                setAuthError('')
                setAuthStage('reset')
              }}>
                Forgot password?
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="secret-question">{credentials.secretQuestion}</div>
            <label>
              Username
              <input
                className="auth-input"
                type="text"
                value={authForm.username}
                onChange={(event) => handleAuthChange('username', event.target.value)}
              />
            </label>
            <label>
              Secret answer
              <input
                className="auth-input"
                type="text"
                value={authForm.answer}
                onChange={(event) => handleAuthChange('answer', event.target.value)}
              />
            </label>
            <label>
              New password
              <input
                className="auth-input"
                type="password"
                value={authForm.newPassword}
                onChange={(event) => handleAuthChange('newPassword', event.target.value)}
              />
            </label>
            {authError && <p className="auth-error">{authError}</p>}
            <div className="auth-actions">
              <button className="primary-button" type="button" onClick={handlePasswordReset}>
                Reset password
              </button>
              <button className="link-button" type="button" onClick={() => {
                setAuthError('')
                setAuthStage('login')
              }}>
                Back to login
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )

  const renderProjectsSection = () => (
    <section className="projects-section">
      <div className="section-title-row">
        <div>
          <h2>Projects</h2>
          <p>All projects from the resume are displayed here.</p>
        </div>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-preview">
              {project.imageUrl ? (
                <img src={project.imageUrl} alt={`Image for ${project.title}`} />
              ) : (
                <div className="project-placeholder">
                  <span>Project image preview</span>
                </div>
              )}
            </div>

            <div className="project-fields">
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div>
                <strong>Tech stack</strong>
                <p>{project.tech}</p>
              </div>
              {project.link && (
                <div className="project-actions">
                  <a href={project.link} target="_blank" rel="noreferrer" className="link-button">
                    Visit project
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )

  const renderPortfolioPage = () => (
    <div className="portfolio-shell">
      <header className="portfolio-header">
        <div className="top-row">
          <div className="profile-summary">
            <div className="profile-photo-row">
              <img className="profile-photo" src="/profile.jpeg" alt={personal.name} />
              <div>
                <span className="section-label">Portfolio</span>
                <h1>{personal.name}</h1>
                <p className="role">{personal.title}</p>
                <p className="meta">{personal.location}</p>
              </div>
            </div>
            <div className="contact-list">
              <p>{personal.email}</p>
              <p>{personal.phone}</p>
              {personal.website && <p>{personal.website}</p>}
              {personal.linkedin && (
                <p>
                  <a href={personal.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </p>
              )}
              <p>
                <a href="/Arul-Resume-26.pdf" target="_blank" rel="noreferrer">
                  View Resume (PDF)
                </a>
              </p>
            </div>
          </div>
          <button className="logout-button" type="button" onClick={() => {
            setIsLoggedIn(false)
            setAuthStage('home')
          }}>
            Logout
          </button>
        </div>
      </header>

      <section className="about-section">
        <h2>About me</h2>
        <p>{personal.summary}</p>
      </section>

      <section className="detail-section">
        <div className="detail-column">
          <h2>Experience</h2>
          {initialExperience.map((experience) => (
            <div className="detail-card" key={experience.company}>
              <div className="detail-card-header">
                <div>
                  <h3>{experience.company}</h3>
                  <p className="role">{experience.role}</p>
                </div>
                <div className="meta-text">
                  <p>{experience.period}</p>
                  <p>{experience.location}</p>
                </div>
              </div>
              <ul>
                {experience.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="detail-column">
          <h2>Education & Skills</h2>
          <div className="timeline">
            {initialEducation.map((education) => (
              <div className="t-item" key={education.institution}>
                <h3>{education.institution}</h3>
                <p className="role">{education.degree}</p>
                <ul>
                  {education.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="detail-card">
            <h3>Skills</h3>
            <p>
              <strong>Languages & Frameworks:</strong> {initialSkills.technical}
            </p>
            <p>
              <strong>Tools:</strong> {initialSkills.tools}
            </p>
            <p>
              <strong>Soft skills:</strong> {initialSkills.soft}
            </p>
          </div>
        </div>
      </section>

      {renderProjectsSection()}

      <section className="personal-editor-section">
        <div className="personal-editor">
          <h2>Edit profile</h2>
          {personalInputsDisabled && (
            <p className="field-lock-hint">Enter a name first to unlock the rest of the profile fields.</p>
          )}
          <div className="form-grid">
            <label>
              Name
              <input
                type="text"
                value={personal.name}
                onChange={(event) => handlePersonalChange('name', event.target.value)}
              />
            </label>
            <label>
              Title
              <input
                type="text"
                value={personal.title}
                disabled={personalInputsDisabled}
                onChange={(event) => handlePersonalChange('title', event.target.value)}
              />
            </label>
            <label>
              Location
              <input
                type="text"
                value={personal.location}
                disabled={personalInputsDisabled}
                onChange={(event) => handlePersonalChange('location', event.target.value)}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={personal.email}
                disabled={personalInputsDisabled}
                onChange={(event) => handlePersonalChange('email', event.target.value)}
              />
            </label>
            <label>
              Phone
              <input
                type="tel"
                value={personal.phone}
                disabled={personalInputsDisabled}
                onChange={(event) => handlePersonalChange('phone', event.target.value)}
              />
            </label>
            <label>
              Website
              <input
                type="text"
                value={personal.website}
                disabled={personalInputsDisabled}
                onChange={(event) => handlePersonalChange('website', event.target.value)}
                placeholder="Optional"
              />
            </label>
            <label>
              LinkedIn
              <input
                type="text"
                value={personal.linkedin}
                disabled={personalInputsDisabled}
                onChange={(event) => handlePersonalChange('linkedin', event.target.value)}
                placeholder="Optional"
              />
            </label>
          </div>
          <label className="full-width">
            Summary
            <textarea
              rows="4"
              value={personal.summary}
              disabled={personalInputsDisabled}
              onChange={(event) => handlePersonalChange('summary', event.target.value)}
            />
          </label>
        </div>
      </section>
    </div>
  )

  if (isLoggedIn) {
    return renderPortfolioPage()
  }

  return authStage === 'login' || authStage === 'reset' ? renderLoginPage() : renderHomePage()
}

export default App
