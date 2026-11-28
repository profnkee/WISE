export const IMPORTANT_DATES = [
  { milestone: "Paper Submission Open", date: "August 10, 2026" },
  { milestone: "Paper Submission Closes", date: "December 15, 2026" },
  { milestone: "Paper Acceptance Notification", date: "February 10, 2027" },
  { milestone: "Early Bird Registration Opens", date: "February 10, 2027" },
  { milestone: "Early Bird Registration Closes", date: "February 28, 2027" },
  { milestone: "Standard Registration Opens", date: "March 1, 2027" },
  { milestone: "Last Date of Camera Ready", date: "February 28, 2027" },
  { milestone: "Last Date of Standard Registration", date: "March 15, 2027" },
  { milestone: "Conference", date: "April 01–03, 2027" },
];

export const TRACKS = [
  {
    id: "Track 01",
    title:
      "Electrical Power, Renewable Energy and Smart Grids",
    topics: [],
  },
  {
    id: "Track 02",
    title:
      "Electronics, Communication and Embedded Systems",
    topics: [],
  },
  {
    id: "Track 03",
    title:
      "Mechatronic, Robotics, IoT and Automation",
    topics: [],
  },
  {
    id: "Track 04",
    title:
      "Artificial Intelligence, Data Analytics, Cybersecurity and Intelligent Systems",
    topics: [],
  },
  {
    id: "Track 05",
    title:
      "Innovation, Entrepreneurship and Emerging Technologies",
    topics: [],
  },
  {
    id: "Track 06",
    title:
      "Healthcare, Bioengineering and Sustainable Agriculture",
    topics: [],
  },
  {
    id: "Track 07",
    title:
      "Finance, Business Intelligence, Education and Digital Transformation",
    topics: [],
  },
];

export const SPECIAL_SESSION_TOPICS = [
  "AI-Driven Microgrid and Decentralized Decarbonizing Power Systems",
  "Sustainable Advancement in the Integration of Renewable Energy and EV Power Processing",
  "Computational Intelligence and AI Techniques: Advances and Challenges",
  "Advanced Computational Techniques for Efficient Operation & Management of Distribution Networks Integrating Renewables",
  "Advancements in Electrified Transportation, Wireless Power Transfer, Next-Generation Power Electronics, and AI-Driven Power System Security",
  "Power Electronics — Converter Circuit, Control and Applications",
  "Recent Advances in Control and Security Technologies for Renewable Energy Systems",
  "Empowering Grid Reliability: Optimization-Driven Approaches to Power System Stability",
  "Renewable Energy Integration, Sustainability, and Optimization for Smart Grid Systems",
  "Dynamic Electricity Pricing with Renewable Energy and Virtual Energy Storage Systems",
  "AI Applications in Healthcare and Life Sciences",
  "Designing Autonomous Electric Vehicles: AI, Sensing, and Control Challenges",
  "Emerging Trends and Innovations in Power System Protection",
  "Self-Organizing Intelligent Systems for Resilient and Secure Renewable Integration",
  "Resilient Control Methods and Energy Management in Vehicle to Smart Grid Integration",
];

export const AWARDS = [
  {
    title: "Best Paper Award",
    description:
      "Recognizes the most outstanding research paper presented at the conference, one award for each conference track.",
    prize: "$1,000",
  },
  {
    title: "Young Researcher Award",
    description:
      "Presented to an early-career researcher demonstrating significant potential.",
    prize: "$750",
  },
  {
    title: "Innovative Solution Award",
    description:
      "Honors a project proposing a unique, practical solution to a critical engineering problem.",
    prize: "$1,200",
  },
  {
    title: "Best Presentation Award",
    description:
      "Given to the presenter delivering the most engaging and effective presentation.",
    prize: "$500",
  },

  {
    title: "Women Researcher Award",
    description:
      "The WIERISE 2027 recognizes an outstanding woman researcher who has made significant research.",
    prize: "$800",
  },
  {
    title: "Best Poster Paper Award",
    description:
      "Recognizes research demonstrating long-term impact on sustainability.",
    prize: "$800",
  },
];

