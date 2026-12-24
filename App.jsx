
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState('home')
  const [registration, setRegistration] = useState({
  name: '',
  rollNumber: '',
  email: '',
  password: '',
  branch: '',
  cgpa: '',
  skills: ''
})

  const [registeredStudents, setRegisteredStudents] = useState(() => {
  try {
    const savedStudents = localStorage.getItem('registeredStudents')
    return savedStudents ? JSON.parse(savedStudents) : []
  } catch (error) {
    return []
  }
})
  const [loginData, setLoginData] = useState({
  email: '',
  password: ''
})
const [studentSearch, setStudentSearch] = useState('')
const [loggedInStudent, setLoggedInStudent] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [cgpaFilter, setCgpaFilter] = useState('0')
  const [profile, setProfile] = useState(() => {
  try {
    const savedProfile = localStorage.getItem('studentProfile')
    return savedProfile ? JSON.parse(savedProfile) : {
      name: '',
      rollNumber: '',
      branch: '',
      cgpa: '',
      skills: ''
    }
  } catch (error) {
    return {
      name: '',
      rollNumber: '',
      branch: '',
      cgpa: '',
      skills: ''
    }
  }
})
  
const [applications, setApplications] = useState(() => {
  try {
    const savedApplications = localStorage.getItem('placementApplications')
    if (savedApplications) {
      return JSON.parse(savedApplications)
    }
  } catch (error) {
    console.error('Error loading applications:', error)
  }

  return []
})
useEffect(() => {
  localStorage.setItem(
    'placementApplications',
    JSON.stringify(applications)
  )
}, [applications])
  const [newJob, setNewJob] = useState({
  company: '',
  role: '',
  eligibility: '',
  skills: ''
})
  const [jobs, setJobs] = useState(() => {
  try {
    const savedJobs = localStorage.getItem('placementJobs')
    if (savedJobs) {
      return JSON.parse(savedJobs)
    }
  } catch (error) {
    console.error('Error loading jobs:', error)
  }

  return [
    {
      company: 'TCS',
      role: 'Software Developer',
      eligibility: 'CGPA 7.0 or above',
      skills: 'Python, Java, SQL'
    },
    {
      company: 'Infosys',
      role: 'System Engineer',
      eligibility: 'CGPA 6.5 or above',
      skills: 'Python, DBMS, Communication'
    },
    {
      company: 'Wipro',
      role: 'Software Engineer',
      eligibility: 'CGPA 6.0 or above',
      skills: 'C, Python, Problem Solving'
    }
  ]
})
const eligibleJobsCount = jobs.filter((job) => {
  const studentCgpa = Number(loggedInStudent?.cgpa || 0)

  const minimumCgpa = Number(
    String(job.eligibility).match(/[\d.]+/)?.[0] || 0
  )

  const studentSkills = (loggedInStudent?.skills || '')
    .toLowerCase()
    .split(',')
    .map(skill => skill.trim())

  const requiredSkills = (job.skills || '')
    .toLowerCase()
    .split(',')
    .map(skill => skill.trim())
    .filter(skill => skill !== '')

  const skillsEligible = requiredSkills.every(skill =>
    studentSkills.includes(skill)
  )

  return studentCgpa >= minimumCgpa && skillsEligible
}).length
const updateLoggedInStudent = (field, value) => {
  if (!loggedInStudent) return

  const updatedStudent = {
    ...loggedInStudent,
    [field]: value
  }

  setLoggedInStudent(updatedStudent)

  setRegisteredStudents((current) =>
    current.map((student) =>
      student.email === loggedInStudent.email
        ? updatedStudent
        : student
    )
  )
}
useEffect(() => {
  localStorage.setItem('placementJobs', JSON.stringify(jobs))
}, [jobs])

