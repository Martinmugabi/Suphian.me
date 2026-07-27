function openMenu(){
  document.getElementById('mobileMenu').classList.add('open');
  document.getElementById('overlayBg').classList.add('show');
  document.body.style.overflow='hidden';
}

function closeMenu(){
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('overlayBg').classList.remove('show');
  document.body.style.overflow='';
}

function showTab(name,e){
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('tab-'+name).classList.add('active');
  if(e&&e.target)e.target.classList.add('active');
}

function toggleFaq(btn){
  const item=btn.parentElement;
  const isOpen=item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
  if(!isOpen)item.classList.add('open');
}

function filterPortfolio(cat,btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.portfolio-item').forEach(item=>{
    if(cat==='all'||item.dataset.cat===cat){item.style.display='';item.style.animation='fadeIn 0.4s ease';}
    else{item.style.display='none';}
  });
}

function handleSubmit(e){
  e.preventDefault();
  const form=e.target;
  const data=new FormData(form);
  const firstName=(data.get('firstName')||'').toString().trim();
  const lastName=(data.get('lastName')||'').toString().trim();
  const email=(data.get('email')||'').toString().trim();
  const phone=(data.get('phone')||'').toString().trim();
  const service=(data.get('service')||'').toString().trim();
  const message=(data.get('message')||'').toString().trim();
  const name=[firstName,lastName].filter(Boolean).join(' ');
  const subject=encodeURIComponent(`New message from ${name || 'Website visitor'}`);
  const body=encodeURIComponent(`Name: ${name || 'Unknown'}\nEmail: ${email || 'Not provided'}\nPhone: ${phone || 'Not provided'}\nService: ${service || 'Not selected'}\n\nMessage:\n${message || 'No message provided'}`);
  const emailLink=`mailto:ssebulimes@ku.ac.ug?subject=${subject}&body=${body}`;
  const whatsappLink=`https://wa.me/256756925465?text=${encodeURIComponent(`Hello Xuphian, I just sent a message from your website.\n\n${message}`)}`;
  const openLink=(url)=>{
    const win=window.open(url,'_blank','noopener,noreferrer');
    if(!win){window.location.href=url;}
  };
  openLink(emailLink);
  openLink(whatsappLink);
  const btn=form.querySelector('.form-submit');
  const note=form.querySelector('#formNote');
  btn.innerHTML='<span class="material-icons" style="font-size:18px;">check_circle</span>Sent';
  btn.style.background='var(--blue-deep)';
  if(note){
    note.textContent='Thanks for contacting Xuphian, I will be replying to you immediately.';
    note.classList.add('show');
  }
  form.reset();
  setTimeout(()=>{btn.innerHTML='<span class="material-icons" style="font-size:18px;">send</span>Send Message';btn.style.background='';},3500);
}

function downloadImg(url,filename){
  const a=document.createElement('a');
  a.href=url;
  a.download=filename||'project-screenshot.jpg';
  a.target='_blank';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function toggleTheme(){
  const root=document.documentElement;
  const isDark=root.classList.toggle('dark');
  const toggle=document.getElementById('themeToggle');
  if(toggle){
    toggle.innerHTML=`<span class="material-icons">${isDark?'light_mode':'dark_mode'}</span>`;
  }
  localStorage.setItem('site-theme', isDark ? 'dark' : 'light');
}

const savedTheme=localStorage.getItem('site-theme');
if(savedTheme==='dark'){document.documentElement.classList.add('dark');}

document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.getElementById('themeToggle');
  if(toggle){
    toggle.addEventListener('click', toggleTheme);
    const isDark=document.documentElement.classList.contains('dark');
    toggle.innerHTML=`<span class="material-icons">${isDark?'light_mode':'dark_mode'}</span>`;
  }
});

