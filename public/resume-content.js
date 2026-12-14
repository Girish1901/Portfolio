/* Resume-backed portfolio defaults. Kept separate from the project catalog. */
(() => {
  const content=window.PF_DEFAULT_CONTENT;
  content.contentRevision=4;
  content.projectsRevision=4;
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
    tools:'Microsoft Fabric · OneLake · Fabric Data Factory · PySpark · Spark SQL · SQL Server · Power BI · DAX',
    big:20.37,pre:'',suf:'%',dec:2,ring:true,cap:'churn in the 10,000-customer bank dataset used for the dashboard analysis',
    summary:'A combined churn dashboard analysis and Microsoft Fabric retention prototype: validate customer signals, prepare multi-source finance data in OneLake, and model it for segmentation and reporting.',
    businessProblem:'Finance teams need a dependable way to compare customer activity, identify churn patterns, and prepare customer, account, loan, and payment data for retention analysis. This case study combines the existing 10,000-customer bank churn dashboard with the résumé project’s Fabric data-engineering prototype.',
    points:[
      'Validated the 10,000-customer dashboard dataset for missing values, duplicate customer IDs, plausible ranges, and valid categorical and binary fields.',
      'Built dashboard views of churn by geography, activity status, age group, and product count, with DAX measures and interactive filters.',
      'Designed parameterized, incremental Fabric pipelines to bring SQL Server and flat-file customer, account, loan, and payment data into OneLake.',
      'Engineered five retention signals: transaction frequency, average balance, payment delays, product utilization, and tenure.',
      'Designed a star schema with customer transaction, account activity, payment, and engagement fact tables.',
      'Added DAX measures for churn rate, dynamic segmentation, customer ranking, and period-over-period comparison.'
    ],
    questions:[
      'Which customer segments show higher churn in the dashboard dataset?',
      'How do transaction frequency, payment delays, balance, product use, and tenure support retention segmentation?',
      'How can customer, account, loan, and payment activity be compared in one analytical model?',
      'How do churn measures and customer rankings change over time?'
    ],
    kpis:[
      {kv:'20.37%',kl:'Churn in dashboard dataset'},
      {kv:'10,000',kl:'Bank customers analyzed'},
      {kv:'5',kl:'Retention features engineered'},
      {kv:'4',kl:'Analytics fact tables'}
    ],
    finding:'In the dashboard’s public bank dataset, 2,037 of 10,000 customers exited (20.37%). Germany showed a 32.4% churn rate, compared with about 16% in France and Spain. These figures describe that sample dashboard dataset; they are not measured results from the Fabric prototype.',
    businessValue:'The dashboard makes customer churn patterns easy to inspect, while the Fabric prototype lays out a repeatable path for combining finance sources and preparing richer retention features. Together they show the analysis and data-engineering work without treating sample-dataset findings as production outcomes.',
    images:[
      {src:'img/churn1.jpg',alt:'Customer churn dashboard overview for the 10,000-customer bank dataset'},
      {src:'img/churn2.jpg',alt:'Customer churn rate by geography'},
      {src:'img/churn3.jpg',alt:'Customer churn by number of bank products'}
    ],
    github:'',
    extraLinks:[{label:'View Full Case Study',url:'case-study.html?id=finance-customer-churn-retention-analytics',primary:true}],
    caseStudySections:[
      {heading:'Scope and datasets',body:'This combined case study contains two related pieces of work. The dashboard screenshots and the 20.37% churn result come from a public, simulated bank dataset with 10,000 customers. The résumé project is a Fabric prototype for ingesting SQL Server and flat-file customer, account, loan, and payment data into OneLake. The dashboard statistics are not pipeline-performance results.',bullets:['Dashboard dataset: 10,000 bank customers and 2,037 exits.','Fabric prototype sources: SQL Server and flat files covering customer, account, loan, and payment data.']},
      {heading:'Dashboard data quality and analysis',body:'Before reporting, the bank dataset was checked for nulls, duplicate customer IDs, plausible credit-score and age ranges, expected product counts, valid geography values, and valid binary fields.',bullets:['Churn was compared across geography, activity status, age group, and product count.','The sample showed 32.4% churn in Germany and about 16% in France and Spain.','The data is a point-in-time simulated dataset, so these patterns are descriptive and do not establish why customers left.']},
      {heading:'Fabric ingestion and feature engineering',body:'The prototype uses parameterized, incremental pipelines to land multi-source finance records in OneLake, then prepares customer-level signals with PySpark and Spark SQL.',bullets:['Transaction frequency','Average balance','Payment delays','Product utilization','Tenure']},
      {heading:'Analytical model',body:'A star schema separates customer activity into four facts so account, payment, transaction, and engagement signals can be explored together.',bullets:['Customer transaction fact','Account activity fact','Payment fact','Engagement fact']},
      {heading:'Measures and reporting',body:'The dashboard and prototype reporting layer support consistent comparison across customer segments and reporting periods.',bullets:['Churn rate','Dynamic customer segmentation','Customer ranking','Period-over-period comparison']},
      {heading:'Limitations',body:'The dashboard figures describe the public simulated bank dataset only. They should not be presented as results from the Fabric prototype or as causal evidence. The Fabric work is a prototype design and feature-engineering project; the résumé does not report production churn outcomes for it.',bullets:['No predictive model was built for the dashboard analysis.','The sample data does not explain why individual customers exited.']}
    ],
    note:'Prototype · The dashboard metrics are from the separate 10,000-customer sample dataset shown in the project images.'
  };
  const lakehouseProject={
    id:'enterprise-lakehouse-bi-solution',
    title:'Enterprise Lakehouse & BI Solution',
    tools:'Microsoft Fabric · Fabric Data Factory · PySpark · Delta Lake · SQL · Power BI',
    big:4,pre:'',suf:'',dec:0,cap:'business domains flowing through Bronze, Silver and Gold lakehouse layers',
    summary:'A Microsoft Fabric data platform organized around metadata-driven full and incremental ingestion, reusable PySpark transformations, and domain-focused Gold models for Finance, Human Resources, Sales, and Supply Chain.',
    businessProblem:'Business data across Finance, Human Resources, Sales, and Supply Chain needs consistent ingestion, quality checks, and analytical models. This project structures the work as a Microsoft Fabric medallion lakehouse with metadata-driven pipelines and shared notebook helpers.',
    points:[
      'Created full-load and incremental Fabric Data Factory pipeline exports driven by table metadata, with per-table iteration and source-type compatibility checks.',
      'Designed direct-copy and generated-query ingestion paths into Bronze, with watermark updates and audit or failure activities in the incremental orchestration.',
      'Built reusable PySpark notebook helpers for string cleanup, null and key diagnostics, relationship checks, domain rules, load dates, and SHA-256 row hashes.',
      'Prepared Silver Delta tables for four domains and used key-based Delta MERGE logic to insert new rows and update changed rows when hashes differ.',
      'Created Gold-layer facts and dimensions for downstream SQL analysis and Power BI consumption.'
    ],
    questions:[
      'How can table metadata drive repeatable full and incremental ingestion?',
      'How can shared transformation and quality diagnostics stay consistent across business domains?',
      'How can incremental Silver loads identify new and changed rows with watermarks and row hashes?',
      'How should domain-level Gold tables be organized for business reporting?'
    ],
    kpis:[
      {kv:'4',kl:'Business domains'},
      {kv:'3',kl:'Medallion layers'},
      {kv:'2',kl:'Load patterns'}
    ],
    finding:'The repository contains full-load and incremental pipeline exports, domain notebook source for Finance, Human Resources, Sales, and Supply Chain, and Gold fact and dimension models. The supplied source datasets and successful-run evidence are not included.',
    businessValue:'The shared pattern makes ingestion, transformation, and reporting structures easier to review and extend across domains. Incremental Delta processing is designed to merge new or changed records into Silver before Gold tables are prepared for analytics.',
    images:[
      {src:'img/fabric-lakehouses.png',alt:'Microsoft Fabric workspace showing Bronze, Silver, and Gold lakehouses'},
      {src:'img/fabric-full-load.png',alt:'Full-load Fabric pipeline diagram with metadata lookup, table iteration, notebooks, and audit activities'},
      {src:'img/fabric-incremental-load.png',alt:'Incremental Fabric pipeline diagram with watermark-driven ingestion, notebooks, and audit activities'},
      {src:'img/fabric-workspace-organization.png',alt:'Fabric workspace organization for Dataflows, warehouses, lakehouses, notebooks, and pipelines'}
    ],
    github:'https://github.com/Girish1901/Enterprise-Lakehouse-BI-Solution',
    extraLinks:[{label:'View Full Case Study',url:'case-study.html?id=enterprise-lakehouse-bi-solution',primary:true}],
    dataset:'Finance · Human Resources · Sales · Supply Chain',
    caseStudySections:[
      {heading:'Platform architecture',body:'The solution follows a Bronze → Silver → Gold pattern in Microsoft Fabric. Table and watermark metadata drive pipeline orchestration, while domain notebooks prepare data for analytics across Finance, Human Resources, Sales, and Supply Chain.',bullets:['Bronze preserves source tables and ingestion metadata.','Silver notebooks standardize and validate domain tables.','Gold notebooks create reporting facts and dimensions.']},
      {heading:'Full and incremental ingestion',body:'The supplied Fabric Data Factory exports use metadata lookups and ForEach activities to process tables. Source-type checks select direct-copy or generated-query paths. The incremental flow also includes watermark updates, audit scripts, failure activities, and notification scaffolding.',bullets:['Two pipeline patterns: full load and incremental load.','Pipeline references and notification details are sanitized and must be configured in the target workspace.']},
      {heading:'Silver transformations and quality checks',body:'Reusable PySpark helpers trim strings, report nulls, check primary and foreign keys, apply domain-specific range, value, and date checks, and add load dates and SHA-256 row hashes. Incremental Silver writes use Delta MERGE on configured keys and update matched rows when hashes differ.',bullets:['Duplicate-key removal is separate from the diagnostic checks.','The validation helpers report invalid rows but do not consistently stop the pipeline; they are not fail-fast quality gates.']},
      {heading:'Gold models for BI',body:'Domain Gold notebooks build facts and dimensions for downstream analytics. Examples in the repository include FactSales, FactPurchase, FactInventory, FactRevenue, and FactCompensation, alongside supporting dimensions.',bullets:['Gold tables are prepared for SQL analysis and Power BI consumption.','No Power BI report or measured business outcome is claimed in this case study.']},
      {heading:'Repository scope and setup',body:'The repository includes pipeline JSON exports, domain notebooks, architecture diagrams, and implementation notes. It does not include source databases, connection credentials, sample datasets, or successful pipeline-run evidence. Fabric workspace, artifact, connection, metadata, and watermark references need to be rebound before deployment.',bullets:['Pipeline exports contain sanitized Fabric identifiers.','The supplied diagrams describe architecture and orchestration; they are not proof of a successful run.']}
    ],
    note:'Fabric pipeline exports require workspace and connection configuration. Quality checks in the supplied notebooks are diagnostic, not fail-fast.'
  };
  const projects=Array.isArray(content.projects)?content.projects:[];
  content.projects=[financialProject,churnProject,lakehouseProject,...projects.filter(p=>p.id!==financialProject.id&&p.id!==churnProject.id&&p.id!==lakehouseProject.id&&p.id!=='customer-churn-analysis')];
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
