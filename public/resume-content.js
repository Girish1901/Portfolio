/* Resume-backed portfolio defaults. Kept separate from the project catalog. */
(() => {
  const content=window.PF_DEFAULT_CONTENT;
  content.contentRevision=4;
  Object.assign(content.profile,{
    seoTitle:'Girish T | Data Engineer Portfolio',
    seoDescription:'Data engineering portfolio by Girish T: Microsoft Fabric, PySpark, SQL, ETL pipelines, Lakehouse architecture, and Power BI.',
    headline:'Data Engineer | Microsoft Fabric, PySpark & SQL',
    summary:'Data Engineer building metadata-driven ETL/ELT pipelines, Medallion Lakehouses, and analytics-ready models with Microsoft Fabric, PySpark, SQL Server, and Power BI. Reduced ingestion time by 71% across 71 source tables.',
    location:'Bengaluru, India',
    availableFor:'Data Engineer Intern',
    aboutTitle:'Data Engineering Profile',
    aboutLead:'I build dependable data pipelines and analytics-ready models, from source ingestion through Lakehouse transformations to Power BI reporting.',
    aboutBody:'My hands-on work spans Microsoft Fabric Data Factory, Azure Data Factory, SQL Server, PySpark and Power BI. I built metadata-driven, incremental ingestion across 71 SQL Server tables, reducing runtime from 42 to 12 minutes, and processed more than 1M records with audit logging, validation and source-to-target reconciliation. I also work with Medallion architecture, Delta Lake, star schemas, SCD Type 2, DAX and Row-Level Security.',
    aboutRevision:4,
    focusSkills:['Microsoft Fabric','PySpark','SQL','ETL / ELT','Delta Lake','Power BI'],
    highlights:[
      {value:'71%',label:'Faster pipeline runtime'},
      {value:'1M+',label:'Records processed'},
      {value:'71 tables',label:'SQL Server sources'}
    ],
    resumeUrl:'GirishResume.pdf'
  });
  content.resume={
    resumeRevision:4,
    title:'Experience, Education & Certifications',
    summary:'Data Engineer focused on metadata-driven ETL/ELT, reliable incremental loading, Lakehouse transformations, data quality and business-ready reporting.',
    education:[{
      qualification:'B.E. in Computer Science and Data Science',
      institution:'R.L. Jalappa Institute of Technology',
      location:'Bengaluru, India',
      startDate:'2022',
      endDate:'2026',
      details:'CGPA: 7.3/10'
    }],
    certifications:[
      {name:'Python for Data Science',issuer:'LinkedIn Learning',date:'',url:''},
      {name:'SQL Intermediate',issuer:'LinkedIn Learning',date:'',url:''}
    ],
    achievements:[]
  };
  content.experience=[{
    role:'Data Engineer Intern',
    company:'DownTownCoders Infotech Pvt Ltd',
    location:'Bengaluru, India',
    startDate:'Jul 2026',
    endDate:'',
    current:true,
    summary:'Building and supporting metadata-driven data pipelines and analytics-ready Lakehouse layers with Microsoft Fabric, SQL Server, PySpark and Spark SQL.',
    highlights:[
      'Cut ingestion runtime by 71% (42 to 12 minutes) across 71 SQL Server tables with one metadata-driven master pipeline in Fabric Data Factory using Lookup, ForEach and parameters.',
      'Processed 1M+ records, including 50K+ new records daily, using watermark-based incremental loading with a full-load fallback.',
      'Logged run IDs, timings, record counts, status and errors in an audit table to make pipeline runs traceable.',
      'Resolved SQL Server-to-Delta data type failures by generating column lists with dynamic SQL.',
      'Cleansed, deduplicated and validated Bronze, Silver and Gold data with PySpark and Spark SQL; reconciled source-to-target row counts and supported UAT in Agile sprints tracked in JIRA.'
    ]
  }];
  content.skills=[
    {name:'Languages & Analysis',sub:'Write transformations, analytics and data quality checks',color:'#3DB8E8',items:['Python','SQL','T-SQL','PySpark','Spark SQL','Pandas','NumPy','Matplotlib','Seaborn']},
    {name:'Data Engineering',sub:'Build repeatable ingestion and transformation workflows',color:'#75D8B2',items:['ETL / ELT','Data Ingestion','Data Transformation','Metadata-Driven Pipelines','Parameterized Pipelines','Incremental Loading','Watermark Loading','Data Cleansing','Deduplication','Data Validation','Data Quality','Reconciliation','Source-to-Target Mapping','Feature Engineering']},
    {name:'Fabric, Azure & Big Data',sub:'Process data across cloud lakehouse platforms',color:'#FF2A8A',items:['Microsoft Fabric','Fabric Data Factory','Azure Data Factory','OneLake','Lakehouse','Apache Spark','Delta Lake','Notebooks']},
    {name:'Warehousing & Databases',sub:'Design analytical models and tune SQL',color:'#C4CAD6',items:['Medallion Architecture','Star Schema','Fact / Dimension Modelling','Surrogate Keys','Conformed Dimensions','SCD Type 1','SCD Type 2','SQL Server','MySQL','Joins','CTEs','Window Functions','Dynamic SQL','Query Tuning']},
    {name:'Power BI & DAX',sub:'Model, secure and report business measures',color:'#F5C84C',items:['Power BI Service','Workspaces','Report Publishing','Scheduled Refresh','Row-Level Security (RLS)','Semantic Models','Power Query','CALCULATE','FILTER','ALL / ALLSELECTED','REMOVEFILTERS','SUMX','DIVIDE','DISTINCTCOUNT','RANKX','SWITCH','SELECTEDVALUE','DATESINPERIOD','SAMEPERIODLASTYEAR','Time Intelligence']},
    {name:'Tools & Delivery',sub:'Collaborate, validate and deliver in team workflows',color:'#D68BFF',items:['Git','GitHub','JIRA','Agile','UAT']}
  ];
  Object.assign(content.texts,{
    stackTitle:'Data Engineering Toolkit',
    stackLede:'The tools I use to move data from source systems through reliable pipelines and Lakehouse models into clear business reporting.',
    stackLearning:'',
    pipelineStages:['Ingest','Transform','Serve'],
    contactTitle:"Let's talk data.",
    contactLede:'I am a Data Engineer Intern based in Bengaluru, working with Microsoft Fabric, PySpark, SQL and Power BI. Reach out about data engineering, analytics, or a project.'
  });
  content.navigation=[
    {label:'About',url:'#about'},
    {label:'Skills',url:'#stack'},
    {label:'Projects',url:'#work'},
    {label:'Experience & Resume',url:'#experience'},
    {label:'Contact',url:'#contact'}
  ];
  content.contacts=[
    {label:'Email Me',url:'mailto:girish.t2004@gmail.com',primary:true},
    {label:'Call',url:'tel:+919008478215'},
    {label:'LinkedIn',url:'https://www.linkedin.com/in/girish-t-417467283'},
    {label:'GitHub',url:'https://github.com/Girish1901'},
    {label:'View Resume',url:'GirishResume.pdf'}
  ];
  const financialProject={
    id:'financial-transaction-intelligence-revenue-assurance',
    title:'Financial Transaction Intelligence & Revenue Assurance',
    tools:'Microsoft Fabric · Fabric Data Factory · PySpark · Spark SQL · SQL Server · Delta Lake · Power BI',
    big:3,pre:'',suf:'',dec:0,cap:'analytical fact tables for transaction, settlement and reconciliation',
    businessProblem:'Transaction, payment and settlement data needs consistent quality checks and reconciliation so finance teams can investigate duplicates, status mismatches, fee variances and delayed settlements.',
    points:[
      'Built a Medallion Lakehouse for transaction, payment and settlement data; flagged duplicates, classified statuses and calculated settlement variances with PySpark window functions and joins.',
      'Modelled FactFinancialTransaction, FactPaymentSettlement and FactReconciliation with conformed dimensions, surrogate keys and SCD Type 2.',
      'Created Power BI reporting for Reconciliation Rate, Revenue Leakage, Fee Variance, Settlement Time and Month-over-Month Growth.',
      'Applied incremental loading, Delta table optimization, SQL query tuning and lower model cardinality.'
    ],
    questions:[
      'Where do transaction, payment and settlement records fail to reconcile?',
      'How do settlement time and fee variance change over time?',
      'Which records need review because of duplicate or mismatched statuses?',
      'How are revenue leakage and reconciliation rate trending month over month?'
    ],
    kpis:[{kv:'3',kl:'Fact tables modelled'},{kv:'5',kl:'Finance measures reported'}],
    finding:'The model brings transaction, settlement and reconciliation records into a shared analytical structure with traceable measures for finance review.',
    businessValue:'A consistent Lakehouse and star-schema model helps analysts trace financial exceptions and monitor settlement and revenue assurance measures.',
    images:[],
    github:'',
    extraLinks:[{label:'View Full Case Study',url:'case-study.html?id=financial-transaction-intelligence-revenue-assurance',primary:true}],
    caseStudySections:[
      {heading:'Business Context',body:'The analysis brings transaction, payment and settlement data together so duplicate records, status differences and settlement variances can be reviewed from a consistent model.',bullets:[]},
      {heading:'Lakehouse Processing',body:'A Medallion workflow prepares source data for analysis. PySpark window functions and joins support duplicate checks, status classification and settlement variance calculations.',bullets:['Use incremental loads to bring in changed data.','Apply Delta table optimization and SQL query tuning.','Reduce model cardinality for efficient reporting.']},
      {heading:'Warehouse Model',body:'The star schema separates the financial events into three facts and reuses conformed dimensions.',bullets:['FactFinancialTransaction','FactPaymentSettlement','FactReconciliation','Surrogate keys and SCD Type 2 dimensions']},
      {heading:'Reporting Measures',body:'Power BI tracks measures that help reviewers understand reconciliation and settlement performance.',bullets:['Reconciliation Rate','Revenue Leakage','Fee Variance','Settlement Time','Month-over-Month Growth']}
    ],
    note:''
  };
  const churnProject={
    id:'finance-customer-churn-retention-analytics',
    title:'Finance Customer Churn & Retention Analytics (Prototype)',
    tools:'Microsoft Fabric · OneLake · PySpark · Spark SQL · SQL Server · Power BI',
    big:5,pre:'',suf:'',dec:0,cap:'customer signals engineered for a churn analytics prototype',
    businessProblem:'Customer, account, loan and payment data comes from multiple sources. A reusable pipeline and analytical model can prepare these records for churn and retention analysis.',
    points:[
      'Ingested SQL Server and flat-file customer, account, loan and payment data into OneLake through parameterized, incremental pipelines.',
      'Engineered churn features including transaction frequency, average balance, payment delays, product utilization and tenure.',
      'Designed a star schema with customer transaction, account activity, payment and engagement fact tables.',
      'Built DAX measures for churn rate, dynamic segmentation, customer ranking and period-over-period comparison.'
    ],
    questions:[
      'How do transaction frequency, payment delays and tenure relate to churn segments?',
      'How can customer activity be compared across accounts, payments and engagement?',
      'How do churn measures change across reporting periods?',
      'Which customer segments should be explored further for retention analysis?'
    ],
    kpis:[{kv:'5',kl:'Churn features engineered'},{kv:'4',kl:'Analytical fact tables'}],
    finding:'The prototype combines customer, account, loan and payment data in OneLake and prepares five customer activity signals for segmentation and period comparisons.',
    businessValue:'The model gives analysts a consistent base for exploring customer activity and retention patterns across products and time.',
    images:[],
    github:'',
    extraLinks:[{label:'View Full Case Study',url:'case-study.html?id=finance-customer-churn-retention-analytics',primary:true}],
    caseStudySections:[
      {heading:'Data Sources',body:'SQL Server and flat-file inputs provide customer, account, loan and payment records for the prototype.',bullets:['Load source data to OneLake with parameterized pipelines.','Use incremental processing to refresh changed records.']},
      {heading:'Feature Engineering',body:'PySpark and Spark SQL prepare customer activity signals for churn and retention analysis.',bullets:['Transaction frequency','Average balance','Payment delays','Product utilization','Tenure']},
      {heading:'Analytical Model',body:'The star schema separates customer activity into facts that support filtering and comparison.',bullets:['Customer transaction fact','Account activity fact','Payment fact','Engagement fact']},
      {heading:'Measures',body:'Power BI measures support churn rate, dynamic segmentation, ranking and period-over-period comparison.',bullets:['Churn rate','Dynamic customer segmentation','Customer ranking','Period-over-period comparison']}
    ],
    note:'Prototype'
  };
  const projects=Array.isArray(content.projects)?content.projects:[];
  content.projects=[financialProject,churnProject,...projects.filter(p=>p.id!==financialProject.id&&p.id!==churnProject.id)];
  const ecommerce=content.projects.find(p=>p.id==='ecommerce-revenue-profitability-analytics');
  if(ecommerce){
    ecommerce.title='E-commerce Sales & Customer Analytics';
    ecommerce.tools='SQL Server · Python · Pandas · Power BI · DAX';
    ecommerce.cap='INR 158.8M net sales across 150K+ orders and 25K customers';
    ecommerce.points=[...new Set([
      'Reported INR 158.8M net sales and a 23.39% profit margin across 150K+ orders and 367K+ order items using SQL-validated data.',
      'Segmented 25K customers by recency, frequency and monetary value (RFM) using SQL CTEs and window functions.',
      ...(Array.isArray(ecommerce.points)?ecommerce.points:[])
    ])];
    ecommerce.extraLinks=Array.isArray(ecommerce.extraLinks)?ecommerce.extraLinks:[];
  }
})();
