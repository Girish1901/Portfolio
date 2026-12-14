// Private editor with dedicated single-project management, live image previews, multi-layer auto-saving, and Firebase integration.
(() => {
const $ = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

const st = document.createElement('style');
st.textContent = `
.pfA,.pfL{font:15px/1.5 'Hanken Grotesk',system-ui,sans-serif;color:#EDEDF2}
.pfA{position:fixed;top:0;right:0;bottom:0;width:min(540px,100vw);background:#0f0f13;border-left:1px solid #26262d;z-index:60;overflow:auto;padding:0 1.2rem 3.5rem;box-shadow:-8px 0 32px rgba(0,0,0,.6)}
.pfA .top{position:sticky;top:0;background:#0f0f13;padding:1rem 0 .8rem;border-bottom:1px solid #26262d;z-index:10}
.pfA .top b{display:block;margin-bottom:.5rem;font-size:1.05rem;color:#EDEDF2}
.pfA .acts,.pfA .tabs,.pfA .row{display:flex;gap:.4rem;flex-wrap:wrap}
.pfA .tabs{margin-top:.7rem}
.pfA button{font:inherit;color:#EDEDF2;background:#1a1a20;border:1px solid #26262d;border-radius:99px;padding:.4rem 1rem;cursor:pointer;transition:border-color .2s,background .2s,transform .15s}
.pfA button:hover{border-color:#3DB8E8;transform:translateY(-1px)}
.pfA .on{background:#007BA7;border-color:#3DB8E8;color:#fff;font-weight:600}
.pfA .sv{background:#FF2A8A;border-color:#FF2A8A;color:#fff;font-weight:600}
.pfA .sv:hover{background:#ff4d9e;border-color:#ff4d9e}
.pfA .seed-btn{background:#162b3a;border-color:#3DB8E8;color:#3DB8E8}
.pfA .seed-btn:hover{background:#1c384c}
.pfA .sm{padding:.25rem .75rem;font-size:.85rem}
.pfA .add{margin-top:.8rem;width:100%;border-radius:10px;border-style:dashed}
.pfA .card{border:1px solid #26262d;border-radius:14px;padding:1rem;margin-top:1rem;background:#121216}
.pfA label{display:block;margin:.65rem 0}
.pfA label span{display:block;font-size:.82rem;font-weight:500;color:#9A9AA6;margin-bottom:.25rem}
.pfA input[type=text],.pfA input[type=number],.pfA textarea{width:100%;font:inherit;color:#EDEDF2;background:#0A0A0A;border:1px solid #26262d;border-radius:8px;padding:.5rem .7rem;transition:border-color .2s}
.pfA input[type=text]:focus,.pfA input[type=number]:focus,.pfA textarea:focus{border-color:#3DB8E8;outline:none}
.pfA label.ck{display:flex;gap:.6rem;align-items:center}
.pfA .msg{font-size:.88rem;color:#3DB8E8;margin-top:.6rem;min-height:1.3em;line-height:1.4}
.pfA .row{margin-top:.8rem}
.pfA .sec-divider{margin:1.4rem 0 .6rem;padding-top:1rem;border-top:1px solid #26262d;font-size:.9rem;color:#3DB8E8;display:flex;align-items:center;gap:.5rem}
.pfA .file-up{margin-top:.6rem;padding:.7rem .9rem;border:1px dashed #3DB8E8;border-radius:10px;background:rgba(61,184,232,0.06);font-size:.85rem}
.pfA .file-up input[type=file]{font-size:.8rem;color:#9A9AA6;margin-top:.3rem}
.pfA .thumb-preview{display:flex;align-items:center;gap:1rem;margin:.6rem 0;padding:.6rem;background:#0A0A0A;border:1px solid #26262d;border-radius:10px}
.pfA .thumb-preview img{width:70px;height:70px;object-fit:cover;border-radius:8px;border:1px solid #3DB8E8}
.pfA .img-card{display:flex;align-items:center;gap:.8rem;padding:.5rem;margin-top:.5rem;background:#0A0A0A;border:1px solid #26262d;border-radius:8px}
.pfA .img-card img{width:64px;height:48px;object-fit:cover;border-radius:6px;border:1px solid #26262d}
.pfA .img-card .img-meta{flex:1;min-width:0}
.pfA .img-card input{font-size:.82rem;padding:.3rem .5rem}
.pfL{border:1px solid #26262d;border-radius:16px;background:#0f0f13;padding:1.6rem;width:min(380px,92vw);box-shadow:0 12px 48px rgba(0,0,0,.8)}
.pfL::backdrop{background:rgba(0,0,0,.85);backdrop-filter:blur(4px)}
.pfL input{width:100%;font:inherit;color:#EDEDF2;background:#0A0A0A;border:1px solid #26262d;border-radius:10px;padding:.7rem .9rem;margin:.6rem 0}
.pfL input:focus{border-color:#FF2A8A;outline:none}
.pfL button{font:inherit;color:#fff;background:#FF2A8A;border:0;border-radius:99px;padding:.7rem 1.4rem;cursor:pointer;font-weight:600;margin-top:.4rem;width:100%}
.pfL p{color:#FF2A8A;min-height:1.3em;margin-top:.6rem;font-size:.88rem}
@media(max-width:600px){.pfA{width:100vw;padding:0 .9rem 2.5rem;border-left:0}.pfA .top{padding-top:.7rem}.pfA .tabs{gap:.35rem}.pfA button{min-height:42px;padding:.38rem .78rem}.pfA .card{padding:.8rem}.pfA .img-card{align-items:flex-start;flex-wrap:wrap}.pfA .img-card .img-meta{flex-basis:calc(100% - 92px)}.pfA input,.pfA textarea{min-height:44px;font-size:16px!important}}
`;
document.head.append(st);

let W, panel, body, msg, tab = 'Projects', dirty = false, timer, saved;
window._activeProjectIdx = 0;

let writeQueue=Promise.resolve(), changeVersion=0;

const MAX_MEDIA_LENGTH=880000;
const readFileDataUrl=file=>new Promise((resolve,reject)=>{
  const reader=new FileReader();reader.onload=()=>resolve(String(reader.result||''));reader.onerror=()=>reject(new Error('The selected file could not be read.'));reader.readAsDataURL(file);
});
async function compressImage(file){
  if(!window.createImageBitmap)throw new Error('This browser cannot resize the selected image. Try a recent version of Chrome, Edge, Firefox, or Safari.');
  const bitmap=await createImageBitmap(file);
  let scale=Math.min(1,1600/bitmap.width,1600/bitmap.height),quality=.84;
  const canvas=document.createElement('canvas'),context=canvas.getContext('2d');
  for(let attempt=0;attempt<12;attempt++){
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(bitmap,0,0,canvas.width,canvas.height);
    const dataUrl=canvas.toDataURL('image/jpeg',quality);
    if(dataUrl.length<=MAX_MEDIA_LENGTH){bitmap.close();return dataUrl}
    if(quality>.58)quality-=.08;else{scale*=.82;quality=.82}
  }
  bitmap.close();throw new Error('This image is too large to fit in Firestore after compression. Choose a smaller image.');
}
async function uploadAnyFile(file){
  if(!window.FB||!window.FB.saveMedia)throw new Error('Firebase Firestore is not available.');
  if(!window.FB.getCurrentUser())throw new Error('Sign in to Firebase before saving files.');
  if(!file||!file.size)throw new Error('Choose a file to save.');
  if(file.size>15*1024*1024)throw new Error('Choose a file smaller than 15 MB.');
  const isPdf=file.type==='application/pdf'||/\.pdf$/i.test(file.name||'');
  const isImage=/^image\//i.test(file.type||'')||/\.(jpe?g|png|webp|gif|bmp|svg)$/i.test(file.name||'');
  if(!isPdf&&!isImage)throw new Error('Choose an image or PDF file.');
  if(isPdf&&file.size>640*1024)throw new Error('PDFs must be 640 KB or smaller to fit within Firestore’s free document size limit.');
  const dataUrl=isPdf?`data:application/pdf;base64,${(await readFileDataUrl(file)).split(',').pop()}`:await compressImage(file);
  if(dataUrl.length>MAX_MEDIA_LENGTH)throw new Error('This file is too large for Firestore. Choose a smaller file.');
  const id=crypto.randomUUID().replace(/-/g,'');
  await window.FB.saveMedia(id,{dataUrl,contentType:isPdf?'application/pdf':'image/jpeg',name:file.name||'portfolio-file'});
  return `firestore-media://${id}?v=${Date.now()}`;
}

const live=()=>{
  dirty=true;changeVersion++;
  if(msg)msg.textContent='Changes detected — saving to Firestore…';
  clearTimeout(timer);
  timer=setTimeout(()=>{PF.set(structuredClone(W));saveAll(true).catch(err=>{if(msg)msg.textContent='Save failed: '+err.message})},400);
};
const swap=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]]};
function field(parent, label, obj, key, o = {}) {
  const l = $('label'); l.append($('span', '', label));
  if (o.check) { 
    l.className = 'ck'; 
    const c = $('input'); c.type = 'checkbox'; c.checked = !!obj[key]; 
    c.onchange = () => { obj[key] = c.checked; live(); }; 
    l.prepend(c); 
    l.lastChild.style.margin = 0; 
    parent.append(l); 
    return; 
  }
  const i = $(o.area ? 'textarea' : 'input'); 
  if (o.area) i.rows = o.rows || 3; 
  else i.type = o.num ? 'number' : 'text'; 
  if (o.num) i.step = 'any';
  i.value = o.get ? o.get(obj) : (obj[key] ?? '');
  i.oninput = () => { 
    if (o.set) o.set(obj, i.value); 
    else obj[key] = o.num ? (+i.value || 0) : i.value; 
    live(); 
  };
  l.append(i); 
  parent.append(l);
}

