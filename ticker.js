(function(){
  const items=[
    '💎 $ALEX $0.0101 · 1000T Fixed Supply',
    '💎 $ALEX · Alexandrite Ural · Russia',
    '⛓ Ethereum ↔ BSC ↔ Solana',
    '🌿 Green Energy · Carbon Credits · AI · Islamic Finance',
    '✉ blackrocktokens@gmail.com'
  ];
  function init(){
    const wrap=document.querySelector('.ticker');
    if(!wrap) return;
    const html=items.map(t=>`<span>${t}</span>`).join('');
    wrap.innerHTML=html+html;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
