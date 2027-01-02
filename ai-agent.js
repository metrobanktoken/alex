/* ai-agent.js — built-in AI agent for $ALEX */
(function () {
  const KB = [
    { q: ['what is alex', 'about alex', 'что такое alex', 'про alex'], a: 'Alexandrite Ural ($ALEX) is a fixed-supply RWA token backed by certified alexandrite from the depleted Ural Mountains in Russia. Mint: GQeQwtocmNJApS5txvZffBoGHJRuLEDtH214crT6nS8X.' },
    { q: ['contract', 'mint', 'адрес', 'контракт'], a: 'Solana mint (contract): GQeQwtocmNJApS5txvZffBoGHJRuLEDtH214crT6nS8X. Network: Solana (SPL). Cross-chain: Ethereum ↔ BSC ↔ Solana.' },
    { q: ['pool', 'pools', 'пул', 'пулы', 'buy', 'купить', 'где купить'], a: 'Pools: ALEX/USDT on Meteora (8kXn4hdhsyQBXFU4nXZqVkXYoKWp1UyV5XaRZP7hpZct), ALEX/USDC on Meteora (8yJvYaxxUjNdmrPpeMZUXm4o6gbQ4suVV5dRMaVzURHD). Also Uniswap and OpenSea. Open Buy page for 200+ methods.' },
    { q: ['supply', 'supply', 'эмиссия', 'предложение'], a: 'Total supply of $ALEX is 1000T (fixed), decimals 9 on Solana, 18 on EVM. No further minting possible.' },
    { q: ['gem', 'stone', 'камень', 'александрит'], a: 'Alexandrite is a rare colour-changing gemstone: emerald green in daylight, ruby red under incandescent light. Ural deposits are depleted and mining is discontinued.' },
    { q: ['depleted', 'ecosystem', 'экосистема'], a: 'Depleted Gems RWA is an ecosystem of six fixed-supply RWA tokens: $ALEX, $BIX, $BENI, $LARI, $PARA, $TANZ, plus green energy, carbon credits, AI and Islamic finance modules.' },
    { q: ['how to buy', 'buy alex', 'как купить', 'покупка'], a: 'Go to Buy page: Step 1 buy $ALEX on DEX or via service, Step 2 pay via SWIFT/SEPA/Visa/Mastercard/crypto, Step 3 settle. Every method links to a real company.' },
    { q: ['certificate', 'сертификат', 'passport', 'паспорт'], a: 'Open the $ALEX Passport page and use the Certificate Generator: enter your wallet address and download a PNG RWA certificate.' },
    { q: ['contact', 'email', 'контакт'], a: 'Contact: blackrocktokens@gmail.com' }
  ];

  function askAI(text) {
    const t = text.toLowerCase();
    for (const item of KB) {
      if (item.q.some(k => t.includes(k))) return item.a;
    }
    return 'I can answer about $ALEX: contract, pools, supply, gemstone, how to buy, certificate, ecosystem, contact. Try: "contract", "pools", "how to buy".';
  }

  function inject() {
    const btn = document.createElement('button');
    btn.id = 'ai-agent-btn';
    btn.textContent = '🤖';
    btn.title = 'AI Agent';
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
      </div>
    `;
    document.body.appendChild(panel);

    const body = panel.querySelector('#ai-body');
    const input = panel.querySelector('#ai-input');

    function push(text, cls) {
      const d = document.createElement('div');
      d.className = 'msg ' + (cls || '');
      d.textContent = text;
      body.appendChild(d);
      body.scrollTop = body.scrollHeight;
    }

    function send() {
      const v = input.value.trim();
      if (!v) return;
      push(v, 'user');
      input.value = '';
      setTimeout(() => push(askAI(v)), 250);
    }

    btn.addEventListener('click', () => panel.classList.toggle('open'));
    panel.querySelector('#ai-close').addEventListener('click', () => panel.classList.remove('open'));
    panel.querySelector('#ai-send').addEventListener('click', send);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();
