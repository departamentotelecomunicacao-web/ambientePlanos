(function(){ const el=document.getElementById('yearStamp'); if(el) el.textContent=new Date().getFullYear(); })();

/* ═══════════════════════ CONFIG ═══════════════════════ */
const WA_NUMBER        ='552740422220';
const LEAD_EMAIL       ='departamento.telecomunicacao@gmail.com';
const EJS_PUBLIC_KEY   ='giEbge8gQmOO5yl3Q';
const EJS_SERVICE_ID   ='service_693qijd';
const EJS_TEMPLATE_ID  ='template_p0r1cyo';
const EJS_TEMPLATE_LEAD='template_ablvprn';
(function(){ try{ emailjs.init({ publicKey: EJS_PUBLIC_KEY }); }catch(e){ console.warn('EmailJS indisponível',e); } })();
function fmtBRL(v){ return 'R$ '+Number(v||0).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}); }

/* ═══════════════════════ ÍCONES ═══════════════════════ */
const ICONS={
  voz:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  dados:'<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  banda:'<rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 17.5h.01M10 17.5h.01"/><path d="M8.5 10.5a5 5 0 0 1 7 0"/><path d="M5.5 7.5a9 9 0 0 1 13 0"/>',
  pabx:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  fixa:'<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
  star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  chart:'<polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>',
  tool:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  arrow:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  chev:'<polyline points="6 9 12 15 18 9"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="11" y1="18.5" x2="13" y2="18.5"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
  pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  mic:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/>',
  flow:'<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-2.5h14V17"/>',
  queue:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1.2"/><circle cx="3.5" cy="12" r="1.2"/><circle cx="3.5" cy="18" r="1.2"/>',
  plug:'<path d="M9 2v6M15 2v6"/><path d="M6 8h12v4a6 6 0 0 1-12 0z"/><path d="M12 18v4"/>',
  sim:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><rect x="8" y="11" width="8" height="7" rx="1"/><line x1="12" y1="11" x2="12" y2="18"/>',
  globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  search:'<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  percent:'<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  fire:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  compare:'<rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/>'
};
const WA_PATH='<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>';
function ico(name,extra=''){
  if(name==='wa') return `<svg viewBox="0 0 24 24" ${extra}>${WA_PATH}</svg>`;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONS[name]||ICONS.star}</svg>`;
}
/* hidrata os ícones declarados no HTML (data-ico / data-ck) */
function hydrateIcons(root=document){
  root.querySelectorAll('[data-ico]').forEach(el=>{ if(el._ico) return; el._ico=1; el.insertAdjacentHTML('afterbegin',ico(el.getAttribute('data-ico'))); });
  root.querySelectorAll('[data-ck]').forEach(el=>{ if(el._ico) return; el._ico=1; el.insertAdjacentHTML('afterbegin',ico('check')); });
}
hydrateIcons();
function svcIcon(name){
  const n=norm(name);
  if(/voz|liga/.test(n)) return 'voz';
  if(/link/.test(n)) return 'link';
  if(/banda|fibra|internet fixa/.test(n)) return 'banda';
  if(/pabx|ramal|nuvem/.test(n)) return 'pabx';
  if(/fixa|fixo/.test(n)) return 'fixa';
  if(/dado|internet|5g|4g/.test(n)) return 'dados';
  if(/premium/.test(n)) return 'star';
  if(/success|fee|economia/.test(n)) return 'chart';
  if(/demanda|auditor/.test(n)) return 'tool';
  return 'check';
}

/* ═══════════════════════ CART STATE ═══════════════════════ */
let cart=[];
let cartContact=null;

const isProd=i=>i&&i.kind==='produto';
function cartGrand(){ return cart.reduce((s,i)=>s+i.priceNum*i.qty,0); }
function cartMonthly(){ return cart.filter(i=>!isProd(i)).reduce((s,i)=>s+i.priceNum*i.qty,0); }
function cartOnce(){ return cart.filter(isProd).reduce((s,i)=>s+i.priceNum*i.qty,0); }
function cartLines(){ return cart.filter(i=>!isProd(i)).reduce((s,i)=>s+i.qty,0); }
function cartUnits(){ return cart.filter(isProd).reduce((s,i)=>s+i.qty,0); }
function plural(n,a,b){ return n+' '+(n===1?a:b); }
function cartCountTxt(){
  const np=cart.filter(i=>!isProd(i)).length, nu=cartUnits(), parts=[];
  if(np) parts.push(plural(np,'plano','planos')+' · '+plural(cartLines(),'linha','linhas'));
  if(nu) parts.push(plural(nu,'produto','produtos'));
  return parts.join(' · ');
}
function cartTotalTxt(){
  const m=cartMonthly(), o=cartOnce(), parts=[];
  if(m) parts.push(fmtBRL(m)+'/mês');
  if(o) parts.push(fmtBRL(o)+' à vista');
  return parts.join(' + ')||fmtBRL(0);
}
/* o pedido acompanha o cliente entre as páginas do site (só nesta visita) */
function saveCart(){ try{ sessionStorage.setItem('fe_cart',JSON.stringify({cart,cartContact})); }catch(e){} }
function loadCart(){ try{ const d=JSON.parse(sessionStorage.getItem('fe_cart')||'null'); if(d&&Array.isArray(d.cart)){ cart=d.cart; cartContact=d.cartContact||null; } }catch(e){} }

function updateCartBar(){
  const bar=document.getElementById('cartBar');
  const nc=document.getElementById('navCartCount');
  saveCart();
  nc.textContent=cart.length; nc.classList.toggle('show',cart.length>0);
  document.body.classList.toggle('has-cart',cart.length>0);
  if(!cart.length){ bar.classList.remove('show'); return; }
  bar.classList.add('show');
  const n=cart.length;
  document.getElementById('cartBarCount').textContent=cartCountTxt();
  document.getElementById('cartBarTotal').textContent=cartTotalTxt();
  document.getElementById('cartBadgeIl').textContent=n;
}

function renderCartView(){
  const list=document.getElementById('cartItemsList');
  const totalsEl=document.getElementById('cartTotalsEl');
  const finalBtn=document.getElementById('cartFinalizeBtn');
  const finalSuccess=document.getElementById('cartFinalizeSuccess');
  const clearBtn=document.getElementById('cartClearBtn');
  const contactBox=document.getElementById('cartContactBox');
  renderUpsell('upsellCart');
  if(!cart.length){
    list.innerHTML=`<div class="cart-empty"><div class="ei">${ico('cart')}</div><p>Seu pedido ainda está vazio.</p><div class="cta-row" style="justify-content:center;margin-top:10px"><button class="btn btn-y btn-sm" type="button" onclick="closeCartView();goTo('movel')">Ver planos</button><a class="btn btn-line btn-sm" href="loja.html">Ir para a loja</a></div></div>`;
    totalsEl.style.display='none';
    finalBtn.style.display='none';
    if(contactBox) contactBox.style.display='none';
    finalSuccess.classList.remove('show');
    clearBtn.style.display='none';
    return;
  }
  list.innerHTML=cart.map((item,i)=>{
    const prod=isProd(item);
    const meta=prod
      ? `${item.brand?esc(item.brand)+' · ':''}${plural(item.qty,'unidade','unidades')} · ${fmtBRL(item.priceNum)} cada · à vista`
      : `${esc(item.opLabel)} · ${plural(item.qty,'linha','linhas')} · ${fmtBRL(item.priceNum)}/unid.`;
    return `<div class="cart-item${prod?' is-prod':''}">
      ${prod&&item.img?`<img class="cart-thumb" src="${esc(item.img)}" alt="">`:''}
      <div class="cart-item-info">
        <div class="cart-item-name">${esc(item.name)}</div>
        <div class="cart-item-meta">${meta}</div>
      </div>
      <div class="cart-item-total">${fmtBRL(item.priceNum*item.qty)}${prod?'':'<small>/mês</small>'}</div>
      <button class="cart-rm" onclick="removeItem(${i})" title="Remover" aria-label="Remover">✕</button>
    </div>`;
  }).join('');
  const m=cartMonthly(), o=cartOnce();
  let rows='';
  if(m) rows+=`<div class="cart-total-row"><span>Planos (${plural(cartLines(),'linha','linhas')})</span><span>${fmtBRL(m)}/mês</span></div>`;
  if(o) rows+=`<div class="cart-total-row"><span>Produtos (${plural(cartUnits(),'unidade','unidades')})</span><span>${fmtBRL(o)} à vista</span></div>`;
  rows+=`<div class="cart-total-row grand"><span>${m&&o?'Total do pedido':m?'Total estimado / mês':'Total à vista'}</span><span class="cv">${cartTotalTxt()}</span></div>`;
  totalsEl.innerHTML=rows;
  totalsEl.style.display='block';
  if(contactBox){
    contactBox.style.display='block';
    const c=cartContact||{};
    [['cNome','nome'],['cTel','tel'],['cEmail','email'],['cCpf','cpf']].forEach(([id,k])=>{ const el=document.getElementById(id); if(el&&!el.value) el.value=c[k]||''; });
  }
  finalBtn.style.display='flex';
  finalSuccess.classList.remove('show');
  clearBtn.style.display='block';
}

/* trava o scroll da página sem deixar barra/gutter aparecendo */
let _savedScrollY=0, _locks=0;
function lockBody(){
  if(_locks++) return;
  _savedScrollY=window.scrollY||window.pageYOffset||0;
  document.body.style.position='fixed';
  document.body.style.top='-'+_savedScrollY+'px';
  document.body.style.left='0';
  document.body.style.right='0';
  document.body.style.width='100%';
}
function unlockBody(){
  if(_locks<=0){ _locks=0; return; }
  if(--_locks) return;
  document.body.style.position='';
  document.body.style.top='';
  document.body.style.left='';
  document.body.style.right='';
  document.body.style.width='';
  const html=document.documentElement, prev=html.style.scrollBehavior;
  html.style.scrollBehavior='auto';
  window.scrollTo(0,_savedScrollY);
  html.style.scrollBehavior=prev;
}

function openCartView(){
  closeNavMenus();
  if(document.getElementById('modalOverlay').classList.contains('open')) closeModal();
  renderCartView();
  document.getElementById('cartOverlay').classList.add('open');
  lockBody();
}
function closeCartView(){
  if(!document.getElementById('cartOverlay').classList.contains('open')) return;
  if(window._cartSent){ window._cartSent=false; cart=[]; updateCartBar(); }
  document.getElementById('cartOverlay').classList.remove('open');
  unlockBody();
}
function removeItem(idx){ cart.splice(idx,1); updateCartBar(); renderCartView(); }
function clearCart(){
  if(!confirm('Limpar todos os itens do pedido?')) return;
  cart=[]; updateCartBar(); renderCartView();
}
function continueShopping(){ closeModal(); }

/* ═══ VENDA ADICIONAL (cross-sell) ═══ */
const UPSELL=[
  {ico:'pabx',  t:'PABX Virtual',        d:'Ramais, URA e gravação para a equipe', i:'PABX Virtual'},
  {ico:'banda', t:'Internet e Fibra',    d:'Consulte a disponibilidade no endereço', i:'Internet e Fibra'},
  {ico:'phone', t:'Aparelhos',           d:'Smartphones com condição para empresa', go:'aparelhos'},
  {ico:'chart', t:'Auditoria de faturas',d:'Encontre cobranças indevidas',         i:'Auditoria e redução de custos'}
];
function renderUpsell(id){
  const el=document.getElementById(id); if(!el) return;
  el.innerHTML=`<h5>Complete a solução da sua empresa</h5><div class="upsell-list">${UPSELL.map((u,k)=>`
    <button class="ups" type="button" onclick="pickUpsell(${k})"><span class="ui">${ico(u.ico)}</span><span><strong>${u.t}</strong><small>${u.d}</small></span><span class="plus">${u.go?'Ver':'+ Proposta'}</span></button>`).join('')}</div>`;
}
function pickUpsell(k){
  const u=UPSELL[k];
  closeModal(); closeCartView();
  if(u.go){ goTo(u.go); return; }
  openLead(u.i);
}

/* ═══════════════════════ FINALIZE CART ═══════════════════════ */
/* helper: envia com timeout de 12s; retorna {ok:true} ou {ok:false, error:'mensagem'} */
function emailWithTimeout(serviceId, templateId, params, timeoutMs=12000){
  return Promise.race([
    emailjs.send(serviceId, templateId, params).then(()=>({ok:true})).catch(e=>({ok:false,error:(e&&e.text)||(e&&e.message)||String(e)})),
    new Promise(resolve=>setTimeout(()=>resolve({ok:false,error:'timeout'}),timeoutMs))
  ]);
}

async function finalizeCart(){
  const btn=document.getElementById('cartFinalizeBtn');
  btn.disabled=true;
  btn.textContent='Enviando...';
  /* dados de contato: vêm do formulário do plano ou do bloco "Seus dados" do pedido */
  const val=id=>{ const el=document.getElementById(id); return el?el.value.trim():''; };
  const box=document.getElementById('cartContactBox');
  if(box){
    const nome=val('cNome'), tel=val('cTel');
    const err=document.getElementById('cartErr');
    const fail=m=>{ err.textContent=m; err.classList.add('show'); btn.disabled=false; btn.textContent='Finalizar pedido'; };
    if(!nome||!tel){ fail('Preencha nome e WhatsApp para finalizar.'); document.getElementById('cNome').focus(); return; }
    if(badPhone(tel)){ fail('Confira o WhatsApp: use DDD + número.'); return; }
    if(badEmail(val('cEmail'))){ fail('Confira o e-mail informado.'); return; }
    if(sendBlocked()){ fail('Você acabou de enviar um pedido. Aguarde alguns segundos para enviar outro.'); return; }
    err.classList.remove('show');
    cartContact={nome,tel,email:val('cEmail'),cpf:val('cCpf')};
    saveCart();
  }
  const c=cartContact||{};
  const grand=cartGrand();
  if(isBot('cHp')){ markSent(); btn.style.display='none'; document.getElementById('cartFinalizeSuccess').classList.add('show'); return; }
  markSent();

  /* dispara os dois em paralelo (mais rápido que sequencial) */
  const tasks=[ sendConsolidatedLead(c,grand) ];
  if(c.email) tasks.unshift(sendConsolidatedProposal(c,grand));
  const results=await Promise.all(tasks);
  const allOk=results.every(r=>r&&r.ok);
  const leadOk=results[results.length-1] && results[results.length-1].ok;

  if(leadOk){
    /* lead interno chegou — sucesso (proposta ao cliente é bônus) */
    btn.style.display='none';
    document.getElementById('cartFinalizeSuccess').classList.add('show');
    const sentItems=cart.slice(); cart=[]; updateCartBar(); cart=sentItems; /* mantém a lista visível até fechar */
    window._cartSent=true;
    if(!allOk){
      const successBox=document.getElementById('cartFinalizeSuccess');
      const warn=document.createElement('p');
      warn.style.cssText='font-size:.74rem;color:#B45309;margin-top:8px;';
      warn.textContent='Nota: o e-mail de confirmação ao cliente não pôde ser enviado, mas nossa equipe já recebeu o pedido.';
      successBox.appendChild(warn);
    }
  } else {
    btn.disabled=false;
    btn.textContent='Falhou — tentar novamente';
    btn.style.background='#cc3300'; btn.style.color='#fff';
    const errs=results.map(r=>r&&r.error).filter(Boolean).join(' | ');
    console.error('EmailJS falhou:', errs);
    alert('Não foi possível enviar o pedido.\n\nMotivo: '+(errs||'sem resposta')+'\n\nVerifique a conexão e tente novamente. Se persistir, fale conosco pelo WhatsApp.');
  }
}

async function sendConsolidatedProposal(c, grand){
  if(!c.email) return {ok:true}; /* sem email do cliente, não é falha */
  return await emailWithTimeout(EJS_SERVICE_ID, EJS_TEMPLATE_ID, {
    to_email: c.email,
    to_name: c.nome||'Cliente',
    plano: cart.length===1?cart[0].name:`${cart.length} itens solicitados`,
    qty: String(cart.reduce((s,i)=>s+i.qty,0)),
    total: cartTotalTxt(),
    proposal_html: buildConsolidatedProposalHTML(c, grand)
  });
}

async function sendConsolidatedLead(c, grand){
  return await emailWithTimeout(EJS_SERVICE_ID, EJS_TEMPLATE_LEAD, {
    to_email: LEAD_EMAIL,
    to_name: 'Equipe Fatura Expert',
    lead_html: buildConsolidatedLeadHTML(c, grand)
  });
}

/* ═══════════════════════ EMAIL BUILDERS ═══════════════════════ */
function escObj(o){ const r={}; for(const k in (o||{})) r[k]=typeof o[k]==='string'?esc(o[k]):o[k]; return r; }
/* proteção contra envios em massa: intervalo mínimo entre envios, campo-isca e validação */
const SEND_GAP_MS=45000;
function sendBlocked(){ try{ const t=+localStorage.getItem('fe_last_send')||0; return Date.now()-t<SEND_GAP_MS; }catch(e){ return false; } }
function markSent(){ try{ localStorage.setItem('fe_last_send',String(Date.now())); }catch(e){} }
function isBot(id){ const h=document.getElementById(id); return !!(h&&h.value); }
function badEmail(e){ return e && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e); }
function badPhone(t){ return (t||'').replace(/\D/g,'').length<10; }
function buildProposalHTML(d){
  d=escObj(d);
  const today=new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'});
  const ps=parseFloat(d.precoNum).toFixed(2).replace('.',',');
  const ts=parseFloat(d.totalNum).toFixed(2).replace('.',',');
  const cnpj=d.cpf?d.cpf:'—';
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Inter,Arial,sans-serif;background:#f0f2f5;color:#1a1a2e;}.wrapper{max-width:680px;margin:0 auto;background:#fff;}.top-border{height:5px;background:linear-gradient(90deg,#00AEEF,#0078C8);}.header{padding:32px 36px 24px;border-bottom:1px solid #eaeef5;text-align:center;}.logo-wrap{margin-bottom:18px;}.logo-img{display:block;height:auto;width:220px;max-width:100%;border-radius:18px;margin:0 auto;}.header-info{font-size:12px;color:#5a6b8a;line-height:1.85;text-align:center;}.header-info strong{color:#1a1a2e;font-weight:800;font-size:13.5px;display:block;margin-bottom:4px;}.header-info .info-sep{color:#c5cee0;margin:0 6px;}.body{padding:32px 36px 28px;}.proposal-title{font-size:26px;font-weight:900;color:#1a1a2e;margin-bottom:14px;}.ac-line{font-size:13px;color:#5a6b8a;margin-bottom:4px;}.ac-line strong{color:#1a1a2e;}.intro-line{font-size:13px;color:#5a6b8a;margin-bottom:26px;}.section-label{font-size:10px;font-weight:700;color:#00AEEF;text-transform:uppercase;letter-spacing:1.3px;margin-bottom:7px;}.desc-box{background:#f8faff;border-left:3px solid #00AEEF;border-radius:0 8px 8px 0;padding:13px 16px;margin-bottom:28px;}.desc-box p{font-size:12.5px;color:#5a6b8a;line-height:1.7;}table{width:100%;border-collapse:collapse;}.table-head tr{background:#f4f7fb;}.table-head th{font-size:10px;font-weight:700;text-transform:uppercase;color:#8a9ab5;padding:11px 14px;text-align:left;border-bottom:2px solid #e2e8f4;}.table-head th.right{text-align:right;}.table-head th.center{text-align:center;}.table-body td{padding:16px 14px;font-size:13px;color:#3a4a6a;border-bottom:1px solid #f0f4fb;vertical-align:top;}.table-body td.center{text-align:center;}.table-body td.right{text-align:right;}.product-name{font-size:14px;font-weight:700;color:#1a1a2e;margin-bottom:3px;}.product-sub{font-size:11px;color:#8a9ab5;}.badge-mensal{display:inline-block;background:#e6f7ff;color:#00AEEF;font-size:9.5px;font-weight:700;padding:2px 9px;border-radius:50px;margin-top:5px;}.total-row{background:#f4f7fb;}.total-row td{padding:15px 14px;border-top:2px solid #e2e8f4;}.total-label{font-size:14px;font-weight:800;color:#1a1a2e;}.total-amount{font-size:18px;font-weight:900;color:#00AEEF;text-align:right;}.terms-section{margin-top:24px;margin-bottom:24px;}.terms-title{font-size:14px;font-weight:800;color:#1a1a2e;margin-bottom:10px;letter-spacing:.3px;}.terms-box{background:#fafbff;border:1px solid #e8edf8;border-radius:10px;padding:17px 20px;}.terms-box p{font-size:12.5px;color:#5a6b8a;line-height:1.75;margin-bottom:9px;}.terms-box p:last-child{margin-bottom:0;}.terms-box strong{color:#1a1a2e;font-weight:700;}.obs-intro{margin-bottom:10px !important;}.obs-list{list-style:none;padding:0;margin:0;}.obs-list li{font-size:12.5px;color:#5a6b8a;line-height:1.9;padding-left:18px;position:relative;}.obs-list li:before{content:'–';position:absolute;left:0;color:#00AEEF;font-weight:700;}.signature-section{margin-top:20px;padding-top:18px;border-top:1px dashed #dde4f0;}.signature-name{font-size:13px;font-weight:700;color:#1a1a2e;}.signature-role{font-size:11px;color:#8a9ab5;margin-top:2px;}.footer-bar{background:linear-gradient(90deg,#00AEEF,#0078C8);padding:14px 36px;display:flex;align-items:center;justify-content:space-between;}.footer-bar p{color:rgba(255,255,255,.85);font-size:10.5px;}.footer-bar p strong{color:#fff;}.bottom-border{height:3px;background:linear-gradient(90deg,#FF6B1A,#FF8C45);}</style></head><body><div class="wrapper"><div class="top-border"></div><div class="header"><div class="logo-wrap"><img src="https://departamentotelecomunicacao-web.github.io/ambientePlanos/logo.png" alt="Fatura Expert" class="logo-img"/></div><div class="header-info"><strong>Fatura Expert</strong>CNPJ: 15.383.280/0001-31<span class="info-sep">·</span>(27) 99672-2220<span class="info-sep">·</span>(27) 4042-2220<br>www.faturaexpert.com.br</div></div><div class="body"><h1 class="proposal-title">Proposta comercial</h1><p class="ac-line"><strong>A/C:</strong> ${d.nome}${cnpj!=='—'?' &nbsp;|&nbsp; <strong>CNPJ:</strong> '+cnpj:''} &nbsp;|&nbsp; <strong>Data:</strong> ${today}</p><p class="intro-line">Segue abaixo as condições comerciais detalhadas para avaliação:</p><div class="section-label">Sobre</div><div class="desc-box"><p>A <strong>Fatura Expert</strong> é especializada em gestão de contas de telecomunicações para empresas. Selecionamos abaixo as melhores ofertas alinhadas ao perfil do seu negócio.</p></div><table><thead class="table-head"><tr><th>Produto ou Serviço</th><th class="center">Qtd.</th><th class="center">Preço</th><th class="right">Sub-total</th></tr></thead><tbody class="table-body"><tr><td><div class="product-name">${d.plano}</div><div class="product-sub">por linha contratada</div><div class="badge-mensal">Mensal</div></td><td class="center">${d.qty}</td><td class="center">R$&nbsp;${ps}</td><td class="right"><strong>R$&nbsp;${ts}</strong></td></tr></tbody><tfoot><tr class="total-row"><td colspan="3" class="total-label">Valor total do pedido</td><td class="total-amount">R$&nbsp;${ts}</td></tr></tfoot></table><div class="terms-section"><div class="terms-title">Observações</div><div class="terms-box"><p class="obs-intro"><strong>Documentos necessários para a contratação:</strong></p><ul class="obs-list"><li>Contrato social</li><li>Documento dos sócios</li><li>Contratação sujeita a análise de crédito</li></ul></div></div><div class="signature-section"><div class="signature-name">Hely Mendonça</div><div class="signature-role">Consultor Especializado · Fatura Expert</div></div></div><div class="footer-bar"><p>© ${new Date().getFullYear()} <strong>Fatura Expert</strong> · Gestão de Contas Telefônicas</p><p><strong>(27) 4042-2220</strong> · Seg–Sáb 8h–20h</p></div><div class="bottom-border"></div></div></body></html>`;
}

