/* Resume-backed profile defaults. Kept separate from the project catalog. */
(() => {
  const content=window.PF_DEFAULT_CONTENT;
  content.contentRevision=3;
  Object.assign(content.profile,{
    seoDescription:'Data Analyst in Bangalore using SQL, Power BI, Python, and Excel for business analysis.',
    headline:'Data Analyst | SQL, Power BI & Python',
    summary:'Data Analyst with a B.E. in Computer Science and Data Science and project experience in SQL, Power BI, DAX, Python, and Excel. I validate and analyze business data, develop KPIs, and build interactive dashboards. My projects include sales and customer analytics, SQL quality checks across 367K+ order items, customer churn, and exploratory fraud analysis. Seeking entry-level Data Analyst and BI Analyst roles in Bangalore.',
    availableFor:'Seeking Data Analyst / BI Analyst roles',
    aboutTitle:'Data Analytics Profile',
    aboutLead:'I am a Data Analyst with a B.E. in Computer Science and Data Science and a 7.3/10 CGPA.',
    aboutBody:'I use SQL, Power BI and DAX, Python, and Excel to turn business data into clear analysis and reporting. My project work includes sales and customer analytics, SQL data-quality checks across 367K+ order items, churn segmentation, and exploratory fraud analysis. I am seeking an entry-level Data Analyst or BI Analyst opportunity in Bangalore.',
    aboutRevision:3,
    focusSkills:['SQL','Power BI','Python','Excel','DAX'],
    highlights:[
      {value:'367K+',label:'Order items quality-checked'},
      {value:'7.3 / 10',label:'Engineering CGPA'},
      {value:'2',label:'Hackathons participated'}
    ]
  });
  content.resume={
    title:'Education & Achievements',
    summary:'B.E. graduate in Computer Science and Data Science, focused on data analysis, business intelligence, and dashboard reporting.',
    education:[{
      qualification:'Bachelor of Engineering in Computer Science and Data Science',
      institution:'R.L. Jalappa Institute of Technology',
      location:'',
      startDate:'2022',
      endDate:'2026',
      details:'CGPA: 7.3/10'
    }],
    certifications:[],
    achievements:[{
      title:'Hackathons',
      date:'',
      description:'Participated in two hackathons: one at SJBIT and one at Atoms.',
      url:''
    }]
  };
  content.skills=[
    {name:'SQL & Databases',sub:'Query, validate, and prepare business data',color:'#3DB8E8',items:['SQL Server','MySQL','Joins','CTEs','Subqueries','Window Functions','Aggregations','Views','Data Validation']},
    {name:'Analytics & Programming',sub:'Clean data, explore patterns, and check assumptions',color:'#C4CAD6',items:['Python','Pandas','NumPy','Exploratory Data Analysis','Data Cleaning','Statistical Analysis']},
    {name:'Business Intelligence',sub:'Model metrics and communicate findings with dashboards',color:'#FF2A8A',items:['Power BI','DAX','Power Query','Power BI Service','Data Modelling','Star Schema','KPI Development','Drill-Down Analysis']},
    {name:'Tools & Ways of Working',sub:'Support analysis and deliver work in an organized team',color:'#75D8B2',items:['Excel','Git','GitHub','Agile','Scrum']}
  ];
  Object.assign(content.texts,{
    stackTitle:'Analytics Toolkit',
    stackLede:'SQL and data quality, Python analysis, and Power BI reporting: the tools I use to move from raw data to business decisions.',
    stackLearning:'Microsoft Fabric \u00b7 Data Pipelines \u00b7 Lakehouse Tools',
    contactTitle:"Let's talk data.",
    contactLede:'I am based in Bangalore and looking for entry-level Data Analyst and BI Analyst opportunities. For a role, collaboration, or a question about one of my projects, get in touch.'
  });
  content.navigation=[
    {label:'About',url:'#about'},
    {label:'Skills',url:'#stack'},
    {label:'Projects',url:'#work'},
    {label:'Education',url:'#experience'},
    {label:'Contact',url:'#contact'}
  ];
  content.contacts=[
    {label:'Email Me',url:'mailto:girish.t2004@gmail.com',primary:true},
    {label:'Call',url:'tel:+919008478215'},
    {label:'LinkedIn',url:'https://www.linkedin.com/in/girish-t-417467283'},
    {label:'GitHub',url:'https://github.com/Girish1901'},
    {label:'View Resume',url:'Girish_T_Resume.pdf'}
  ];
})();
