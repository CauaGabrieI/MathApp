// Ilustrações do Equação: traço de tinta de 2 px e até dois preenchimentos claros, só com cores dos tokens (veja DESIGN.md).
const wrap=(name,box,body)=>`<svg class="eq-illustration eq-illustration-${name}" viewBox="${box}" aria-hidden="true" focusable="false">${body}</svg>`;
export const ILLUSTRATIONS={
  desk:wrap('desk','0 0 320 200',[
    '<rect class="f1" x="36" y="126" width="104" height="20" rx="3"/>',
    '<rect class="f2" x="48" y="106" width="84" height="20" rx="3"/>',
    '<path d="M48 126v20M60 106v20M70 136h56M74 116h44"/>',
    '<path d="M154 146 166 122h70l-6 24z"/>',
    '<path d="M200 122l-4 24M174 130h18M172 138h16M208 130h20M206 138h16M206 140l26-16"/>',
    '<path d="M268 146a14 8 0 0 1 28 0M282 138l-18-36 22-36"/>',
    '<path class="f2" d="M282 54l14 14-28 28-24-22z"/>',
    '<path d="M16 146h288v10H16zM36 156v38M284 156v38"/>'
  ].join('')),
  empty:wrap('empty','0 0 120 96',[
    '<rect class="f1" x="24" y="12" width="60" height="72" rx="6"/>',
    '<path d="M36 32h36M36 44h36M36 56h20"/>',
    '<path class="f2" d="M98 34 106 42 78 70 68 74 72 64z"/>',
    '<path d="M94 38l8 8"/>'
  ].join(''))
};
export const illustration=name=>ILLUSTRATIONS[name]??'';