function buildLeadHTML(d){
  d=escObj(d);
  const today=new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  const ps=parseFloat(d.precoNum).toFixed(2).replace('.',',');
  const ts=parseFloat(d.totalNum).toFixed(2).replace('.',',');
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Inter,Arial,sans-serif;background:#f0f2f5;color:#1a1a2e;}.wrapper{max-width:620px;margin:0 auto;background:#fff;}.top-border{height:5px;background:linear-gradient(90deg,#FF6B1A,#FF8C45);}.header{padding:24px 32px 20px;border-bottom:1px solid #eaeef5;display:flex;align-items:center;justify-content:space-between;gap:16px;}.logo-brand{font-size:22px;font-weight:900;}.logo-brand .fatura{color:#00AEEF;}.logo-brand .expert{color:#1a1a2e;}.logo-tag{font-size:9px;font-weight:600;color:#8a9ab5;text-transform:uppercase;letter-spacing:1.2px;margin-top:3px;}.header-badge{background:linear-gradient(135deg,#FF6B1A,#FF8C45);color:#fff;font-size:11px;font-weight:800;padding:6px 14px;border-radius:50px;white-space:nowrap;}.body{padding:28px 32px 24px;}.alert-title{font-size:20px;font-weight:900;color:#1a1a2e;margin-bottom:4px;}.alert-sub{font-size:12.5px;color:#5a6b8a;margin-bottom:22px;}.section-label{font-size:10px;font-weight:700;color:#FF6B1A;text-transform:uppercase;letter-spacing:1.3px;margin-bottom:8px;}.info-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:22px;}.info-card{background:#f8faff;border:1px solid #e2e8f4;border-radius:10px;padding:12px 14px;}.info-card.full{grid-column:1/-1;}.info-card .label{font-size:10px;font-weight:700;color:#8a9ab5;text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;}.info-card .value{font-size:13.5px;font-weight:700;color:#1a1a2e;}.info-card .value.blue{color:#2563EB;}.plan-box{background:linear-gradient(135deg,#EEF4FF,#F8FBFF);border:1.5px solid #C7D9FF;border-radius:12px;padding:16px 18px;margin-bottom:22px;}.plan-box .plan-name{font-size:15px;font-weight:800;color:#1a1a2e;margin-bottom:8px;}.plan-row{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:#5a6b8a;padding:5px 0;border-bottom:1px dashed #dde6f5;}.plan-row:last-child{border-bottom:none;padding-bottom:0;}.plan-row strong{color:#1a1a2e;font-weight:700;}.plan-row .total-val{font-size:17px;font-weight:900;color:#FF6B1A;}.footer-bar{background:linear-gradient(90deg,#00AEEF,#0078C8);padding:13px 32px;display:flex;align-items:center;justify-content:space-between;}.footer-bar p{color:rgba(255,255,255,.85);font-size:10.5px;}.footer-bar p strong{color:#fff;}.bottom-border{height:3px;background:linear-gradient(90deg,#FF6B1A,#FF8C45);}</style></head><body><div class="wrapper"><div class="top-border"></div><div class="header"><div><div class="logo-brand"><span class="fatura">Fatura</span> <span class="expert">expert</span></div><div class="logo-tag">Painel Interno · Novo Lead</div></div><div class="header-badge">🔔 NOVO LEAD</div></div><div class="body"><div class="alert-title">Nova solicitação recebida</div><div class="alert-sub">Recebido em ${today} · Contato imediato recomendado</div><div class="section-label">Dados do cliente</div><div class="info-grid"><div class="info-card full"><div class="label">Razão Social</div><div class="value">${d.nome}</div></div><div class="info-card"><div class="label">WhatsApp</div><div class="value blue">${d.tel}</div></div><div class="info-card"><div class="label">E-mail</div><div class="value">${d.email||'—'}</div></div><div class="info-card full"><div class="label">CNPJ</div><div class="value">${d.cpf||'—'}</div></div></div><div class="section-label">Plano solicitado</div><div class="plan-box"><div class="plan-name">${d.plano}</div><div class="plan-row"><span>Preço por unidade</span><strong>R$ ${ps}</strong></div><div class="plan-row"><span>Quantidade</span><strong>${d.qty} linha${parseInt(d.qty)>1?'s':''}</strong></div><div class="plan-row"><span>Total / mês</span><span class="total-val">R$ ${ts}</span></div></div></div><div class="footer-bar"><p>© ${new Date().getFullYear()} <strong>Fatura Expert</strong> · Sistema interno</p><p><strong>(27) 4042-2220</strong></p></div><div class="bottom-border"></div></div></body></html>`;
}