const lines = (key) => ({ 
  area: 1, 
  rows: 4, 
  get: (o) => (o[key] || []).join('\n'), 
  set: (o, v) => { o[key] = v.split('\n').map((s) => s.trim()).filter(Boolean); } 
});

function fileUploader(parent,label,onUploaded,prefix='images',accept='image/*') {
  const box=$('div','file-up');box.append($('b','',label));
  const hint=$('div','','Saved in Firestore. Images are resized automatically; PDFs must be 640 KB or smaller. No Storage bucket is used.');
  hint.style.fontSize='.78rem';hint.style.color='#9A9AA6';hint.style.marginBottom='.4rem';box.append(hint);
  const inp=$('input');inp.type='file';inp.accept=accept;
  inp.onchange=async()=>{
    const file=inp.files&&inp.files[0];if(!file)return;
    box.style.opacity='.5';
    try{
      if(msg)msg.textContent='Saving '+file.name+' to Firestore...';
      const url=await uploadAnyFile(file);
      await onUploaded(url);
      await saveAll();
      if(msg)msg.textContent='Saved file and portfolio changes to Firestore: '+file.name;
    }catch(err){
      console.error('Firestore file save failed:',err);
      const message=err?.message||'Could not save this file to Firestore.';
      if(msg)msg.textContent='File save failed: '+message;
      alert('File save failed: '+message);
    }
    finally{box.style.opacity='1';inp.value=''}
  };
  box.append(inp);parent.append(box);
}
function list(parent, arr, make, draw, addLabel, onAdd = () => {}) {
  arr.forEach((it, i) => {
    const c = $('div', 'card'); draw(c, it, i);
    const r = $('div', 'row');
    [['Up', () => i && swap(arr, i, i - 1)], ['Down', () => i < arr.length - 1 && swap(arr, i, i + 1)], ['Delete', () => confirm('Delete this?') && arr.splice(i, 1)]].forEach(([t, fn]) => {
      const b = $('button', 'sm', t); b.onclick = () => { fn(); live(); draw_(); }; r.append(b);
    });
    c.append(r); parent.append(c);
  });
  const a = $('button', 'add', '+ ' + addLabel); a.onclick = () => { arr.push(make()); onAdd(); live(); draw_(); }; parent.append(a);
}

