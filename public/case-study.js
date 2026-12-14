(() => {
  const $=id=>document.getElementById(id);
  const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  const safeUrl=value=>{
    if(typeof value!=='string'||!value.trim()||/^(javascript|data|vbscript):/i.test(value.trim()))return '';
    return value.trim();
  };
  const slug=value=>String(value||'project').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'project';
  const projectKey=new URLSearchParams(location.search).get('id')||'';
  const defaults=window.PF_DEFAULT_CONTENT||{profile:{name:'Portfolio'},projects:[]};

  function render(data){
    const content=data&&Array.isArray(data.projects)?data:defaults;
    const profile={...defaults.profile,...(content.profile||{})};
    const texts={...defaults.texts,...(content.texts||{})};
    const projects=(content.projects||[]).map(p=>({...p,id:p.id||slug(p.title)}));
    const project=projects.find(p=>p.id===projectKey)||projects.find(p=>slug(p.title)===projectKey);
    $('brand').textContent=profile.name||'Portfolio';
    $('backLink').textContent='← '+(texts.allProjectsLabel||texts.workTitle||'All projects');
    $('footer').textContent='© '+new Date().getFullYear()+' '+(profile.name||'Portfolio')+(profile.location?' · '+profile.location:'');
    const article=$('project'),notice=$('notice');
    if(!project){article.hidden=true;notice.hidden=false;notice.textContent='This project is unavailable. It may have been removed.';return}
    article.replaceChildren();article.hidden=false;notice.hidden=true;
    document.title=(project.title||'Project')+' · '+(profile.name||'Portfolio');
    const description=project.summary||project.cap||project.businessProblem||'Project case study';
    document.querySelector('meta[name="description"]').content=String(description).slice(0,155);

    article.append(make('p','eyebrow','Project case study'));
    article.append(make('h1','',project.title||'Project'));
    if(project.tools)article.append(make('p','tools',project.tools));
    if(description)article.append(make('p','intro',description));
    const meta=make('div','meta');
    [[project.role,'Role'],[project.duration,'Timeline'],[project.team,'Team'],[project.dataset,'Dataset']].forEach(([value,label])=>{if(value)meta.append(make('span','chip',label+' · '+value))});
    if(meta.childElementCount)article.append(meta);

    const images=(project.images||[]).filter(image=>safeUrl(image.src));
    if(images[0]){
      const cover=make('img','cover');PFMedia.setImage(cover,safeUrl(images[0].src));cover.alt=images[0].alt||project.title||'Project image';cover.loading='eager';article.append(cover);
    }
    if(project.kpis&&project.kpis.length){
      const metrics=make('div','metrics');
      project.kpis.forEach(item=>{const card=make('div','metric');card.append(make('strong','',item.kv||''),make('span','',item.kl||''));metrics.append(card)});
      article.append(metrics);
    }

    function section(title,body,items){
      if(!body&&(!items||!items.length))return;
      const block=make('section','content-section');block.append(make('h2','',title));
      if(body)block.append(make('p','',body));
      if(items&&items.length){const ul=make('ul');items.forEach(item=>{if(item)ul.append(make('li','',item))});block.append(ul)}
      article.append(block);
    }
    section('The problem',project.businessProblem);
    section('Questions explored','',project.questions);
    section('Approach and work delivered','',project.points);
    section('Key finding',project.finding);
    section('Impact',project.businessValue);

    (project.caseStudySections||[]).forEach(item=>{
      const block=make('section','content-section');
      if(item.heading)block.append(make('h2','',item.heading));
      if(item.body)block.append(make('p','',item.body));
      if(item.bullets&&item.bullets.length){const ul=make('ul');item.bullets.forEach(line=>ul.append(make('li','',line)));block.append(ul)}
      const src=safeUrl(item.image);
      if(src){const img=make('img','cover');PFMedia.setImage(img,src);img.alt=item.imageAlt||item.heading||'';img.loading='lazy';block.append(img)}
      article.append(block);
    });

    if(images.length>1){
      const gallerySection=make('section','content-section');gallerySection.append(make('h2','','Project images'));
      const gallery=make('div','gallery');
      images.forEach(image=>{const img=make('img');PFMedia.setImage(img,safeUrl(image.src));img.alt=image.alt||project.title||'Project image';img.loading='lazy';gallery.append(img)});
      gallerySection.append(gallery);article.append(gallerySection);
    }
    if(project.note)section('Notes',project.note);

    const actions=make('div','actions');
    [[project.github,'View source code',false],...(project.extraLinks||[]).filter(link=>!/case study/i.test(link.label||'')).map(link=>[link.url,link.label,!!link.primary])].forEach(([url,label,primary])=>{
      const href=safeUrl(url);if(!href)return;
      const a=make('a','btn'+(primary?' primary':''),label||'Open link');PFMedia.setLink(a,href);
      if(/^https?:|^firestore-media:/i.test(href)){a.target='_blank';a.rel='noopener noreferrer'}
      actions.append(a);
    });
    const back=make('a','btn','Back to all projects');back.href='index.html#work';actions.append(back);
    article.append(actions);
  }

  render(defaults);
  function listen(){
    if(window.FB&&window.FB.listenContent){
      window.FB.listenContent(data=>render(data&&Object.keys(data).length?data:defaults),err=>{
        console.error('Could not load project content from Firebase:',err);
        $('notice').hidden=false;$('notice').textContent='Showing saved starter content. Firebase could not be reached.';
      });
    }else setTimeout(listen,100);
  }
  listen();
})();