function buildConsolidatedProposalHTML(c, grand){
  c=escObj(c);
  const today=new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'});
  const cnpj=c.cpf||'—';
  const rowsHtml=cart.map(item=>{
    const sub=fmtBRL(item.priceNum*item.qty);
    const unit=fmtBRL(item.priceNum);
    const prod=isProd(item);
    return `<tr><td><div class="product-name">${esc(item.name)}</div><div class="product-sub">${prod?(item.brand?esc(item.brand)+' · ':'')+'produto':'por linha contratada'}</div><div class="badge-mensal">${prod?'À vista':'Mensal'}</div></td><td class="center">${item.qty}</td><td class="center">${unit}</td><td class="right"><strong>${sub}</strong></td></tr>`;
  }).join('');
  const grandStr=grand.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const mo=cartMonthly(), on=cartOnce();
  let totalRowsHtml='';
  if(mo&&on) totalRowsHtml+=`<tr class="total-row"><td colspan="3" class="total-label">Planos · total mensal</td><td class="total-amount">${fmtBRL(mo)}/mês</td></tr><tr class="total-row"><td colspan="3" class="total-label">Produtos · total à vista</td><td class="total-amount">${fmtBRL(on)}</td></tr>`;
  else totalRowsHtml=`<tr class="total-row"><td colspan="3" class="total-label">Valor total do pedido${on?' (à vista)':' (mensal)'}</td><td class="total-amount">R$&nbsp;${grandStr}</td></tr>`;
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Inter,Arial,sans-serif;background:#f0f2f5;color:#1a1a2e;}.wrapper{max-width:680px;margin:0 auto;background:#fff;}.top-border{height:5px;background:linear-gradient(90deg,#00AEEF,#0078C8);}.header{padding:32px 36px 24px;border-bottom:1px solid #eaeef5;text-align:center;}.logo-wrap{margin-bottom:18px;}.logo-img{display:block;height:auto;width:220px;max-width:100%;border-radius:18px;margin:0 auto;}.header-info{font-size:12px;color:#5a6b8a;line-height:1.85;text-align:center;}.header-info strong{color:#1a1a2e;font-weight:800;font-size:13.5px;display:block;margin-bottom:4px;}.header-info .info-sep{color:#c5cee0;margin:0 6px;}.body{padding:32px 36px 28px;}.proposal-title{font-size:26px;font-weight:900;color:#1a1a2e;margin-bottom:14px;}.ac-line{font-size:13px;color:#5a6b8a;margin-bottom:4px;}.ac-line strong{color:#1a1a2e;}.intro-line{font-size:13px;color:#5a6b8a;margin-bottom:26px;}.section-label{font-size:10px;font-weight:700;color:#00AEEF;text-transform:uppercase;letter-spacing:1.3px;margin-bottom:7px;}.desc-box{background:#f8faff;border-left:3px solid #00AEEF;border-radius:0 8px 8px 0;padding:13px 16px;margin-bottom:28px;}.desc-box p{font-size:12.5px;color:#5a6b8a;line-height:1.7;}table{width:100%;border-collapse:collapse;}.table-head tr{background:#f4f7fb;}.table-head th{font-size:10px;font-weight:700;text-transform:uppercase;color:#8a9ab5;padding:11px 14px;text-align:left;border-bottom:2px solid #e2e8f4;}.table-head th.right{text-align:right;}.table-head th.center{text-align:center;}.table-body td{padding:16px 14px;font-size:13px;color:#3a4a6a;border-bottom:1px solid #f0f4fb;vertical-align:top;}.table-body td.center{text-align:center;}.table-body td.right{text-align:right;}.product-name{font-size:14px;font-weight:700;color:#1a1a2e;margin-bottom:3px;}.product-sub{font-size:11px;color:#8a9ab5;}.badge-mensal{display:inline-block;background:#e6f7ff;color:#00AEEF;font-size:9.5px;font-weight:700;padding:2px 9px;border-radius:50px;margin-top:5px;}.total-row{background:#f4f7fb;}.total-row td{padding:15px 14px;border-top:2px solid #e2e8f4;}.total-label{font-size:14px;font-weight:800;color:#1a1a2e;}.total-amount{font-size:18px;font-weight:900;color:#00AEEF;text-align:right;}.terms-section{margin-top:24px;margin-bottom:24px;}.terms-title{font-size:14px;font-weight:800;color:#1a1a2e;margin-bottom:10px;letter-spacing:.3px;}.terms-box{background:#fafbff;border:1px solid #e8edf8;border-radius:10px;padding:17px 20px;}.terms-box p{font-size:12.5px;color:#5a6b8a;line-height:1.75;margin-bottom:9px;}.terms-box p:last-child{margin-bottom:0;}.terms-box strong{color:#1a1a2e;font-weight:700;}.obs-intro{margin-bottom:10px !important;}.obs-list{list-style:none;padding:0;margin:0;}.obs-list li{font-size:12.5px;color:#5a6b8a;line-height:1.9;padding-left:18px;position:relative;}.obs-list li:before{content:'–';position:absolute;left:0;color:#00AEEF;font-weight:700;}.signature-section{margin-top:20px;padding-top:18px;border-top:1px dashed #dde4f0;}.signature-name{font-size:13px;font-weight:700;color:#1a1a2e;}.signature-role{font-size:11px;color:#8a9ab5;margin-top:2px;}.footer-bar{background:linear-gradient(90deg,#00AEEF,#0078C8);padding:14px 36px;display:flex;align-items:center;justify-content:space-between;}.footer-bar p{color:rgba(255,255,255,.85);font-size:10.5px;}.footer-bar p strong{color:#fff;}.bottom-border{height:3px;background:linear-gradient(90deg,#FF6B1A,#FF8C45);}</style></head><body><div class="wrapper"><div class="top-border"></div><div class="header"><div class="logo-wrap"><img src="https://departamentotelecomunicacao-web.github.io/ambientePlanos/logo.png" alt="Fatura Expert" class="logo-img"/></div><div class="header-info"><strong>Fatura Expert</strong>CNPJ: 15.383.280/0001-31<span class="info-sep">·</span>(27) 99672-2220<span class="info-sep">·</span>(27) 4042-2220<br>www.faturaexpert.com.br</div></div><div class="body"><h1 class="proposal-title">Proposta comercial</h1><p class="ac-line"><strong>A/C:</strong> ${c.nome||'—'}${cnpj!=='—'?' &nbsp;|&nbsp; <strong>CNPJ:</strong> '+cnpj:''} &nbsp;|&nbsp; <strong>Data:</strong> ${today}</p><p class="intro-line">Segue abaixo as condições comerciais detalhadas para avaliação:</p><div class="section-label">Sobre</div><div class="desc-box"><p>A <strong>Fatura Expert</strong> é especializada em gestão de contas de telecomunicações para empresas. Selecionamos abaixo as melhores ofertas alinhadas ao perfil do seu negócio.</p></div><table><thead class="table-head"><tr><th>Produto ou Serviço</th><th class="center">Qtd.</th><th class="center">Preço</th><th class="right">Sub-total</th></tr></thead><tbody class="table-body">${rowsHtml}</tbody><tfoot>${totalRowsHtml}</tfoot></table><div class="terms-section"><div class="terms-title">Observações</div><div class="terms-box"><p class="obs-intro"><strong>Documentos necessários para a contratação:</strong></p><ul class="obs-list"><li>Contrato social</li><li>Documento dos sócios</li><li>Contratação sujeita a análise de crédito</li></ul></div></div><div class="signature-section"><div class="signature-name">Hely Mendonça</div><div class="signature-role">Consultor Especializado · Fatura Expert</div></div></div><div class="footer-bar"><p>© ${new Date().getFullYear()} <strong>Fatura Expert</strong> · Gestão de Contas Telefônicas</p><p><strong>(27) 4042-2220</strong> · Seg–Sáb 8h–20h</p></div><div class="bottom-border"></div></div></body></html>`;
}

function buildConsolidatedLeadHTML(c, grand){
  c=escObj(c);
  const today=new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  const grandStr=grand.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const plansHtml=cart.map((item,i)=>{
    const sub=fmtBRL(item.priceNum*item.qty);
    const unit=fmtBRL(item.priceNum);
    const prod=isProd(item);
    return `<div class="plan-box"><div class="plan-name">${i+1}. ${esc(item.name)} <span style="font-size:11px;font-weight:700;color:${prod?'#0E7C66':'#0078C8'}">${prod?'PRODUTO · À VISTA':'PLANO · MENSAL'}</span></div>${prod&&item.brand?`<div class="plan-row"><span>Marca</span><strong>${esc(item.brand)}</strong></div>`:''}${!prod&&item.opLabel?`<div class="plan-row"><span>Operadora</span><strong>${esc(item.opLabel)}</strong></div>`:''}<div class="plan-row"><span>Preço por unidade</span><strong>${unit}</strong></div><div class="plan-row"><span>Quantidade</span><strong>${prod?plural(item.qty,'unidade','unidades'):plural(item.qty,'linha','linhas')}</strong></div><div class="plan-row"><span>Sub-total${prod?'':' / mês'}</span><strong>${sub}</strong></div></div>`;
  }).join('');
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Inter,Arial,sans-serif;background:#f0f2f5;color:#1a1a2e;}.wrapper{max-width:620px;margin:0 auto;background:#fff;}.top-border{height:5px;background:linear-gradient(90deg,#FF6B1A,#FF8C45);}.header{padding:24px 32px 20px;border-bottom:1px solid #eaeef5;display:flex;align-items:center;justify-content:space-between;gap:16px;}.logo-brand{font-size:22px;font-weight:900;}.logo-brand .fatura{color:#00AEEF;}.logo-brand .expert{color:#1a1a2e;}.logo-tag{font-size:9px;font-weight:600;color:#8a9ab5;text-transform:uppercase;letter-spacing:1.2px;margin-top:3px;}.header-badge{background:linear-gradient(135deg,#FF6B1A,#FF8C45);color:#fff;font-size:11px;font-weight:800;padding:6px 14px;border-radius:50px;white-space:nowrap;}.body{padding:28px 32px 24px;}.alert-title{font-size:20px;font-weight:900;color:#1a1a2e;margin-bottom:4px;}.alert-sub{font-size:12.5px;color:#5a6b8a;margin-bottom:22px;}.section-label{font-size:10px;font-weight:700;color:#FF6B1A;text-transform:uppercase;letter-spacing:1.3px;margin-bottom:8px;}.info-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:22px;}.info-card{background:#f8faff;border:1px solid #e2e8f4;border-radius:10px;padding:12px 14px;}.info-card.full{grid-column:1/-1;}.info-card .label{font-size:10px;font-weight:700;color:#8a9ab5;text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;}.info-card .value{font-size:13.5px;font-weight:700;color:#1a1a2e;}.info-card .value.blue{color:#2563EB;}.plan-box{background:linear-gradient(135deg,#EEF4FF,#F8FBFF);border:1.5px solid #C7D9FF;border-radius:12px;padding:16px 18px;margin-bottom:12px;}.plan-box .plan-name{font-size:15px;font-weight:800;color:#1a1a2e;margin-bottom:8px;}.plan-row{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:#5a6b8a;padding:5px 0;border-bottom:1px dashed #dde6f5;}.plan-row:last-child{border-bottom:none;padding-bottom:0;}.plan-row strong{color:#1a1a2e;font-weight:700;}.grand-total-box{background:#fff8f5;border:2px solid #FF6B1A;border-radius:12px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;margin-top:4px;}.grand-total-label{font-size:14px;font-weight:800;color:#1a1a2e;}.grand-total-val{font-size:20px;font-weight:900;color:#FF6B1A;}.footer-bar{background:linear-gradient(90deg,#00AEEF,#0078C8);padding:13px 32px;display:flex;align-items:center;justify-content:space-between;}.footer-bar p{color:rgba(255,255,255,.85);font-size:10.5px;}.footer-bar p strong{color:#fff;}.bottom-border{height:3px;background:linear-gradient(90deg,#FF6B1A,#FF8C45);}</style></head><body><div class="wrapper"><div class="top-border"></div><div class="header"><div><div class="logo-brand"><span class="fatura">Fatura</span> <span class="expert">expert</span></div><div class="logo-tag">Painel Interno · Novo Lead</div></div><div class="header-badge">🔔 NOVO LEAD</div></div><div class="body"><div class="alert-title">Nova solicitação recebida</div><div class="alert-sub">Recebido em ${today} · Contato imediato recomendado</div><div class="section-label">Dados do cliente</div><div class="info-grid"><div class="info-card full"><div class="label">Razão Social</div><div class="value">${c.nome||'—'}</div></div><div class="info-card"><div class="label">WhatsApp</div><div class="value blue">${c.tel||'—'}</div></div><div class="info-card"><div class="label">E-mail</div><div class="value">${c.email||'—'}</div></div><div class="info-card full"><div class="label">CNPJ</div><div class="value">${c.cpf||'—'}</div></div></div><div class="section-label">Itens solicitados</div>${plansHtml}<div class="grand-total-box"><span class="grand-total-label">Total</span><span class="grand-total-val">${cartTotalTxt()}</span></div></div><div class="footer-bar"><p>© ${new Date().getFullYear()} <strong>Fatura Expert</strong> · Sistema interno</p><p><strong>(27) 4042-2220</strong></p></div><div class="bottom-border"></div></div></body></html>`;
}

async function sendProposalToClient(d){
  if(!d.email) return {ok:true};
  const r=await emailWithTimeout(EJS_SERVICE_ID,EJS_TEMPLATE_ID,{to_email:d.email,to_name:d.nome,plano:d.plano,qty:d.qty,total:d.total,proposal_html:buildProposalHTML(d)});
  if(!r.ok) console.warn('proposta:',r.error);
  return r;
}
async function sendLeadInternal(d){
  const r=await emailWithTimeout(EJS_SERVICE_ID,EJS_TEMPLATE_LEAD,{to_email:LEAD_EMAIL,to_name:'Equipe Fatura Expert',lead_html:buildLeadHTML(d)});
  if(!r.ok) console.warn('lead:',r.error);
  return r;
}