useEffect(() => {
  localStorage.setItem(
    'studentProfile',
    JSON.stringify(profile)
  )
}, [profile])
useEffect(() => {
  localStorage.setItem(
    'registeredStudents',
    JSON.stringify(registeredStudents)
  )
}, [registeredStudents])
  return (
    <div className="App">

      {page === 'home' && (
        <>
          <h1 className="main-title">
  Smart College Placement Management System
</h1>


          <p className="home-subtitle">
  Your Gateway to Career Opportunities
</p>
<button className="home-button" onClick={() => setPage('student')}>
  Student Login
</button>

<button className="home-button" onClick={() => setPage('admin')}>
  Admin Login
</button>

<button className="home-button" onClick={() => setPage('recruiter')}>
  Recruiter Login
</button>
          
        </>
      )}

    

  
{page === 'student' && (
  <div className="login-box">
    <h1>Student Login</h1>

    <input
      type="email"
      placeholder="Enter Student Email"
      value={loginData.email}
      onChange={(e) =>
        setLoginData({ ...loginData, email: e.target.value })
      }
    />

    <input
      type="password"
      placeholder="Enter Password"
      value={loginData.password}
      onChange={(e) =>
        setLoginData({ ...loginData, password: e.target.value })
      }
    />

    
<button onClick={() => {
  if (
    loginData.email !== '' &&
    loginData.password !== '' &&
    registeredStudents.some((student) =>
      student.email === loginData.email &&
      student.password === loginData.password
    )
  )
  
   {
    setLoggedInStudent(
  registeredStudents.find((student) =>
    student.email === loginData.email
  )
)
    alert('Login successful!')
    setPage('dashboard')
  } else {
    alert('Invalid email or password. Please register first.')
  }
}}>
  Login
</button>
<button onClick={() => setPage('register')}>
  New Student? Register Here
</button>

<button onClick={() => setPage('home')}>
  Back
</button>
  </div>
)}



      
{page === 'register' && (
  <div className="login-box">
    <h1>Student Registration</h1>

    <input
      type="text"
      placeholder="Enter Your Name"
      value={registration.name}
      onChange={(e) => setRegistration({ ...registration, name: e.target.value })}
    />

    <input
      type="text"
      placeholder="Enter Roll Number"
      value={registration.rollNumber}
      onChange={(e) => setRegistration({ ...registration, rollNumber: e.target.value })}
    />

    <input
      type="email"
      placeholder="Enter Email"
      value={registration.email}
      onChange={(e) => setRegistration({ ...registration, email: e.target.value })}
    />

    <input
      type="password"
      placeholder="Create Password"
      value={registration.password}
      onChange={(e) => setRegistration({ ...registration, password: e.target.value })}
    />

    <input
      type="text"
      placeholder="Enter Branch / Course"
      value={registration.branch}
      onChange={(e) => setRegistration({ ...registration, branch: e.target.value })}
    />

    <input
      type="number"
      step="0.01"
      placeholder="Enter CGPA"
      value={registration.cgpa}
      onChange={(e) => setRegistration({ ...registration, cgpa: e.target.value })}
    />

    <input
      type="text"
      placeholder="Enter Technical Skills"
      value={registration.skills}
      onChange={(e) => setRegistration({ ...registration, skills: e.target.value })}
    />

    <button onClick={() => {
      if (!registration.name || !registration.rollNumber || !registration.email || !registration.password || !registration.branch || !registration.cgpa || !registration.skills) {
        alert('Please fill all the fields')
        return
      }

      setRegisteredStudents((current) => [
        ...current,
        { ...registration }
      ])

      console.log('Registered Student:', registration)

      setProfile({
        ...profile,
        name: registration.name,
        rollNumber: registration.rollNumber,
        branch: registration.branch,
        cgpa: registration.cgpa,
        skills: registration.skills
      })

      alert('Registration successful! Please login.')
      setPage('student')
    }}>
      Register
    </button>

    <button onClick={() => setPage('student')}>
      Back to Login
    </button>
  </div>
)}

      {page === 'dashboard' && (
        <div className="dashboard">
          <h1>Student Dashboard</h1>
          <p>Total Available Jobs: {jobs.length}</p>
          <p>Shortlisted Applications
            : {
  applications.filter((job) => job.status === 'Shortlisted').length
}</p>
<p>Rejected Applications: {
  applications.filter((job) => job.status === 'Rejected').length
}</p>
<p>Total Applications: {applications.length}</p>

<p>
  Placement Readiness Score: {
    Math.round(
      (Number(loggedInStudent?.cgpa || 0) / 10) * 40 +
      (eligibleJobsCount / (jobs.length || 1)) * 60
    )
  } / 100
</p>
 
  

          
          <p>Welcome, {loggedInStudent ? loggedInStudent.name : 'Student'}!</p>

          <div className="dashboard-cards">
            <div className="dash-card">
              <h3>My Profile</h3>
              <button onClick={() => setPage('profile')}>Open Profile</button>
            </div>

            <div className="dash-card">
              <h3>Available Jobs</h3>
              <button onClick={() => setPage('jobs')}>View Jobs</button>
            </div>

            <div className="dash-card">
              <h3>My Applications</h3>
              <button onClick={() => setPage('applications')}>
                View Applications
              </button>
            </div>

            <div className="dash-card">
              <h3>Placement Status</h3>
              <p>Check your placement progress</p>
              <button onClick={() => setPage('placement')}>
                View Status
              </button>
            </div>
          </div>

          <button
  onClick={() => {
    setLoggedInStudent(null)
    setLoginData({ email: '', password: '' })
    setPage('home')
  }}
>
  Logout
</button>
        </div>
      )}

     {page === 'profile' && ( 
        <div className="profile-box">
          <h1>Student Profile</h1>
          
<input
  type="text"
  placeholder="Full Name"
  value={loggedInStudent?.name || ''}
  onChange={(e) =>
    updateLoggedInStudent('name', e.target.value)
  }
/>

<input
  type="text"
  placeholder="Roll Number"
  value={loggedInStudent?.rollNumber || ''}
  onChange={(e) =>
    updateLoggedInStudent('rollNumber', e.target.value)
  }
/>

<input
  type="text"
  placeholder="Branch"
  value={loggedInStudent?.branch || ''}
  onChange={(e) =>
    updateLoggedInStudent('branch', e.target.value)
  }
/>

<input
  type="number"
  step="0.01"
  placeholder="CGPA"
  value={loggedInStudent?.cgpa || ''}
  onChange={(e) =>
    updateLoggedInStudent('cgpa', e.target.value)
  }
/>

<input
  type="text"
  placeholder="Technical Skills"
  value={loggedInStudent?.skills || ''}
  onChange={(e) =>
    updateLoggedInStudent('skills', e.target.value)
  }
/>

          <label>Upload Resume (PDF):</label>
          <input type="file" accept=".pdf" />
          <button onClick={() => alert('Profile saved! (Demo)')}>
            Save Profile
          </button>
          <button onClick={() => setPage('dashboard')}>Back to Dashboard</button>
        </div>
      )}

      {page === 'jobs' && (
        <div className="jobs-container">
          <h1>Available Jobs</h1>
          <p>Total Available Jobs: {jobs.length}</p>
          <input
           type="text"
           placeholder="Search by company, role or skills"
           value={searchTerm}
           onChange={(e) => setSearchTerm(e.target.value)}
/>
<div>
  <label>Filter by Minimum CGPA: </label>

  <select
    value={cgpaFilter}
    onChange={(e) => setCgpaFilter(e.target.value)}
  >
    <option value="0">All Jobs</option>
    <option value="6">6.0 and above</option>
    <option value="6.5">6.5 and above</option>
    <option value="7">7.0 and above</option>
    <option value="8">8.0 and above</option>
  </select>
</div>

          {jobs
  .filter((job) => {
    const search = searchTerm.toLowerCase().trim()
  
    return (
      job.company.toLowerCase().includes(search) ||
      job.role.toLowerCase().includes(search) ||
      job.skills.toLowerCase().includes(search)
    )
  })
  .map((job) => {
            const applied = applications.some(
  (item) =>
    item.company === job.company &&
    item.studentEmail === loggedInStudent?.email
)

            const studentCgpa = Number(loggedInStudent?.cgpa || 0)
const minimumCgpa = Number(job.eligibility || 0)
const studentSkills = (loggedInStudent?.skills || '')
  .toLowerCase()
  .split(',')
  .map(skill => skill.trim())

const requiredSkills = (job.skills || '')
  .toLowerCase()
  .split(',')
  .map(skill => skill.trim())
  .filter(skill => skill !== '')

const skillsEligible = requiredSkills.every(skill =>
  studentSkills.includes(skill)
)
const missingSkills = requiredSkills.filter(
  skill => !studentSkills.includes(skill)
)
const eligible = studentCgpa >= minimumCgpa && skillsEligible

            return (
              <div className="job-card" key={job.company}>
                <h2>{job.company}</h2>
                <h3>{job.role}</h3>
                <p>Eligibility: {job.eligibility}</p>
                <p>Required Skills: {job.skills}</p>
                <p>
  Missing Skills: {missingSkills.length > 0
    ? missingSkills.join(', ')
    : 'None'}
</p>
{missingSkills.length > 0 && (
  <div>
    <h4>Recommended Skills to Learn:</h4>
    {missingSkills.map((skill, index) => (
      <p key={index}>Learn {skill}</p>
    ))}
  </div>
)}
                <p>
  Skills Status: {skillsEligible ? 'All Skills Matched' : 'Missing Required Skills'}
</p>
                <p>
  Eligibility Status: {eligible ? 'Eligible' : 'Not Eligible'}
</p>
<p>Your CGPA: {studentCgpa.toFixed(2)}</p>
<p>Required CGPA: {minimumCgpa.toFixed(2)}</p>

                <button
                  disabled={applied || !eligible}
                  onClick={() =>
  setApplications((current) => [
    ...current,
    { ...job, studentEmail: loggedInStudent.email }
  ])
}
                >
                  {applied ? 'Applied' : 'Apply Now'}
                </button>
              </div>
            )
          })}

          <button onClick={() => setPage('dashboard')}>
            Back to Dashboard
          </button>
        </div>
      )}

      {page === 'applications' && (
        <div className="jobs-container">
          <h1>My Applications</h1>

          {applications.length === 0 ? (
            <p>You have not applied for any jobs yet.</p>
            

          ) : (
            applications.map((job) => (
              <div className="job-card" key={job.company}>
                <h2>{job.company}</h2>
                <h3>{job.role}</h3>
                <p>Application Status: {job.status || 'Applied'}</p>
              </div>
            ))
          )}

          <button onClick={() => setPage('dashboard')}>
            Back to Dashboard
          </button>
        </div>
      )}


     {page === 'placement' &&  (
        <div className="jobs-container">
          <h1>My Placement Status</h1>

        <div className="job-card">
          <h2>Placement Progress</h2>

          <p>
            Applications Submitted: {applications.length}
          </p>
          <p>
  Shortlisted: {
    applications.filter(
      (job) => job.status === 'Shortlisted'
    ).length
  }
</p>
<p>
  Rejected: {
    applications.filter(
      (job) => job.status === 'Rejected'
    ).length
  }
</p>
          <p>
            Current Status:
            {applications.length > 0
              ? ' Applications Submitted'
              : ' Not Applied Yet'}
          </p>

          <p>Next Step: Wait for company updates.</p>
        </div>

        <button onClick={() => setPage('dashboard')}>
         Back to Dashboard
      </button>
    </div>
)}


  
      
{page === 'admin' && (
  <div className="login-box">
    <h1>Admin Login</h1>
    <input type="email" placeholder="Enter Admin Email" />
    <input type="password" placeholder="Enter Password" />

    <button onClick={() => setPage('admin-dashboard')}>
      Login
    </button>

    <button onClick={() => setPage('home')}>
      Back
    </button>
  </div>
)}

{page === 'admin-dashboard' && (
  <div className="dashboard">
    <h1>Admin Dashboard</h1>
    <p>Total Applications Received: {applications.length}</p>
    <p>Total Registered Students: {registeredStudents.length}</p>
    <p>Shortlisted Students: {
  applications.filter((job) => job.status === 'Shortlisted').length
}</p>
<p>Rejected Applications: {
  applications.filter((job) => job.status === 'Rejected').length
}</p>
<p>Total Applications: {applications.length}</p>


    <div className="dashboard-cards">

      <div className="dash-card">
        <h3>Manage Students</h3>
        <p>View student information</p>

        <button onClick={() => setPage('admin-students')}>
           View Students
        </button>
      </div>

      <div className="dash-card">
        <h3>Manage Jobs</h3>
        <p>Manage placement opportunities</p>
        <button onClick={() => setPage('admin-jobs')}>
          View Jobs
        </button>
      </div>

      <div className="dash-card">
        <h3>Applications</h3>
        <p>View student applications</p>
        <button onClick={() => setPage('admin-applications')}>
          View Applications
        </button>
      </div>
      <div className="dash-card">
       <h3>Placement Reports</h3>
       <p>View placement progress</p>
       <button onClick={() => setPage('admin-reports')}>
         View Reports
       </button>
      </div>

    </div>

    <button onClick={() => setPage('home')}>
      Logout
    </button>
  </div>
)}





{page === 'admin-students' && (
  <div className="jobs-container">
    <h1>Manage Students</h1>

    <p>Total Students: {registeredStudents.length}</p>
    <input
  type="text"
  placeholder="Search by Name, Roll Number or Email"
  value={studentSearch}
  onChange={(e) => setStudentSearch(e.target.value)}
/>
    <p>Student Information</p>

    {registeredStudents.length === 0 ? (
      <p>No students registered yet.</p>
    ) : (
      registeredStudents
  .filter((student) =>
    String(student.name || '').toLowerCase().includes(studentSearch.toLowerCase()) ||
    String(student.rollNumber || '').toLowerCase().includes(studentSearch.toLowerCase()) ||
    String(student.email || '').toLowerCase().includes(studentSearch.toLowerCase())
  )
  .map((student, index) => (
        <div className="job-card" key={index}>
          <h3>Student {index + 1}</h3>
          <p>Name: {student.name}</p>
          <p>Roll Number: {student.rollNumber}</p>
          <p>Email: {student.email}</p>
          <p>Branch: {student.branch}</p>
          <p>CGPA: {student.cgpa}</p>
          <p>Skills: {student.skills}</p>
          <button
  onClick={() => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      setRegisteredStudents((current) =>
        current.filter((item) => item.email !== student.email)
      );
    }
  }}
>
  Delete Student
</button>
<button
  onClick={() => {
    const newCGPA = window.prompt(
      'Enter updated CGPA:',
      student.cgpa
    );

    if (newCGPA !== null && newCGPA.trim() !== '') {
      setRegisteredStudents((current) =>
        current.map((item) =>
          item.email === student.email
            ? { ...item, cgpa: newCGPA }
            : item
        )
      );
    }
  }}
>
  Edit CGPA
</button>
<button
  onClick={() => {
    const newBranch = window.prompt(
      'Enter updated Branch:',
      student.branch
    );

    if (newBranch !== null && newBranch.trim() !== '') {
      setRegisteredStudents((current) =>
        current.map((item) =>
          item.email === student.email
            ? { ...item, branch: newBranch }
            : item
        )
      );
    }
  }}
>
  Edit Branch
</button>
<button
  onClick={() => {
    const newSkills = window.prompt(
      'Enter updated Technical Skills:',
      student.skills
    );

    if (newSkills !== null && newSkills.trim() !== '') {
      setRegisteredStudents((current) =>
        current.map((item) =>
          item.email === student.email
            ? { ...item, skills: newSkills }
            : item
        )
      );
    }
  }}
>
  Edit Skills
</button>
        </div>
      ))
    )}

    <button onClick={() => setPage('admin-dashboard')}>
      Back to Admin Dashboard
    </button>
  </div>
)}



