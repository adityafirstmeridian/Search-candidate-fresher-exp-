import { Candidate } from '../types/candidate';

export const FRESHER_SPECIALIZATIONS_BY_QUAL: Record<string, string[]> = {
  "Diploma": [
    "Civil Engineering",
    "Computer Engineering",
    "Electrical Engineering",
    "Mechanical Engineering"
  ],
  "ITI": [
    "Computer Operator and Programming Assistant",
    "Electrician",
    "Fitter",
    "Welder"
  ],
  "UG": [
    "B.A. Economics",
    "B.Tech Computer Science",
    "BA English",
    "BBA"
  ],
  "PG": [
    "M.Com",
    "M.Sc. Data Science",
    "MA English",
    "MBA HR",
    "MBA Marketing",
    "MCA"
  ]
};

export const FRESHER_ALL_SPECIALIZATIONS: string[] = [
  "B.A. Economics",
  "B.Tech Computer Science",
  "BA English",
  "BBA",
  "Civil Engineering",
  "Computer Engineering",
  "Computer Operator and Programming Assistant",
  "Electrical Engineering",
  "Electrician",
  "Fitter",
  "M.Com",
  "M.Sc. Data Science",
  "MA English",
  "MBA HR",
  "MBA Marketing",
  "MCA",
  "Mechanical Engineering",
  "Welder"
];

export const FRESHER_COLLEGES: string[] = [
  "Acharya Institute of Technology",
  "Amity University",
  "Bangalore University",
  "Christ University",
  "Dayananda Sagar College",
  "Delhi University",
  "Government Polytechnic Bengaluru",
  "ITI Bengaluru",
  "Jain University",
  "Loyola College",
  "Manipal Academy of Higher Education",
  "Mount Carmel College",
  "Nettur Technical Training Foundation",
  "New Horizon College",
  "Osmania University",
  "PES University",
  "PSG College of Arts & Science",
  "RV College of Engineering",
  "Ramaiah Institute of Technology",
  "Savitribai Phule Pune University",
  "St. Joseph's University"
];

export const FRESHER_SKILLS: string[] = [
  "Accounting",
  "AutoCAD",
  "C",
  "C++",
  "CSS",
  "Communication",
  "Customer Service",
  "Data Analysis",
  "Digital Marketing",
  "Graphic Design",
  "HTML",
  "Java",
  "JavaScript",
  "MS Excel",
  "Networking",
  "Power BI",
  "Problem Solving",
  "Python",
  "Recruitment",
  "SQL",
  "Sales",
  "Tally",
  "Teamwork",
  "Typing"
];

export const FRESHER_LOCATIONS: string[] = [
  "Ahmedabad",
  "Bengaluru",
  "Chennai",
  "Coimbatore",
  "Delhi",
  "Gurugram",
  "Hyderabad",
  "Indore",
  "Jaipur",
  "Kochi",
  "Kolkata",
  "Mumbai",
  "Mysuru",
  "Noida",
  "Pune"
];

export const FRESHER_DESIGNATIONS: string[] = [
  "Accounts Assistant",
  "Business Analyst Trainee",
  "Customer Support Associate",
  "Data Analyst Trainee",
  "Digital Marketing Executive",
  "Field Sales Promoter",
  "Graphic Designer",
  "HR Executive",
  "Operations Executive",
  "Recruitment Associate",
  "Sales Executive",
  "Software Developer Trainee",
  "Technical Support Engineer"
];