/* ═══ LEAD GENÉRICO (proposta / disponibilidade / análise de faturas) ═══ */
function buildGenericLeadHTML(d){
  const today=new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  const row=(l,v,full)=>`<div class="info-card${full?' full':''}"><div class="label">${l}</div><div class="value">${esc(v||'—')}</div></div>`;
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Inter,Arial,sans-serif;background:#f0f2f5;color:#282829;}.wrapper{max-width:620px;margin:0 auto;background:#fff;}.top-border{height:5px;background:linear-gradient(90deg,#00AFEF,#00A3E4 65%,#FFCC29);}.header{padding:24px 32px 20px;border-bottom:1px solid #eaeef5;display:flex;align-items:center;justify-content:space-between;gap:16px;}.logo-brand{font-size:22px;font-weight:900;}.logo-brand .fatura{color:#00A3E4;}.logo-tag{font-size:9px;font-weight:600;color:#8a939e;text-transform:uppercase;letter-spacing:1.2px;margin-top:3px;}.header-badge{background:#FFCC29;color:#282829;font-size:11px;font-weight:800;padding:6px 14px;border-radius:50px;white-space:nowrap;}.body{padding:28px 32px 24px;}.alert-title{font-size:20px;font-weight:900;margin-bottom:4px;}.alert-sub{font-size:12.5px;color:#5e6772;margin-bottom:22px;}.section-label{font-size:10px;font-weight:700;color:#0077B0;text-transform:uppercase;letter-spacing:1.3px;margin-bottom:8px;}.info-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:22px;}.info-card{background:#f6f9fb;border:1px solid #e2e8ee;border-radius:10px;padding:12px 14px;}.info-card.full{grid-column:1/-1;}.info-card .label{font-size:10px;font-weight:700;color:#8a939e;text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;}.info-card .value{font-size:13.5px;font-weight:700;color:#282829;white-space:pre-wrap;}.footer-bar{background:#282829;padding:13px 32px;}.footer-bar p{color:rgba(255,255,255,.8);font-size:10.5px;}</style></head><body><div class="wrapper"><div class="top-border"></div><div class="header"><div><div class="logo-brand"><span class="fatura">Fatura</span> expert</div><div class="logo-tag">Painel interno · Novo lead do site</div></div><div class="header-badge">NOVO LEAD · ${esc(d.interesse)}</div></div><div class="body"><div class="alert-title">Solicitação: ${esc(d.interesse)}${d.detalhe?' — '+esc(d.detalhe):''}</div><div class="alert-sub">Recebido em ${today} · Origem: site (formulário de proposta)</div><div class="section-label">Dados do contato</div><div class="info-grid">${row('Nome / Razão Social',d.nome,true)}${row('WhatsApp',d.tel)}${row('E-mail',d.email)}${row('Interesse',d.interesse)}${row('Linhas (aprox.)',d.linhas)}${d.cep?row('CEP',d.cep):''}${row('Mensagem',d.msg,true)}</div></div><div class="footer-bar"><p>© ${new Date().getFullYear()} Fatura Expert · Sistema interno</p></div></div></body></html>`;
}
let leadDetail='';
function openLead(interest,detail){
  closeNavMenus(); closeOps();
  leadDetail=detail||'';
  const sel=document.getElementById('lInteresse');
  if(interest) sel.value=interest;
  const map={
    'Telefonia móvel':['SOLICITAR PROPOSTA','Receba uma proposta sob medida','Um consultor compara as operadoras e envia a melhor opção para sua empresa — sem custo.'],
    'Internet e Fibra':['CONSULTAR DISPONIBILIDADE','Internet para o seu endereço','Informe o CEP e verificamos quais operadoras atendem e as melhores velocidades.'],
    'PABX Virtual':['PABX VIRTUAL','Proposta de PABX em nuvem','Conte quantos ramais e como é o atendimento hoje. Montamos a solução ideal.'],
    'Soluções empresariais':['SOLUÇÕES EMPRESARIAIS','Fale com um especialista','Conte a necessidade da sua empresa e retornamos com uma proposta.'],
    'Aparelhos':['APARELHOS','Aparelhos para a sua equipe','Informe os modelos e a quantidade que retornamos com as condições para empresa.'],
    'Auditoria e redução de custos':['AUDITORIA DE FATURAS','Descubra quanto sua empresa pode economizar','Um especialista analisa suas faturas de telecom e mostra onde é possível reduzir.']
  };
  const m=map[sel.value]||map['Telefonia móvel'];
  document.getElementById('leadBadge').textContent=m[0]+(leadDetail?' · '+leadDetail.toUpperCase():'');
  document.getElementById('leadTitle').textContent=m[1];
  document.getElementById('leadSub').textContent=m[2];
  leadInterestChanged();
  document.getElementById('leadError').classList.remove('show');
  document.getElementById('leadFormArea').style.display='block';
  document.getElementById('leadSuccess').classList.remove('show');
  const b=document.getElementById('leadBtn'); b.disabled=false; b.textContent='Enviar solicitação';
  if(cartContact){
    document.getElementById('lNome').value=document.getElementById('lNome').value||cartContact.nome||'';
    document.getElementById('lTel').value=document.getElementById('lTel').value||cartContact.tel||'';
    document.getElementById('lEmail').value=document.getElementById('lEmail').value||cartContact.email||'';
  }
  document.getElementById('leadOverlay').classList.add('open');
  lockBody();
}
function leadInterestChanged(){
  const v=document.getElementById('lInteresse').value;
  document.getElementById('lCepGroup').style.display=(v==='Internet e Fibra')?'':'none';
  document.getElementById('lLinesGroup').style.display=(v==='Internet e Fibra')?'none':'';
}
function closeLead(){
  if(!document.getElementById('leadOverlay').classList.contains('open')) return;
  document.getElementById('leadOverlay').classList.remove('open'); unlockBody();
}
async function submitLead(){
  const v=id=>document.getElementById(id).value.trim();
  const d={nome:v('lNome'),tel:v('lTel'),email:v('lEmail'),interesse:v('lInteresse'),detalhe:leadDetail,cep:document.getElementById('lCepGroup').style.display==='none'?'':v('lCep'),linhas:document.getElementById('lLinesGroup').style.display==='none'?'':v('lLinhas'),msg:v('lMsg')};
  const err=document.getElementById('leadError'); err.classList.remove('show');
  if(!d.nome||!d.tel){ err.textContent='Por favor, preencha nome e WhatsApp.'; err.classList.add('show'); return; }
  if(badPhone(d.tel)){ err.textContent='Confira o WhatsApp: use DDD + número.'; err.classList.add('show'); return; }
  if(badEmail(d.email)){ err.textContent='Confira o e-mail informado.'; err.classList.add('show'); return; }
  if(sendBlocked()){ err.textContent='Você acabou de enviar uma solicitação. Aguarde alguns segundos para enviar outra.'; err.classList.add('show'); return; }
  if(isBot('lHp')){ document.getElementById('leadFormArea').style.display='none'; document.getElementById('leadSuccess').classList.add('show'); return; }
  markSent();
  const btn=document.getElementById('leadBtn'); btn.disabled=true; btn.textContent='Enviando...';
  if(!cartContact) cartContact={nome:d.nome,tel:d.tel,cpf:'',email:d.email};
  const waMsg=`Olá! Acabei de pedir pelo site: *${d.interesse}${d.detalhe?' — '+d.detalhe:''}*.\nEmpresa: ${d.nome}${d.cep?`\nCEP: ${d.cep}`:''}${d.linhas?`\nLinhas: ${d.linhas}`:''}${d.msg?`\n${d.msg}`:''}`;
  document.getElementById('leadWaLink').href=waHref(waMsg);
  let r={ok:false,error:'EmailJS indisponível'};
  try{ r=await emailWithTimeout(EJS_SERVICE_ID,EJS_TEMPLATE_LEAD,{to_email:LEAD_EMAIL,to_name:'Equipe Fatura Expert',lead_html:buildGenericLeadHTML(d)}); }catch(e){ r={ok:false,error:e.message}; }
  if(r.ok){
    document.getElementById('leadFormArea').style.display='none';
    document.getElementById('leadSuccess').classList.add('show');
  } else {
    console.error('Lead falhou:',r.error);
    btn.disabled=false; btn.textContent='Tentar novamente';
    err.innerHTML=`Não conseguimos enviar agora. <a href="${waHref(waMsg)}" target="_blank" rel="noopener" style="color:#cc0000;font-weight:700">Envie pelo WhatsApp</a>.`;
    err.classList.add('show');
  }
}