{page === 'admin-jobs' && (
  <div className="jobs-container">
    <h1>Manage Jobs</h1>
    <p>Available Placement Opportunities</p>

    {jobs.length === 0 ? (
      <p>No jobs available.</p>
    ) : (
      jobs.map((job, index) => (
        <div className="job-card" key={index}>
          <h2>{job.company}</h2>
          <h3>{job.role}</h3>
          <p>Eligibility: {job.eligibility}</p>
          <p>Skills: {job.skills}</p>

          <button
            onClick={() => {
              const confirmDelete = window.confirm(
                'Are you sure you want to delete this job?'
              );

              if (confirmDelete) {
                setJobs((current) =>
                  current.filter((item, i) => i !== index)
                );
              }
            }}
          >
            Delete Job
          </button>
        </div>
      ))
    )}

    <button onClick={() => setPage('admin-dashboard')}>
      Back to Admin Dashboard
    </button>
  </div>
)}




{page === 'admin-applications' && (
  <div className="jobs-container">
    <h1>Student Applications</h1>
    <p>Applications submitted by students</p>

    {applications.length === 0 ? (
      <p>No applications received yet.</p>
    ) : (
      applications.map((job, index) => (
        <div className="job-card" key={index}>
          <h2>{job.company}</h2>
          <h3>{job.role}</h3>

          <p>Update Application Status:</p>

          <select
            value={job.status || 'Applied'}
            onChange={(e) => {
              const newStatus = e.target.value;

              setApplications((current) =>
                current.map((item, i) =>
                  i === index
                    ? { ...item, status: newStatus }
                    : item
                )
              );
            }}
          >
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      ))
    )}

    <button onClick={() => setPage('admin-dashboard')}>
      Back to Admin Dashboard
    </button>
  </div>
)}