export const REGISTRATION_DEADLINES = {
  earlyBird: "Up to February 20, 2027",
  standard: "After February 20, 2027",
};

export const REGISTRATION_FEES = [
  {
    category: "Non-IEEE Member (Academia/Industry)",
    earlyBird: { inVirtual: "₹8,000", inPhysical: "₹9,000", foreignVirtual: "$330", foreignPhysical: "$380" },
    standard: { inVirtual: "₹8,500", inPhysical: "₹9,500", foreignVirtual: "$380", foreignPhysical: "$430" },
  },
  {
    category: "IEEE Member (Academia/Industry)",
    earlyBird: { inVirtual: "₹6,500", inPhysical: "₹7,500", foreignVirtual: "$280", foreignPhysical: "$330" },
    standard: { inVirtual: "₹7,000", inPhysical: "₹8,000", foreignVirtual: "$330", foreignPhysical: "$380" },
  },
  {
    category: "Non-IEEE Member (Student)",
    earlyBird: { inVirtual: "₹6,000", inPhysical: "₹7,000", foreignVirtual: "$270", foreignPhysical: "$320" },
    standard: { inVirtual: "₹6,500", inPhysical: "₹7,500", foreignVirtual: "$320", foreignPhysical: "$370" },
  },
  {
    category: "IEEE Member (Student)",
    earlyBird: { inVirtual: "₹5,000", inPhysical: "₹6,000", foreignVirtual: "$220", foreignPhysical: "$270" },
    standard: { inVirtual: "₹5,500", inPhysical: "₹6,500", foreignVirtual: "$270", foreignPhysical: "$320" },
  },
  {
    category: "Student Attendee (Non-Author)",
    earlyBird: { inVirtual: "₹2,500", inPhysical: "₹3,500", foreignVirtual: "$120", foreignPhysical: "$170" },
    standard: { inVirtual: "₹3,000", inPhysical: "₹4,000", foreignVirtual: "$170", foreignPhysical: "$220" },
  },
  {
    category: "Professional Attendee (Non-Author)",
    earlyBird: { inVirtual: "₹3,000", inPhysical: "₹4,000", foreignVirtual: "$150", foreignPhysical: "$210" },
    standard: { inVirtual: "₹3,500", inPhysical: "₹4,500", foreignVirtual: "$180", foreignPhysical: "$260" },
  },
];

export const BANK_DETAILS = [
  { label: "Account Name", value: "NIT Jamshedpur Research and Technology" },
  { label: "Account Number", value: "38246478714" },
  { label: "Bank Name", value: "State Bank of India" },
  { label: "Branch Name", value: "NIT Jamshedpur" },
  { label: "IFSC Code", value: "SBIN0001882" },
  { label: "MICR Code", value: "831002004" },
  { label: "SWIFT Code", value: "SBININBB761" },
  {
    label: "Payment Remark",
    value: "WIE-RISE_Paper ID (e.g., WIE-RISE_157XXXX)",
  },
];

export const FAQS = [
  {
    q: "When and where will WIE-RISE 2027 be held?",
    a: "The conference will be held April 01–03, 2027 in hybrid mode at NIT Jamshedpur, Adityapur, Jamshedpur, Jharkhand, India.",
  },
  {
    q: "How do I submit a paper?",
    a: "Prospective authors submit a 6-page IEEE two-column format paper electronically. See the Paper Submission Guidelines and Call for Papers pages for the full process and templates.",
  },
  {
    q: "What is the last date for paper submission?",
    a: "The last date of submission is December 01, 2026. See the Important Dates page for the full schedule.",
  },
  {
    q: "Is there a registration fee, and what does it cover?",
    a: "Yes — fees vary by IEEE membership, student/professional status, and virtual/physical mode. See the Registration page for the full fee table. Each full registration covers one paper of up to 6 pages.",
  },
  {
    q: "Will accepted papers be published in IEEE Xplore?",
    a: "Accepted and presented papers will be submitted for possible inclusion in the IEEE Xplore Digital Library, subject to IEEE quality review.",
  },
  {
    q: "Can I propose a Special Session?",
    a: "Yes. Organizers can propose Special Sessions on focused, emerging topics. See the Call for Special Session page for the process and deadline.",
  },
  {
    q: "Who do I contact for further queries?",
    a: "You can reach the organizing team at wierise@nitjsr.ac.in or krnishant125@gmail.com.",
  },
];