/* ═══════════════════════ MODAL DO PLANO ═══════════════════════ */
function openModal(idx,qty){
  closeCompare(true);
  currentIdx=idx; currentQty=Math.max(1,parseInt(qty)||1);
  const p=plans[idx]; currentUnit=p.priceNum;
  document.getElementById('mBadge').textContent=(p.opLabel||p.op).toUpperCase();
  document.getElementById('mBadge').style.color=opColorFor(p.op);
  document.getElementById('mTitle').textContent=p.name;
  document.getElementById('mSub').textContent=p.sub||'';
  document.getElementById('mPrice').textContent=p.price;
  document.getElementById('mNote').innerHTML=`${esc(p.speed||'')}<br>por linha`;
  document.getElementById('mFeatures').innerHTML=(p.features||[]).map(f=>`<li><span class="icon">${ico('check')}</span>${esc(f)}</li>`).join('');
  switchTab('cadastro');
  document.getElementById('successScreen').classList.remove('show');
  document.getElementById('formArea').style.display='block';
  document.getElementById('submitBtn').disabled=false;
  document.getElementById('submitBtn').textContent='Adicionar ao pedido';
  document.getElementById('formError').classList.remove('show');
  document.getElementById('successEmailMsg').innerHTML='';
  if(cartContact){
    document.getElementById('fNome').value=cartContact.nome||'';
    document.getElementById('fTel').value=cartContact.tel||'';
    document.getElementById('fCpf').value=cartContact.cpf||'';
    document.getElementById('fEmail').value=cartContact.email||'';
  } else {
    ['fNome','fTel','fCpf','fEmail'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  }
  document.getElementById('qtyInput').value=currentQty; updateTotal();
  document.getElementById('modalOverlay').classList.add('open');
  lockBody();
  document.getElementById('modalSheet').scrollTop=0;
}
function closeModal(){
  if(!document.getElementById('modalOverlay').classList.contains('open')) return;
  document.getElementById('modalOverlay').classList.remove('open'); unlockBody();
}
function changeQty(delta){ let v=parseInt(document.getElementById('qtyInput').value)||1; v=Math.max(1,Math.min(999,v+delta)); document.getElementById('qtyInput').value=v; currentQty=v; updateTotal(); }
function updateTotal(){
  const v=Math.max(1,parseInt(document.getElementById('qtyInput').value)||1);
  currentQty=v; document.getElementById('qtyInput').value=v;
  const tot=currentUnit*v; const fTot=fmtBRL(tot);
  document.getElementById('qtyUnitText').innerHTML=fmtBRL(currentUnit)+' /unid.<br>× '+v;
  document.getElementById('qtyTotal').textContent=fTot;
  document.getElementById('fqVal').textContent=v;
  document.getElementById('fTotal').textContent=fTot;
  document.getElementById('waMiniVal').textContent=v;
  document.getElementById('waSumQtyLabel').textContent=v+' linha'+(v>1?'s':'');
  document.getElementById('waSumTotal').textContent=fTot;
  const p=plans[currentIdx]; if(p) document.getElementById('waSumName').textContent=p.name;
  updateWALink();
}
function updateWALink(){
  const p=plans[currentIdx]; if(!p) return;
  const msg=encodeURIComponent(`Olá! Tenho interesse no *${p.name}* (${p.price}/unid.).\nQuantidade: *${currentQty}* linha${currentQty>1?'s':''}\nOrçamento total: *${fmtBRL(currentUnit*currentQty)}/mês*`);
  document.getElementById('waLink').href=`https://wa.me/${WA_NUMBER}?text=${msg}`;
}
function switchTab(tab){
  document.querySelectorAll('#modalOverlay .mtab').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('#modalOverlay .panel').forEach(p=>p.classList.remove('active'));
  document.querySelector('#modalOverlay .mtab.'+tab).classList.add('active');
  document.getElementById('panel-'+tab).classList.add('active');
}

/* ═══════════════════════ SUBMIT ═══════════════════════ */
async function submitForm(){
  const nome=document.getElementById('fNome').value.trim();
  const tel=document.getElementById('fTel').value.trim();
  const cpf=document.getElementById('fCpf').value.trim();
  const email=document.getElementById('fEmail').value.trim();
  const errEl=document.getElementById('formError');
  errEl.classList.remove('show');
  if(!nome||!tel){ errEl.textContent='Por favor, preencha nome e WhatsApp.'; errEl.classList.add('show'); return; }
  if(badPhone(tel)){ errEl.textContent='Confira o WhatsApp: use DDD + número.'; errEl.classList.add('show'); return; }
  if(badEmail(email)){ errEl.textContent='Confira o e-mail informado.'; errEl.classList.add('show'); return; }
  const p=plans[currentIdx];
  cartContact={nome,tel,cpf,email};
  cart.push({kind:'plano',name:p.name,opLabel:p.opLabel||getOpLabel(p.op),qty:currentQty,priceNum:p.priceNum});
  updateCartBar();
  /* E-mail NÃO é enviado aqui — só ao finalizar o pedido (evita disparos prematuros) */
  document.getElementById('formArea').style.display='none';
  document.getElementById('successEmailMsg').innerHTML='';
  document.getElementById('cartBadgeIl').textContent=cart.length;
  renderUpsell('upsellModal');
  document.getElementById('successScreen').classList.add('show');
  document.getElementById('modalSheet').scrollTop=0;
}

/* ═══════════════════════ JSONBIN CONFIG ═══════════════════════ */
/* a nuvem (JSONBin) é de leitura pública: o site não guarda nenhuma chave */
const JB_BIN_ID     = '69f5596caaba8821975fce30';

/* ═══════════════════════ ESTADO ═══════════════════════ */
let plans = [], operators = [], banners = [], clients = [], devices = [];
let searchQ='';
let currentIdx=0, currentQty=1, currentUnit=0;
const catLabels={movel:'Pós-pago',internet:'Banda Larga',combo:'Combo',imperdivel:'Oferta Imperdível',passaporte:'Passaporte'};

function esc(s){ return (s==null?'':String(s)).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function waHref(msg){ return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`; }
function norm(s){ return (s||'').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''); }
const PAGE_OF={"loja": "loja.html", "inicio": "index.html", "top": "index.html", "operadoras": "index.html#operadoras", "diferencial": "index.html#diferencial", "faq": "index.html#faq", "clientes": "index.html#clientes", "solucao": "index.html#solucao", "movel": "movel.html", "recomendador": "movel.html#recomendador", "ofertas": "movel.html#ofertas", "internet": "internet.html", "pabx": "pabx.html", "solucoes": "solucoes.html", "aparelhos": "solucoes.html#aparelhos", "auditoria": "auditoria.html"};
function goTo(id){
  closeNavMenus(); closeOps();
  const el=document.getElementById(id);
  if(!el){ if(PAGE_OF[id]) location.href=PAGE_OF[id]; return; }
  el.scrollIntoView({behavior:'smooth',block:'start'});
}

/* ═══ OPERADORAS — cores e rótulos ═══ */
function opSlug(s){ return norm(s).replace(/[^a-z0-9]/g,''); }
function hueFromSlug(s){ let h=0; for(let i=0;i<s.length;i++){ h=(h*31+s.charCodeAt(i))%360; } return h; }
const OP_FALLBACK={ tim:'#004691', nio:'#16A34A' };
function hexToRgb(hex){ const m=/^#?([0-9a-f]{6})$/i.exec((hex||'').trim()); if(!m) return null; const n=parseInt(m[1],16); return [(n>>16)&255,(n>>8)&255,n&255]; }
function findOp(op){ const s=opSlug(op); return operators.find(o=>opSlug(o.slug)===s); }
function opColorFor(op){
  const o=findOp(op); if(o&&hexToRgb(o.color)) return o.color;
  const s=opSlug(op); if(OP_FALLBACK[s]) return OP_FALLBACK[s];
  return `hsl(${hueFromSlug(s||'x')},62%,42%)`;
}
function opVars(op){
  const c=opColorFor(op); const rgb=hexToRgb(c);
  const soft = rgb?`rgba(${rgb.join(',')},.09)`:'rgba(0,163,228,.09)';
  const shadow = rgb?`rgba(${rgb.join(',')},.45)`:'rgba(0,163,228,.4)';
  return `--op:${c};--op-soft:${soft};--op-shadow:${shadow};`;
}
function getOpLabel(op){
  const o=findOp(op); if(o) return o.label;
  const s=opSlug(op); const f=plans.find(p=>opSlug(p.op)===s);
  if(f&&f.opLabel) return f.opLabel;
  return op? op.charAt(0).toUpperCase()+op.slice(1):op;
}
function allOpSlugs(){
  const list=operators.map(o=>opSlug(o.slug));
  plans.forEach(p=>{ const s=opSlug(p.op); if(s&&!list.includes(s)) list.push(s); });
  return list;
}
function opHasPlans(slug){ return plans.some(p=>opSlug(p.op)===opSlug(slug)); }
function opMinPrice(slug){ const l=plans.filter(p=>opSlug(p.op)===opSlug(slug)).map(p=>p.priceNum); return l.length?Math.min(...l):null; }

/* ═══ Leitura de franquia / perfil ═══ */
function planGB(p){
  const s=(p.speed||'')+' '+(p.name||'');
  const m=[...s.matchAll(/(\d+(?:[.,]\d+)?)\s*GB/gi)].map(x=>parseFloat(x[1].replace(',','.')));
  return m.length?Math.max(...m):null;
}
function planLineLimits(p){
  const t=norm([p.name,p.sub,p.highlight,...(p.features||[])].join(' '));
  let min=1,max=Infinity,m;
  if((m=t.match(/acima de (\d+) linhas/))) min=parseInt(m[1])+1;
  if((m=t.match(/(?:a partir de|minimo de) (\d+) linhas/))) min=parseInt(m[1]);
  if((m=t.match(/ate (\d+) linhas/))) max=parseInt(m[1]);
  return {min,max};
}
function isMobilePlan(p){ return planGB(p)!=null && p.cat!=='internet'; }
function isNetPlan(p){ return p.cat==='internet'||p.cat==='combo'||/\d\s*(mb|mega)\b/i.test(p.speed||''); }
function tierOf(p){ const g=planGB(p); if(g==null) return ''; return g<=10?'Essencial':g<=30?'Profissional':'Avançado'; }

/* ═══════════════════════ BANNER ═══════════════════════ */
let heroIdx=0, heroTimer=null;
function linkAttrs(link){
  const l=(link||'').trim();
  if(!l) return null;
  if(l==='whatsapp') return `href="${waHref('Olá! Vi um banner no site e gostaria de mais informações.')}" target="_blank" rel="noopener"`;
  if(l.startsWith('#')){ const id=l.slice(1); return `href="${esc(document.getElementById(id)||!PAGE_OF[id]?l:PAGE_OF[id])}"`; }
  if(/^[\w-]+\.html(#[\w-]*)?$/.test(l)) return `href="${esc(l)}"`;
  return `href="${esc(l)}" target="_blank" rel="noopener"`;
}
function heroShowcase(){
  const ops=allOpSlugs().filter(opHasPlans).map(s=>({s,min:opMinPrice(s)})).sort((a,b)=>a.min-b.min).slice(0,4);
  if(!ops.length) return '';
  return `<div class="hero-showcase" aria-hidden="true">${ops.map(o=>{
    const lb=getOpLabel(o.s), pr=priceParts(o.min);
    return `<div class="hs-card" style="${opVars(o.s)}"><span class="hs-logo">${esc(lb.slice(0,2).toUpperCase())}</span><span class="hs-txt"><small>Planos empresariais</small><strong>${esc(lb)}</strong></span><span class="hs-price"><small>a partir de</small><b>R$ ${pr.i},${pr.d}</b><small>/linha/mês</small></span></div>`;
  }).join('')}</div>`;
}
function renderBanners(){
  const track=document.getElementById('heroTrack'), dots=document.getElementById('heroDots');
  if(!track) return;
  const list=banners.length?banners:BANNERS_DEFAULT;
  const show=heroShowcase();
  track.innerHTML=list.map((b,i)=>{
    const la=linkAttrs(b.link);
    if(b.img){
      const fit='fit-'+(b.fit||'center');
      const cta=(b.cta&&b.showCta)?`<a class="btn btn-y slide-cta-float" ${la||'href="#ofertas"'}>${esc(b.cta)} ${ico('arrow')}</a>`:'';
      return `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i+1} de ${list.length}">
        <div class="slide-img ${fit}${b.imgMobile?' has-mobile':''}">
          <div class="bg-blur" style="background-image:url('${esc(b.img)}')"></div>
          <picture>${b.imgMobile?`<source media="(max-width:960px)" srcset="${esc(b.imgMobile)}">`:''}<img src="${esc(b.img)}" alt="${esc(b.alt||b.title||'Banner Fatura Expert')}" ${i?'loading="lazy"':''}></picture>
          ${la?`<a class="slide-hit" ${la} aria-label="${esc(b.alt||b.title||b.cta||'Ver oferta')}"></a>`:''}
          ${cta}
        </div></div>`;
    }
    return `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i+1} de ${list.length}">
      <div class="slide-art t-${esc(b.theme||'azul')}"><div class="wrap">
        <div class="slide-copy">
          ${b.tag?`<div class="slide-tag">${esc(b.tag)}</div>`:''}
          <div class="slide-headline">${b.highlight?`<span class="slide-highlight">${esc(b.highlight)}</span>`:''}${b.title?`<span class="slide-title">${esc(b.title)}</span>`:''}</div>
          ${b.sub?`<p class="slide-sub">${esc(b.sub)}</p>`:''}
          <div class="slide-btns">
            ${b.cta?`<a class="btn btn-y" ${la||'href="#ofertas"'}>${esc(b.cta)} ${ico('arrow')}</a>`:''}
            ${(b.link||'').trim()==='whatsapp'?'':`<a class="btn btn-ghost-w" href="${waHref('Olá! Vi uma oferta no site e quero falar com um consultor.')}" target="_blank" rel="noopener">Falar com consultor</a>`}
          </div>
        </div>
        ${show}
      </div></div></div>`;
  }).join('');
  dots.innerHTML=list.length>1?list.map((_,i)=>`<button class="hero-dot" type="button" aria-label="Ir para banner ${i+1}" onclick="heroGo(${i})"></button>`).join(''):'';
  dots.style.display=list.length>1?'':'none';
  document.querySelectorAll('.hero-arrow').forEach(a=>a.style.display=list.length>1?'':'none');
  heroGo(Math.min(heroIdx,list.length-1),true);
}
function heroCount(){ return document.querySelectorAll('#heroTrack .slide').length; }
function heroGo(i){
  const n=heroCount(); if(!n) return;
  heroIdx=(i+n)%n;
  document.getElementById('heroTrack').style.transform=`translateX(-${heroIdx*100}%)`;
  document.querySelectorAll('.hero-dot').forEach((d,k)=>d.classList.toggle('active',k===heroIdx));
  heroRestart();
}
function heroRestart(){ clearInterval(heroTimer); if(heroCount()>1) heroTimer=setInterval(()=>heroGo(heroIdx+1),6500); }
(function(){
  const vp=document.getElementById('heroViewport'); if(!vp) return;
  vp.addEventListener('mouseenter',()=>clearInterval(heroTimer));
  vp.addEventListener('mouseleave',heroRestart);
  let x0=null,y0=null;
  vp.addEventListener('touchstart',e=>{ x0=e.touches[0].clientX; y0=e.touches[0].clientY; clearInterval(heroTimer); },{passive:true});
  vp.addEventListener('touchend',e=>{
    if(x0==null) return;
    const dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)) heroGo(heroIdx+(dx<0?1:-1)); else heroRestart();
    x0=null;
  });
})();

/* ═══════════════════════ OPERADORAS ═══════════════════════ */
function renderOperators(){
  const grid=document.getElementById('opsGrid');
  if(grid) grid.innerHTML=operators.map(o=>{
    const s=opSlug(o.slug);
    const svcs=(o.services||[]).filter(x=>x&&x.name);
    const mark=o.logo?`<img src="${esc(o.logo)}" alt="${esc(o.label)}">`:`<span class="op-word">${esc(o.label)}</span>`;
    const has=opHasPlans(s), min=opMinPrice(s);
    return `<div class="op-tile${o.dark?' is-dark':''}" data-op="${s}" style="${opVars(o.slug)}">
      <button class="op-btn" type="button" aria-expanded="false" onclick="toggleOp(this.parentNode)">
        <span class="op-mark">${mark}</span>
        <span class="op-meta">
          ${min!=null?`<span class="op-from">planos a partir de <b>${fmtBRL(min)}</b></span>`:(o.tagline?`<span class="op-tagline">${esc(o.tagline)}</span>`:'')}
          <span class="op-services-pill">${svcs.length} serviço${svcs.length!==1?'s':''} ${ico('chev')}</span>
        </span>
      </button>
      <div class="op-dd" role="menu">
        <div class="op-dd-head"><span class="dot"></span>${esc(o.label)} · serviços</div>
        ${svcs.map((v,k)=>`<button class="svc" type="button" role="menuitem" onclick="pickService('${s}',${k})">
            <span class="svc-ico">${ico(svcIcon(v.name))}</span>
            <span><strong>${esc(v.name)}</strong>${v.desc?`<small>${esc(v.desc)}</small>`:''}</span>
          </button>`).join('')}
        <div class="op-dd-foot">
          ${has?`<button class="see" type="button" onclick="showOpPlans('${s}')">${ico('grid')} Ver planos</button>`:''}
          <a class="talk" href="${waHref(`Olá! Gostaria de saber mais sobre os serviços ${o.label}.`)}" target="_blank" rel="noopener">${ico('chat')} Especialista</a>
        </div>
      </div>
    </div>`;
  }).join('');
  /* mega menu */
  const opsWithPlans=allOpSlugs().filter(opHasPlans);
  document.getElementById('megaOps').innerHTML=(opsWithPlans.length?opsWithPlans:operators.map(o=>opSlug(o.slug))).map(s=>{
    const min=opMinPrice(s);
    return `<button class="mega-op" type="button" role="menuitem" style="${opVars(s)}" onclick="showOpPlans('${s}')"><span class="dot"></span><span><strong>${esc(getOpLabel(s))}</strong><small>${min!=null?'a partir de '+fmtBRL(min):'Consulte condições'}</small></span></button>`;
  }).join('');
  const types=presentTypes();
  document.getElementById('megaTypes').innerHTML=types.map(t=>`<li><button type="button" onclick="showType('${t.k}')">${ico(t.ico)}${t.l}</button></li>`).join('')
    +`<li><button type="button" onclick="goTo('recomendador')">${ico('compare')}Comparar planos</button></li>`;
  document.getElementById('mobOps').innerHTML=operators.map(o=>{
    const s=opSlug(o.slug);
    return `<button type="button" onclick="navOpen('${s}')"><span class="dot" style="background:${opColorFor(s)}"></span>${esc(o.label)}</button>`;
  }).join('');
  positionDropdowns();
}
function positionDropdowns(){
  const tiles=[...document.querySelectorAll('.op-tile')];
  const g=document.getElementById('opsGrid'); if(!g) return;
  const gridR=g.getBoundingClientRect();
  tiles.forEach(t=>{
    t.classList.remove('align-left','align-right');
    const r=t.getBoundingClientRect();
    if(r.left-gridR.left<60) t.classList.add('align-left');
    else if(gridR.right-r.right<60) t.classList.add('align-right');
  });
}
function closeOps(except){
  document.querySelectorAll('.op-tile.open').forEach(t=>{ if(t!==except){ t.classList.remove('open'); t.querySelector('.op-btn').setAttribute('aria-expanded','false'); }});
  if(!except) document.getElementById('ddBackdrop').classList.remove('show');
}
function toggleOp(tile){
  const willOpen=!tile.classList.contains('open');
  closeOps(tile);
  tile.classList.toggle('open',willOpen);
  tile.querySelector('.op-btn').setAttribute('aria-expanded',String(willOpen));
  document.getElementById('ddBackdrop').classList.toggle('show',willOpen);
}
function pickService(slug,k){
  const o=findOp(slug); if(!o) return;
  const v=(o.services||[])[k]; if(!v) return;
  closeOps();
  if(opHasPlans(slug)){ showOpPlans(slug); return; }
  const n=norm(v.name);
  const interest=/pabx|ramal|fixa/.test(n)?'PABX Virtual':/link|banda|fibra/.test(n)?'Internet e Fibra':/demanda|premium|success|auditor/.test(n)?'Auditoria e redução de custos':'Soluções empresariais';
  openLead(interest,`${v.name} · ${o.label}`);
}
function showOpPlans(slug){
  closeOps(); closeNavMenus();
  offerOp=slug; offerType='all'; searchQ='';
  if(!document.getElementById('ofertas')){ location.href='movel.html?op='+encodeURIComponent(slug)+'#ofertas'; return; }
  renderOffers(); renderDevices();
  document.getElementById('ofertas').scrollIntoView({behavior:'smooth',block:'start'});
}
function showType(k){
  closeNavMenus();
  offerOp='all'; offerType=k; searchQ='';
  if(!document.getElementById('ofertas')){ location.href='movel.html?tipo='+encodeURIComponent(k)+'#ofertas'; return; }
  renderOffers();
  document.getElementById('ofertas').scrollIntoView({behavior:'smooth',block:'start'});
}
function navOpen(slug){
  closeNavMenus();
  if(opHasPlans(slug)){ showOpPlans(slug); return; }
  const tile=document.querySelector(`.op-tile[data-op="${slug}"]`);
  if(!tile){ location.href='index.html#operadoras'; return; }
  document.getElementById('operadoras').scrollIntoView({behavior:'smooth',block:'start'});
  if(tile) setTimeout(()=>{ if(!tile.classList.contains('open')) toggleOp(tile); },500);
}

/* ═══════════════════════ OFERTAS ═══════════════════════ */
function speedParts(sp){
  const s=(sp||'').trim();
  let m=s.match(/^(\d+(?:[.,]\d+)?)\s*(GB|MB|Mega|Giga)$/i);
  if(m) return {big:m[1],unit:m[2].toUpperCase()==='MB'?'Mega':m[2].toUpperCase()==='GB'?'GB':m[2]};
  m=s.match(/^(.+?)\+(.+)$/);
  if(m) return {big:m[1].replace(/MB$/i,' Mega'),unit:'+ '+m[2].replace(/^BL$/i,'Banda Larga')};
  return {big:s,unit:''};
}
function priceParts(v){ const [i,d]=Number(v).toFixed(2).split('.'); return {i,d}; }
function perDay(v){ return fmtBRL(v/30); }
function offerCard(p,gi){
  const sp=speedParts(p.speed), pr=priceParts(p.priceNum);
  const feats=(p.features||[]).filter(f=>f!==p.highlight).slice(0,3);
  const t=tierOf(p), on=compareSet.includes(gi);
  return `<article class="offer${p.featured?' featured':''}" style="${opVars(p.op)}">
    ${p.featured?`<span class="offer-ribbon">${ico('star')} Recomendado</span>`:''}
    <div class="offer-top">
      <span class="op-chip"><span class="dot"></span>${esc(p.opLabel||getOpLabel(p.op))}</span>
      ${t?`<span class="tier">${t}</span>`:(catLabels[p.cat]?`<span class="tier">${catLabels[p.cat]}</span>`:'')}
    </div>
    <div class="offer-gb">${esc(sp.big)}<small>${esc(sp.unit)}</small></div>
    <h3 class="offer-name">${esc(p.name)}</h3>
    ${p.highlight?`<div class="offer-hl">${ico('check')}<span>${esc(p.highlight)}</span></div>`:''}
    <ul class="offer-feats">${feats.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>
    <div class="offer-price">
      <div><div class="from">a partir de</div><div class="val"><sup>R$</sup>${pr.i}<span class="c">,${pr.d}</span></div></div>
      <div class="per">por linha/mês<b>≈ ${perDay(p.priceNum)}/dia</b></div>
    </div>
    <button class="btn-want" type="button" onclick="openModal(${gi})">Eu quero ${ico('arrow')}</button>
    <label class="cmp-toggle"><input type="checkbox" ${on?'checked':''} onchange="toggleCompare(${gi},this)"> Comparar</label>
  </article>`;
}
let offerOp='all', offerType='hot';
const TYPE_DEFS=[
  {k:'hot',l:'Ofertas imperdíveis',ico:'fire',f:p=>p.cat==='imperdivel'||p.featured},
  {k:'movel',l:'Pós-pago',ico:'dados',f:p=>p.cat==='movel'},
  {k:'combo',l:'Combos móvel + internet',ico:'layers',f:p=>p.cat==='combo'},
  {k:'internet',l:'Banda larga',ico:'banda',f:p=>p.cat==='internet'},
  {k:'passaporte',l:'Passaporte / roaming',ico:'globe',f:p=>p.cat==='passaporte'}
];
function presentTypes(){ return TYPE_DEFS.filter(t=>plans.some(t.f)); }
function matchesSearch(p,q){
  if(!q) return true;
  const hay=norm([p.name,p.sub,p.speed,p.opLabel,getOpLabel(p.op),catLabels[p.cat],p.highlight,p.badge,...(p.features||[])].join(' '));
  return norm(q).split(/\s+/).filter(Boolean).every(w=>hay.includes(w));
}
function renderOffers(){
  const track=document.getElementById('offersTrack');
  if(!track) return;
  let list=plans.map((p,gi)=>({p,gi}));
  let title='Ofertas em destaque';
  if(searchQ){ list=list.filter(x=>matchesSearch(x.p,searchQ)); title=`Resultados para “${esc(searchQ)}”`; }
  else{
    if(offerOp!=='all'){ list=list.filter(x=>opSlug(x.p.op)===offerOp); }
    const t=TYPE_DEFS.find(t=>t.k===offerType);
    if(t){ const l=list.filter(x=>t.f(x.p)); if(l.length||offerOp==='all') list=l; }
    const opTxt=offerOp!=='all'?` ${esc(getOpLabel(offerOp))}`:'';
    title=t?(t.k==='hot'?`Ofertas imperdíveis${opTxt}`:`${t.l}${opTxt}`):(opTxt?`Planos${opTxt}`:'Todos os planos');
  }
  list.sort((a,b)=>(b.p.featured?1:0)-(a.p.featured?1:0)||a.p.priceNum-b.p.priceNum);
  document.getElementById('offersTitle').innerHTML=title;
  /* chips de operadora */
  const ops=allOpSlugs().filter(s=>opHasPlans(s));
  let h='<span class="chips-label">Operadora</span>';
  if(searchQ) h+=`<button class="chip active" type="button" onclick="clearSearch()">Busca: “${esc(searchQ)}” <span class="x">✕</span></button>`;
  h+=`<button class="chip${!searchQ&&offerOp==='all'?' active':''}" type="button" onclick="setOfferOp('all')">Todas</button>`;
  ops.forEach(s=>{
    const on=!searchQ&&offerOp===s, c=opColorFor(s);
    h+=`<button class="chip${on?' active':''}" type="button" onclick="setOfferOp('${s}')" ${on?`style="background:${c};border-color:${c}"`:''}><span class="dot" style="background:${on?'#fff':c}"></span>${esc(getOpLabel(s))}</button>`;
  });
  document.getElementById('offerChips').innerHTML=h;
  /* chips de tipo */
  let tt='<span class="chips-label">Tipo</span>';
  tt+=`<button class="chip${!searchQ&&offerType==='all'?' active':''}" type="button" onclick="setOfferType('all')">Todos</button>`;
  presentTypes().forEach(t=>{ tt+=`<button class="chip${!searchQ&&offerType===t.k?' active':''}" type="button" onclick="setOfferType('${t.k}')">${t.k==='hot'?'🔥 ':''}${t.l}</button>`; });
  document.getElementById('typeChips').innerHTML=tt;
  document.getElementById('movel').hidden=!plans.length;
  track.innerHTML=list.length?list.map(x=>offerCard(x.p,x.gi)).join('')
    :`<div class="empty-state" style="grid-column:1/-1"><div style="font-size:2rem">🔍</div><h3>Nenhum plano encontrado</h3><p><a href="#" onclick="openLead('Telefonia móvel');return false;">Peça uma proposta</a> e um consultor monta a melhor opção para você.</p></div>`;
  track.scrollLeft=0;
  updateOfferBtns();
}
function setOfferOp(s){ offerOp=s; searchQ=''; document.querySelectorAll('.search-form input').forEach(i=>i.value=''); renderOffers(); }
function setOfferType(k){ offerType=k; searchQ=''; document.querySelectorAll('.search-form input').forEach(i=>i.value=''); renderOffers(); }
function updateOfferBtns(){
  const t=document.getElementById('offersTrack'); if(!t) return;
  document.getElementById('offPrev').disabled=t.scrollLeft<=4;
  document.getElementById('offNext').disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4;
}
function bindCarousel(trackId,prevId,nextId,cardSel,update){
  const t=document.getElementById(trackId); if(!t) return;
  const step=()=>{ const c=t.querySelector(cardSel); return c?c.getBoundingClientRect().width+18:300; };
  document.getElementById(prevId).onclick=()=>t.scrollBy({left:-step(),behavior:'smooth'});
  document.getElementById(nextId).onclick=()=>t.scrollBy({left:step(),behavior:'smooth'});
  t.addEventListener('scroll',()=>{ clearTimeout(t._s); t._s=setTimeout(update,60); },{passive:true});
}
bindCarousel('offersTrack','offPrev','offNext','.offer',updateOfferBtns);

/* ═══════════════════════ RECOMENDADOR ═══════════════════════ */
let recoLines=5, recoUse='mid', recoOp='all';
const USES=[
  {k:'low', l:'Básico',        d:'WhatsApp, e-mail e ligações',      min:0,  max:10},
  {k:'mid', l:'Intermediário', d:'Apps, mapas e videochamadas',      min:10, max:30},
  {k:'high',l:'Intenso',       d:'Equipes em campo, vídeo e hotspot',min:30, max:Infinity}
];
function recoSetLines(v,fromInput){
  recoLines=Math.max(1,Math.min(999,parseInt(v)||1));
  if(!fromInput) document.getElementById('recoLines').value=recoLines;
  renderRecoList();
}
function renderReco(){
  if(!document.getElementById('recoUse')) return;
  document.getElementById('recoUse').innerHTML=USES.map(u=>`<button type="button" class="opt${recoUse===u.k?' on':''}" onclick="recoUse='${u.k}';renderReco()"><strong>${u.l}</strong><small>${u.d}</small></button>`).join('');
  const ops=allOpSlugs().filter(s=>plans.some(p=>opSlug(p.op)===s&&isMobilePlan(p)));
  document.getElementById('recoOps').innerHTML=`<button type="button" class="chip-d${recoOp==='all'?' on':''}" onclick="recoOp='all';renderReco()">Sem preferência</button>`+
    ops.map(s=>`<button type="button" class="chip-d${recoOp===s?' on':''}" onclick="recoOp='${s}';renderReco()"><span class="dot" style="background:${opColorFor(s)}"></span>${esc(getOpLabel(s))}</button>`).join('');
  renderRecoList();
}
function renderRecoList(){
  const u=USES.find(x=>x.k===recoUse);
  let pool=plans.map((p,gi)=>({p,gi,gb:planGB(p)})).filter(x=>isMobilePlan(x.p));
  pool=pool.filter(x=>{ const l=planLineLimits(x.p); return recoLines>=l.min&&recoLines<=l.max; });
  if(recoOp!=='all') pool=pool.filter(x=>opSlug(x.p.op)===recoOp);
  const mid=u.max===Infinity?u.min*1.6:(u.min+u.max)/2;
  pool.forEach(x=>{ x.inRange=x.gb>u.min-(u.min?0:1)&&x.gb<=u.max; x.dist=Math.abs(x.gb-mid); });
  pool.sort((a,b)=>(b.inRange-a.inRange)||(a.inRange&&b.inRange?a.p.priceNum-b.p.priceNum:a.dist-b.dist));
  const top=pool.slice(0,3);
  document.getElementById('recoSummary').textContent=`${recoLines} linha${recoLines>1?'s':''} · uso ${u.l.toLowerCase()}`;
  const box=document.getElementById('recoList');
  if(!top.length){
    box.innerHTML=`<div class="empty-state"><h3>Vamos montar uma proposta sob medida</h3><p>Não há um plano publicado para esse perfil, mas nossos consultores encontram a melhor opção. <a href="#" onclick="openLead('Telefonia móvel');return false;">Solicitar proposta</a></p></div>`;
    return;
  }
  box.innerHTML=top.map((x,k)=>{
    const p=x.p, tot=p.priceNum*recoLines, best=k===0&&x.inRange;
    return `<div class="reco-item${best?' best':''}" style="${opVars(p.op)}">
      <div class="reco-gb"><b>${x.gb%1?x.gb.toFixed(1):x.gb}</b><small>GB</small></div>
      <div class="reco-info">
        <div class="tags">${best?'<span class="tag-best">Melhor para seu perfil</span>':''}<span class="op-chip"><span class="dot"></span>${esc(p.opLabel||getOpLabel(p.op))}</span></div>
        <h5>${esc(p.name)}</h5>
        <p>${esc(p.highlight||p.sub||'')}</p>
      </div>
      <div class="reco-price">
        <div><div class="u">${fmtBRL(p.priceNum)} por linha</div><div class="t">${fmtBRL(tot)}<small>/mês</small></div></div>
        <button class="btn ${best?'btn-y':'btn-ink'} btn-sm" type="button" onclick="openModal(${x.gi},${recoLines})">Eu quero</button>
      </div>
    </div>`;
  }).join('');
}

/* ═══════════════════════ COMPARADOR ═══════════════════════ */
let compareSet=[];
function toggleCompare(gi,el){
  const i=compareSet.indexOf(gi);
  if(i>=0) compareSet.splice(i,1);
  else{
    if(compareSet.length>=3){ if(el) el.checked=false; flashTray('Você pode comparar até 3 planos.'); return; }
    compareSet.push(gi);
  }
  renderCompareTray();
}
function syncCompareChecks(){
  document.querySelectorAll('#offersTrack .offer').forEach(card=>{
    const m=(card.querySelector('.btn-want').getAttribute('onclick')||'').match(/openModal\((\d+)/);
    const cb=card.querySelector('.cmp-toggle input'); if(m&&cb) cb.checked=compareSet.includes(+m[1]);
  });
}
function renderCompareTray(msg){
  const tray=document.getElementById('cmpTray'), n=compareSet.length;
  tray.classList.toggle('show',n>0);
  document.getElementById('cmpTxt').innerHTML=msg||(n<2?`<b>${n}</b> plano selecionado · escolha mais um`:`<b>${n}</b> planos para comparar`);
  document.getElementById('cmpSlots').innerHTML=compareSet.map(gi=>`<span class="cmp-slot"><span>${esc(plans[gi].name)}</span><button type="button" aria-label="Remover" onclick="toggleCompare(${gi});syncCompareChecks()">✕</button></span>`).join('');
  const go=document.getElementById('cmpGo'); go.disabled=n<2; go.style.opacity=n<2?.5:1;
}
function flashTray(msg){ renderCompareTray(`<b>${msg}</b>`); setTimeout(()=>renderCompareTray(),2200); }
function clearCompare(){ compareSet=[]; renderCompareTray(); syncCompareChecks(); }
function openCompare(){
  if(compareSet.length<2) return;
  const ps=compareSet.map(gi=>({p:plans[gi],gi,gb:planGB(plans[gi])}));
  const minPrice=Math.min(...ps.map(x=>x.p.priceNum));
  const maxGB=Math.max(...ps.map(x=>x.gb||0));
  const cell=(fn)=>ps.map(fn).map(c=>`<td>${c}</td>`).join('');
  document.getElementById('cmpBody').innerHTML=`<table class="cmp-table">
    <thead><tr><td></td>${ps.map(x=>`<td><div class="cmp-head" style="${opVars(x.p.op)}"><span class="op-chip"><span class="dot"></span>${esc(x.p.opLabel||getOpLabel(x.p.op))}</span><h4>${esc(x.p.name)}</h4></div></td>`).join('')}</tr></thead>
    <tbody>
      <tr><th scope="row">Internet</th>${cell(x=>`<span class="cmp-big">${esc(x.p.speed||'—')}</span>${x.gb&&x.gb===maxGB&&ps.length>1?'<span class="cmp-best">Maior franquia</span>':''}`)}</tr>
      <tr><th scope="row">Preço por linha</th>${cell(x=>`<span class="cmp-big">${fmtBRL(x.p.priceNum)}</span>${x.p.priceNum===minPrice?'<span class="cmp-best">Menor preço</span>':''}<div style="font-size:.76rem;color:var(--soft)">≈ ${perDay(x.p.priceNum)}/dia</div>`)}</tr>
      <tr><th scope="row">Custo por GB</th>${cell(x=>x.gb?fmtBRL(x.p.priceNum/x.gb):'—')}</tr>
      <tr><th scope="row">Destaque</th>${cell(x=>esc(x.p.highlight||'—'))}</tr>
      <tr><th scope="row">Benefícios</th>${cell(x=>`<ul class="cmp-feats">${(x.p.features||[]).map(f=>`<li>${ico('check')}<span>${esc(f)}</span></li>`).join('')}</ul>`)}</tr>
      <tr><th scope="row">Observação</th>${cell(x=>`<span style="color:var(--soft)">${esc(x.p.sub||'—')}</span>`)}</tr>
      <tr><th scope="row"></th>${cell(x=>`<button class="btn btn-y btn-sm btn-block" type="button" onclick="openModal(${x.gi})">Eu quero</button>`)}</tr>
    </tbody></table>`;
  document.getElementById('cmpOverlay').classList.add('open');
  lockBody();
}
function closeCompare(silent){
  const o=document.getElementById('cmpOverlay');
  if(!o.classList.contains('open')) return;
  o.classList.remove('open'); unlockBody();
}

/* ═══════════════════════ INTERNET ═══════════════════════ */
function renderInternet(){
  const box=document.getElementById('netMedia'); if(!box) return;
  const list=plans.map((p,gi)=>({p,gi})).filter(x=>isNetPlan(x.p)).sort((a,b)=>a.p.priceNum-b.p.priceNum).slice(0,3);
  if(!list.length){
    box.innerHTML=`<div class="net-visual"><svg class="waves" viewBox="0 0 200 200" fill="none" stroke="rgba(0,175,239,.5)" stroke-width="10" stroke-linecap="round"><path d="M60 140a60 60 0 0 1 80 0"/><path d="M35 110a95 95 0 0 1 130 0"/><path d="M10 80a130 130 0 0 1 180 0"/><circle cx="100" cy="170" r="10" fill="#FFCC29" stroke="none"/></svg><h4>Fibra, banda larga e link dedicado</h4><p>Consulte as operadoras disponíveis no endereço da sua empresa.</p></div>`;
    return;
  }
  box.innerHTML=`<div class="net-plans">${list.map(({p,gi})=>{
    const m=[p.speed,p.highlight,...(p.features||[])].join(' ').match(/(\d+)\s*(MB|Mega)\b/i), mb=m?parseInt(m[1]):null;
    const pct=mb?Math.min(100,Math.round(mb/10)):70;
    return `<div class="net-card" style="${opVars(p.op)}">
      <div class="net-speed" style="--pct:${pct}%"><b>${mb||esc(speedParts(p.speed).big)}</b><small>${mb?'MEGA':''}</small></div>
      <div class="net-info"><span class="op-chip"><span class="dot"></span>${esc(p.opLabel||getOpLabel(p.op))}</span><h4>${esc(p.name)}</h4><p>${esc(p.highlight||p.sub||'')}</p></div>
      <div class="net-price"><div><div class="from">a partir de</div><div class="val">${fmtBRL(p.priceNum)}<small style="font-size:.7rem;color:var(--soft)">/mês</small></div></div><button class="btn btn-ink btn-sm" type="button" onclick="openModal(${gi})">Eu quero</button></div>
    </div>`;
  }).join('')}</div>`;
}

/* ═══════════════════════ APARELHOS ═══════════════════════ */
function fmtMoney(v){ return Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }
const PHONE_PH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="11" y1="18.5" x2="13" y2="18.5"/></svg>';
/* produtos (celulares, caixas de som, acessórios…) — admin: aba Loja › Produtos */
let shopCats=[], shopCat='all', shopQ='', shopSortBy='dest';
function prodImgs(d){ const l=(Array.isArray(d.imgs)?d.imgs:[]).filter(Boolean); if(!l.length&&d.img) l.push(d.img); return l; }
function prodVisible(){ return devices.map((d,i)=>({d,i})).filter(x=>x.d&&x.d.name&&!x.d.hidden); }
function catLabel(k){ const c=shopCats.find(c=>c.k===k); return c?c.label:(k||'Produtos'); }
function instTxt(d){ return (d.installments>1&&d.installmentValue)?`ou ${d.installments}x de ${fmtMoney(d.installmentValue)}`:''; }
function deviceCard(d,i){
  const im=prodImgs(d)[0], op=d.op&&d.op!=='none'?d.op:'';
  return `<article class="device${d.featured?' is-feat':''}" style="${opVars(op||'faturaexpert')}">
    <button class="device-img" type="button" onclick="openProduct(${i})" aria-label="Ver detalhes de ${esc(d.name)}">${im?`<img src="${esc(im)}" alt="${esc(d.name)}" loading="lazy">`:`<div class="ph">${PHONE_PH}</div>`}</button>
    <div class="device-tags">${d.badge?`<span class="device-badge">${esc(d.badge)}</span>`:''}<span class="device-cat">${esc(catLabel(d.cat))}</span></div>
    ${d.brand?`<div class="device-brand">${esc(d.brand)}</div>`:''}
    <h3 class="device-name"><button type="button" onclick="openProduct(${i})">${esc(d.name)}</button></h3>
    ${d.oldPrice&&d.oldPrice>d.price?`<div class="device-old">${fmtMoney(d.oldPrice)}</div>`:''}
    <div class="device-price"><b>${d.price?fmtMoney(d.price):'Sob consulta'}</b> ${d.price?'<span>à vista</span>':''}</div>
    <div class="device-inst">${instTxt(d)}</div>
    <div class="device-actions">
      <button class="btn-buy" type="button" onclick="openProduct(${i})">${esc(d.cta||'Ver detalhes')} ${ico('arrow')}</button>
    </div>
  </article>`;
}
function buyDevice(i){ openProduct(i); }
function renderDevices(){
  const sec=document.getElementById('aparelhos'); if(!sec) return;
  let list=prodVisible();
  if(searchQ){
    const hits=list.filter(x=>matchesSearch({name:x.d.name,badge:x.d.badge,sub:x.d.brand,opLabel:catLabel(x.d.cat)},searchQ));
    if(hits.length) list=hits;
  }
  const only=sec.getAttribute('data-cat'); if(only){ const l=list.filter(x=>x.d.cat===only); if(l.length) list=l; }
  list.sort((a,b)=>(b.d.featured?1:0)-(a.d.featured?1:0));
  sec.hidden=!list.length;
  document.getElementById('devTrack').innerHTML=list.slice(0,12).map(x=>deviceCard(x.d,x.i)).join('');
  updateDevBtns();
}
function updateDevBtns(){
  const t=document.getElementById('devTrack'); if(!t) return;
  document.getElementById('devPrev').disabled=t.scrollLeft<=4;
  document.getElementById('devNext').disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4;
}
bindCarousel('devTrack','devPrev','devNext','.device',updateDevBtns);

/* página Loja */
function renderShop(){
  const grid=document.getElementById('shopGrid'); if(!grid) return;
  const all=prodVisible();
  const cats=shopCats.filter(c=>all.some(x=>x.d.cat===c.k));
  const other=all.some(x=>!shopCats.some(c=>c.k===x.d.cat));
  document.getElementById('shopCats').innerHTML=`<button class="chip${shopCat==='all'?' active':''}" type="button" onclick="setShopCat('all')">Todos <span class="n">${all.length}</span></button>`
    +cats.map(c=>`<button class="chip${shopCat===c.k?' active':''}" type="button" onclick="setShopCat('${esc(c.k)}')">${esc(c.label)} <span class="n">${all.filter(x=>x.d.cat===c.k).length}</span></button>`).join('')
    +(other?`<button class="chip${shopCat==='__outros'?' active':''}" type="button" onclick="setShopCat('__outros')">Outros</button>`:'');
  let list=all;
  if(shopCat==='__outros') list=list.filter(x=>!shopCats.some(c=>c.k===x.d.cat));
  else if(shopCat!=='all') list=list.filter(x=>x.d.cat===shopCat);
  if(shopQ) list=list.filter(x=>matchesSearch({name:x.d.name,sub:[x.d.brand,x.d.desc,...(x.d.specs||[])].join(' '),badge:x.d.badge,opLabel:catLabel(x.d.cat)},shopQ));
  const pr=x=>x.d.price||Infinity;
  if(shopSortBy==='menor') list.sort((a,b)=>pr(a)-pr(b));
  else if(shopSortBy==='maior') list.sort((a,b)=>(b.d.price||0)-(a.d.price||0));
  else if(shopSortBy==='az') list.sort((a,b)=>a.d.name.localeCompare(b.d.name,'pt-BR'));
  else list.sort((a,b)=>(b.d.featured?1:0)-(a.d.featured?1:0));
  document.getElementById('shopCount').textContent=list.length?plural(list.length,'produto encontrado','produtos encontrados'):'';
  grid.innerHTML=list.length?list.map(x=>deviceCard(x.d,x.i)).join('')
    :`<div class="empty-state" style="grid-column:1/-1"><h3>${all.length?'Nenhum produto encontrado':'Novos produtos em breve'}</h3><p>Procura algo específico? <a href="#" onclick="openLead('Aparelhos','Loja');return false;">Peça um orçamento</a> e encontramos para você.</p></div>`;
}
function setShopCat(k){ shopCat=k; renderShop(); try{ history.replaceState(null,'',k==='all'?location.pathname:'?cat='+encodeURIComponent(k)); }catch(e){} }
function setShopQ(v){ shopQ=(v||'').trim(); renderShop(); }

/* janela do produto (galeria + quantidade + adicionar ao pedido) */
let prodIdx=-1, prodQty=1, prodPhoto=0;
function openProduct(i){
  const d=devices[i]; if(!d) return;
  prodIdx=i; prodQty=1; prodPhoto=0;
  closeNavMenus(); closeSearch();
  renderProduct();
  document.getElementById('pAdded').classList.remove('show');
  document.getElementById('prodOverlay').classList.add('open');
  lockBody();
}
function renderProduct(){
  const d=devices[prodIdx]; if(!d) return;
  const imgs=prodImgs(d);
  document.getElementById('pMain').innerHTML=imgs.length?`<img src="${esc(imgs[prodPhoto]||imgs[0])}" alt="${esc(d.name)}">`:`<div class="ph">${PHONE_PH}</div>`;
  document.getElementById('pThumbs').innerHTML=imgs.length>1?imgs.map((u,k)=>`<button type="button" class="${k===prodPhoto?'on':''}" onclick="prodPhoto=${k};renderProduct()" aria-label="Foto ${k+1}"><img src="${esc(u)}" alt=""></button>`).join(''):'';
  document.getElementById('pCat').textContent=catLabel(d.cat).toUpperCase()+(d.badge?' · '+d.badge.toUpperCase():'');
  document.getElementById('pName').textContent=d.name;
  document.getElementById('pBrand').textContent=[d.brand,d.op&&d.op!=='none'?getOpLabel(d.op):''].filter(Boolean).join(' · ');
  document.getElementById('pPrice').innerHTML=d.price
    ?`${d.oldPrice&&d.oldPrice>d.price?`<span class="old">${fmtMoney(d.oldPrice)}</span>`:''}<b>${fmtMoney(d.price)}</b> <span>à vista</span>${instTxt(d)?`<small>${instTxt(d)}</small>`:''}`
    :'<b>Sob consulta</b>';
  document.getElementById('pDesc').textContent=d.desc||'';
  const specs=(d.specs||[]).filter(Boolean);
  document.getElementById('pSpecs').innerHTML=specs.map(sp=>{ const k=sp.indexOf(':'); return k>0?`<li><span>${esc(sp.slice(0,k))}</span><b>${esc(sp.slice(k+1).trim())}</b></li>`:`<li class="one">${ico('check')}<b>${esc(sp)}</b></li>`; }).join('');
  document.getElementById('pQty').textContent=prodQty;
  document.getElementById('pTotal').textContent=d.price?fmtMoney(d.price*prodQty):'—';
  const wa=waHref(`Olá! Tenho interesse em ${d.name}${d.price?` (${fmtMoney(d.price)} à vista)`:''}. Quantidade: ${prodQty}. Pode me passar as condições para empresa?`);
  document.getElementById('pAlt').innerHTML=`<a class="btn btn-line btn-sm" href="${wa}" target="_blank" rel="noopener">${ico('wa')} Tirar dúvidas no WhatsApp</a>`
    +((d.link||'').trim()?`<a class="btn btn-line btn-sm" href="${esc(d.link.trim())}" target="_blank" rel="noopener">Ver no site parceiro ${ico('arrow')}</a>`:'');
  document.getElementById('pAddBtn').textContent=d.price?'Adicionar ao pedido':'Solicitar orçamento';
}
function prodChangeQty(n){ prodQty=Math.max(1,Math.min(999,prodQty+n)); renderProduct(); }
function addProductToCart(){
  const d=devices[prodIdx]; if(!d) return;
  if(!d.price){ closeProduct(); openLead('Aparelhos',d.name); return; }
  const ex=cart.find(it=>isProd(it)&&it.pid===(d.id||d.name));
  if(ex) ex.qty+=prodQty;
  else cart.push({kind:'produto',pid:d.id||d.name,name:d.name,brand:d.brand||'',img:prodImgs(d)[0]||'',qty:prodQty,priceNum:Number(d.price)||0});
  updateCartBar();
  document.getElementById('pAddedTxt').textContent=`${plural(prodQty,'unidade adicionada','unidades adicionadas')} ao pedido.`;
  document.getElementById('pAdded').classList.add('show');
}
function closeProduct(){
  const o=document.getElementById('prodOverlay');
  if(!o||!o.classList.contains('open')) return;
  o.classList.remove('open'); unlockBody();
}

/* ═══════════════════════ BUSCA ═══════════════════════ */
function doSearch(q){
  searchQ=(q||'').trim(); offerOp='all'; offerType='all';
  closeNavMenus(); closeSearch();
  if(!document.getElementById('ofertas')){ location.href='movel.html?q='+encodeURIComponent(searchQ)+'#ofertas'; return false; }
  const o=allOpSlugs().find(s=>norm(getOpLabel(s))===norm(searchQ)||s===opSlug(searchQ));
  if(o&&opHasPlans(o)){ offerOp=o; searchQ=''; }
  renderOffers(); renderDevices();
  const noPlan=searchQ&&!plans.some(p=>matchesSearch(p,searchQ));
  const devHit=searchQ&&devices.some(d=>matchesSearch({name:d.name,badge:d.badge},searchQ));
  (document.getElementById(noPlan&&devHit?'aparelhos':'ofertas')||document.getElementById('ofertas')).scrollIntoView({behavior:'smooth',block:'start'});
  return false;
}
function clearSearch(){ searchQ=''; offerType='hot'; document.querySelectorAll('.search-form input').forEach(i=>i.value=''); renderOffers(); renderDevices(); }
function renderSearchSugs(){
  const ops=allOpSlugs().filter(opHasPlans).map(getOpLabel);
  const sugs=[...ops,'Portabilidade','Fibra','20GB'].slice(0,7);
  document.getElementById('searchSugs').innerHTML='<span>Buscas sugeridas:</span>'+sugs.map(s=>`<button type="button" onclick="document.getElementById('q1').value='${esc(s)}';doSearch('${esc(s)}')">${esc(s)}</button>`).join('');
}
function closeSearch(){ document.getElementById('searchBar').classList.remove('open'); document.getElementById('searchBtn').setAttribute('aria-expanded','false'); }

/* ═══════════════════════ CLIENTES ═══════════════════════ */
function renderClients(){
  const sec=document.getElementById('clientes'); if(!sec) return;
  const list=(clients||[]).filter(c=>c&&(c.logo||c.name));
  sec.hidden=!list.length;
  if(!list.length) return;
  const item=c=>`<div class="client" title="${esc(c.name||'')}">${c.logo?`<img src="${esc(c.logo)}" alt="${esc(c.name||'Cliente')}" loading="lazy">`:`<span>${esc(c.name)}</span>`}</div>`;
  const box=document.getElementById('clientsBox'), track=document.getElementById('clientsTrack');
  if(list.length<5){ box.classList.add('static'); track.innerHTML=list.map(item).join(''); return; }
  box.classList.remove('static');
  track.innerHTML=list.map(item).join('')+list.map(item).join('').replace(/class="client"/g,'class="client" aria-hidden="true"');
  track.style.setProperty('--marquee-dur',(list.length*4)+'s');
}

/* ═══════════════════════ DIFERENCIAL + FAQ ═══════════════════════ */
const VS_ROWS=[
  ['Ofertas de várias operadoras',0,1],
  ['Comparação para o perfil da empresa',0,1],
  ['Consultor acompanhando a contratação',0,1],
  ['PABX Virtual e serviços complementares',0,1],
  ['Auditoria das faturas depois da contratação',0,1],
  ['Um único contato para todas as operadoras',0,1]
];
function renderVs(){
  if(!document.getElementById('vsBody')) return;
  const yn=v=>v?`<span class="yes">${ico('check')}</span>`:`<span class="no">${ico('x')}</span>`;
  document.getElementById('vsBody').innerHTML=VS_ROWS.map(r=>`<tr><td>${r[0]}</td><td class="c">${yn(r[1])}</td><td class="c fe">${yn(r[2])}</td></tr>`).join('');
}
const FAQ=[
  ['Posso manter o número da empresa ao trocar de operadora?','Sim. Com a portabilidade numérica as linhas continuam com o mesmo número. Várias ofertas, inclusive, dão bônus de internet para quem faz portabilidade.'],
  ['Pagar pela consultoria é necessário para contratar um plano?','Não. Comparar as operadoras e montar a proposta não tem custo para a sua empresa.'],
  ['Quais documentos preciso para contratar?','Em geral, contrato social e documento dos sócios. A contratação está sujeita à análise de crédito da operadora.'],
  ['Posso ter linhas de operadoras diferentes?','Sim. Você pode combinar operadoras conforme a cobertura e o custo de cada uma, e continua com um único ponto de contato na Fatura Expert.'],
  ['Como funciona a auditoria com success fee?','Analisamos as faturas, identificamos cobranças indevidas e oportunidades de redução e tratamos com a operadora. No modelo de êxito, você só paga sobre a economia gerada.'],
  ['Os preços do site são definitivos?','Os valores são por linha e podem variar conforme região, disponibilidade e análise de crédito. O consultor confirma as condições finais na proposta enviada por e-mail.']
];
function renderFaq(){
  if(!document.getElementById('faqList')) return;
  document.getElementById('faqList').innerHTML=FAQ.map((f,i)=>`<details${i===0?' open':''}><summary>${esc(f[0])}<span class="pm">${ico('plus')}</span></summary><div class="ans">${esc(f[1])}</div></details>`).join('');
}

/* ═══════════════════════ NAV ═══════════════════════ */
function closeNavMenus(){
  document.getElementById('navOpMenu').classList.remove('open');
  document.getElementById('navOpBtn').setAttribute('aria-expanded','false');
  document.getElementById('navMobile').classList.remove('open');
  document.getElementById('burger').setAttribute('aria-expanded','false');
}
document.getElementById('navOpBtn').addEventListener('click',e=>{
  e.stopPropagation(); closeSearch();
  const m=document.getElementById('navOpMenu'); const open=!m.classList.contains('open');
  m.classList.toggle('open',open); e.currentTarget.setAttribute('aria-expanded',String(open));
});
document.getElementById('searchBtn').addEventListener('click',e=>{
  e.stopPropagation(); closeNavMenus();
  const b=document.getElementById('searchBar'); const open=!b.classList.contains('open');
  b.classList.toggle('open',open); e.currentTarget.setAttribute('aria-expanded',String(open));
  if(open) setTimeout(()=>document.getElementById('q1').focus(),50);
});
document.getElementById('burger').addEventListener('click',e=>{
  const m=document.getElementById('navMobile'); const open=!m.classList.contains('open');
  m.classList.toggle('open',open); e.currentTarget.setAttribute('aria-expanded',String(open));
});
document.querySelectorAll('#navMobile a[href^="#"], .nav-links a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{ closeNavMenus(); closeSearch(); }));
document.addEventListener('click',e=>{
  if(!e.target.closest('.nav-dd')){ document.getElementById('navOpMenu').classList.remove('open'); document.getElementById('navOpBtn').setAttribute('aria-expanded','false'); }
  if(!e.target.closest('.op-tile')) closeOps();
  if(!e.target.closest('#searchBar')&&!e.target.closest('#searchBtn')) closeSearch();
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeOps(); closeNavMenus(); closeSearch(); closeCompare(); closeLead(); closeModal(); closeProduct(); closeCartView(); }});
document.querySelectorAll('[data-wa]').forEach(a=>{ a.href=waHref(a.getAttribute('data-wa')); a.target='_blank'; a.rel='noopener'; });
window.addEventListener('resize',()=>{ clearTimeout(window._rz); window._rz=setTimeout(()=>{ positionDropdowns(); updateOfferBtns(); updateDevBtns(); },120); });
window.addEventListener('scroll',()=>{ document.getElementById('top').classList.toggle('scrolled',window.scrollY>40); },{passive:true});

/* animação de entrada */
(function(){
  const els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){ els.forEach(el=>el.classList.add('in')); return; }
  const io=new IntersectionObserver(entries=>entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }),{rootMargin:'0px 0px -8% 0px',threshold:.06});
  els.forEach(el=>io.observe(el));
  setTimeout(()=>els.forEach(el=>el.classList.add('in')),4000); /* segurança (iframe sem scroll) */
})();

/* ═══════════════════════ CARGA DOS DADOS ═══════════════════════ */
function applySite(rec){
  plans=(rec.plans&&rec.plans.length?rec.plans:PLANS_DEFAULT).map(p=>({...p,price:fmtBRL(p.priceNum)}));
  operators=(rec.operators&&rec.operators.length?rec.operators:OPERATORS_DEFAULT);
  banners=(rec.banners&&rec.banners.length?rec.banners:BANNERS_DEFAULT);
  clients=Array.isArray(rec.clients)?rec.clients:CLIENTS_DEFAULT;
  devices=Array.isArray(rec.devices)?rec.devices:DEVICES_DEFAULT;
  shopCats=(Array.isArray(rec.shopCats)&&rec.shopCats.length?rec.shopCats:(typeof SHOPCATS_DEFAULT!=='undefined'?SHOPCATS_DEFAULT:[]));
  compareSet=compareSet.filter(gi=>gi<plans.length);
  if(!presentTypes().some(t=>t.k===offerType)&&offerType!=='all') offerType=presentTypes()[0]?.k||'all';
  if(offerOp!=='all'&&!opHasPlans(offerOp)) offerOp='all';
  renderBanners(); renderOperators(); renderOffers(); renderReco(); renderInternet(); renderDevices(); renderShop(); renderClients(); renderSearchSugs(); renderCompareTray();
}
function localSite(){
  try{ const s=localStorage.getItem('fe_site'); if(s) return JSON.parse(s); }catch(e){}
  try{ const p=localStorage.getItem('fe_plans'); if(p) return {plans:JSON.parse(p)}; }catch(e){}
  return {};
}
async function initSite(){
  let shown=localSite();
  applySite(shown);
  if(!JB_BIN_ID) return;
  let tid;
  try{
    const ctrl=new AbortController(); tid=setTimeout(()=>ctrl.abort(),25000);
    const res=await fetch(`https://api.jsonbin.io/v3/b/${JB_BIN_ID}/latest`,{signal:ctrl.signal});
    clearTimeout(tid);
    if(!res.ok) return;
    const data=await res.json(); const rec=data.record||{};
    const cloud={plans:rec.plans||[],operators:rec.operators||null,banners:rec.banners||null,clients:rec.clients||null,devices:rec.devices||null,shopCats:rec.shopCats||null};
    if(!cloud.plans.length) delete cloud.plans;
    try{ localStorage.setItem('fe_site',JSON.stringify(cloud)); }catch(_){}
    if(JSON.stringify(cloud)!==JSON.stringify(shown)) applySite(cloud);
  }catch(e){ clearTimeout(tid); if(e.name!=='AbortError') console.warn('JSONBin indisponível:',e.message); }
}