{page === 'admin-reports' && (
  <div className="jobs-container">
    <h1>Placement Reports</h1>
    <p>College Placement Overview</p>

    <div className="job-card">
      <h2>Total Applications</h2>
      <h1>{applications.length}</h1>
    </div>

    <div className="job-card">
      <h2>Companies Applied</h2>

      {applications.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        applications.map((job, index) => (
          <p key={index}>
            {job.company} - {job.role}
          </p>
        ))
      )}
    </div>

    <div className="job-card">
      
<h2>Placement Progress</h2>
      <p>Applications submitted: {applications.length}</p>

      <p>
        Shortlisted: {
          applications.filter(
            (job) => job.status === 'Shortlisted'
          ).length
        }
      </p>

      <p>
        Rejected: {
          applications.filter(
            (job) => job.status === 'Rejected'
          ).length
        }
      </p>
    </div>

    <button
      onClick={() => {
        const report = `PLACEMENT REPORT

Total Applications: ${applications.length}

${applications.map((job, index) =>
  `${index + 1}. ${job.company} - ${job.role} - Status: ${job.status || 'Applied'}`
).join('\n')}

Shortlisted: ${applications.filter(job => job.status === 'Shortlisted').length}
Rejected: ${applications.filter(job => job.status === 'Rejected').length}
`;

        const blob = new Blob([report], {
          type: 'text/plain'
        });

        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'Placement_Report.txt';
        link.click();

        window.URL.revokeObjectURL(url);
      }}
    >
      Download Placement Report
    </button>

    <button onClick={() => setPage('admin-dashboard')}>
      Back to Admin Dashboard
    </button>
  </div>
)}