// Firestore is the source of truth. No local disk or browser-only save path exists.
async function saveAll(silent=false){
  if(!window.FB||!window.FB.saveContent||!window.FB.getCurrentUser())throw new Error('Sign in to Firebase before saving.');
  const snapshot=structuredClone(W),version=changeVersion;
  if(!silent&&msg)msg.textContent='Saving to Firestore…';
  writeQueue=writeQueue.then(()=>window.FB.saveContent(snapshot));
  try{
    await writeQueue;
    if(version===changeVersion){dirty=false;saved=snapshot;}
    PF.set(snapshot);
    if(!silent&&msg)msg.textContent='Saved to Firestore.';
  }catch(err){
    dirty=true;writeQueue=Promise.resolve();
    if(msg)msg.textContent='Firestore save failed: '+err.message;
    throw err;
  }
}
function ensureResumeNavigation(){
  if(!Array.isArray(W.navigation))W.navigation=[];
  if(!W.navigation.some(n=>n.url==='#experience'))W.navigation.splice(Math.max(0,W.navigation.length-1),0,{label:'Experience & Resume',url:'#experience'});
  if(W.hide)W.hide.experience=false;
}
const TABS = {
  Projects(b) {
    if (!W.projects) W.projects = [];
    if (!window._activeProjectIdx || window._activeProjectIdx >= W.projects.length) {
      window._activeProjectIdx = 0;
    }
    
    // Top selector bar with pills for individual projects
    const selWrap = $('div');
    selWrap.style.marginBottom = '1.2rem';
    selWrap.append($('b', '', 'Select Project to Edit:'));
    
    const pTabs = $('div', 'tabs');
    pTabs.style.marginTop = '.4rem';
    pTabs.style.display = 'flex';
    pTabs.style.gap = '.4rem';
    pTabs.style.flexWrap = 'wrap';
    
    W.projects.forEach((p, idx) => {
      const words = (p.title || 'Project').split(' ');
      const shortName = words.slice(0, 2).join(' ');
      const btn = $('button', idx === window._activeProjectIdx ? 'on' : '', `${idx + 1}. ${shortName}`);
      btn.onclick = () => {
        window._activeProjectIdx = idx;
        draw_();
      };
      pTabs.append(btn);
    });
    
    const addBtn = $('button', '', '+ New Project');
    addBtn.onclick = () => {
      W.projects.push({
        id: crypto.randomUUID(),
        title: 'New Analytics Project',
        summary: '', role: '', duration: '', team: '', dataset: '',
        tools: 'SQL · Power BI · DAX · Python',
        big: 0, pre: '', suf: '', dec: 0, cap: 'records analyzed',
        businessProblem: '', points: [], questions: [],
        finding: '', businessValue: '', images: [],
        github: '', note: '', caseStudyEnabled: true, caseStudyLabel: 'View Case Study', extraLinks: [], kpis: [], caseStudySections: []
      });
      window._activeProjectIdx = W.projects.length - 1;
      live();
      draw_();
    };
    pTabs.append(addBtn);
    selWrap.append(pTabs);
    b.append(selWrap);
    
    const currIdx = window._activeProjectIdx;
    const p = W.projects[currIdx];
    if (!p) {
      b.append($('p', '', 'No projects found. Click + New Project to add one.'));
      return;
    }
    
    // Active project card
    const card = $('div', 'card');
    card.style.background = '#14141a';
    card.style.border = '1px solid #3DB8E8';
    card.style.padding = '1.2rem';
    
    const headRow = $('div');
    headRow.style.display = 'flex';
    headRow.style.justifyContent = 'space-between';
    headRow.style.alignItems = 'center';
    headRow.style.marginBottom = '1rem';
    headRow.style.paddingBottom = '.6rem';
    headRow.style.borderBottom = '1px solid #26262d';
    
    const hTitle = $('b', '', `Editing Project ${currIdx + 1} of ${W.projects.length}`);
    hTitle.style.color = '#3DB8E8';
    
    const quickSv = $('button', 'sv', 'ðŸ’¾ Save Project');
    quickSv.onclick = async () => { await saveAll(); };
    headRow.append(hTitle, quickSv);
    card.append(headRow);
    
    // Group 1: General Info & Metrics
    const div1 = $('div', 'sec-divider'); div1.textContent = '1. Project Info & Highlight Metric'; card.append(div1);
    field(card, 'Project Title', p, 'title');
    field(card, 'Project summary', p, 'summary', { area: 1, rows: 3 });
    field(card, 'Role', p, 'role');
    field(card, 'Timeline', p, 'duration');
    field(card, 'Team', p, 'team');
    field(card, 'Dataset', p, 'dataset');
    field(card, 'Tools (e.g. SQL · Power BI · DAX · Python)', p, 'tools');
    field(card, 'Highlight KPI Number (e.g. 158.8, 20.37, 899.9)', p, 'big', { num: 1 });
    field(card, 'Prefix before number (e.g. $ or INR)', p, 'pre');
    field(card, 'Suffix after number (e.g. M, K+, %)', p, 'suf');
    field(card, 'Decimals to show', p, 'dec', { num: 1 });
    field(card, 'Caption under the KPI number', p, 'cap');
    field(card, 'Show KPI number in pink accent', p, 'rose', { check: 1 });
    field(card, 'Show percentage progress ring', p, 'ring', { check: 1 });
    
    // Group 2: Business & Analytics Story
    const div2 = $('div', 'sec-divider'); div2.textContent = '2. Business Problem & Insights'; card.append(div2);
    field(card, 'Business Problem / Context', p, 'businessProblem', { area: 1, rows: 3 });
    field(card, 'Key Business Questions (one per line)', p, 'questions', lines('questions'));
    field(card, 'What I Built / Pipeline Steps (one per line)', p, 'points', lines('points'));
    field(card, 'Key Finding / Analytical Insight', p, 'finding', { area: 1, rows: 3 });
    field(card, 'Business Value / Strategic Impact', p, 'businessValue', { area: 1, rows: 2 });
    
    // Case-study controls and arbitrary story sections.
    const div3=$('div','sec-divider');div3.textContent='3. Dynamic Case Study';card.append(div3);
    field(card,'Show a generated case-study page',p,'caseStudyEnabled',{check:1});
    field(card,'Case-study button label',p,'caseStudyLabel');
    if(!Array.isArray(p.kpis))p.kpis=[];
    list(card,p.kpis,()=>({kv:'',kl:''}),(c,k)=>{field(c,'Metric value',k,'kv');field(c,'Metric label',k,'kl')},'Add metric');
    if(!Array.isArray(p.caseStudySections))p.caseStudySections=[];
    list(card,p.caseStudySections,()=>({heading:'New section',body:'',bullets:[],image:'',imageAlt:''}),(c,s)=>{
      field(c,'Section heading',s,'heading');
      field(c,'Section text',s,'body',{area:1,rows:4});
      field(c,'List items (one per line)',s,'bullets',lines('bullets'));
      field(c,'Image URL',s,'image');
      field(c,'Image description',s,'imageAlt');
      fileUploader(c,'Upload section image',url=>{s.image=url},'projects');
    },'Add case-study section');
    if(!Array.isArray(p.extraLinks))p.extraLinks=[];
    card.append($('b','','Project links'));
    list(card,p.extraLinks,()=>({label:'New link',url:'https://',primary:false}),(c,l)=>{
      field(c,'Link label',l,'label');field(c,'URL',l,'url');field(c,'Highlight link',l,'primary',{check:1});
    },'Add project link');
    // Group 4: Code & Screenshots
    const div4 = $('div', 'sec-divider'); div4.textContent = '4. GitHub & Screenshots'; card.append(div4);
    field(card, 'GitHub Repository URL', p, 'github');
    field(card, 'Status Note (e.g. Published in Power BI Service)', p, 'note');
    
    // Interactive Screenshot List
    const shotLabel = $('b', '', 'Project Screenshots:');
    card.append(shotLabel);
    
    const shotsWrap = $('div');
    if (!p.images) p.images = [];
    
    if (p.images.length === 0) {
      const emptyNote = $('p', '', 'No screenshots added yet. Upload one below.');
      emptyNote.style.color = '#9A9AA6';
      emptyNote.style.fontSize = '.85rem';
      shotsWrap.append(emptyNote);
    } else {
      p.images.forEach((img, imIdx) => {
        const item = $('div', 'img-card');
        const thumb = $('img');
        PFMedia.setImage(thumb,img.src);
        thumb.onerror = () => { thumb.src = 'img/profile.jpg'; };
        
        const meta = $('div', 'img-meta');
        const capInput = $('input');
        capInput.type = 'text';
        capInput.value = img.alt || '';
        capInput.placeholder = 'Caption / Alt text';
        capInput.oninput = () => {
          img.alt = capInput.value;
          live();
        };
        
        const urlInput = $('input');
        urlInput.type = 'text';
        urlInput.value = img.src || '';
        urlInput.placeholder = 'Image URL';
        urlInput.style.marginTop = '.3rem';
        urlInput.oninput = () => {
          img.src = urlInput.value;
          PFMedia.setImage(thumb,urlInput.value);
          live();
        };
        meta.append(capInput, urlInput);
        
        const delBtn = $('button', 'sm', 'ðŸ—‘ï¸');
        delBtn.title = 'Remove this image';
        delBtn.style.color = '#ff6b6b';
        delBtn.onclick = () => {
          p.images.splice(imIdx, 1);
          live();
          draw_();
        };
        
        item.append(thumb, meta, delBtn);
        shotsWrap.append(item);
      });
    }
    card.append(shotsWrap);
    const urlImage=$('button','sm','Add image URL');
    urlImage.onclick=()=>{p.images.push({src:'',alt:p.title||'Project image'});live();draw_()};
    card.append(urlImage);
    
    fileUploader(card, 'Upload Screenshot', (url) => {
      if (!p.images) p.images = [];
      p.images.push({ src: url, alt: p.title || 'Screenshot' });
      draw_();
    }, "projects");
    
    // Bottom Action Row
    const botRow = $('div', 'row');
    botRow.style.marginTop = '1.4rem';
    botRow.style.display = 'flex';
    botRow.style.gap = '.5rem';
    botRow.style.flexWrap = 'wrap';
    
    const svBtn = $('button', 'sv', 'Save Project Changes');
    svBtn.onclick = async () => { await saveAll(); };
    
    const upBtn = $('button', 'sm', 'Move Up');
    upBtn.onclick = () => {
      if (currIdx > 0) {
        swap(W.projects, currIdx, currIdx - 1);
        window._activeProjectIdx = currIdx - 1;
        live();
        draw_();
      }
    };
    
    const dnBtn = $('button', 'sm', 'Move Down');
    dnBtn.onclick = () => {
      if (currIdx < W.projects.length - 1) {
        swap(W.projects, currIdx, currIdx + 1);
        window._activeProjectIdx = currIdx + 1;
        live();
        draw_();
      }
    };
    
    const delBtn = $('button', 'sm', 'ðŸ—‘ï¸ Delete Project');
    delBtn.style.color = '#ff6b6b';
    delBtn.onclick = () => {
      if (confirm(`Are you sure you want to delete "${p.title}"?`)) {
        W.projects.splice(currIdx, 1);
        window._activeProjectIdx = Math.max(0, currIdx - 1);
        live();
        draw_();
      }
    };
    
    botRow.append(svBtn, upBtn, dnBtn, delBtn);
    card.append(botRow);
    b.append(card);
  },

  Profile(b) {
    const p=W.profile;
    field(b,'Full name',p,'name');
    field(b,'Browser and search title',p,'seoTitle');
    field(b,'Search and social description',p,'seoDescription',{area:1,rows:2});
    field(b,'Headline under your name',p,'headline');
    field(b,'Hero introduction',p,'summary',{area:1,rows:4});
    field(b,'Available for / status',p,'availableFor');
    field(b,'Location',p,'location');
    field(b,'About section heading',p,'aboutTitle');
    field(b,'About lead',p,'aboutLead',{area:1,rows:3});
    field(b,'About details',p,'aboutBody',{area:1,rows:6});
    field(b,'Hero skill tags (one per line)',p,'focusSkills',lines('focusSkills'));
    field(b,'Profile photo URL',p,'avatarUrl');
    field(b,'Resume URL',p,'resumeUrl');
    const preview=$('div','thumb-preview'),img=$('img');PFMedia.setImage(img,p.avatarUrl||'img/profile.jpg');img.alt=p.name;
    img.onerror=()=>{if(img.dataset.fallback)return;img.dataset.fallback='1';img.src='img/profile.jpg'};
    preview.append(img,$('div','','Current profile photo'));b.append(preview);
    fileUploader(b,'Upload profile photo',url=>{p.avatarUrl=url;PFMedia.setImage(img,url)},'profile','image/*');
    if(!Array.isArray(p.highlights))p.highlights=[];
    b.append($('b','','About highlights'));
    list(b,p.highlights,()=>({value:'',label:''}),(c,h)=>{field(c,'Value',h,'value');field(c,'Label',h,'label')},'Add highlight');
  },
  Skills(b) {
    list(b, W.skills, () => ({ name: 'New Group', sub: '', color: '#007BA7', items: [] }), (c, g) => {
      field(c, 'Layer Name (e.g. Bronze, Silver, Gold)', g, 'name');
      field(c, 'Short Description / Pipeline Stage', g, 'sub');
      field(c, 'Accent Color (Hex e.g. #FF2A8A, #007BA7)', g, 'color');
      field(c, 'Skill Pills (one per line: CTEs, DAX, etc.)', g, 'items', lines('items'));
    }, 'Add Skill Group');
  },

  Sections(b) {
    const t=W.texts;
    field(b,'Hero project button',t,'heroProjectLabel');
    field(b,'Case-study return link',t,'allProjectsLabel');
    field(b,'Hero resume button',t,'heroResumeLabel');
    field(b,'Skills heading',t,'stackTitle');
    field(b,'Skills introduction',t,'stackLede',{area:1,rows:3});
    field(b,'Currently learning',t,'stackLearning');
    field(b,'Hero pipeline stages (one per line)',t,'pipelineStages',lines('pipelineStages'));
    field(b,'Projects heading',t,'workTitle');
    field(b,'Contact heading',t,'contactTitle');
    field(b,'Contact introduction',t,'contactLede',{area:1,rows:5});
    [['Hide About section','about'],['Hide Skills section','stack'],['Hide Projects section','work'],['Hide Experience & Resume section','experience'],['Hide Contact section','contact']].forEach(([label,key])=>field(b,label,W.hide,key,{check:1}));
    b.append($('b','','Navigation links'));
    if(!Array.isArray(W.navigation))W.navigation=[];
    list(b,W.navigation,()=>({label:'New link',url:'#contact'}),(c,n)=>{field(c,'Link label',n,'label');field(c,'Link URL or section target',n,'url')},'Add navigation link');
    b.append($('b','','Custom sections'));
    list(b,W.sections,()=>({id:'section-'+crypto.randomUUID(),title:'New section',body:'',items:[],image:'',imageAlt:'',links:[]}),(c,s)=>{
      field(c,'Navigation anchor ID',s,'id');
      field(c,'Heading',s,'title');field(c,'Text',s,'body',{area:1,rows:5});
      field(c,'List items (one per line)',s,'items',lines('items'));
      field(c,'Image URL',s,'image');field(c,'Image description',s,'imageAlt');
      fileUploader(c,'Upload section image',url=>{s.image=url},'sections');
      if(!Array.isArray(s.links))s.links=[];
      list(c,s.links,()=>({label:'Link',url:'https://',primary:false}),(r,l)=>{field(r,'Label',l,'label');field(r,'URL',l,'url');field(r,'Highlight',l,'primary',{check:1})},'Add section link');
    },'Add custom section');
  },
  Experience(b) {
    if(!Array.isArray(W.experience))W.experience=[];
    list(b,W.experience,()=>({role:'',company:'',location:'',startDate:'',endDate:'',current:false,summary:'',highlights:[],url:''}),(c,e)=>{
      field(c,'Role / job title',e,'role');
      field(c,'Company or organization',e,'company');
      field(c,'Location',e,'location');
      field(c,'Start date',e,'startDate');
      field(c,'End date',e,'endDate');
      field(c,'Currently in this role',e,'current',{check:1});
      field(c,'Description',e,'summary',{area:1,rows:4});
      field(c,'Highlights (one per line)',e,'highlights',lines('highlights'));
      field(c,'Related link (optional)',e,'url');
    },'Add experience',ensureResumeNavigation);
    if(!W.experience.length)b.append($('p','','Add roles here to publish an Experience section on the portfolio.'));
  },
  Resume(b) {
    if(!W.resume||typeof W.resume!=='object')W.resume={title:'Experience & Education',summary:'',education:[],certifications:[]};
    const r=W.resume;
    field(b,'Resume section title',r,'title');
    field(b,'Resume introduction',r,'summary',{area:1,rows:4});
    if(!Array.isArray(r.education))r.education=[];
    b.append($('b','','Education'));
    list(b,r.education,()=>({qualification:'',institution:'',location:'',startDate:'',endDate:'',details:''}),(c,e)=>{
      field(c,'Degree / qualification',e,'qualification');
      field(c,'School / institution',e,'institution');
      field(c,'Location',e,'location');
      field(c,'Start date',e,'startDate');
      field(c,'End date',e,'endDate');
      field(c,'Details',e,'details',{area:1,rows:3});
    },'Add education',ensureResumeNavigation);
    if(!Array.isArray(r.certifications))r.certifications=[];
    b.append($('b','','Certifications'));
    list(b,r.certifications,()=>({name:'',issuer:'',date:'',url:''}),(c,x)=>{
      field(c,'Certification',x,'name');
      field(c,'Issuer',x,'issuer');
      field(c,'Date',x,'date');
      field(c,'Credential URL (optional)',x,'url');
    },'Add certification',ensureResumeNavigation);
    if(!Array.isArray(r.achievements))r.achievements=[];
    b.append($('b','','Achievements'));
    list(b,r.achievements,()=>({title:'',date:'',description:'',url:''}),(c,x)=>{
      field(c,'Achievement',x,'title');
      field(c,'Date (optional)',x,'date');
      field(c,'Details',x,'description',{area:1,rows:3});
      field(c,'Related link (optional)',x,'url');
    },'Add achievement',ensureResumeNavigation);
    field(b,'Resume PDF URL',W.profile,'resumeUrl');
    fileUploader(b,'Upload resume PDF',url=>{
      W.profile.resumeUrl=url;
      if(!Array.isArray(W.contacts))W.contacts=[];
      let resumeLink=W.contacts.find(c=>/resume/i.test(c.label||''));
      if(!resumeLink){resumeLink={label:'View Resume',primary:false};W.contacts.push(resumeLink)}
      resumeLink.url=url;
    },'documents','.pdf,application/pdf');
  },
  Contact(b) {
    if(!Array.isArray(W.contacts))W.contacts=[];
    list(b,W.contacts,()=>({label:'New Link',url:'https://',primary:false}),(c,k)=>{
      field(c,'Button text',k,'label');field(c,'Link URL (https, mailto, tel)',k,'url');field(c,'Highlight link',k,'primary',{check:1});
    },'Add contact link');
  }
};