function downloadCV(e){
  e.preventDefault();
  const btn=document.getElementById('cvBtn');
  btn.innerHTML='<span class="material-icons" style="font-size:18px;">check</span>Downloading...';
  btn.style.background='#00c67a';
  setTimeout(()=>{btn.innerHTML='<span class="material-icons" style="font-size:18px;">download</span>Download CV';btn.style.background='';},2500);
}

(function(){
  const container=document.getElementById('particles');
  if(!container)return;
  for(let i=0;i<18;i++){
    const p=document.createElement('div');
    p.className='particle';
    const size=Math.random()*8+4;
    p.style.cssText='width:'+size+'px;height:'+size+'px;left:'+(Math.random()*100)+'%;animation-duration:'+(Math.random()*15+10)+'s;animation-delay:'+(Math.random()*15)+'s;';
    container.appendChild(p);
  }
})();

const observer=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.opacity='1';
      entry.target.style.transform='translateY(0)';
    }
  });
},{threshold:0.12});

document.querySelectorAll('.service-row,.edu-item,.portfolio-item,.featured-card,.client-card,.blog-card,.faq-item').forEach(el=>{
  el.style.opacity='0';
  el.style.transform='translateY(24px)';
  el.style.transition='opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

document.querySelectorAll('a[href^="#"]').forEach(link=>{
  const href=link.getAttribute('href');
  if(!href||href.length===1) return;
  const target=document.querySelector(href);
  if(!target) return;
  link.addEventListener('click',e=>{
    e.preventDefault();
    closeMenu();
    target.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

/* SCROLL PROGRESS DOT */
(function(){
  const dot=document.getElementById('scrollDot');
  const track=dot&&dot.parentElement;
  const backBtn=document.getElementById('backToTop');
  if(!dot&&!backBtn) return;
  let ticking=false;
  function update(){
    const scrollTop=window.scrollY||document.documentElement.scrollTop;
    const docHeight=document.documentElement.scrollHeight-window.innerHeight;
    const pct=docHeight>0?Math.min(Math.max(scrollTop/docHeight,0),1):0;
    if(dot&&track){
      const trackHeight=track.clientHeight;
      dot.style.top=(pct*trackHeight)+'px';
    }
    if(backBtn){
      if(scrollTop>500)backBtn.classList.add('show');
      else backBtn.classList.remove('show');
    }
    ticking=false;
  }
  window.addEventListener('scroll',()=>{
    if(!ticking){
      requestAnimationFrame(update);
      ticking=true;
    }
  });
  update();
  if(backBtn){
    backBtn.addEventListener('click',()=>{
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }
})();

/* CLIENTS CAROUSEL */
(function(){
  const track=document.getElementById('clientsCarousel');
  const prevBtn=document.getElementById('clientsPrev');
  const nextBtn=document.getElementById('clientsNext');
  const dotsWrap=document.getElementById('clientsDots');
  if(!track||!dotsWrap) return;
  const cards=Array.from(track.children);
  cards.forEach((_,i)=>{
    const dot=document.createElement('button');
    dot.className='carousel-dot'+(i===0?' active':'');
    dot.setAttribute('aria-label','Go to testimonial '+(i+1));
    dot.addEventListener('click',()=>{
      cards[i].scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'});
    });
    dotsWrap.appendChild(dot);
  });
  const dots=Array.from(dotsWrap.children);
  function cardWidth(){
    return cards[0]?cards[0].getBoundingClientRect().width+24:340;
  }
  if(prevBtn)prevBtn.addEventListener('click',()=>{track.scrollBy({left:-cardWidth(),behavior:'smooth'});});
  if(nextBtn)nextBtn.addEventListener('click',()=>{track.scrollBy({left:cardWidth(),behavior:'smooth'});});
  let scrollTicking=false;
  track.addEventListener('scroll',()=>{
    if(scrollTicking)return;
    scrollTicking=true;
    requestAnimationFrame(()=>{
      const idx=Math.round(track.scrollLeft/cardWidth());
      dots.forEach((d,i)=>d.classList.toggle('active',i===idx));
      scrollTicking=false;
    });
  });
})();