export const SPECIAL_SESSION_PAPERS = [
  {
    label: "Special Session 1",
    title:
      "Emerging Technologies in Renewable Energy, Power Electronics and Intelligent Electric Mobility (ETREPE-IEM)",
    pdf: "https://drive.google.com/file/d/1dziFMOZtsvAWlWVnJLA8CfXYxuTFGiuU/view",
    faculty: [
      { name: "Dr. Anamika Das", affiliation: "R. V. S. College of Engg and Technology, Jamshedpur", email: "u.zenith@gmail.com" },
      { name: "Dr. Saibal Manna", affiliation: "ABES Engineering College, Ghaziabad", email: "saibal.manna@abes.ac.in" },
      { name: "Dr. Bhupender Sharma", affiliation: "ABES Engineering College, Ghaziabad", email: "bhupender.sharma@abes.ac.in" },
      { name: "Dr. Vivek Saxena", affiliation: "ABES Engineering College, Ghaziabad", email: "vivek.saxena@abes.ac.in" },
    ],
  },
  {
    label: "Special Session 2",
    title:
      "Renewable Energy Integration, Sustainability, and Optimization for Smart Grid Systems",
    pdf: "https://drive.google.com/file/d/1BbZa4Gj8Nl9x0WamTUMrZ0QBDIhk7N2x/view",
    faculty: [
      { name: "Dr. Samita Rani Pani", affiliation: "KIIT Deemed to be University, Bhubaneswar, Odisha", email: "samita.panifel@kiit.ac.in" },
      { name: "Dr. Manoj Kumar Kar", affiliation: "Tolani Maritime Institute, Pune", email: "manojkar132@gmail.com" },
      { name: "Dr. Pallav Kumar Bera", affiliation: "Western Kentucky University, KY, USA", email: "pallav.bera@wku.edu" },
      { name: "Dr. Pratap Chandra Pradhan", affiliation: "DRIEMS University, Odisha", email: "pratap_pin@yahoo.com" },
    ],
  },
  {
    label: "Special Session 3",
    title:
      "AI-Driven Energy Storage and Electric Mobility Solutions for Resilient Renewable Power Markets",
    pdf: "https://drive.google.com/file/d/1iOoor5AJzLEVFuVFxQIXwRzWEXHFGq3D/view",
    faculty: [
      { name: "Dr. Debani Prasad Mishra", affiliation: "IIIT Bhubaneswar", email: "debani@iiit-bh.ac.in" },
      { name: "Dr. Jayanta Kumar Sahu", affiliation: "Vignan's Institute of Information Technology, Visakhapatnam", email: "jayanta@vignaniit.edu.in" },
      { name: "Dr. Surender Reddy Salkuti", affiliation: "Woosong University, Daejeon, South Korea", email: "surender@wsu.ac.kr" },
    ],
  },
  {
    label: "Special Session 4",
    title: "Integration of Renewable Energy & Electric Vehicle in Modern Power Systems",
    pdf: "https://drive.google.com/file/d/1rHBC7OFhk7vHlKSl1sAy-7L66zkxwFro/view",
    faculty: [
      { name: "Dr. Monalisa Biswal", affiliation: "National Institute of Technology, Raipur", email: "mbiswal.ele@nitrr.ac.in" },
      { name: "Dr. Papia Ray", affiliation: "National Institute of Technical Teachers Training & Research, Kolkata", email: "papiaray@nitttrkol.ac.in" },
      { name: "Dr. Hasmat Mallick", affiliation: "Universiti Teknologi Malaysia (UTM), Malaysia", email: "hasmat@utm.my" },
    ],
  },
  {
    label: "Special Session 5",
    title:
      "Resilient and Intelligent Microgrids with Electric Vehicle Integration: Advanced Power System Protection, Control and Energy Management",
    pdf: "https://drive.google.com/file/d/1P7aoCPzAPnGrGLWdrVFFRNl7ll765Jlh/view",
    faculty: [
      { name: "Dr. Munna Kumar", affiliation: "Adsul's Technical Campus, Ahilyanagar, Maharashtra", email: "meakmunna@gmail.com" },
      { name: "Dr. Deepak Kumar Singh", affiliation: "Government Polytechnic, Aurangabad, Bihar", email: "dksingh1946@gmail.com" },
      { name: "Dr. Salauddin Ansari", affiliation: "Government Polytechnic, Motihari, Bihar", email: "sallu.oist786@gmail.com" },
      { name: "Dr. Deblina Maity", affiliation: "Datta Meghe College of Engineering", email: "deblina14@gmail.com" },
    ],
  },
  {
    label: "Special Session 6",
    title: "Emerging Trends in Smart Grids, Renewable Energy and Power Quality Management",
    pdf: "https://drive.google.com/file/d/10m15pAKKW21o8vfl-BDcYlNugAfdJGB8/view",
    faculty: [
      { name: "Dr. Ramjee Prasad Gupta", affiliation: "MIT Muzaffarpur, Bihar", email: "rpgupta@mitmuzaffarpur.org" },
      { name: "Dr. Shagufta Khan", affiliation: "Nalanda College of Engineering, Bihar", email: "shagufta.khan.nce@gmail.com" },
      { name: "Dr. Dhananjay Kumar", affiliation: "Government Engineering College, Siwan, Bihar", email: "dhananjaymanit23@gmail.com" },
      { name: "Dr. Asma Aziz", affiliation: "Edith Cowan University", email: "asma.aziz@ecu.edu.au" },
    ],
  },
  {
    label: "Special Session 7",
    title:
      "Artificial Intelligence and Emerging Technologies for Smart and Sustainable Engineering (AIET-SSE)",
    pdf: "https://drive.google.com/file/d/1xVbtTJOwzPxPwDzZmjirKQe1zYsgIosD/view",
    faculty: [
      { name: "Dr. Shravan Kumar Yadav", affiliation: "SR University, Warangal", email: "callshravanjsr@gmail.com" },
      { name: "Dr. Mantosh Kumar", affiliation: "Srinath University, Jamshedpur", email: "mantosh.nith@gmail.com" },
      { name: "Dr. Anamika Yadav", affiliation: "NIT Raipur", email: "ayadav.ele@nitrr.ac.in" },
      { name: "Dr. Nilesh V. Ingale", affiliation: "KCES's College of Engineering and Management, Jalgaon", email: "nileshvingale@gmail.com" },
    ],
  },
  {
    label: "Special Session 8",
    title: "AI-Enabled Power System Stability and Renewable Energy Integration (AIPSSR)",
    pdf: "https://drive.google.com/file/d/1SVxP1dP8cBEZOC5St9O89micoDfX_0iR/view",
    faculty: [
      { name: "Dr. Vijay Kumar", affiliation: "Dr. BR Ambedkar National Institute of Technology, Jalandhar", email: "vijayk@nitj.ac.in" },
      { name: "Dr. Akshay Juneja", affiliation: "COER University, Roorkee", email: "akshay.cse@coeruniversity.ac.in" },
      { name: "Dr. Deepak Painuli", affiliation: "COER University", email: "hod.cse@coeruniversity.ac.in" },
      { name: "Dr. Divya Mishra", affiliation: "COER University", email: "divya19aug@gmail.com" },
    ],
  },
  {
    label: "Special Session 9",
    title:
      "Computational Intelligence, Advanced Modelling, Simulation and Control for Emerging Engineering Applications",
    pdf: "https://drive.google.com/file/d/1yIdupdzRcpdm5ezkYylV36lQ9oTp6chL/view",
    faculty: [
      { name: "Dr. Priyajit Dash", affiliation: "Vignan's Institute of Information Technology (Autonomous), Visakhapatnam, India", email: "dash.priyajit@gmail.com" },
      { name: "Dr. Sunil Sharma", affiliation: "Techno NJR Institute of Technology, Rajasthan, India", email: "drsharma.sunil13@gmail.com" },
      { name: "Dr. Monalisha Mohanta", affiliation: "Vignan's Institute of Information Technology, Visakhapatnam, India", email: "monalisha.mohanta25@gmail.com" },
      { name: "Dr. Rakesh Kumar Pattanaik", affiliation: "Vignan's Institute of Information Technology, Visakhapatnam, India", email: "rakeshpattanaik@gmail.com" },
    ],
  },
  {
    label: "Special Session 10",
    title: "Sustainable Advancement in the Integration of Renewable Energy and EV Power Processing",
    pdf: "https://drive.google.com/file/d/176UPORkmyawn00F3Y7zfxZa5TnioxYWg/view",
    faculty: [
      { name: "Dr. Md. Tausif Ahmad", affiliation: "Nalanda College of Engineering", email: "mtahmad16@gmail.com" },
      { name: "Dr. Amrita Singh", affiliation: "Government Engineering College, Arwal, Bihar", email: "amritasingh.phdele20@pec.edu.in" },
      { name: "Dr. Sandeep Biswal", affiliation: "O P Jindal University, Raigarh, Chhattisgarh", email: "sandeep.biswal@opju.ac.in" },
      { name: "Dr. Md Tabrez", affiliation: "Motihari College of Engineering", email: "tabrez.1988@gov.in" },
    ],
  },
  {
    label: "Special Session 11",
    title:
      "Artificial Intelligence and Advanced Optimization for Reliable Power Systems and Smart Healthcare",
    pdf: "https://drive.google.com/file/d/1I0MSmYvPa-gYOlts-VXo8w9hbBbxkze5/view",
    faculty: [
      { name: "Dr. Suman Ranjan", affiliation: "BIT Sindri, Dhanbad, India", email: "sumanranjan.ee@bitsindri.ac.in" },
      { name: "Dr. Kumari Sarita", affiliation: "Government Engineering College, Aurangabad, India", email: "psarita678@gmail.com" },
      { name: "Dr. Kumari Sarwagya", affiliation: "Government Engineering College, Arwal, India", email: "srwgsh@gmail.com" },
      { name: "Dr. Biswaranjan Mishra", affiliation: "BIT Sindri, Dhanbad, India", email: "biswaranjan.ee@bitsindri.ac.in" },
    ],
  },
  {
    label: "Special Session 12",
    title:
      "AI-Enabled Multilevel Inverters and Grid-Forming Converters for Resilient, Inverter-Dominated Smart Grids and e-Mobility (AI-MLI-GFM)",
    pdf: "https://drive.google.com/file/d/18Dr8U6p0Js0oJy0w-xr4OuIpcxgQpeP7/view",
    faculty: [
      { name: "Dr. Pooja Sharma", affiliation: "B.I.T. Sindri, Dhanbad, India", email: "poojasharma0303@gmail.com" },
      { name: "Dr. Irfan Ahmed", affiliation: "NIT Durgapur, West Bengal, India", email: "airfan.ee@nitdgp.ac.in" },
      { name: "Dr. Anuj Kumar Pandey", affiliation: "B.I.T. Sindri, Dhanbad, India", email: "akp.ee@bitsindri.ac.in" },
      { name: "Dr. Devesh Shukla", affiliation: "NIT Calicut, Kerala, India", email: "deveshshukla@nitc.ac.in" },
    ],
  },
];