function draw_() { 
  body.replaceChildren(); 
  TABS[tab](body); 
}

function edit(){
  W=structuredClone(PF.get());dirty=false;panel?.remove();
  panel=$('div','pfA');panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Edit portfolio');
  const top=$('div','top'),acts=$('div','acts'),tabs=$('div','tabs');msg=$('div','msg');body=$('div');
  top.append($('b','','Portfolio Editor · changes save to Firestore'),acts,msg,tabs);
  const sv=$('button','sv','Save now'),cl=$('button','','Close'),lo=$('button','','Sign out');
  sv.onclick=()=>saveAll().catch(err=>{if(msg)msg.textContent='Save failed: '+err.message});
  cl.onclick=()=>{if(dirty&&!confirm('Close while changes are still saving?'))return;clearTimeout(timer);panel.remove();PF.set(structuredClone(saved))};
  lo.onclick=async()=>{try{await saveAll();await window.FB.logout();location.reload()}catch(err){if(msg)msg.textContent='Could not save before signing out: '+err.message}};
  acts.append(sv,cl,lo);
  Object.keys(TABS).forEach(k=>{
    const btn=$('button',k===tab?'on':'',k);
    btn.onclick=()=>{tab=k;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===btn));draw_()};
    tabs.append(btn);
  });
  panel.append(top,body);document.body.append(panel);saved=structuredClone(W);draw_();
}
function login(){
  const d=$('dialog','pfL'),f=$('form'),email=$('input'),password=$('input'),error=$('p');
  email.type='email';email.placeholder='Firebase admin email';email.autocomplete='username';email.required=true;email.setAttribute('aria-label','Email');
  password.type='password';password.placeholder='Firebase password';password.autocomplete='current-password';password.required=true;password.setAttribute('aria-label','Password');
  const submit=$('button','','Sign in');f.method='dialog';f.append(email,password,submit,error);d.append(f);document.body.append(d);d.showModal();email.focus();
  d.addEventListener('close',()=>d.remove());
  f.onsubmit=async ev=>{
    ev.preventDefault();error.textContent='Signing in with Firebase…';
    try{if(!window.FB)throw new Error('Firebase is still loading. Try again.');await window.FB.login(email.value.trim(),password.value);error.textContent='Loading portfolio content…';await window.PF.ready();d.close();edit()}
    catch(err){error.textContent=err.message||'Sign-in failed';password.select()}
  };
}
window.PFAdmin = { 
  open: async() => {
    if (panel && panel.isConnected) return; 
    if (window.FB && window.FB.getCurrentUser()) {
      await window.PF.ready();
      edit();
    } else {
      login();
    }
  } 
};
})();
