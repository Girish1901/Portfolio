/* Resolve image and document references stored in Firestore media documents. */
(() => {
  const PREFIX='firestore-media://';
  const cache=new Map();
  const objectUrls=new Map();
  const parse=value=>{
    if(typeof value!=='string'||!value.startsWith(PREFIX))return null;
    const match=value.slice(PREFIX.length).match(/^([a-zA-Z0-9_-]+)(?:\?v=([0-9]+))?$/);
    return match?{id:match[1],key:value}:null;
  };
  async function read(reference){
    const parsed=parse(reference);
    if(!parsed)return null;
    if(!cache.has(parsed.key)){
      const task=(async()=>{
        if(!window.FB?.getMedia)throw new Error('Firebase media is not ready yet.');
        return window.FB.getMedia(parsed.id);
      })();
      cache.set(parsed.key,task);
    }
    return cache.get(parsed.key);
  }
  async function resolveImage(reference){
    if(!parse(reference))return reference;
    const record=await read(reference);
    return record?.dataUrl||'';
  }
  async function resolveLink(reference){
    if(!parse(reference))return reference;
    if(objectUrls.has(reference))return objectUrls.get(reference);
    const record=await read(reference);
    if(!record?.dataUrl)return '';
    const blob=await (await fetch(record.dataUrl)).blob();
    const url=URL.createObjectURL(blob);
    objectUrls.set(reference,url);
    return url;
  }
  function setImage(image,reference){
    if(!image||!reference)return;
    image.dataset.pfMediaRef=reference;
    if(!parse(reference)){image.src=reference;return}
    resolveImage(reference).then(url=>{
      if(url&&image.dataset.pfMediaRef===reference)image.src=url;
    }).catch(error=>console.error('Could not load portfolio image:',error));
  }
  function setLink(anchor,reference){
    if(!anchor||!reference)return;
    anchor.dataset.pfMediaRef=reference;
    if(!parse(reference)){anchor.href=reference;return}
    anchor.href='#';
    anchor.setAttribute('aria-busy','true');
    let pendingTab=null;
    const ready=resolveLink(reference).then(url=>{
      if(url&&anchor.dataset.pfMediaRef===reference){
        anchor.href=url;
        anchor.dataset.pfMediaReady='true';
        anchor.removeAttribute('aria-busy');
        if(pendingTab){pendingTab.location.href=url;pendingTab=null}
      }
    }).catch(error=>{
      anchor.removeAttribute('aria-busy');
      console.error('Could not open portfolio file:',error);
    });
    anchor.addEventListener('click',event=>{
      if(anchor.dataset.pfMediaReady==='true')return;
      event.preventDefault();
      if(anchor.target==='_blank'&&!pendingTab)pendingTab=window.open('about:blank','_blank');
      ready.catch(()=>{});
    });
  }
  window.PFMedia={isReference:value=>!!parse(value),read,resolveImage,resolveLink,setImage,setLink};
  addEventListener('beforeunload',()=>objectUrls.forEach(url=>URL.revokeObjectURL(url)));
})();