{page === 'post-job' && (
  <div className="profile-box">
    <h1>Post a New Job</h1>

    <input
      type="text"
      placeholder="Company Name"
      value={newJob.company}
      onChange={(e) =>
        setNewJob({ ...newJob, company: e.target.value })
      }
    />

    <input
      type="text"
      placeholder="Job Role"
      value={newJob.role}
      onChange={(e) =>
        setNewJob({ ...newJob, role: e.target.value })
      }
    />

    <input
      type="text"
      placeholder="Minimum CGPA"
      value={newJob.eligibility}
      onChange={(e) =>
        setNewJob({ ...newJob, eligibility: e.target.value })
      }
    />

    <input
      type="text"
      placeholder="Required Skills"
      value={newJob.skills}
      onChange={(e) =>
        setNewJob({ ...newJob, skills: e.target.value })
      }
    />

    <button onClick={() => {
      if (
        !newJob.company.trim() ||
        !newJob.role.trim() ||
        !newJob.eligibility.trim() ||
        !newJob.skills.trim()
      ) {
        alert('Please fill all fields')
        return
      }

      setJobs([...jobs, newJob])

      setNewJob({
        company: '',
        role: '',
        eligibility: '',
        skills: ''
      })

      alert('Job posted successfully!')
      setPage('recruiter-dashboard')
    }}>
      Post Job
    </button>

    <button onClick={() => setPage('recruiter-dashboard')}>
      Back to Dashboard
    </button>
  </div>
)}