export const FRESHER_STUDENT_CANDIDATES: Candidate[] = [
  {
    "id": "fresher-001",
    "name": "Manish Reddy",
    "avatar": "",
    "designation": "Sales Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Mumbai",
      "Pune",
      "Mysuru",
      "Chennai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Problem Solving",
      "Digital Marketing"
    ],
    "secondarySkills": [],
    "degree": "PG (MA English)",
    "specialization": "MA English",
    "college": "Christ University",
    "isTier1College": false,
    "yearOfPassing": 2021,
    "age": 28,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "manish.reddy1@example.com",
    "phone": "+91 9000000001",
    "resumeHeadline": "Passed Out PG (MA English) fresher from Christ University seeking Full-time Sales Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2021) with skills in Problem Solving, Digital Marketing. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MA English Academic Capstone",
        "technologies": [
          "Problem Solving",
          "Digital Marketing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Problem Solving, Digital Marketing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-002",
    "name": "Varun Sharma",
    "avatar": "",
    "designation": "Sales Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Pune",
    "preferredLocations": [
      "Pune",
      "Coimbatore",
      "Ahmedabad",
      "Kochi",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Problem Solving",
      "Power BI",
      "MS Excel",
      "HTML",
      "Graphic Design"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Loyola College",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 22,
    "minEducationLevel": "12th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "varun.sharma2@example.com",
    "phone": "+91 9000000002",
    "resumeHeadline": "Pursuing 12th fresher from Loyola College seeking Internship Sales Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Problem Solving, Power BI, MS Excel, HTML, Graphic Design. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Problem Solving",
          "Power BI",
          "MS Excel"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Problem Solving, Power BI, MS Excel."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-003",
    "name": "Harsh Mehta",
    "avatar": "",
    "designation": "Technical Support Engineer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Hyderabad",
    "preferredLocations": [
      "Hyderabad",
      "Noida",
      "Indore",
      "Delhi",
      "Coimbatore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Networking",
      "Java",
      "Sales",
      "Python",
      "Tally"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Nettur Technical Training Foundation",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 27,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "harsh.mehta3@example.com",
    "phone": "+91 9000000003",
    "resumeHeadline": "Pursuing 10th fresher from Nettur Technical Training Foundation seeking Part-time Technical Support Engineer opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Networking, Java, Sales, Python, Tally. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Networking",
          "Java",
          "Sales"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Networking, Java, Sales."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-004",
    "name": "Aditya Verma",
    "avatar": "",
    "designation": "Operations Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Pune",
    "preferredLocations": [
      "Pune",
      "Mysuru",
      "Mumbai",
      "Hyderabad",
      "Indore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Recruitment",
      "Customer Service",
      "HTML",
      "CSS",
      "Accounting"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Electrical Engineering)",
    "specialization": "Electrical Engineering",
    "college": "New Horizon College",
    "isTier1College": false,
    "yearOfPassing": 2026,
    "age": 21,
    "minEducationLevel": "Diploma",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "aditya.verma4@example.com",
    "phone": "+91 9000000004",
    "resumeHeadline": "Passed Out Diploma (Electrical Engineering) fresher from New Horizon College seeking Part-time Operations Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2026) with skills in Recruitment, Customer Service, HTML, CSS, Accounting. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Electrical Engineering Academic Capstone",
        "technologies": [
          "Recruitment",
          "Customer Service",
          "HTML"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Recruitment, Customer Service, HTML."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-005",
    "name": "Manish Nair",
    "avatar": "",
    "designation": "Data Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Pune",
      "Chennai",
      "Gurugram",
      "Noida"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Accounting",
      "AutoCAD",
      "Communication"
    ],
    "secondarySkills": [],
    "degree": "PG (MA English)",
    "specialization": "MA English",
    "college": "Dayananda Sagar College",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 23,
    "minEducationLevel": "PG",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "manish.nair5@example.com",
    "phone": "+91 9000000005",
    "resumeHeadline": "Pursuing PG (MA English) fresher from Dayananda Sagar College seeking Internship Data Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Accounting, AutoCAD, Communication. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MA English Academic Capstone",
        "technologies": [
          "Accounting",
          "AutoCAD",
          "Communication"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Accounting, AutoCAD, Communication."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-006",
    "name": "Aditya Iyer",
    "avatar": "",
    "designation": "Operations Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Indore",
    "preferredLocations": [
      "Indore",
      "Coimbatore",
      "Delhi",
      "Pune",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Power BI",
      "SQL",
      "JavaScript"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Computer Engineering)",
    "specialization": "Computer Engineering",
    "college": "Amity University",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 22,
    "minEducationLevel": "Diploma",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "aditya.iyer6@example.com",
    "phone": "+91 9000000006",
    "resumeHeadline": "Pursuing Diploma (Computer Engineering) fresher from Amity University seeking Part-time Operations Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Power BI, SQL, JavaScript. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Engineering Academic Capstone",
        "technologies": [
          "Power BI",
          "SQL",
          "JavaScript"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Power BI, SQL, JavaScript."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-007",
    "name": "Karan Joshi",
    "avatar": "",
    "designation": "Recruitment Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Chennai",
    "preferredLocations": [
      "Chennai",
      "Kolkata",
      "Gurugram",
      "Hyderabad",
      "Bengaluru"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Accounting",
      "Digital Marketing",
      "Teamwork"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "PES University",
    "isTier1College": false,
    "yearOfPassing": 2024,
    "age": 26,
    "minEducationLevel": "12th",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "karan.joshi7@example.com",
    "phone": "+91 9000000007",
    "resumeHeadline": "Passed Out 12th fresher from PES University seeking Internship Recruitment Associate opportunities.",
    "summary": "Motivated fresher (Passed Out, 2024) with skills in Accounting, Digital Marketing, Teamwork. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Accounting",
          "Digital Marketing",
          "Teamwork"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Accounting, Digital Marketing, Teamwork."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-008",
    "name": "Kavya Chauhan",
    "avatar": "",
    "designation": "Recruitment Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Ahmedabad",
    "preferredLocations": [
      "Ahmedabad",
      "Coimbatore",
      "Hyderabad",
      "Indore",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Tally",
      "Digital Marketing"
    ],
    "secondarySkills": [],
    "degree": "PG (MCA)",
    "specialization": "MCA",
    "college": "Mount Carmel College",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 28,
    "minEducationLevel": "PG",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "kavya.chauhan8@example.com",
    "phone": "+91 9000000008",
    "resumeHeadline": "Pursuing PG (MCA) fresher from Mount Carmel College seeking Full-time Recruitment Associate opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in Tally, Digital Marketing. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MCA Academic Capstone",
        "technologies": [
          "Tally",
          "Digital Marketing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Tally, Digital Marketing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-009",
    "name": "Harsh Nair",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 1.8,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Indore",
    "preferredLocations": [
      "Indore",
      "Hyderabad",
      "Ahmedabad",
      "Mumbai",
      "Mysuru"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "HTML",
      "Networking",
      "C++",
      "MS Excel"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Government Polytechnic Bengaluru",
    "isTier1College": false,
    "yearOfPassing": 2023,
    "age": 23,
    "minEducationLevel": "12th",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "harsh.nair9@example.com",
    "phone": "+91 9000000009",
    "resumeHeadline": "Passed Out 12th fresher from Government Polytechnic Bengaluru seeking Internship HR Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2023) with skills in HTML, Networking, C++, MS Excel. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "HTML",
          "Networking",
          "C++"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in HTML, Networking, C++."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-010",
    "name": "Priya Das",
    "avatar": "",
    "designation": "Operations Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Bengaluru",
    "preferredLocations": [
      "Bengaluru",
      "Pune",
      "Jaipur",
      "Hyderabad",
      "Coimbatore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "SQL",
      "Accounting",
      "C"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Amity University",
    "isTier1College": false,
    "yearOfPassing": 2028,
    "age": 26,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "priya.das10@example.com",
    "phone": "+91 9000000010",
    "resumeHeadline": "Pursuing 10th fresher from Amity University seeking Internship Operations Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2028) with skills in SQL, Accounting, C. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "SQL",
          "Accounting",
          "C"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in SQL, Accounting, C."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-011",
    "name": "Meera Iyer",
    "avatar": "",
    "designation": "Operations Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 1.8,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mysuru",
    "preferredLocations": [
      "Mysuru",
      "Coimbatore",
      "Kochi",
      "Pune",
      "Mumbai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Data Analysis",
      "C++",
      "Java",
      "JavaScript"
    ],
    "secondarySkills": [],
    "degree": "PG (MA English)",
    "specialization": "MA English",
    "college": "Dayananda Sagar College",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 22,
    "minEducationLevel": "PG",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "meera.iyer11@example.com",
    "phone": "+91 9000000011",
    "resumeHeadline": "Pursuing PG (MA English) fresher from Dayananda Sagar College seeking Internship Operations Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Data Analysis, C++, Java, JavaScript. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MA English Academic Capstone",
        "technologies": [
          "Data Analysis",
          "C++",
          "Java"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Data Analysis, C++, Java."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-012",
    "name": "Pooja Singh",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Pune",
    "preferredLocations": [
      "Pune",
      "Bengaluru",
      "Hyderabad",
      "Coimbatore",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Communication",
      "AutoCAD"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "PES University",
    "isTier1College": false,
    "yearOfPassing": 2025,
    "age": 22,
    "minEducationLevel": "12th",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "pooja.singh12@example.com",
    "phone": "+91 9000000012",
    "resumeHeadline": "Passed Out 12th fresher from PES University seeking Full-time Graphic Designer opportunities.",
    "summary": "Motivated fresher (Passed Out, 2025) with skills in Communication, AutoCAD. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Communication",
          "AutoCAD"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Communication, AutoCAD."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-013",
    "name": "Sanjana Iyer",
    "avatar": "",
    "designation": "Technical Support Engineer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Chennai",
    "preferredLocations": [
      "Chennai",
      "Coimbatore",
      "Jaipur",
      "Mysuru",
      "Gurugram"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Java",
      "Accounting",
      "Digital Marketing"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Computer Engineering)",
    "specialization": "Computer Engineering",
    "college": "Bangalore University",
    "isTier1College": false,
    "yearOfPassing": 2024,
    "age": 22,
    "minEducationLevel": "Diploma",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "sanjana.iyer13@example.com",
    "phone": "+91 9000000013",
    "resumeHeadline": "Passed Out Diploma (Computer Engineering) fresher from Bangalore University seeking Internship Technical Support Engineer opportunities.",
    "summary": "Motivated fresher (Passed Out, 2024) with skills in Java, Accounting, Digital Marketing. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Engineering Academic Capstone",
        "technologies": [
          "Java",
          "Accounting",
          "Digital Marketing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Java, Accounting, Digital Marketing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-014",
    "name": "Vivaan Reddy",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Noida",
    "preferredLocations": [
      "Noida",
      "Coimbatore",
      "Delhi",
      "Hyderabad",
      "Pune"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "SQL",
      "Digital Marketing",
      "HTML",
      "Power BI",
      "Data Analysis"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Dayananda Sagar College",
    "isTier1College": false,
    "yearOfPassing": 2021,
    "age": 28,
    "minEducationLevel": "12th",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "vivaan.reddy14@example.com",
    "phone": "+91 9000000014",
    "resumeHeadline": "Passed Out 12th fresher from Dayananda Sagar College seeking Internship HR Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2021) with skills in SQL, Digital Marketing, HTML, Power BI, Data Analysis. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "SQL",
          "Digital Marketing",
          "HTML"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in SQL, Digital Marketing, HTML."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-015",
    "name": "Vivaan Chauhan",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Hyderabad",
    "preferredLocations": [
      "Hyderabad",
      "Mysuru",
      "Pune",
      "Chennai",
      "Noida"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Communication",
      "HTML",
      "Sales",
      "MS Excel",
      "Power BI"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Civil Engineering)",
    "specialization": "Civil Engineering",
    "college": "PSG College of Arts & Science",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 28,
    "minEducationLevel": "Diploma",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "vivaan.chauhan15@example.com",
    "phone": "+91 9000000015",
    "resumeHeadline": "Pursuing Diploma (Civil Engineering) fresher from PSG College of Arts & Science seeking Internship Graphic Designer opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Communication, HTML, Sales, MS Excel, Power BI. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Civil Engineering Academic Capstone",
        "technologies": [
          "Communication",
          "HTML",
          "Sales"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Communication, HTML, Sales."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-016",
    "name": "Siddharth Pillai",
    "avatar": "",
    "designation": "Business Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Pune",
    "preferredLocations": [
      "Pune",
      "Mumbai",
      "Indore",
      "Bengaluru",
      "Jaipur"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Communication",
      "Problem Solving"
    ],
    "secondarySkills": [],
    "degree": "PG (MCA)",
    "specialization": "MCA",
    "college": "Savitribai Phule Pune University",
    "isTier1College": false,
    "yearOfPassing": 2025,
    "age": 27,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "siddharth.pillai16@example.com",
    "phone": "+91 9000000016",
    "resumeHeadline": "Passed Out PG (MCA) fresher from Savitribai Phule Pune University seeking Part-time Business Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2025) with skills in Communication, Problem Solving. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MCA Academic Capstone",
        "technologies": [
          "Communication",
          "Problem Solving"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Communication, Problem Solving."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-017",
    "name": "Varun Patel",
    "avatar": "",
    "designation": "Software Developer Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Hyderabad",
    "preferredLocations": [
      "Hyderabad",
      "Jaipur",
      "Indore",
      "Ahmedabad",
      "Pune"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Problem Solving",
      "Teamwork",
      "Communication"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Government Polytechnic Bengaluru",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 26,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "varun.patel17@example.com",
    "phone": "+91 9000000017",
    "resumeHeadline": "Pursuing 10th fresher from Government Polytechnic Bengaluru seeking Internship Software Developer Trainee opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Problem Solving, Teamwork, Communication. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Problem Solving",
          "Teamwork",
          "Communication"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Problem Solving, Teamwork, Communication."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-018",
    "name": "Kavya Iyer",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Delhi",
      "Pune",
      "Mumbai",
      "Noida"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Data Analysis",
      "AutoCAD",
      "Python",
      "MS Excel"
    ],
    "secondarySkills": [],
    "degree": "PG (MA English)",
    "specialization": "MA English",
    "college": "PSG College of Arts & Science",
    "isTier1College": false,
    "yearOfPassing": 2025,
    "age": 21,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "kavya.iyer18@example.com",
    "phone": "+91 9000000018",
    "resumeHeadline": "Passed Out PG (MA English) fresher from PSG College of Arts & Science seeking Part-time HR Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2025) with skills in Data Analysis, AutoCAD, Python, MS Excel. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MA English Academic Capstone",
        "technologies": [
          "Data Analysis",
          "AutoCAD",
          "Python"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Data Analysis, AutoCAD, Python."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-019",
    "name": "Pooja Iyer",
    "avatar": "",
    "designation": "Data Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mumbai",
    "preferredLocations": [
      "Mumbai",
      "Chennai",
      "Delhi",
      "Hyderabad",
      "Pune"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Networking",
      "Graphic Design",
      "Tally",
      "Teamwork",
      "Recruitment"
    ],
    "secondarySkills": [],
    "degree": "ITI (Fitter)",
    "specialization": "Fitter",
    "college": "Delhi University",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 23,
    "minEducationLevel": "ITI",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "pooja.iyer19@example.com",
    "phone": "+91 9000000019",
    "resumeHeadline": "Pursuing ITI (Fitter) fresher from Delhi University seeking Part-time Data Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Networking, Graphic Design, Tally, Teamwork, Recruitment. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Fitter Academic Capstone",
        "technologies": [
          "Networking",
          "Graphic Design",
          "Tally"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Networking, Graphic Design, Tally."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-020",
    "name": "Riya Reddy",
    "avatar": "",
    "designation": "Accounts Assistant",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mumbai",
    "preferredLocations": [
      "Mumbai",
      "Hyderabad",
      "Kochi",
      "Coimbatore",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Graphic Design",
      "AutoCAD",
      "CSS"
    ],
    "secondarySkills": [],
    "degree": "ITI (Welder)",
    "specialization": "Welder",
    "college": "ITI Bengaluru",
    "isTier1College": false,
    "yearOfPassing": 2026,
    "age": 27,
    "minEducationLevel": "ITI",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "riya.reddy20@example.com",
    "phone": "+91 9000000020",
    "resumeHeadline": "Passed Out ITI (Welder) fresher from ITI Bengaluru seeking Internship Accounts Assistant opportunities.",
    "summary": "Motivated fresher (Passed Out, 2026) with skills in Graphic Design, AutoCAD, CSS. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Welder Academic Capstone",
        "technologies": [
          "Graphic Design",
          "AutoCAD",
          "CSS"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Graphic Design, AutoCAD, CSS."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-021",
    "name": "Kavya Verma",
    "avatar": "",
    "designation": "Technical Support Engineer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Ahmedabad",
    "preferredLocations": [
      "Ahmedabad",
      "Noida",
      "Mumbai",
      "Bengaluru",
      "Coimbatore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "HTML",
      "Typing",
      "Data Analysis",
      "Networking"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Loyola College",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 27,
    "minEducationLevel": "12th",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "kavya.verma21@example.com",
    "phone": "+91 9000000021",
    "resumeHeadline": "Pursuing 12th fresher from Loyola College seeking Full-time Technical Support Engineer opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in HTML, Typing, Data Analysis, Networking. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "HTML",
          "Typing",
          "Data Analysis"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in HTML, Typing, Data Analysis."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-022",
    "name": "Ishita Chauhan",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kochi",
    "preferredLocations": [
      "Kochi",
      "Delhi",
      "Jaipur",
      "Kolkata",
      "Chennai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Tally",
      "Customer Service"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Christ University",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 28,
    "minEducationLevel": "12th",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "ishita.chauhan22@example.com",
    "phone": "+91 9000000022",
    "resumeHeadline": "Pursuing 12th fresher from Christ University seeking Full-time Graphic Designer opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Tally, Customer Service. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Tally",
          "Customer Service"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Tally, Customer Service."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-023",
    "name": "Arjun Joshi",
    "avatar": "",
    "designation": "Data Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kolkata",
    "preferredLocations": [
      "Kolkata",
      "Kochi",
      "Noida",
      "Jaipur",
      "Chennai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Digital Marketing",
      "MS Excel",
      "HTML"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2024,
    "age": 20,
    "minEducationLevel": "12th",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "arjun.joshi23@example.com",
    "phone": "+91 9000000023",
    "resumeHeadline": "Passed Out 12th fresher from RV College of Engineering seeking Part-time Data Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2024) with skills in Digital Marketing, MS Excel, HTML. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Digital Marketing",
          "MS Excel",
          "HTML"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Digital Marketing, MS Excel, HTML."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-024",
    "name": "Ananya Reddy",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kochi",
    "preferredLocations": [
      "Kochi",
      "Bengaluru",
      "Gurugram",
      "Pune",
      "Coimbatore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "JavaScript",
      "MS Excel",
      "Accounting"
    ],
    "secondarySkills": [],
    "degree": "ITI (Welder)",
    "specialization": "Welder",
    "college": "St. Joseph's University",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 24,
    "minEducationLevel": "ITI",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "ananya.reddy24@example.com",
    "phone": "+91 9000000024",
    "resumeHeadline": "Pursuing ITI (Welder) fresher from St. Joseph's University seeking Internship HR Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in JavaScript, MS Excel, Accounting. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Welder Academic Capstone",
        "technologies": [
          "JavaScript",
          "MS Excel",
          "Accounting"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in JavaScript, MS Excel, Accounting."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-025",
    "name": "Harsh Kumar",
    "avatar": "",
    "designation": "Operations Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Ahmedabad",
    "preferredLocations": [
      "Ahmedabad",
      "Kolkata",
      "Noida",
      "Indore",
      "Kochi"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Power BI",
      "HTML"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Manipal Academy of Higher Education",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 25,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "harsh.kumar25@example.com",
    "phone": "+91 9000000025",
    "resumeHeadline": "Pursuing 10th fresher from Manipal Academy of Higher Education seeking Full-time Operations Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Power BI, HTML. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Power BI",
          "HTML"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Power BI, HTML."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-026",
    "name": "Meera Joshi",
    "avatar": "",
    "designation": "Software Developer Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mysuru",
    "preferredLocations": [
      "Mysuru",
      "Delhi",
      "Noida",
      "Jaipur",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Communication",
      "Graphic Design",
      "Digital Marketing",
      "MS Excel"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Civil Engineering)",
    "specialization": "Civil Engineering",
    "college": "Delhi University",
    "isTier1College": false,
    "yearOfPassing": 2025,
    "age": 20,
    "minEducationLevel": "Diploma",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "meera.joshi26@example.com",
    "phone": "+91 9000000026",
    "resumeHeadline": "Passed Out Diploma (Civil Engineering) fresher from Delhi University seeking Part-time Software Developer Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2025) with skills in Communication, Graphic Design, Digital Marketing, MS Excel. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Civil Engineering Academic Capstone",
        "technologies": [
          "Communication",
          "Graphic Design",
          "Digital Marketing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Communication, Graphic Design, Digital Marketing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-027",
    "name": "Meera Patel",
    "avatar": "",
    "designation": "Digital Marketing Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Indore",
    "preferredLocations": [
      "Indore",
      "Delhi",
      "Jaipur",
      "Kochi",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Accounting",
      "Digital Marketing",
      "AutoCAD",
      "Sales"
    ],
    "secondarySkills": [],
    "degree": "PG (MCA)",
    "specialization": "MCA",
    "college": "Acharya Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2025,
    "age": 21,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "meera.patel27@example.com",
    "phone": "+91 9000000027",
    "resumeHeadline": "Passed Out PG (MCA) fresher from Acharya Institute of Technology seeking Full-time Digital Marketing Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2025) with skills in Accounting, Digital Marketing, AutoCAD, Sales. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MCA Academic Capstone",
        "technologies": [
          "Accounting",
          "Digital Marketing",
          "AutoCAD"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Accounting, Digital Marketing, AutoCAD."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-028",
    "name": "Riya Rao",
    "avatar": "",
    "designation": "Accounts Assistant",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Chennai",
      "Jaipur",
      "Mysuru",
      "Mumbai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Tally",
      "CSS"
    ],
    "secondarySkills": [],
    "degree": "UG (B.A. Economics)",
    "specialization": "B.A. Economics",
    "college": "Loyola College",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 21,
    "minEducationLevel": "UG",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "riya.rao28@example.com",
    "phone": "+91 9000000028",
    "resumeHeadline": "Pursuing UG (B.A. Economics) fresher from Loyola College seeking Internship Accounts Assistant opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Tally, CSS. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "B.A. Economics Academic Capstone",
        "technologies": [
          "Tally",
          "CSS"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Tally, CSS."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-029",
    "name": "Riya Iyer",
    "avatar": "",
    "designation": "Business Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Gurugram",
    "preferredLocations": [
      "Gurugram",
      "Mysuru",
      "Kochi",
      "Coimbatore",
      "Chennai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "JavaScript",
      "Accounting"
    ],
    "secondarySkills": [],
    "degree": "ITI (Welder)",
    "specialization": "Welder",
    "college": "Acharya Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2022,
    "age": 23,
    "minEducationLevel": "ITI",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "riya.iyer29@example.com",
    "phone": "+91 9000000029",
    "resumeHeadline": "Passed Out ITI (Welder) fresher from Acharya Institute of Technology seeking Full-time Business Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2022) with skills in JavaScript, Accounting. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Welder Academic Capstone",
        "technologies": [
          "JavaScript",
          "Accounting"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in JavaScript, Accounting."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-030",
    "name": "Vivaan Singh",
    "avatar": "",
    "designation": "Field Sales Promoter",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 1.8,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Jaipur",
    "preferredLocations": [
      "Jaipur",
      "Kochi",
      "Mysuru",
      "Hyderabad",
      "Gurugram"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Graphic Design",
      "Sales",
      "C"
    ],
    "secondarySkills": [],
    "degree": "PG (M.Sc. Data Science)",
    "specialization": "M.Sc. Data Science",
    "college": "Osmania University",
    "isTier1College": false,
    "yearOfPassing": 2028,
    "age": 23,
    "minEducationLevel": "PG",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "vivaan.singh30@example.com",
    "phone": "+91 9000000030",
    "resumeHeadline": "Pursuing PG (M.Sc. Data Science) fresher from Osmania University seeking Full-time Field Sales Promoter opportunities.",
    "summary": "Motivated fresher (Pursuing, 2028) with skills in Graphic Design, Sales, C. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "M.Sc. Data Science Academic Capstone",
        "technologies": [
          "Graphic Design",
          "Sales",
          "C"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Graphic Design, Sales, C."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-031",
    "name": "Harsh Reddy",
    "avatar": "",
    "designation": "Digital Marketing Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Noida",
    "preferredLocations": [
      "Noida",
      "Pune",
      "Chennai",
      "Coimbatore",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Java",
      "Data Analysis",
      "SQL"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "PSG College of Arts & Science",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 20,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "harsh.reddy31@example.com",
    "phone": "+91 9000000031",
    "resumeHeadline": "Pursuing 10th fresher from PSG College of Arts & Science seeking Internship Digital Marketing Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Java, Data Analysis, SQL. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Java",
          "Data Analysis",
          "SQL"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Java, Data Analysis, SQL."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-032",
    "name": "Pooja Kapoor",
    "avatar": "",
    "designation": "Software Developer Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Kochi",
      "Gurugram",
      "Mysuru",
      "Mumbai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Recruitment",
      "JavaScript",
      "Power BI",
      "Data Analysis",
      "Python"
    ],
    "secondarySkills": [],
    "degree": "PG (MCA)",
    "specialization": "MCA",
    "college": "Acharya Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2022,
    "age": 27,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "pooja.kapoor32@example.com",
    "phone": "+91 9000000032",
    "resumeHeadline": "Passed Out PG (MCA) fresher from Acharya Institute of Technology seeking Internship Software Developer Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2022) with skills in Recruitment, JavaScript, Power BI, Data Analysis, Python. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MCA Academic Capstone",
        "technologies": [
          "Recruitment",
          "JavaScript",
          "Power BI"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Recruitment, JavaScript, Power BI."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-033",
    "name": "Pooja Patel",
    "avatar": "",
    "designation": "Field Sales Promoter",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 1.8,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Chennai",
    "preferredLocations": [
      "Chennai",
      "Pune",
      "Noida",
      "Coimbatore",
      "Indore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Digital Marketing",
      "AutoCAD",
      "Networking",
      "Data Analysis",
      "Communication"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "St. Joseph's University",
    "isTier1College": false,
    "yearOfPassing": 2024,
    "age": 27,
    "minEducationLevel": "10th",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "pooja.patel33@example.com",
    "phone": "+91 9000000033",
    "resumeHeadline": "Passed Out 10th fresher from St. Joseph's University seeking Internship Field Sales Promoter opportunities.",
    "summary": "Motivated fresher (Passed Out, 2024) with skills in Digital Marketing, AutoCAD, Networking, Data Analysis, Communication. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Digital Marketing",
          "AutoCAD",
          "Networking"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Digital Marketing, AutoCAD, Networking."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-034",
    "name": "Dev Rao",
    "avatar": "",
    "designation": "Technical Support Engineer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Bengaluru",
    "preferredLocations": [
      "Bengaluru",
      "Delhi",
      "Mumbai",
      "Noida",
      "Coimbatore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Digital Marketing",
      "C",
      "MS Excel",
      "Sales"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Civil Engineering)",
    "specialization": "Civil Engineering",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2026,
    "age": 23,
    "minEducationLevel": "Diploma",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "dev.rao34@example.com",
    "phone": "+91 9000000034",
    "resumeHeadline": "Passed Out Diploma (Civil Engineering) fresher from RV College of Engineering seeking Part-time Technical Support Engineer opportunities.",
    "summary": "Motivated fresher (Passed Out, 2026) with skills in Digital Marketing, C, MS Excel, Sales. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Civil Engineering Academic Capstone",
        "technologies": [
          "Digital Marketing",
          "C",
          "MS Excel"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Digital Marketing, C, MS Excel."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-035",
    "name": "Ananya Kapoor",
    "avatar": "",
    "designation": "Software Developer Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Jaipur",
    "preferredLocations": [
      "Jaipur",
      "Kolkata",
      "Bengaluru",
      "Noida",
      "Indore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "SQL",
      "Data Analysis",
      "HTML",
      "Communication",
      "Power BI"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Osmania University",
    "isTier1College": false,
    "yearOfPassing": 2023,
    "age": 27,
    "minEducationLevel": "10th",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "ananya.kapoor35@example.com",
    "phone": "+91 9000000035",
    "resumeHeadline": "Passed Out 10th fresher from Osmania University seeking Full-time Software Developer Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2023) with skills in SQL, Data Analysis, HTML, Communication, Power BI. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "SQL",
          "Data Analysis",
          "HTML"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in SQL, Data Analysis, HTML."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-036",
    "name": "Sneha Rao",
    "avatar": "",
    "designation": "Field Sales Promoter",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 1.8,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mysuru",
    "preferredLocations": [
      "Mysuru",
      "Kochi",
      "Noida",
      "Mumbai",
      "Hyderabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Customer Service",
      "JavaScript"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Nettur Technical Training Foundation",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 25,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "sneha.rao36@example.com",
    "phone": "+91 9000000036",
    "resumeHeadline": "Pursuing 10th fresher from Nettur Technical Training Foundation seeking Part-time Field Sales Promoter opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Customer Service, JavaScript. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Customer Service",
          "JavaScript"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Customer Service, JavaScript."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-037",
    "name": "Aarav Singh",
    "avatar": "",
    "designation": "Field Sales Promoter",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kochi",
    "preferredLocations": [
      "Kochi",
      "Bengaluru",
      "Jaipur",
      "Chennai",
      "Pune"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Data Analysis",
      "Graphic Design",
      "Power BI"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Mechanical Engineering)",
    "specialization": "Mechanical Engineering",
    "college": "Bangalore University",
    "isTier1College": false,
    "yearOfPassing": 2022,
    "age": 26,
    "minEducationLevel": "Diploma",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "aarav.singh37@example.com",
    "phone": "+91 9000000037",
    "resumeHeadline": "Passed Out Diploma (Mechanical Engineering) fresher from Bangalore University seeking Part-time Field Sales Promoter opportunities.",
    "summary": "Motivated fresher (Passed Out, 2022) with skills in Data Analysis, Graphic Design, Power BI. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Mechanical Engineering Academic Capstone",
        "technologies": [
          "Data Analysis",
          "Graphic Design",
          "Power BI"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Data Analysis, Graphic Design, Power BI."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-038",
    "name": "Ananya Das",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Jaipur",
    "preferredLocations": [
      "Jaipur",
      "Bengaluru",
      "Mumbai",
      "Indore",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Problem Solving",
      "Graphic Design"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Civil Engineering)",
    "specialization": "Civil Engineering",
    "college": "Nettur Technical Training Foundation",
    "isTier1College": false,
    "yearOfPassing": 2028,
    "age": 27,
    "minEducationLevel": "Diploma",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "ananya.das38@example.com",
    "phone": "+91 9000000038",
    "resumeHeadline": "Pursuing Diploma (Civil Engineering) fresher from Nettur Technical Training Foundation seeking Full-time Graphic Designer opportunities.",
    "summary": "Motivated fresher (Pursuing, 2028) with skills in Problem Solving, Graphic Design. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Civil Engineering Academic Capstone",
        "technologies": [
          "Problem Solving",
          "Graphic Design"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Problem Solving, Graphic Design."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-039",
    "name": "Aditi Reddy",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Jaipur",
    "preferredLocations": [
      "Jaipur",
      "Mysuru",
      "Bengaluru",
      "Delhi",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "C++",
      "Recruitment"
    ],
    "secondarySkills": [],
    "degree": "PG (MCA)",
    "specialization": "MCA",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 20,
    "minEducationLevel": "PG",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "aditi.reddy39@example.com",
    "phone": "+91 9000000039",
    "resumeHeadline": "Pursuing PG (MCA) fresher from RV College of Engineering seeking Internship HR Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in C++, Recruitment. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MCA Academic Capstone",
        "technologies": [
          "C++",
          "Recruitment"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in C++, Recruitment."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-040",
    "name": "Meera Joshi",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Indore",
    "preferredLocations": [
      "Indore",
      "Kochi",
      "Gurugram",
      "Coimbatore",
      "Chennai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Teamwork",
      "Networking",
      "C",
      "Data Analysis"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Loyola College",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 21,
    "minEducationLevel": "12th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "meera.joshi40@example.com",
    "phone": "+91 9000000040",
    "resumeHeadline": "Pursuing 12th fresher from Loyola College seeking Internship HR Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Teamwork, Networking, C, Data Analysis. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Teamwork",
          "Networking",
          "C"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Teamwork, Networking, C."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-041",
    "name": "Kavya Kapoor",
    "avatar": "",
    "designation": "Recruitment Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mysuru",
    "preferredLocations": [
      "Mysuru",
      "Gurugram",
      "Jaipur",
      "Indore",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "AutoCAD",
      "HTML",
      "C",
      "CSS",
      "Customer Service"
    ],
    "secondarySkills": [],
    "degree": "ITI (Electrician)",
    "specialization": "Electrician",
    "college": "New Horizon College",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 26,
    "minEducationLevel": "ITI",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "kavya.kapoor41@example.com",
    "phone": "+91 9000000041",
    "resumeHeadline": "Pursuing ITI (Electrician) fresher from New Horizon College seeking Internship Recruitment Associate opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in AutoCAD, HTML, C, CSS, Customer Service. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Electrician Academic Capstone",
        "technologies": [
          "AutoCAD",
          "HTML",
          "C"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in AutoCAD, HTML, C."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-042",
    "name": "Aarav Jain",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Hyderabad",
    "preferredLocations": [
      "Hyderabad",
      "Pune",
      "Coimbatore",
      "Noida",
      "Gurugram"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Data Analysis",
      "MS Excel",
      "Python",
      "Tally",
      "JavaScript"
    ],
    "secondarySkills": [],
    "degree": "PG (M.Com)",
    "specialization": "M.Com",
    "college": "Osmania University",
    "isTier1College": false,
    "yearOfPassing": 2026,
    "age": 26,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "aarav.jain42@example.com",
    "phone": "+91 9000000042",
    "resumeHeadline": "Passed Out PG (M.Com) fresher from Osmania University seeking Full-time Graphic Designer opportunities.",
    "summary": "Motivated fresher (Passed Out, 2026) with skills in Data Analysis, MS Excel, Python, Tally, JavaScript. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "M.Com Academic Capstone",
        "technologies": [
          "Data Analysis",
          "MS Excel",
          "Python"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Data Analysis, MS Excel, Python."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-043",
    "name": "Dev Joshi",
    "avatar": "",
    "designation": "Field Sales Promoter",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kolkata",
    "preferredLocations": [
      "Kolkata",
      "Indore",
      "Delhi",
      "Noida",
      "Kochi"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Tally",
      "Power BI",
      "JavaScript",
      "Java"
    ],
    "secondarySkills": [],
    "degree": "ITI (Computer Operator and Programming Assistant)",
    "specialization": "Computer Operator and Programming Assistant",
    "college": "St. Joseph's University",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 23,
    "minEducationLevel": "ITI",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "dev.joshi43@example.com",
    "phone": "+91 9000000043",
    "resumeHeadline": "Pursuing ITI (Computer Operator and Programming Assistant) fresher from St. Joseph's University seeking Full-time Field Sales Promoter opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Tally, Power BI, JavaScript, Java. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Operator and Programming Assistant Academic Capstone",
        "technologies": [
          "Tally",
          "Power BI",
          "JavaScript"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Tally, Power BI, JavaScript."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-044",
    "name": "Siddharth Nair",
    "avatar": "",
    "designation": "Customer Support Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Pune",
    "preferredLocations": [
      "Pune",
      "Coimbatore",
      "Gurugram",
      "Mumbai",
      "Jaipur"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Tally",
      "JavaScript",
      "Customer Service"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Mount Carmel College",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 26,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "siddharth.nair44@example.com",
    "phone": "+91 9000000044",
    "resumeHeadline": "Pursuing 10th fresher from Mount Carmel College seeking Full-time Customer Support Associate opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Tally, JavaScript, Customer Service. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Tally",
          "JavaScript",
          "Customer Service"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Tally, JavaScript, Customer Service."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-045",
    "name": "Kavya Verma",
    "avatar": "",
    "designation": "Customer Support Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kolkata",
    "preferredLocations": [
      "Kolkata",
      "Mumbai",
      "Coimbatore",
      "Chennai",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Problem Solving",
      "Tally"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Savitribai Phule Pune University",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 28,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "kavya.verma45@example.com",
    "phone": "+91 9000000045",
    "resumeHeadline": "Pursuing 10th fresher from Savitribai Phule Pune University seeking Internship Customer Support Associate opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in Problem Solving, Tally. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Problem Solving",
          "Tally"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Problem Solving, Tally."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-046",
    "name": "Vivaan Kumar",
    "avatar": "",
    "designation": "Recruitment Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Hyderabad",
    "preferredLocations": [
      "Hyderabad",
      "Kochi",
      "Indore",
      "Noida",
      "Gurugram"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "SQL",
      "Problem Solving"
    ],
    "secondarySkills": [],
    "degree": "UG (B.Tech Computer Science)",
    "specialization": "B.Tech Computer Science",
    "college": "Acharya Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2021,
    "age": 23,
    "minEducationLevel": "UG",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "vivaan.kumar46@example.com",
    "phone": "+91 9000000046",
    "resumeHeadline": "Passed Out UG (B.Tech Computer Science) fresher from Acharya Institute of Technology seeking Full-time Recruitment Associate opportunities.",
    "summary": "Motivated fresher (Passed Out, 2021) with skills in SQL, Problem Solving. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "B.Tech Computer Science Academic Capstone",
        "technologies": [
          "SQL",
          "Problem Solving"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in SQL, Problem Solving."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-047",
    "name": "Harsh Mishra",
    "avatar": "",
    "designation": "Data Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Jaipur",
    "preferredLocations": [
      "Jaipur",
      "Mysuru",
      "Indore",
      "Pune",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Problem Solving",
      "Digital Marketing",
      "Tally",
      "Teamwork"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Computer Engineering)",
    "specialization": "Computer Engineering",
    "college": "Christ University",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 22,
    "minEducationLevel": "Diploma",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "harsh.mishra47@example.com",
    "phone": "+91 9000000047",
    "resumeHeadline": "Pursuing Diploma (Computer Engineering) fresher from Christ University seeking Full-time Data Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Problem Solving, Digital Marketing, Tally, Teamwork. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Engineering Academic Capstone",
        "technologies": [
          "Problem Solving",
          "Digital Marketing",
          "Tally"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Problem Solving, Digital Marketing, Tally."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-048",
    "name": "Riya Patel",
    "avatar": "",
    "designation": "Field Sales Promoter",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Pune",
    "preferredLocations": [
      "Pune",
      "Chennai",
      "Kolkata",
      "Hyderabad",
      "Kochi"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Tally",
      "Communication",
      "JavaScript",
      "Graphic Design",
      "Data Analysis"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Computer Engineering)",
    "specialization": "Computer Engineering",
    "college": "PES University",
    "isTier1College": false,
    "yearOfPassing": 2026,
    "age": 27,
    "minEducationLevel": "Diploma",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "riya.patel48@example.com",
    "phone": "+91 9000000048",
    "resumeHeadline": "Passed Out Diploma (Computer Engineering) fresher from PES University seeking Full-time Field Sales Promoter opportunities.",
    "summary": "Motivated fresher (Passed Out, 2026) with skills in Tally, Communication, JavaScript, Graphic Design, Data Analysis. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Engineering Academic Capstone",
        "technologies": [
          "Tally",
          "Communication",
          "JavaScript"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Tally, Communication, JavaScript."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-049",
    "name": "Manish Iyer",
    "avatar": "",
    "designation": "Accounts Assistant",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Hyderabad",
    "preferredLocations": [
      "Hyderabad",
      "Kolkata",
      "Pune",
      "Ahmedabad",
      "Chennai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Communication",
      "HTML"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Acharya Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 24,
    "minEducationLevel": "12th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "manish.iyer49@example.com",
    "phone": "+91 9000000049",
    "resumeHeadline": "Pursuing 12th fresher from Acharya Institute of Technology seeking Internship Accounts Assistant opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Communication, HTML. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Communication",
          "HTML"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Communication, HTML."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-050",
    "name": "Siddharth Das",
    "avatar": "",
    "designation": "Sales Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Noida",
    "preferredLocations": [
      "Noida",
      "Mumbai",
      "Kolkata",
      "Mysuru",
      "Gurugram"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Digital Marketing",
      "Typing"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 21,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "siddharth.das50@example.com",
    "phone": "+91 9000000050",
    "resumeHeadline": "Pursuing 10th fresher from RV College of Engineering seeking Full-time Sales Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Digital Marketing, Typing. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Digital Marketing",
          "Typing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Digital Marketing, Typing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-051",
    "name": "Riya Sharma",
    "avatar": "",
    "designation": "Digital Marketing Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Ahmedabad",
    "preferredLocations": [
      "Ahmedabad",
      "Kochi",
      "Mumbai",
      "Jaipur",
      "Bengaluru"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "HTML",
      "Problem Solving",
      "Digital Marketing",
      "Recruitment"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Computer Engineering)",
    "specialization": "Computer Engineering",
    "college": "Savitribai Phule Pune University",
    "isTier1College": false,
    "yearOfPassing": 2021,
    "age": 20,
    "minEducationLevel": "Diploma",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "riya.sharma51@example.com",
    "phone": "+91 9000000051",
    "resumeHeadline": "Passed Out Diploma (Computer Engineering) fresher from Savitribai Phule Pune University seeking Internship Digital Marketing Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2021) with skills in HTML, Problem Solving, Digital Marketing, Recruitment. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Engineering Academic Capstone",
        "technologies": [
          "HTML",
          "Problem Solving",
          "Digital Marketing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in HTML, Problem Solving, Digital Marketing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-052",
    "name": "Sneha Mehta",
    "avatar": "",
    "designation": "Field Sales Promoter",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Hyderabad",
    "preferredLocations": [
      "Hyderabad",
      "Kochi",
      "Chennai",
      "Delhi",
      "Noida"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Data Analysis",
      "Python"
    ],
    "secondarySkills": [],
    "degree": "ITI (Computer Operator and Programming Assistant)",
    "specialization": "Computer Operator and Programming Assistant",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 21,
    "minEducationLevel": "ITI",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "sneha.mehta52@example.com",
    "phone": "+91 9000000052",
    "resumeHeadline": "Pursuing ITI (Computer Operator and Programming Assistant) fresher from RV College of Engineering seeking Internship Field Sales Promoter opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Data Analysis, Python. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Operator and Programming Assistant Academic Capstone",
        "technologies": [
          "Data Analysis",
          "Python"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Data Analysis, Python."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-053",
    "name": "Karan Jain",
    "avatar": "",
    "designation": "Customer Support Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Ahmedabad",
    "preferredLocations": [
      "Ahmedabad",
      "Kochi",
      "Kolkata",
      "Gurugram",
      "Noida"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Teamwork",
      "C",
      "Recruitment",
      "Data Analysis"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Christ University",
    "isTier1College": false,
    "yearOfPassing": 2022,
    "age": 28,
    "minEducationLevel": "12th",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "karan.jain53@example.com",
    "phone": "+91 9000000053",
    "resumeHeadline": "Passed Out 12th fresher from Christ University seeking Internship Customer Support Associate opportunities.",
    "summary": "Motivated fresher (Passed Out, 2022) with skills in Teamwork, C, Recruitment, Data Analysis. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Teamwork",
          "C",
          "Recruitment"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Teamwork, C, Recruitment."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-054",
    "name": "Rahul Kapoor",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Gurugram",
    "preferredLocations": [
      "Gurugram",
      "Hyderabad",
      "Bengaluru",
      "Ahmedabad",
      "Jaipur"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Networking",
      "MS Excel",
      "Digital Marketing",
      "Python"
    ],
    "secondarySkills": [],
    "degree": "PG (MBA HR)",
    "specialization": "MBA HR",
    "college": "Dayananda Sagar College",
    "isTier1College": false,
    "yearOfPassing": 2021,
    "age": 21,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "rahul.kapoor54@example.com",
    "phone": "+91 9000000054",
    "resumeHeadline": "Passed Out PG (MBA HR) fresher from Dayananda Sagar College seeking Internship Graphic Designer opportunities.",
    "summary": "Motivated fresher (Passed Out, 2021) with skills in Networking, MS Excel, Digital Marketing, Python. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MBA HR Academic Capstone",
        "technologies": [
          "Networking",
          "MS Excel",
          "Digital Marketing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Networking, MS Excel, Digital Marketing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-055",
    "name": "Ishita Pillai",
    "avatar": "",
    "designation": "Field Sales Promoter",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mumbai",
    "preferredLocations": [
      "Mumbai",
      "Kolkata",
      "Coimbatore",
      "Indore",
      "Noida"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Networking",
      "SQL",
      "Sales",
      "CSS",
      "Teamwork"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Civil Engineering)",
    "specialization": "Civil Engineering",
    "college": "Delhi University",
    "isTier1College": false,
    "yearOfPassing": 2028,
    "age": 20,
    "minEducationLevel": "Diploma",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "ishita.pillai55@example.com",
    "phone": "+91 9000000055",
    "resumeHeadline": "Pursuing Diploma (Civil Engineering) fresher from Delhi University seeking Full-time Field Sales Promoter opportunities.",
    "summary": "Motivated fresher (Pursuing, 2028) with skills in Networking, SQL, Sales, CSS, Teamwork. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Civil Engineering Academic Capstone",
        "technologies": [
          "Networking",
          "SQL",
          "Sales"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Networking, SQL, Sales."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-056",
    "name": "Meera Mehta",
    "avatar": "",
    "designation": "Operations Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kolkata",
    "preferredLocations": [
      "Kolkata",
      "Mumbai",
      "Bengaluru",
      "Kochi",
      "Coimbatore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Networking",
      "C",
      "Customer Service",
      "AutoCAD",
      "Sales"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "PSG College of Arts & Science",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 20,
    "minEducationLevel": "12th",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "meera.mehta56@example.com",
    "phone": "+91 9000000056",
    "resumeHeadline": "Pursuing 12th fresher from PSG College of Arts & Science seeking Full-time Operations Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Networking, C, Customer Service, AutoCAD, Sales. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Networking",
          "C",
          "Customer Service"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Networking, C, Customer Service."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-057",
    "name": "Karan Singh",
    "avatar": "",
    "designation": "Accounts Assistant",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Noida",
    "preferredLocations": [
      "Noida",
      "Bengaluru",
      "Delhi",
      "Coimbatore",
      "Gurugram"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Communication",
      "SQL",
      "C++",
      "Problem Solving",
      "AutoCAD"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Civil Engineering)",
    "specialization": "Civil Engineering",
    "college": "Ramaiah Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 20,
    "minEducationLevel": "Diploma",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "karan.singh57@example.com",
    "phone": "+91 9000000057",
    "resumeHeadline": "Pursuing Diploma (Civil Engineering) fresher from Ramaiah Institute of Technology seeking Full-time Accounts Assistant opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in Communication, SQL, C++, Problem Solving, AutoCAD. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Civil Engineering Academic Capstone",
        "technologies": [
          "Communication",
          "SQL",
          "C++"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Communication, SQL, C++."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-058",
    "name": "Aarav Gupta",
    "avatar": "",
    "designation": "Recruitment Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kochi",
    "preferredLocations": [
      "Kochi",
      "Ahmedabad",
      "Chennai",
      "Hyderabad",
      "Gurugram"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "AutoCAD",
      "Accounting"
    ],
    "secondarySkills": [],
    "degree": "ITI (Computer Operator and Programming Assistant)",
    "specialization": "Computer Operator and Programming Assistant",
    "college": "Amity University",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 24,
    "minEducationLevel": "ITI",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "aarav.gupta58@example.com",
    "phone": "+91 9000000058",
    "resumeHeadline": "Pursuing ITI (Computer Operator and Programming Assistant) fresher from Amity University seeking Internship Recruitment Associate opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in AutoCAD, Accounting. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Operator and Programming Assistant Academic Capstone",
        "technologies": [
          "AutoCAD",
          "Accounting"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in AutoCAD, Accounting."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-059",
    "name": "Vivaan Patel",
    "avatar": "",
    "designation": "Field Sales Promoter",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Ahmedabad",
    "preferredLocations": [
      "Ahmedabad",
      "Indore",
      "Mumbai",
      "Pune",
      "Hyderabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Data Analysis",
      "HTML"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Acharya Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 26,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "vivaan.patel59@example.com",
    "phone": "+91 9000000059",
    "resumeHeadline": "Pursuing 10th fresher from Acharya Institute of Technology seeking Full-time Field Sales Promoter opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Data Analysis, HTML. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Data Analysis",
          "HTML"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Data Analysis, HTML."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-060",
    "name": "Vivaan Das",
    "avatar": "",
    "designation": "Sales Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Delhi",
    "preferredLocations": [
      "Delhi",
      "Noida",
      "Chennai",
      "Pune",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "HTML",
      "Python",
      "Teamwork"
    ],
    "secondarySkills": [],
    "degree": "UG (B.Tech Computer Science)",
    "specialization": "B.Tech Computer Science",
    "college": "Osmania University",
    "isTier1College": false,
    "yearOfPassing": 2028,
    "age": 24,
    "minEducationLevel": "UG",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "vivaan.das60@example.com",
    "phone": "+91 9000000060",
    "resumeHeadline": "Pursuing UG (B.Tech Computer Science) fresher from Osmania University seeking Internship Sales Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2028) with skills in HTML, Python, Teamwork. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "B.Tech Computer Science Academic Capstone",
        "technologies": [
          "HTML",
          "Python",
          "Teamwork"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in HTML, Python, Teamwork."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-061",
    "name": "Nikhil Kumar",
    "avatar": "",
    "designation": "Digital Marketing Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mumbai",
    "preferredLocations": [
      "Mumbai",
      "Ahmedabad",
      "Bengaluru",
      "Gurugram",
      "Indore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Customer Service",
      "Problem Solving",
      "Tally",
      "Recruitment",
      "Digital Marketing"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "New Horizon College",
    "isTier1College": false,
    "yearOfPassing": 2024,
    "age": 23,
    "minEducationLevel": "10th",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "nikhil.kumar61@example.com",
    "phone": "+91 9000000061",
    "resumeHeadline": "Passed Out 10th fresher from New Horizon College seeking Internship Digital Marketing Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2024) with skills in Customer Service, Problem Solving, Tally, Recruitment, Digital Marketing. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Customer Service",
          "Problem Solving",
          "Tally"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Customer Service, Problem Solving, Tally."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-062",
    "name": "Sanjana Reddy",
    "avatar": "",
    "designation": "Operations Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Noida",
    "preferredLocations": [
      "Noida",
      "Jaipur",
      "Delhi",
      "Kochi",
      "Mumbai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Power BI",
      "MS Excel",
      "Problem Solving",
      "Accounting",
      "Typing"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Christ University",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 26,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "sanjana.reddy62@example.com",
    "phone": "+91 9000000062",
    "resumeHeadline": "Pursuing 10th fresher from Christ University seeking Internship Operations Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in Power BI, MS Excel, Problem Solving, Accounting, Typing. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Power BI",
          "MS Excel",
          "Problem Solving"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Power BI, MS Excel, Problem Solving."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-063",
    "name": "Priya Singh",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Pune",
    "preferredLocations": [
      "Pune",
      "Jaipur",
      "Mumbai",
      "Ahmedabad",
      "Coimbatore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Tally",
      "Data Analysis"
    ],
    "secondarySkills": [],
    "degree": "PG (MBA Marketing)",
    "specialization": "MBA Marketing",
    "college": "Christ University",
    "isTier1College": false,
    "yearOfPassing": 2025,
    "age": 21,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "priya.singh63@example.com",
    "phone": "+91 9000000063",
    "resumeHeadline": "Passed Out PG (MBA Marketing) fresher from Christ University seeking Internship HR Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2025) with skills in Tally, Data Analysis. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MBA Marketing Academic Capstone",
        "technologies": [
          "Tally",
          "Data Analysis"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Tally, Data Analysis."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-064",
    "name": "Rahul Mehta",
    "avatar": "",
    "designation": "Customer Support Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Noida",
    "preferredLocations": [
      "Noida",
      "Chennai",
      "Pune",
      "Kochi",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "HTML",
      "Power BI",
      "C",
      "Tally"
    ],
    "secondarySkills": [],
    "degree": "UG (BA English)",
    "specialization": "BA English",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 20,
    "minEducationLevel": "UG",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "rahul.mehta64@example.com",
    "phone": "+91 9000000064",
    "resumeHeadline": "Pursuing UG (BA English) fresher from RV College of Engineering seeking Internship Customer Support Associate opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in HTML, Power BI, C, Tally. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "BA English Academic Capstone",
        "technologies": [
          "HTML",
          "Power BI",
          "C"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in HTML, Power BI, C."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-065",
    "name": "Harsh Singh",
    "avatar": "",
    "designation": "Operations Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Ahmedabad",
      "Noida",
      "Kolkata",
      "Delhi"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Networking",
      "Java",
      "Data Analysis",
      "Customer Service"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Mechanical Engineering)",
    "specialization": "Mechanical Engineering",
    "college": "ITI Bengaluru",
    "isTier1College": false,
    "yearOfPassing": 2026,
    "age": 21,
    "minEducationLevel": "Diploma",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "harsh.singh65@example.com",
    "phone": "+91 9000000065",
    "resumeHeadline": "Passed Out Diploma (Mechanical Engineering) fresher from ITI Bengaluru seeking Part-time Operations Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2026) with skills in Networking, Java, Data Analysis, Customer Service. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Mechanical Engineering Academic Capstone",
        "technologies": [
          "Networking",
          "Java",
          "Data Analysis"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Networking, Java, Data Analysis."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-066",
    "name": "Karan Joshi",
    "avatar": "",
    "designation": "Business Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Ahmedabad",
    "preferredLocations": [
      "Ahmedabad",
      "Pune",
      "Gurugram",
      "Bengaluru",
      "Jaipur"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Recruitment",
      "Data Analysis"
    ],
    "secondarySkills": [],
    "degree": "UG (BBA)",
    "specialization": "BBA",
    "college": "Acharya Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 27,
    "minEducationLevel": "UG",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "karan.joshi66@example.com",
    "phone": "+91 9000000066",
    "resumeHeadline": "Pursuing UG (BBA) fresher from Acharya Institute of Technology seeking Full-time Business Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in Recruitment, Data Analysis. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "BBA Academic Capstone",
        "technologies": [
          "Recruitment",
          "Data Analysis"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Recruitment, Data Analysis."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-067",
    "name": "Vivaan Das",
    "avatar": "",
    "designation": "Data Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Hyderabad",
    "preferredLocations": [
      "Hyderabad",
      "Indore",
      "Pune",
      "Kolkata",
      "Chennai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Problem Solving",
      "Typing",
      "SQL",
      "Digital Marketing",
      "Recruitment"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Electrical Engineering)",
    "specialization": "Electrical Engineering",
    "college": "Ramaiah Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 23,
    "minEducationLevel": "Diploma",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "vivaan.das67@example.com",
    "phone": "+91 9000000067",
    "resumeHeadline": "Pursuing Diploma (Electrical Engineering) fresher from Ramaiah Institute of Technology seeking Part-time Data Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in Problem Solving, Typing, SQL, Digital Marketing, Recruitment. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Electrical Engineering Academic Capstone",
        "technologies": [
          "Problem Solving",
          "Typing",
          "SQL"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Problem Solving, Typing, SQL."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-068",
    "name": "Vivaan Joshi",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Gurugram",
    "preferredLocations": [
      "Gurugram",
      "Indore",
      "Pune",
      "Delhi",
      "Hyderabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Communication",
      "Sales",
      "Power BI",
      "CSS"
    ],
    "secondarySkills": [],
    "degree": "UG (B.Tech Computer Science)",
    "specialization": "B.Tech Computer Science",
    "college": "Ramaiah Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 26,
    "minEducationLevel": "UG",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "vivaan.joshi68@example.com",
    "phone": "+91 9000000068",
    "resumeHeadline": "Pursuing UG (B.Tech Computer Science) fresher from Ramaiah Institute of Technology seeking Full-time Graphic Designer opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in Communication, Sales, Power BI, CSS. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "B.Tech Computer Science Academic Capstone",
        "technologies": [
          "Communication",
          "Sales",
          "Power BI"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Communication, Sales, Power BI."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-069",
    "name": "Manish Sharma",
    "avatar": "",
    "designation": "Data Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 1.8,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mysuru",
    "preferredLocations": [
      "Mysuru",
      "Delhi",
      "Pune",
      "Chennai",
      "Jaipur"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Problem Solving",
      "CSS",
      "JavaScript"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2022,
    "age": 28,
    "minEducationLevel": "10th",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "manish.sharma69@example.com",
    "phone": "+91 9000000069",
    "resumeHeadline": "Passed Out 10th fresher from RV College of Engineering seeking Part-time Data Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2022) with skills in Problem Solving, CSS, JavaScript. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Problem Solving",
          "CSS",
          "JavaScript"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Problem Solving, CSS, JavaScript."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-070",
    "name": "Ishita Gupta",
    "avatar": "",
    "designation": "Data Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mumbai",
    "preferredLocations": [
      "Mumbai",
      "Mysuru",
      "Chennai",
      "Hyderabad",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Customer Service",
      "JavaScript"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Manipal Academy of Higher Education",
    "isTier1College": false,
    "yearOfPassing": 2023,
    "age": 22,
    "minEducationLevel": "12th",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "ishita.gupta70@example.com",
    "phone": "+91 9000000070",
    "resumeHeadline": "Passed Out 12th fresher from Manipal Academy of Higher Education seeking Full-time Data Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2023) with skills in Customer Service, JavaScript. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Customer Service",
          "JavaScript"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Customer Service, JavaScript."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-071",
    "name": "Vivaan Gupta",
    "avatar": "",
    "designation": "Data Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Noida",
    "preferredLocations": [
      "Noida",
      "Kolkata",
      "Hyderabad",
      "Coimbatore",
      "Mysuru"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Data Analysis",
      "C++"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Electrical Engineering)",
    "specialization": "Electrical Engineering",
    "college": "Dayananda Sagar College",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 20,
    "minEducationLevel": "Diploma",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "vivaan.gupta71@example.com",
    "phone": "+91 9000000071",
    "resumeHeadline": "Pursuing Diploma (Electrical Engineering) fresher from Dayananda Sagar College seeking Part-time Data Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Data Analysis, C++. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Electrical Engineering Academic Capstone",
        "technologies": [
          "Data Analysis",
          "C++"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Data Analysis, C++."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-072",
    "name": "Nikhil Sharma",
    "avatar": "",
    "designation": "Data Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Gurugram",
    "preferredLocations": [
      "Gurugram",
      "Kochi",
      "Noida",
      "Mysuru",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Python",
      "AutoCAD"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Computer Engineering)",
    "specialization": "Computer Engineering",
    "college": "Government Polytechnic Bengaluru",
    "isTier1College": false,
    "yearOfPassing": 2022,
    "age": 28,
    "minEducationLevel": "Diploma",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "nikhil.sharma72@example.com",
    "phone": "+91 9000000072",
    "resumeHeadline": "Passed Out Diploma (Computer Engineering) fresher from Government Polytechnic Bengaluru seeking Full-time Data Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2022) with skills in Python, AutoCAD. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Engineering Academic Capstone",
        "technologies": [
          "Python",
          "AutoCAD"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Python, AutoCAD."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-073",
    "name": "Aditi Chauhan",
    "avatar": "",
    "designation": "Digital Marketing Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Delhi",
    "preferredLocations": [
      "Delhi",
      "Noida",
      "Jaipur",
      "Kolkata",
      "Mumbai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Java",
      "Graphic Design",
      "Recruitment",
      "Networking",
      "Typing"
    ],
    "secondarySkills": [],
    "degree": "UG (BA English)",
    "specialization": "BA English",
    "college": "St. Joseph's University",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 21,
    "minEducationLevel": "UG",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "aditi.chauhan73@example.com",
    "phone": "+91 9000000073",
    "resumeHeadline": "Pursuing UG (BA English) fresher from St. Joseph's University seeking Internship Digital Marketing Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in Java, Graphic Design, Recruitment, Networking, Typing. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "BA English Academic Capstone",
        "technologies": [
          "Java",
          "Graphic Design",
          "Recruitment"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Java, Graphic Design, Recruitment."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-074",
    "name": "Sneha Kapoor",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Noida",
    "preferredLocations": [
      "Noida",
      "Coimbatore",
      "Hyderabad",
      "Delhi",
      "Indore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "SQL",
      "Accounting",
      "C",
      "Python"
    ],
    "secondarySkills": [],
    "degree": "PG (MCA)",
    "specialization": "MCA",
    "college": "PES University",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 24,
    "minEducationLevel": "PG",
    "educationStatus": "Pursuing",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "sneha.kapoor74@example.com",
    "phone": "+91 9000000074",
    "resumeHeadline": "Pursuing PG (MCA) fresher from PES University seeking Full-time HR Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in SQL, Accounting, C, Python. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MCA Academic Capstone",
        "technologies": [
          "SQL",
          "Accounting",
          "C"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in SQL, Accounting, C."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-075",
    "name": "Neha Joshi",
    "avatar": "",
    "designation": "Operations Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kolkata",
    "preferredLocations": [
      "Kolkata",
      "Bengaluru",
      "Jaipur",
      "Indore",
      "Coimbatore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Customer Service",
      "Accounting",
      "Digital Marketing",
      "Typing",
      "Communication"
    ],
    "secondarySkills": [],
    "degree": "PG (MBA Marketing)",
    "specialization": "MBA Marketing",
    "college": "Acharya Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 27,
    "minEducationLevel": "PG",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "neha.joshi75@example.com",
    "phone": "+91 9000000075",
    "resumeHeadline": "Pursuing PG (MBA Marketing) fresher from Acharya Institute of Technology seeking Internship Operations Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Customer Service, Accounting, Digital Marketing, Typing, Communication. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MBA Marketing Academic Capstone",
        "technologies": [
          "Customer Service",
          "Accounting",
          "Digital Marketing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Customer Service, Accounting, Digital Marketing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-076",
    "name": "Varun Iyer",
    "avatar": "",
    "designation": "Business Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Ahmedabad",
    "preferredLocations": [
      "Ahmedabad",
      "Gurugram",
      "Pune",
      "Hyderabad",
      "Delhi"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Problem Solving",
      "JavaScript",
      "Digital Marketing",
      "Networking"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Government Polytechnic Bengaluru",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 27,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "varun.iyer76@example.com",
    "phone": "+91 9000000076",
    "resumeHeadline": "Pursuing 10th fresher from Government Polytechnic Bengaluru seeking Part-time Business Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Problem Solving, JavaScript, Digital Marketing, Networking. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Problem Solving",
          "JavaScript",
          "Digital Marketing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Problem Solving, JavaScript, Digital Marketing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-077",
    "name": "Ananya Kumar",
    "avatar": "",
    "designation": "Digital Marketing Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mysuru",
    "preferredLocations": [
      "Mysuru",
      "Mumbai",
      "Delhi",
      "Indore",
      "Bengaluru"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Python",
      "SQL",
      "Typing",
      "Recruitment",
      "MS Excel"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "PES University",
    "isTier1College": false,
    "yearOfPassing": 2026,
    "age": 21,
    "minEducationLevel": "12th",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "ananya.kumar77@example.com",
    "phone": "+91 9000000077",
    "resumeHeadline": "Passed Out 12th fresher from PES University seeking Part-time Digital Marketing Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2026) with skills in Python, SQL, Typing, Recruitment, MS Excel. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Python",
          "SQL",
          "Typing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Python, SQL, Typing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-078",
    "name": "Meera Kapoor",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Chennai",
    "preferredLocations": [
      "Chennai",
      "Delhi",
      "Mumbai",
      "Coimbatore",
      "Kochi"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "HTML",
      "Teamwork",
      "Communication"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "ITI Bengaluru",
    "isTier1College": false,
    "yearOfPassing": 2021,
    "age": 25,
    "minEducationLevel": "10th",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "meera.kapoor78@example.com",
    "phone": "+91 9000000078",
    "resumeHeadline": "Passed Out 10th fresher from ITI Bengaluru seeking Internship Graphic Designer opportunities.",
    "summary": "Motivated fresher (Passed Out, 2021) with skills in HTML, Teamwork, Communication. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "HTML",
          "Teamwork",
          "Communication"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in HTML, Teamwork, Communication."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-079",
    "name": "Meera Pillai",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Gurugram",
    "preferredLocations": [
      "Gurugram",
      "Noida",
      "Mumbai",
      "Pune",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Tally",
      "Accounting"
    ],
    "secondarySkills": [],
    "degree": "ITI (Computer Operator and Programming Assistant)",
    "specialization": "Computer Operator and Programming Assistant",
    "college": "ITI Bengaluru",
    "isTier1College": false,
    "yearOfPassing": 2025,
    "age": 22,
    "minEducationLevel": "ITI",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "meera.pillai79@example.com",
    "phone": "+91 9000000079",
    "resumeHeadline": "Passed Out ITI (Computer Operator and Programming Assistant) fresher from ITI Bengaluru seeking Internship Graphic Designer opportunities.",
    "summary": "Motivated fresher (Passed Out, 2025) with skills in Tally, Accounting. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Operator and Programming Assistant Academic Capstone",
        "technologies": [
          "Tally",
          "Accounting"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Tally, Accounting."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-080",
    "name": "Rahul Verma",
    "avatar": "",
    "designation": "Customer Support Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Noida",
    "preferredLocations": [
      "Noida",
      "Jaipur",
      "Bengaluru",
      "Mysuru",
      "Pune"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Power BI",
      "Tally",
      "AutoCAD"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Ramaiah Institute of Technology",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 26,
    "minEducationLevel": "12th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "rahul.verma80@example.com",
    "phone": "+91 9000000080",
    "resumeHeadline": "Pursuing 12th fresher from Ramaiah Institute of Technology seeking Internship Customer Support Associate opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Power BI, Tally, AutoCAD. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Power BI",
          "Tally",
          "AutoCAD"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Power BI, Tally, AutoCAD."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-081",
    "name": "Ishita Rao",
    "avatar": "",
    "designation": "Operations Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Pune",
      "Kolkata",
      "Mysuru",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Typing",
      "Communication",
      "Digital Marketing",
      "MS Excel",
      "Data Analysis"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "PES University",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 23,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "ishita.rao81@example.com",
    "phone": "+91 9000000081",
    "resumeHeadline": "Pursuing 10th fresher from PES University seeking Part-time Operations Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in Typing, Communication, Digital Marketing, MS Excel, Data Analysis. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Typing",
          "Communication",
          "Digital Marketing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Typing, Communication, Digital Marketing."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-082",
    "name": "Karan Mishra",
    "avatar": "",
    "designation": "Recruitment Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Hyderabad",
    "preferredLocations": [
      "Hyderabad",
      "Noida",
      "Bengaluru",
      "Delhi",
      "Chennai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Digital Marketing",
      "Java"
    ],
    "secondarySkills": [],
    "degree": "PG (MCA)",
    "specialization": "MCA",
    "college": "Dayananda Sagar College",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 25,
    "minEducationLevel": "PG",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "karan.mishra82@example.com",
    "phone": "+91 9000000082",
    "resumeHeadline": "Pursuing PG (MCA) fresher from Dayananda Sagar College seeking Part-time Recruitment Associate opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in Digital Marketing, Java. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MCA Academic Capstone",
        "technologies": [
          "Digital Marketing",
          "Java"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Digital Marketing, Java."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-083",
    "name": "Aditya Rao",
    "avatar": "",
    "designation": "Sales Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Delhi",
      "Pune",
      "Kochi",
      "Chennai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "C++",
      "CSS"
    ],
    "secondarySkills": [],
    "degree": "UG (B.Tech Computer Science)",
    "specialization": "B.Tech Computer Science",
    "college": "Bangalore University",
    "isTier1College": false,
    "yearOfPassing": 2023,
    "age": 25,
    "minEducationLevel": "UG",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "aditya.rao83@example.com",
    "phone": "+91 9000000083",
    "resumeHeadline": "Passed Out UG (B.Tech Computer Science) fresher from Bangalore University seeking Part-time Sales Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2023) with skills in C++, CSS. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "B.Tech Computer Science Academic Capstone",
        "technologies": [
          "C++",
          "CSS"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in C++, CSS."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-084",
    "name": "Arjun Gupta",
    "avatar": "",
    "designation": "Accounts Assistant",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Pune",
    "preferredLocations": [
      "Pune",
      "Chennai",
      "Jaipur",
      "Kochi",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Data Analysis",
      "Problem Solving",
      "Accounting",
      "Recruitment",
      "Teamwork"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2026,
    "age": 26,
    "minEducationLevel": "12th",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "arjun.gupta84@example.com",
    "phone": "+91 9000000084",
    "resumeHeadline": "Passed Out 12th fresher from RV College of Engineering seeking Internship Accounts Assistant opportunities.",
    "summary": "Motivated fresher (Passed Out, 2026) with skills in Data Analysis, Problem Solving, Accounting, Recruitment, Teamwork. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Data Analysis",
          "Problem Solving",
          "Accounting"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Data Analysis, Problem Solving, Accounting."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-085",
    "name": "Aditya Pillai",
    "avatar": "",
    "designation": "Digital Marketing Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Ahmedabad",
    "preferredLocations": [
      "Ahmedabad",
      "Mumbai",
      "Mysuru",
      "Kochi",
      "Jaipur"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Data Analysis",
      "Communication",
      "Customer Service",
      "Tally"
    ],
    "secondarySkills": [],
    "degree": "ITI (Electrician)",
    "specialization": "Electrician",
    "college": "PES University",
    "isTier1College": false,
    "yearOfPassing": 2026,
    "age": 24,
    "minEducationLevel": "ITI",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "aditya.pillai85@example.com",
    "phone": "+91 9000000085",
    "resumeHeadline": "Passed Out ITI (Electrician) fresher from PES University seeking Full-time Digital Marketing Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2026) with skills in Data Analysis, Communication, Customer Service, Tally. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Electrician Academic Capstone",
        "technologies": [
          "Data Analysis",
          "Communication",
          "Customer Service"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Data Analysis, Communication, Customer Service."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-086",
    "name": "Nikhil Chauhan",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Bengaluru",
      "Gurugram",
      "Jaipur",
      "Ahmedabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Communication",
      "Data Analysis",
      "Java"
    ],
    "secondarySkills": [],
    "degree": "ITI (Computer Operator and Programming Assistant)",
    "specialization": "Computer Operator and Programming Assistant",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2026,
    "age": 20,
    "minEducationLevel": "ITI",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "nikhil.chauhan86@example.com",
    "phone": "+91 9000000086",
    "resumeHeadline": "Passed Out ITI (Computer Operator and Programming Assistant) fresher from RV College of Engineering seeking Full-time Graphic Designer opportunities.",
    "summary": "Motivated fresher (Passed Out, 2026) with skills in Communication, Data Analysis, Java. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Operator and Programming Assistant Academic Capstone",
        "technologies": [
          "Communication",
          "Data Analysis",
          "Java"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Communication, Data Analysis, Java."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-087",
    "name": "Ananya Verma",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 3.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Gurugram",
      "Kochi",
      "Kolkata",
      "Indore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Sales",
      "Digital Marketing",
      "AutoCAD",
      "Accounting"
    ],
    "secondarySkills": [],
    "degree": "ITI (Welder)",
    "specialization": "Welder",
    "college": "Government Polytechnic Bengaluru",
    "isTier1College": false,
    "yearOfPassing": 2021,
    "age": 26,
    "minEducationLevel": "ITI",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "ananya.verma87@example.com",
    "phone": "+91 9000000087",
    "resumeHeadline": "Passed Out ITI (Welder) fresher from Government Polytechnic Bengaluru seeking Part-time HR Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2021) with skills in Sales, Digital Marketing, AutoCAD, Accounting. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Welder Academic Capstone",
        "technologies": [
          "Sales",
          "Digital Marketing",
          "AutoCAD"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Sales, Digital Marketing, AutoCAD."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-088",
    "name": "Sneha Reddy",
    "avatar": "",
    "designation": "Data Analyst Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Ahmedabad",
    "preferredLocations": [
      "Ahmedabad",
      "Noida",
      "Mumbai",
      "Mysuru",
      "Indore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Customer Service",
      "Tally",
      "Recruitment"
    ],
    "secondarySkills": [],
    "degree": "ITI (Electrician)",
    "specialization": "Electrician",
    "college": "ITI Bengaluru",
    "isTier1College": false,
    "yearOfPassing": 2024,
    "age": 22,
    "minEducationLevel": "ITI",
    "educationStatus": "Passed Out",
    "jobPreference": "Full-time",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "sneha.reddy88@example.com",
    "phone": "+91 9000000088",
    "resumeHeadline": "Passed Out ITI (Electrician) fresher from ITI Bengaluru seeking Full-time Data Analyst Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2024) with skills in Customer Service, Tally, Recruitment. Preferred job type: Full-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Electrician Academic Capstone",
        "technologies": [
          "Customer Service",
          "Tally",
          "Recruitment"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Customer Service, Tally, Recruitment."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-089",
    "name": "Pooja Rao",
    "avatar": "",
    "designation": "Sales Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mysuru",
    "preferredLocations": [
      "Mysuru",
      "Delhi",
      "Chennai",
      "Ahmedabad",
      "Coimbatore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "C++",
      "Customer Service",
      "MS Excel",
      "Tally",
      "HTML"
    ],
    "secondarySkills": [],
    "degree": "PG (MA English)",
    "specialization": "MA English",
    "college": "St. Joseph's University",
    "isTier1College": false,
    "yearOfPassing": 2023,
    "age": 21,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "pooja.rao89@example.com",
    "phone": "+91 9000000089",
    "resumeHeadline": "Passed Out PG (MA English) fresher from St. Joseph's University seeking Internship Sales Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2023) with skills in C++, Customer Service, MS Excel, Tally, HTML. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MA English Academic Capstone",
        "technologies": [
          "C++",
          "Customer Service",
          "MS Excel"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in C++, Customer Service, MS Excel."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-090",
    "name": "Ishita Gupta",
    "avatar": "",
    "designation": "Technical Support Engineer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mumbai",
    "preferredLocations": [
      "Mumbai",
      "Kochi",
      "Mysuru",
      "Hyderabad",
      "Kolkata"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Teamwork",
      "Sales",
      "SQL"
    ],
    "secondarySkills": [],
    "degree": "PG (MCA)",
    "specialization": "MCA",
    "college": "Mount Carmel College",
    "isTier1College": false,
    "yearOfPassing": 2022,
    "age": 28,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "ishita.gupta90@example.com",
    "phone": "+91 9000000090",
    "resumeHeadline": "Passed Out PG (MCA) fresher from Mount Carmel College seeking Part-time Technical Support Engineer opportunities.",
    "summary": "Motivated fresher (Passed Out, 2022) with skills in Teamwork, Sales, SQL. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MCA Academic Capstone",
        "technologies": [
          "Teamwork",
          "Sales",
          "SQL"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Teamwork, Sales, SQL."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-091",
    "name": "Nikhil Verma",
    "avatar": "",
    "designation": "Accounts Assistant",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Delhi",
    "preferredLocations": [
      "Delhi",
      "Ahmedabad",
      "Coimbatore",
      "Pune",
      "Gurugram"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Networking",
      "JavaScript",
      "Tally"
    ],
    "secondarySkills": [],
    "degree": "PG (M.Com)",
    "specialization": "M.Com",
    "college": "Savitribai Phule Pune University",
    "isTier1College": false,
    "yearOfPassing": 2028,
    "age": 24,
    "minEducationLevel": "PG",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "nikhil.verma91@example.com",
    "phone": "+91 9000000091",
    "resumeHeadline": "Pursuing PG (M.Com) fresher from Savitribai Phule Pune University seeking Internship Accounts Assistant opportunities.",
    "summary": "Motivated fresher (Pursuing, 2028) with skills in Networking, JavaScript, Tally. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "M.Com Academic Capstone",
        "technologies": [
          "Networking",
          "JavaScript",
          "Tally"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Networking, JavaScript, Tally."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-092",
    "name": "Harsh Das",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Noida",
    "preferredLocations": [
      "Noida",
      "Kolkata",
      "Kochi",
      "Indore",
      "Chennai"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Communication",
      "Recruitment",
      "C",
      "Customer Service"
    ],
    "secondarySkills": [],
    "degree": "UG (BBA)",
    "specialization": "BBA",
    "college": "Amity University",
    "isTier1College": false,
    "yearOfPassing": 2021,
    "age": 20,
    "minEducationLevel": "UG",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "harsh.das92@example.com",
    "phone": "+91 9000000092",
    "resumeHeadline": "Passed Out UG (BBA) fresher from Amity University seeking Part-time HR Executive opportunities.",
    "summary": "Motivated fresher (Passed Out, 2021) with skills in Communication, Recruitment, C, Customer Service. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "BBA Academic Capstone",
        "technologies": [
          "Communication",
          "Recruitment",
          "C"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Communication, Recruitment, C."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-093",
    "name": "Rahul Patel",
    "avatar": "",
    "designation": "Software Developer Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Chennai",
    "preferredLocations": [
      "Chennai",
      "Mumbai",
      "Gurugram",
      "Kolkata",
      "Indore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Data Analysis",
      "Customer Service",
      "MS Excel"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Loyola College",
    "isTier1College": false,
    "yearOfPassing": 2027,
    "age": 20,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "rahul.patel93@example.com",
    "phone": "+91 9000000093",
    "resumeHeadline": "Pursuing 10th fresher from Loyola College seeking Internship Software Developer Trainee opportunities.",
    "summary": "Motivated fresher (Pursuing, 2027) with skills in Data Analysis, Customer Service, MS Excel. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "Data Analysis",
          "Customer Service",
          "MS Excel"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Data Analysis, Customer Service, MS Excel."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-094",
    "name": "Rohan Rao",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 1.8,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Delhi",
    "preferredLocations": [
      "Delhi",
      "Pune",
      "Bengaluru",
      "Indore",
      "Hyderabad"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Communication",
      "Tally",
      "C"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "Jain University",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 28,
    "minEducationLevel": "12th",
    "educationStatus": "Pursuing",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 3,
    "industry": "Entry Level / Campus",
    "email": "rohan.rao94@example.com",
    "phone": "+91 9000000094",
    "resumeHeadline": "Pursuing 12th fresher from Jain University seeking Internship HR Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in Communication, Tally, C. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Communication",
          "Tally",
          "C"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Communication, Tally, C."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-095",
    "name": "Aarav Kumar",
    "avatar": "",
    "designation": "HR Executive",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kochi",
    "preferredLocations": [
      "Kochi",
      "Chennai",
      "Kolkata",
      "Coimbatore",
      "Jaipur"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "JavaScript",
      "Tally",
      "Java",
      "Communication"
    ],
    "secondarySkills": [],
    "degree": "10th",
    "specialization": "General",
    "college": "Dayananda Sagar College",
    "isTier1College": false,
    "yearOfPassing": 2030,
    "age": 26,
    "minEducationLevel": "10th",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 4,
    "industry": "Entry Level / Campus",
    "email": "aarav.kumar95@example.com",
    "phone": "+91 9000000095",
    "resumeHeadline": "Pursuing 10th fresher from Dayananda Sagar College seeking Part-time HR Executive opportunities.",
    "summary": "Motivated fresher (Pursuing, 2030) with skills in JavaScript, Tally, Java, Communication. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "10th Academic Capstone",
        "technologies": [
          "JavaScript",
          "Tally",
          "Java"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in JavaScript, Tally, Java."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-096",
    "name": "Arjun Pillai",
    "avatar": "",
    "designation": "Graphic Designer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Kolkata",
    "preferredLocations": [
      "Kolkata",
      "Bengaluru",
      "Ahmedabad",
      "Indore",
      "Jaipur"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Digital Marketing",
      "MS Excel",
      "Teamwork",
      "Customer Service"
    ],
    "secondarySkills": [],
    "degree": "PG (MBA HR)",
    "specialization": "MBA HR",
    "college": "Dayananda Sagar College",
    "isTier1College": false,
    "yearOfPassing": 2025,
    "age": 22,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 5,
    "industry": "Entry Level / Campus",
    "email": "arjun.pillai96@example.com",
    "phone": "+91 9000000096",
    "resumeHeadline": "Passed Out PG (MBA HR) fresher from Dayananda Sagar College seeking Internship Graphic Designer opportunities.",
    "summary": "Motivated fresher (Passed Out, 2025) with skills in Digital Marketing, MS Excel, Teamwork, Customer Service. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MBA HR Academic Capstone",
        "technologies": [
          "Digital Marketing",
          "MS Excel",
          "Teamwork"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Digital Marketing, MS Excel, Teamwork."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-097",
    "name": "Riya Patel",
    "avatar": "",
    "designation": "Software Developer Trainee",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 1.8,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Delhi",
    "preferredLocations": [
      "Delhi",
      "Hyderabad",
      "Kolkata",
      "Mysuru",
      "Coimbatore"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Recruitment",
      "Sales"
    ],
    "secondarySkills": [],
    "degree": "Diploma (Computer Engineering)",
    "specialization": "Computer Engineering",
    "college": "Bangalore University",
    "isTier1College": false,
    "yearOfPassing": 2023,
    "age": 23,
    "minEducationLevel": "Diploma",
    "educationStatus": "Passed Out",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 6,
    "industry": "Entry Level / Campus",
    "email": "riya.patel97@example.com",
    "phone": "+91 9000000097",
    "resumeHeadline": "Passed Out Diploma (Computer Engineering) fresher from Bangalore University seeking Part-time Software Developer Trainee opportunities.",
    "summary": "Motivated fresher (Passed Out, 2023) with skills in Recruitment, Sales. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "Computer Engineering Academic Capstone",
        "technologies": [
          "Recruitment",
          "Sales"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Recruitment, Sales."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-098",
    "name": "Aditya Joshi",
    "avatar": "",
    "designation": "Technical Support Engineer",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4.5,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Coimbatore",
    "preferredLocations": [
      "Coimbatore",
      "Ahmedabad",
      "Kochi",
      "Hyderabad",
      "Jaipur"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Customer Service",
      "Networking"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2028,
    "age": 26,
    "minEducationLevel": "12th",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 7,
    "industry": "Entry Level / Campus",
    "email": "aditya.joshi98@example.com",
    "phone": "+91 9000000098",
    "resumeHeadline": "Pursuing 12th fresher from RV College of Engineering seeking Part-time Technical Support Engineer opportunities.",
    "summary": "Motivated fresher (Pursuing, 2028) with skills in Customer Service, Networking. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "Customer Service",
          "Networking"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Customer Service, Networking."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-099",
    "name": "Sanjana Nair",
    "avatar": "",
    "designation": "Recruitment Associate",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 4,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Hyderabad",
    "preferredLocations": [
      "Hyderabad",
      "Coimbatore",
      "Mysuru",
      "Gurugram",
      "Bengaluru"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "CSS",
      "Communication"
    ],
    "secondarySkills": [],
    "degree": "12th",
    "specialization": "General",
    "college": "RV College of Engineering",
    "isTier1College": false,
    "yearOfPassing": 2029,
    "age": 27,
    "minEducationLevel": "12th",
    "educationStatus": "Pursuing",
    "jobPreference": "Part-time",
    "lastActiveDaysAgo": 1,
    "industry": "Entry Level / Campus",
    "email": "sanjana.nair99@example.com",
    "phone": "+91 9000000099",
    "resumeHeadline": "Pursuing 12th fresher from RV College of Engineering seeking Part-time Recruitment Associate opportunities.",
    "summary": "Motivated fresher (Pursuing, 2029) with skills in CSS, Communication. Preferred job type: Part-time.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "12th Academic Capstone",
        "technologies": [
          "CSS",
          "Communication"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in CSS, Communication."
      }
    ],
    "certifications": []
  },
  {
    "id": "fresher-100",
    "name": "Sanjana Kumar",
    "avatar": "",
    "designation": "Accounts Assistant",
    "currentCompany": "Fresher (Open to Work)",
    "totalExperienceYears": 0,
    "currentCtcLpa": 0,
    "expectedCtcLpa": 2.2,
    "noticePeriodDays": 0,
    "noticeStatusText": "Immediate Joiner",
    "currentLocation": "Mysuru",
    "preferredLocations": [
      "Mysuru",
      "Ahmedabad",
      "Pune",
      "Mumbai",
      "Delhi"
    ],
    "openToRelocate": true,
    "workMode": "On-site",
    "primarySkills": [
      "Java",
      "Customer Service",
      "Digital Marketing",
      "Sales"
    ],
    "secondarySkills": [],
    "degree": "PG (MCA)",
    "specialization": "MCA",
    "college": "PSG College of Arts & Science",
    "isTier1College": false,
    "yearOfPassing": 2024,
    "age": 28,
    "minEducationLevel": "PG",
    "educationStatus": "Passed Out",
    "jobPreference": "Internship",
    "lastActiveDaysAgo": 2,
    "industry": "Entry Level / Campus",
    "email": "sanjana.kumar100@example.com",
    "phone": "+91 9000000100",
    "resumeHeadline": "Passed Out PG (MCA) fresher from PSG College of Arts & Science seeking Internship Accounts Assistant opportunities.",
    "summary": "Motivated fresher (Passed Out, 2024) with skills in Java, Customer Service, Digital Marketing, Sales. Preferred job type: Internship.",
    "experienceHistory": [],
    "projects": [
      {
        "title": "MCA Academic Capstone",
        "technologies": [
          "Java",
          "Customer Service",
          "Digital Marketing"
        ],
        "description": "Completed hands-on academic coursework and practical assignments in Java, Customer Service, Digital Marketing."
      }
    ],
    "certifications": []
  }
];
