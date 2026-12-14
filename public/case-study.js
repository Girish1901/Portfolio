(() => {
  const $=id=>document.getElementById(id);
  const make=(tag,cls,text)=>{
    const element=document.createElement(tag);
    if(cls)element.className=cls;
    if(text!=null)element.textContent=String(text);
    return element;
  };
  const safeUrl=value=>{
    if(typeof value!=='string'||!value.trim()||/^(javascript|data|vbscript):/i.test(value.trim()))return '';
    return value.trim();
  };
  const slug=value=>String(value||'project').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'project';
  const params=new URLSearchParams(location.search);
  const projectKey=(params.get('id')||params.get('projectId')||params.get('project')||params.get('slug')||'').trim();
  const defaults=window.PF_DEFAULT_CONTENT||{profile:{name:'Portfolio'},texts:{},projects:[]};
  const defaultProjects=Array.isArray(defaults.projects)?defaults.projects:[];
  const resumeProjectIds=['financial-transaction-intelligence-revenue-assurance','finance-customer-churn-retention-analytics','enterprise-lakehouse-bi-solution'];

  function mergeContent(data){
    if(!data||typeof data!=='object'||!Object.keys(data).length)return defaults;
    const profileNeedsUpdate=(Number(data.profile&&data.profile.aboutRevision)||0)<(Number(defaults.profile&&defaults.profile.aboutRevision)||0);
    const legacy=(Number(data.contentRevision)||0)<(Number(defaults.contentRevision)||0)||profileNeedsUpdate;
    const projectsNeedUpdate=(Number(data.projectsRevision)||0)<(Number(defaults.projectsRevision)||0);
    const profile={...defaults.profile,...(data.profile||{})};
    if(profileNeedsUpdate&&defaults.profile&&defaults.profile.location)profile.location=defaults.profile.location;
    const texts={...defaults.texts,...(data.texts||{})};
    if(legacy){
      ['allProjectsLabel','workTitle'].forEach(key=>{
        if(defaults.texts&&defaults.texts[key]!==undefined)texts[key]=defaults.texts[key];
      });
    }
    const source=Array.isArray(data.projects)?data.projects:defaultProjects;
    const projects=source.filter(item=>item&&typeof item==='object').map(item=>{
      const id=item.id||slug(item.title);
      const base=defaultProjects.find(project=>project.id===id||project.title===item.title)||{};
      const project={...base,...item,id};
      ['images','kpis','extraLinks','caseStudySections','points','questions'].forEach(key=>{
        if(!Array.isArray(item[key]))project[key]=Array.isArray(base[key])?base[key]:[];
      });
      return project;
    });
    if(legacy||projectsNeedUpdate){
      const ecommerce=projects.find(project=>
        project.id==='ecommerce-revenue-profitability-analytics'||
        (/e-?commerce/i.test(project.id+' '+project.title)&&/(revenue|profitability|sales|customer)/i.test(project.id+' '+project.title))
      );
      if(ecommerce){
        const base=defaultProjects.find(project=>project.id==='ecommerce-revenue-profitability-analytics');
        if(base){
          ecommerce.title=base.title;
          ecommerce.tools=base.tools;
          ecommerce.cap=base.cap;
          ecommerce.points=[...new Set([...(base.points||[]),...(Array.isArray(ecommerce.points)?ecommerce.points:[])])];
        }
      }
      defaultProjects.forEach(base=>{
        if(!projects.some(project=>project.id===base.id||project.title===base.title))projects.push(structuredClone(base));
      });
    }
    const oldChurn=projects.find(project=>project.id==='customer-churn-analysis');
    const churn=projects.find(project=>project.id==='finance-customer-churn-retention-analytics');
    const churnBase=defaultProjects.find(project=>project.id==='finance-customer-churn-retention-analytics');
    if(churnBase&&(projectsNeedUpdate||oldChurn)){
      const target=churn||structuredClone(churnBase);
      if(!churn)projects.push(target);
      const imageRows=[...(churnBase.images||[]),...(target.images||[]),...(oldChurn&&oldChurn.images||[])];
      const imageSources=new Set();
      target.images=imageRows.filter(image=>{
        if(!image||typeof image!=='object'||!image.src||imageSources.has(image.src))return false;
        imageSources.add(image.src);return true;
      });
      if(projectsNeedUpdate){
        ['title','tools','big','pre','suf','dec','ring','cap','summary','businessProblem','questions','kpis','finding','businessValue','caseStudySections','note']
          .forEach(key=>{if(churnBase[key]!==undefined)target[key]=structuredClone(churnBase[key])});
        target.points=structuredClone(churnBase.points||[]);
      }else if(oldChurn){
        target.points=[...new Set([...(Array.isArray(target.points)?target.points:[]),...(Array.isArray(oldChurn.points)?oldChurn.points:[])])];
        target.questions=[...new Set([...(Array.isArray(target.questions)?target.questions:[]),...(Array.isArray(oldChurn.questions)?oldChurn.questions:[])])];
      }
      if(oldChurn){
        if(!target.github)target.github=oldChurn.github||'';
        const linkRows=[...(churnBase.extraLinks||[]),...(target.extraLinks||[]),...(oldChurn.extraLinks||[])];
        const seenLinks=new Set();let hasCaseStudy=false;
        target.extraLinks=linkRows.filter(link=>{
          if(!link||typeof link!=='object'||!link.url)return false;
          if(/case study/i.test(link.label||'')){
            if(hasCaseStudy)return false;
            hasCaseStudy=true;
            if(/customer-churn-analysis/i.test(link.url))link.url='case-study.html?id=finance-customer-churn-retention-analytics';
          }
          if(seenLinks.has(link.url))return false;
          seenLinks.add(link.url);return true;
        });
        const oldIndex=projects.indexOf(oldChurn);
        if(oldIndex>=0)projects.splice(oldIndex,1);
      }
    }
    const resumeProjects=resumeProjectIds.map(id=>projects.find(project=>project.id===id)).filter(Boolean);
    const orderedProjects=legacy||projectsNeedUpdate?[...resumeProjects,...projects.filter(project=>!resumeProjectIds.includes(project.id))]:projects;
    return {...defaults,...data,profile,texts,projectsRevision:defaults.projectsRevision,projects:orderedProjects};
  }

  function render(data,noticeMessage=''){
    const content=mergeContent(data);
    const profile={...defaults.profile,...(content.profile||{})};
    const texts={...defaults.texts,...(content.texts||{})};
    const projects=Array.isArray(content.projects)?content.projects:[];
    const requestedKey=projectKey.toLowerCase()==='customer-churn-analysis'?'finance-customer-churn-retention-analytics':projectKey;
    const lookupKey=slug(requestedKey);
    const project=projects.find(item=>String(item.id||'').toLowerCase()===requestedKey.toLowerCase())||
      projects.find(item=>slug(item.id)===lookupKey||slug(item.title)===lookupKey);
    $('brand').textContent=profile.name||'Portfolio';
    $('backLink').textContent='← '+(texts.allProjectsLabel||texts.workTitle||'All projects');
    $('footer').textContent='© '+new Date().getFullYear()+' '+(profile.name||'Portfolio')+(profile.location?' · '+profile.location:'');
    const article=$('project'),notice=$('notice');
    if(!project){
      notice.hidden=false;
      notice.textContent=noticeMessage||'Choose a project to view its case study.';
      if(noticeMessage.startsWith('Loading project')){
        article.hidden=true;
        return;
      }
      article.replaceChildren();
      article.hidden=false;
      article.append(make('p','eyebrow','Project library'),make('h1','','Choose a project'));
      const available=projects.filter(item=>item&&item.caseStudyEnabled!==false);
      if(available.length){
        const list=make('div','project-index');
        available.forEach(item=>{
          const id=String(item.id||slug(item.title));
          const link=make('a','project-index-card');
          link.href='case-study.html?id='+encodeURIComponent(id);
          link.append(make('strong','',item.title||'Project'));
          if(item.tools)link.append(make('span','',item.tools));
          list.append(link);
        });
        article.append(list);
      }else{
        article.append(make('p','intro','No projects are available yet. Return to the portfolio to browse the saved work.'));
      }
      return;
    }
    article.replaceChildren();
    article.hidden=false;
    notice.hidden=!noticeMessage;
    if(noticeMessage)notice.textContent=noticeMessage;
    document.title=(project.title||'Project')+' · '+(profile.name||'Portfolio');
    const description=project.summary||project.cap||project.businessProblem||'Project case study';
    document.querySelector('meta[name="description"]').content=String(description).slice(0,155);

    article.append(make('p','eyebrow','Project case study'));
    article.append(make('h1','',project.title||'Project'));
    if(project.tools)article.append(make('p','tools',project.tools));
    if(description)article.append(make('p','intro',description));
    const meta=make('div','meta');
    [[project.role,'Role'],[project.duration,'Timeline'],[project.team,'Team'],[project.dataset,'Dataset']].forEach(([value,label])=>{
      if(value)meta.append(make('span','chip',label+' · '+value));
    });
    if(meta.childElementCount)article.append(meta);

    const images=(Array.isArray(project.images)?project.images:[]).filter(image=>image&&typeof image==='object'&&safeUrl(image.src));
    if(images.length){
      const cover=make('img','cover');
      PFMedia.setImage(cover,safeUrl(images[0].src));
      cover.alt=images[0].alt||project.title||'Project image';
      cover.loading='eager';
      article.append(cover);
    }
    const kpis=Array.isArray(project.kpis)?project.kpis.filter(item=>item&&typeof item==='object'):[];
    if(kpis.length){
      const metrics=make('div','metrics');
      kpis.forEach(item=>{
        const card=make('div','metric');
        card.append(make('strong','',item.kv||''),make('span','',item.kl||''));
        metrics.append(card);
      });
      article.append(metrics);
    }

    function section(title,body,items){
      const lines=Array.isArray(items)?items.filter(item=>item!=null&&String(item).trim()):[];
      const copy=body==null?'':String(body).trim();
      if(!copy&&!lines.length)return;
      const block=make('section','content-section');
      block.append(make('h2','',title));
      if(copy)block.append(make('p','',copy));
      if(lines.length){
        const list=make('ul');
        lines.forEach(item=>list.append(make('li','',item)));
        block.append(list);
      }
      article.append(block);
    }
    section('The problem',project.businessProblem);
    section('Questions explored','',project.questions);
    section('Approach and work delivered','',project.points);
    section('Key finding',project.finding);
    section('Impact',project.businessValue);

    const detailSections=Array.isArray(project.caseStudySections)?project.caseStudySections:[];
    detailSections.forEach(item=>{
      if(!item||typeof item!=='object')return;
      const bullets=Array.isArray(item.bullets)?item.bullets.filter(line=>line!=null&&String(line).trim()):[];
      const body=item.body==null?'':String(item.body).trim();
      const image=safeUrl(item.image);
      if(!item.heading&&!body&&!bullets.length&&!image)return;
      const block=make('section','content-section');
      if(item.heading)block.append(make('h2','',item.heading));
      if(body)block.append(make('p','',body));
      if(bullets.length){
        const list=make('ul');
        bullets.forEach(line=>list.append(make('li','',line)));
        block.append(list);
      }
      if(image){
        const img=make('img','cover');
        PFMedia.setImage(img,image);
        img.alt=item.imageAlt||item.heading||'Project image';
        img.loading='lazy';
        block.append(img);
      }
      article.append(block);
    });

    if(images.length>1){
      const gallerySection=make('section','content-section');
      gallerySection.append(make('h2','','More project images'));
      const gallery=make('div','gallery');
      images.slice(1).forEach(image=>{
        const img=make('img');
        PFMedia.setImage(img,safeUrl(image.src));
        img.alt=image.alt||project.title||'Project image';
        img.loading='lazy';
        gallery.append(img);
      });
      gallerySection.append(gallery);
      article.append(gallerySection);
    }
    section('Notes',project.note);

    const actions=make('div','actions');
    const extraLinks=Array.isArray(project.extraLinks)?project.extraLinks.filter(link=>link&&typeof link==='object'):[];
    [[project.github,'View source code',false],...extraLinks.filter(link=>!/case study/i.test(link.label||'')).map(link=>[link.url,link.label,!!link.primary])].forEach(([url,label,primary])=>{
      const href=safeUrl(url);
      if(!href)return;
      const anchor=make('a','btn'+(primary?' primary':''),label||'Open link');
      PFMedia.setLink(anchor,href);
      if(/^https?:|^firestore-media:/i.test(href)){anchor.target='_blank';anchor.rel='noopener noreferrer'}
      actions.append(anchor);
    });
    const back=make('a','btn','Back to all projects');
    back.href='index.html#work';
    actions.append(back);
    article.append(actions);
  }

  const requestedKey=projectKey.toLowerCase()==='customer-churn-analysis'?'finance-customer-churn-retention-analytics':projectKey;
  const lookupKey=slug(requestedKey);
  const bundledProject=defaultProjects.some(project=>String(project.id||'').toLowerCase()===requestedKey.toLowerCase()||slug(project.id)===lookupKey||slug(project.title)===lookupKey);
  render(defaults,bundledProject?'':'Loading project from Firebase…');
  let attempts=0;
  let currentData=defaults;
  function listen(){
    if(window.FB&&window.FB.listenContent){
      window.FB.listenContent(
        data=>{
          currentData=data&&Object.keys(data).length?data:defaults;
          render(currentData);
        },
        error=>{
          console.error('Could not load project content from Firebase:',error);
          render(currentData,'Firebase could not be reached. Showing the last available project details.');
        }
      );
      return;
    }
    attempts++;
    if(attempts<200)setTimeout(listen,100);
    else render(defaults,'Firebase did not initialize. Showing the bundled project details.');
  }
  listen();
})();
