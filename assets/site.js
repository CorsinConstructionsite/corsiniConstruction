const PHONE='393534047359', EMAIL='info@corsiniconstruction.it';
const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav');
if(toggle){toggle.addEventListener('click',()=>{let open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);toggle.textContent=open?'Chiudi':'Menu';}); document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu';}})}
const form=document.querySelector('#request-form'), choice=document.querySelector('#service'), note=document.querySelector('#selection'), cards=[...document.querySelectorAll('.select-card')];
function setService(v){if(!choice)return; if([...choice.options].some(o=>o.value===v))choice.value=v; if(note)note.textContent=choice.value||'Seleziona un intervento'; cards.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.service===choice.value)));}
if(choice){cards.forEach(card=>card.addEventListener('click',()=>{setService(card.dataset.service);if(innerWidth<721){document.querySelector('#preventivo').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}}));choice.addEventListener('change',()=>setService(choice.value));const fromURL=new URLSearchParams(location.search).get('servizio');if(fromURL)setService(fromURL);else setService(choice.value);}
document.querySelectorAll('[data-quote]').forEach(a=>a.addEventListener('click',()=>setService(a.dataset.quote)));
if(form){function msg(){const d=new FormData(form);return ['Buongiorno Corsini Construction, vorrei richiedere un preventivo.', '', 'Intervento: '+(d.get('service')||'Da definire'),'Comune / zona: '+d.get('town'),'Tempistica: '+d.get('timing'),'Nome: '+d.get('name'),d.get('description')?'Dettagli: '+d.get('description'):''].filter(Boolean).join('\n');}form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return; location.href='https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg());});document.querySelector('#email-request')?.addEventListener('click',()=>{if(!form.reportValidity())return;location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Richiesta preventivo Corsini Construction')+'&body='+encodeURIComponent(msg());});}

/* Statistiche facoltative: nessun tag remoto prima della scelta. */
(() => {
  const id = 'G-GWX35P9QRL', key = 'cc-stat-v1', days = 180 * 86400;
  let active = false;
  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      if (v && v.until > Date.now() && typeof v.yes === 'boolean') return v.yes;
    } catch {}
    return null;
  }
  function clearCookies() {
    for (const pair of document.cookie.split(';')) {
      const name = pair.trim().split('=')[0];
      if (!['_ga','_ga_'+id.slice(2)].includes(name)) continue;
      for (const domain of ['', '; Domain=corsiniconstruction.it', '; Domain='+location.hostname])
        document.cookie = name+'=; Max-Age=0; Path=/'+domain;
    }
  }
  const panel = document.createElement('aside');
  panel.setAttribute('aria-label','Preferenze cookie');
  panel.style.cssText = 'position:fixed;z-index:90;left:12px;bottom:calc(80px + env(safe-area-inset-bottom));width:min(380px,100% - 24px);max-height:65vh;overflow:auto;background:white;color:#192422;padding:16px;border:1px solid #ccc;border-radius:12px;box-shadow:0 6px 28px #0002;font:15px/1.4 system-ui';
  panel.innerHTML = '<strong>Statistiche facoltative</strong><p style="margin:5px 0 12px;color:inherit;font:inherit">Con il tuo consenso usiamo i cookie di Google Analytics per misurare visite e clic sui contatti. Puoi cambiare scelta in fondo alla pagina. <a style="text-decoration:underline" href="contatti.html#privacy">Informativa</a></p><div style="display:flex;gap:10px"><button type="button">Rifiuta</button><button type="button">Accetta</button></div>';
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.style.cssText = 'color:inherit;background:none;border:0;text-decoration:underline;cursor:pointer;font:inherit;padding:0';
  settings.textContent = 'Preferenze cookie';
  document.querySelector('.legal').append(settings);
  document.body.append(panel);
  const buttons = panel.querySelectorAll('button');
  settings.onclick = () => { panel.hidden = false; buttons[0].focus(); };
  panel.querySelector('a').onclick = () => {panel.hidden = true;};
  buttons.forEach((b,i) => {
    b.style.cssText = 'flex:1;background:#202927;color:white;min-height:44px;border:0;border-radius:6px;cursor:pointer;font:inherit';
    b.onclick = () => {
      const yes = i === 1;
      try { localStorage.setItem(key,JSON.stringify({yes,until:Date.now()+days*1000})); } catch {}
      panel.hidden = true;
      if (yes) start(); else stop();
    };
  });
  function stop() {
    window['ga-disable-'+id] = true;
    clearCookies();
    if (active) location.reload();
  }
  function start() {
    if (active) return;
    active = true;
    window['ga-disable-'+id] = false;
    window.dataLayer = window.dataLayer || [];
    function tag(){ window.dataLayer.push(arguments); }
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    const config = {
      allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_expires:days, cookie_update:false,
      page_location:location.origin+location.pathname,
      page_referrer:document.referrer ? new URL(document.referrer).origin : ''
    };
    const params = new URLSearchParams(location.search);
    for (const field of ['source','medium','campaign']) {
      const value = params.get('utm_'+field);
      if (value && /^[a-z0-9_-]{1,60}$/i.test(value))
        config[field==='campaign'?'campaign_name':'campaign_'+field] = value;
    }
    tag('config',id,config);
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
    function track(event,position) {
      tag('event',event,{contact_position:position,send_to:id});
    }
    document.addEventListener('click',e=>{
      const a = e.target.closest('a[href]');
      if (!a) return;
      const event = a.protocol==='tel:' ? 'click_chiama' : a.hostname==='wa.me' ? 'click_whatsapp' : a.protocol==='mailto:' ? 'click_email' : '';
      if (event) track(event, a.id==='quote-budget'?'simulatore':a.closest('.mobile-cta')?'barra_mobile':a.closest('footer')?'footer':a.closest('.top,header')?'testata':'pagina');
    },true);
    document.querySelector('#budget')?.addEventListener('input',()=>track('uso_simulatore','simulatore'),{once:true});
    const quote = document.querySelector('#request-form,#cl-form');
    if (quote) {
      quote.addEventListener('input',()=>track('inizio_preventivo','modulo'),{once:true});
      quote.addEventListener('submit',()=>track('click_whatsapp','modulo'),true);
      document.querySelector('#email-request')?.addEventListener('click',()=>{
        if (quote.checkValidity()) track('click_email','modulo');
      },true);
    }
  }
  function sync() {
    const yes = read();
    panel.hidden = yes !== null || location.hash==='#privacy';
    if (yes) start(); else stop();
  }
  sync();
  window.addEventListener('storage',e=>{ if (!e.key || e.key===key) sync(); });
  window.addEventListener('pageshow',e=>{ if(e.persisted) sync(); });
})();