{page === 'recruiter' && (
  <div className="login-box">
    <h1>Recruiter Login</h1>

    <input type="email" placeholder="Enter Recruiter Email" />
    <input type="password" placeholder="Enter Password" />

    <button onClick={() => setPage('recruiter-dashboard')}>
      Login
    </button>

    <button onClick={() => setPage('home')}>
      Back
    </button>
  </div>
)}


{page === 'recruiter-dashboard' && (
  <div className="dashboard">
    <h1>Recruiter Dashboard</h1>
    <p>Welcome, Recruiter!</p>

    <div className="dashboard-cards">

      <div className="dash-card">
        <h3>My Job Postings</h3>
        <p>View available placement opportunities</p>
        <button onClick={() => setPage('admin-jobs')}>
          View Jobs
        </button>
      </div>

      <div className="dash-card">
        <h3>Student Applications</h3>
        <p>View applications submitted by students</p>
        <button onClick={() => setPage('admin-applications')}>
          View Applications
        </button>
      </div>

      <div className="dash-card">
        <h3>Post a Job</h3>
        <p>Add a new placement opportunity</p>
        <button onClick={() => setPage('post-job')}>
          Create Job
        </button>
      </div>

    </div>

    <button onClick={() => setPage('home')}>
      Logout
    </button>
  </div>
)}
    </div>
  )
}

export default App
