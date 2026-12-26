/** Marble Track Toggle — the glass marble is the thumb of a genuine switch. MIT */
export class MarbleTrackToggle extends HTMLElement {
 static formAssociated=true;static observedAttributes=['label','disabled'];#internals;#checked=false;
 constructor(){
  super();this.#internals=this.attachInternals();const s=this.attachShadow({mode:'open'});
  s.innerHTML=`<style>
 :host{display:block;width:min(100%,280px);font:650 13px/1.4 system-ui;color:#19273a}*{box-sizing:border-box}
 .control{display:grid;grid-template-columns:1fr auto;gap:6px 9px;align-items:center;position:relative;cursor:pointer}
 .title{font-size:13px;font-weight:760;letter-spacing:-.025em}.state{font:750 10px/1.3 monospace;letter-spacing:.12em;text-transform:uppercase;color:#52647a}
 .housing{grid-column:1/-1;position:relative;height:72px;padding:13px 15px;border-radius:38px;background:linear-gradient(155deg,#fcfdfb 3%,#e5ecee 40%,#cdd8de 100%);border:1px solid #b3c1c9;box-shadow:0 6px 12px #182a411c,inset 0 2px 2px white,inset 0 -3px 5px #63788e38}
 .track{position:relative;height:44px;border:1px solid #75899d;border-radius:26px;background:linear-gradient(180deg,#0a1830 1%,#152842 22%,#3e5369 88%,#788da0);box-shadow:inset 0 4px 7px #07101bcc,inset 0 -2px 3px #ffffff3d,0 1px 1px white;overflow:hidden}
 .track:before{content:'';position:absolute;inset:8px 18px;border-radius:17px;border-top:1px solid #9aacc077;border-bottom:1px solid #0a1830;pointer-events:none}
 .well{position:absolute;top:7px;width:29px;height:29px;border-radius:50%;border:1px solid #8f9ba86b;background:radial-gradient(circle at 50% 70%,#10233a 0%,#061224 68%,#8396aa 100%);box-shadow:inset 0 2px 3px #06102099}
 .well.left{left:7px}.well.right{right:7px}.well.right:after{content:'';position:absolute;inset:5px;border-radius:50%;border:1px solid #f0b84a77;box-shadow:0 0 0 2px #dba94122}
 .ball{position:absolute;z-index:2;top:4px;left:4px;width:34px;height:34px;border-radius:50%;background:radial-gradient(ellipse at 29% 19%,#ffffff 0%,#e7f3ff 5%,#8dc9f1 12%,#2467b1 31%,#0d3379 59%,#071a39 77%,#4378ad 87%,#a8def6);box-shadow:3px 5px 6px #0009,inset -2px -3px 4px #081a4c9c,inset 2px 0 3px #a7deffb3;transition:left .43s cubic-bezier(.22,.78,.21,1),background .25s ease;overflow:hidden}
 .ball:after{content:'';position:absolute;inset:7px 11px 10px 6px;border-radius:50%;border-top:1.5px solid #fff9;transform:rotate(-32deg);filter:blur(.35px)}
 .control:has(input:checked) .ball{left:calc(100% - 38px);background:radial-gradient(ellipse at 29% 19%,#fff8da 0%,#fff3bb 5%,#f3c35c 13%,#d78916 36%,#8d4808 65%,#532d0b 79%,#db9c30 87%,#fff1a0)}
 .track .lamp{position:absolute;right:47px;top:18px;width:6px;height:6px;border-radius:50%;background:#798a9a;box-shadow:0 0 4px #a9b5c2;transition:background .2s}
 .control:has(input:checked) .lamp{background:#ffcf65;box-shadow:0 0 7px #ffd67c}
 input{position:absolute;z-index:4;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
 .control:has(input:focus-visible) .housing{outline:3px solid #1d4eb5;outline-offset:4px}.control:has(input:disabled){opacity:.55;cursor:default}
 .legend{grid-column:1/-1;display:flex;justify-content:space-between;margin:0 10px;font:650 9px monospace;letter-spacing:.10em;color:#61768a}.legend span:last-child{color:#8c650e}
 @media(prefers-reduced-motion:reduce){.ball,.track .lamp{transition:none!important}}
 </style><label class="control"><span class="title">Marble switch</span><output class="state">Off</output><div class="housing" aria-hidden="true"><div class="track"><i class="well left"></i><i class="well right"></i><i class="lamp"></i><i class="ball"></i></div></div><div class="legend" aria-hidden="true"><span>01 · REST</span><span>02 · ENGAGED</span></div><input type="checkbox" role="switch" aria-label="Marble switch"></label>`;
  const input=s.querySelector('input');input.onchange=()=>{this.checked=input.checked;this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))};
 }
 connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get checked(){return this.#checked}set checked(v){this.#checked=v===true||v==='true';this.#paint()}get value(){return String(this.checked)}set value(v){this.checked=v}formResetCallback(){this.checked=false}formStateRestoreCallback(v){this.checked=v}formDisabledCallback(d){this.#paint(d)}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,i=s.querySelector('input'),label=this.getAttribute('label')||'Marble switch';i.checked=this.checked;i.disabled=d;i.setAttribute('aria-label',label);s.querySelector('.title').textContent=label;s.querySelector('output').textContent=this.checked?'Engaged':'Off';this.#internals.setFormValue(this.value)}
}
if(!customElements.get('marble-track-toggle'))customElements.define('marble-track-toggle',MarbleTrackToggle);
