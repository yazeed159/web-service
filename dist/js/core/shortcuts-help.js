(function(){"use strict";if(/\/login(\.html)?\/?$/.test(window.location.pathname))return;const c=[{keys:["Ctrl","K"],mac:["\u2318","K"],label:"Search trades or jump to a page"},{keys:["/"],label:"Focus search"},{keys:["V"],label:"Choose account, period and dates"},{keys:["Esc"],label:"Close a dialog, panel, or search"},{keys:["?"],label:"Show this list"}],i=/Mac|iPhone|iPod|iPad/.test(navigator.platform||navigator.userAgent||"");function l(e){return(i&&e.mac?e.mac:e.keys).map(s=>`<kbd>${escapeHtml(s)}</kbd>`).join(" ")}function d(e){if(!e)return!1;const s=e.tagName;return s==="INPUT"||s==="TEXTAREA"||s==="SELECT"||e.isContentEditable}let t=null;function u(){const e=window.PAGE_SHORTCUTS,s=e&&Array.isArray(e.items)?e.items:[],n=o=>o.map(r=>`
      <div class="shortcuts-row">
        <span class="shortcuts-keys">${l(r)}</span>
        <span class="shortcuts-label">${escapeHtml(r.label)}</span>
      </div>`).join("");t=document.createElement("div"),t.className="shortcuts-overlay",t.innerHTML=`
      <div class="shortcuts-box" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
        <div class="shortcuts-title">Keyboard shortcuts</div>
        <div class="shortcuts-section-label">Everywhere</div>
        ${n(c)}
        ${s.length?`<div class="shortcuts-section-label">${escapeHtml(e.heading||"This page")}</div>${n(s)}`:""}
        <div class="shortcuts-actions">
          <button type="button" class="btn-confirm" data-act="close">Close</button>
        </div>
      </div>
    `,document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("open")),t.querySelector('[data-act="close"]').addEventListener("click",a),t.addEventListener("mousedown",o=>{o.target===t&&a()})}function a(){if(!t)return;t.classList.remove("open");const e=t;t=null,setTimeout(()=>e.remove(),160)}document.addEventListener("keydown",e=>{if(e.key==="Escape"&&t){a();return}if(!(e.key!=="?"||e.ctrlKey||e.metaKey||e.altKey)&&!d(document.activeElement)){if(t){a();return}u()}})})();
