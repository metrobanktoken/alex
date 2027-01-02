/* ai-agent.js — built-in AI agent for $ALEX, fixed position, tech icon */
(function () {
  const KB = [
    { q:['what is alex','about alex','что такое alex','про alex','alex'],
      a:'Alexandrite Ural ($ALEX) is a fixed-supply RWA token backed by certified alexandrite from the depleted Ural Mountains in Russia. Mint: GQeQwtocmNJApS5txvZffBoGHJRuLEDtH214crT6nS8X.' },
    { q:['contract','mint','адрес','контракт'],
      a:'Solana mint (contract): GQeQwtocmNJApS5txvZffBoGHJRuLEDtH214crT6nS8X. Network: Solana (SPL). Cross-chain: Ethereum ↔ BSC ↔ Solana.' },
    { q:['pool','pools','пул','пулы','buy','купить','где купить'],
      a:'Pools: ALEX/USDT on Meteora (8kXn4hdhsyQBXFU4nXZqVkXYoKWp1UyV5XaRZP7hpZct), ALEX/USDC on Meteora (8yJvYaxxUjNdmrPpeMZUXm4o6gbQ4suVV5dRMaVzURWD). Also Uniswap and OpenSea. Open Buy page for 200+ methods.' },
    { q:['supply','эмиссия','предложение'],
      a:'Total supply of $ALEX is 1000T (fixed), decimals 9 on Solana, 18 on EVM. No further minting possible.' },
    { q:['gem','stone','камень','александрит'],
      a:'Alexandrite is a rare colour-changing gemstone: emerald green in daylight, ruby red under incandescent light. Ural deposits are depleted and mining is discontinued.' },
    { q:['depleted','ecosystem','экосистема'],
      a:'Depleted Gems RWA is an ecosystem of six fixed-supply RWA tokens: $ALEX, $BIX, $BENI, $LARI, $PARA, $TANZ, plus green energy, carbon credits, AI and Islamic finance modules.' },
    { q:['how to buy','buy alex','как купить','покупка'],
      a:'Go to Buy page: Step 1 buy $ALEX on DEX or via service, Step 2 pay via SWIFT/SEPA/Visa/Mastercard/crypto, Step 3 settle. Every method links to a real company.' },
    { q:['certificate','сертификат','passport','паспорт'],
      a:'Open the $ALEX Passport page and use the Certificate Generator: enter your wallet address and download a PNG RWA certificate.' },
    { q:['contact','email','контакт'],
      a:'Contact: blackrocktokens@gmail.com' }
  ];

  function askAI(text){
    const t = text.toLowerCase();
    for (const item of KB) if (item.q.some(k=>t.includes(k))) return item.a;
    return 'I can answer about $ALEX: contract, pools, supply, gemstone, how to buy, certificate, ecosystem, contact. Try: "contract", "pools", "how to buy".';
  }

  function injectStyles(){
    if (document.getElementById('ai-agent-style')) return;
    const style = document.createElement('style');
    style.id = 'ai-agent-style';
    style.textContent = `
      #ai-agent-btn{
        position:fixed;bottom:22px;left:22px;z-index:10000;
        width:58px;height:58px;border-radius:50%;border:1px solid rgba(31,122,77,.7);
        background:radial-gradient(circle at 30% 30%,#1F7A4D,#0A0F0C 70%);
        color:#D4AF37;cursor:pointer;display:flex;align-items:center;justify-content:center;
        box-shadow:0 0 26px rgba(31,122,77,.65), inset 0 0 10px rgba(212,175,55,.25);
        transition:transform .2s, box-shadow .2s;
      }
      #ai-agent-btn:hover{transform:scale(1.08);box-shadow:0 0 36px rgba(31,122,77,.9), inset 0 0 14px rgba(212,175,55,.35)}
      #ai-agent-btn svg{width:30px;height:30px;display:block}
      #ai-agent-panel{
        position:fixed;bottom:90px;left:22px;z-index:10001;
        width:min(360px,calc(100vw - 44px));max-height:70vh;
        background:#101712;border:1px solid rgba(31,122,77,.45);border-radius:14px;
        display:none;flex-direction:column;overflow:hidden;
        box-shadow:0 14px 44px rgba(0,0,0,.6);
      }
      #ai-agent-panel.open{display:flex}
      #ai-agent-panel .ai-head{
        padding:12px 14px;border-bottom:1px solid rgba(31,122,77,.35);
        font-weight:700;color:#D4AF37;display:flex;justify-content:space-between;align-items:center;
        font-family:'Inter',system-ui,sans-serif;
      }
      #ai-agent-panel .ai-body{padding:12px 14px;overflow-y:auto;font-size:13px;flex:1;color:#F5F5F7}
      #ai-agent-panel .ai-body .msg{
        margin-bottom:10px;padding:8px 10px;border-radius:10px;
        background:#15201A;border:1px solid rgba(31,122,77,.25);line-height:1.45;
      }
      #ai-agent-panel .ai-body .msg.user{background:rgba(31,122,77,.2);border-color:#1F7A4D}
      #ai-agent-panel .ai-foot{display:flex;gap:8px;padding:10px 14px;border-top:1px solid rgba(31,122,77,.35)}
      #ai-agent-panel input{
        flex:1;background:#15201A;border:1px solid rgba(31,122,77,.35);color:#F5F5F7;
        border-radius:8px;padding:8px 10px;font-size:13px;outline:none;
      }
      #ai-agent-panel input:focus{border-color:#D4AF37}
      #ai-agent-panel button{
        background:#D4AF37;color:#0A0F0C;border:none;border-radius:8px;
        padding:8px 12px;cursor:pointer;font-weight:700;
      }
      @media(max-width:600px){
        #ai-agent-btn{width:48px;height:48px;bottom:16px;left:16px}
        #ai-agent-btn svg{width:24px;height:24px}
        #ai-agent-panel{bottom:74px;left:8px;right:8px;width:auto}
      }
    `;
    document.head.appendChild(style);
  }

  function inject(){
    injectStyles();

    const btn = document.createElement('button');
    btn.id = 'ai-agent-btn';
    btn.title = 'AI Agent';
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="3.2" stroke="#D4AF37" stroke-width="1.6"/>
        <circle cx="4" cy="6" r="1.6" fill="#D4AF37"/>
        <circle cx="20" cy="6" r="1.6" fill="#D4AF37"/>
        <circle cx="4" cy="18" r="1.6" fill="#D4AF37"/>
        <circle cx="20" cy="18" r="1.6" fill="#D4AF37"/>
        <path d="M5.2 6.8L9.5 10M18.8 6.8L14.5 10M5.2 17.2L9.5 14M18.8 17.2L14.5 14" stroke="#D4AF37" stroke-width="1.2"/>
      </svg>`;
    document.body.appendChild(btn);

    const panel = document.createElement('div');
    panel.id = 'ai-agent-panel';
    panel.innerHTML = `
      <div class="ai-head"><span>$ALEX AI Agent</span><span id="ai-close" style="cursor:pointer">✕</span></div>
      <div class="ai-body" id="ai-body">
        <div class="msg">Hi! Ask me about $ALEX: contract, pools, supply, gemstone, how to buy, certificate.</div>
      </div>
      <div class="ai-foot">
        <input id="ai-input" placeholder="Ask about $ALEX...">
        <button id="ai-send">Send</button>
      </div>`;
    document.body.appendChild(panel);

    const body = panel.querySelector('#ai-body');
    const input = panel.querySelector('#ai-input');

    function push(text, cls){
      const d = document.createElement('div');
      d.className = 'msg ' + (cls||'');
      d.textContent = text;
      body.appendChild(d);
      body.scrollTop = body.scrollHeight;
    }

    function send(){
      const v = input.value.trim();
      if (!v) return;
      push(v,'user');
      input.value = '';
      setTimeout(()=>push(askAI(v)), 200);
    }

    btn.addEventListener('click', ()=>panel.classList.toggle('open'));
    panel.querySelector('#ai-close').addEventListener('click', ()=>panel.classList.remove('open'));
    panel.querySelector('#ai-send').addEventListener('click', send);
    input.addEventListener('keydown', e=>{ if (e.key==='Enter') send(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();