/* ═══════════════════════ EVENTOS DOS MODAIS ═══════════════════════ */
document.getElementById('modalOverlay').addEventListener('click',function(e){ if(e.target===this) closeModal(); });
document.getElementById('cartOverlay').addEventListener('click',function(e){ if(e.target===this) closeCartView(); });
document.getElementById('leadOverlay').addEventListener('click',function(e){ if(e.target===this) closeLead(); });
document.getElementById('cmpOverlay').addEventListener('click',function(e){ if(e.target===this) closeCompare(); });
document.getElementById('prodOverlay').addEventListener('click',function(e){ if(e.target===this) closeProduct(); });
loadCart(); updateCartBar();
document.querySelectorAll('input[type=text],input[type=tel],input[type=email],input[type=number],textarea').forEach(el=>{ if(!el.maxLength||el.maxLength<0) el.maxLength=el.tagName==='TEXTAREA'?1000:120; });
document.getElementById('qtyInput').addEventListener('input',updateTotal);
(function(){
  const u=new URLSearchParams(location.search);
  if(u.get('op')){ offerOp=opSlug(u.get('op')); offerType='all'; }
  if(u.get('tipo')) offerType=u.get('tipo');
  if(u.get('cat')) shopCat=u.get('cat');
  if(u.get('q')){ searchQ=u.get('q'); offerType='all'; document.querySelectorAll('.search-form input').forEach(i=>i.value=searchQ); }
  const pg=document.body.getAttribute('data-page');
  document.querySelectorAll('.nav-link[data-page]').forEach(a=>a.classList.toggle('active',a.getAttribute('data-page')===pg));
  const tab=document.querySelector('.page-tabs a.on'); if(tab) tab.parentNode.scrollLeft=tab.offsetLeft-tab.parentNode.offsetLeft-16;
})();
renderVs(); renderFaq(); hydrateIcons();
initSite();

/* ── Broadcast da altura real da página para o Wix (auto-resize do iframe) ── */
(function(){
  function postHeight(){
    const h=Math.max(document.body.scrollHeight,document.documentElement.scrollHeight,document.body.offsetHeight,document.documentElement.offsetHeight);
    try{
      window.parent.postMessage({ type:'fe-iframe-height', height:h },'*');
      window.parent.postMessage({ height:h },'*');
    }catch(e){}
  }
  window.addEventListener('load',postHeight);
  window.addEventListener('resize',postHeight);
  setInterval(postHeight,1500);
})();
