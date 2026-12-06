/* <mop-footer> — Mike Online Productions footer-badge
 * Gebruik:
 *   <script src="https://mismi65.github.io/mop-brand/footer/mop-footer.js" defer></script>
 *   <mop-footer></mop-footer>                 (licht, voor lichte achtergrond)
 *   <mop-footer theme="dark"></mop-footer>    (voor donkere achtergrond)
 *   <mop-footer theme="auto"></mop-footer>    (volgt licht/donker van het apparaat en <html data-theme>)
 * Optioneel: label="Gemaakt door"  href="https://..."  size="28" (hoogte logo in px)
 */
(() => {
  if (customElements.get("mop-footer")) return;
  const SVG = { light: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 230 100\" role=\"img\" aria-label=\"Mike Online Productions logo\"> <g id=\"mop-mark\"> <circle cx=\"10\" cy=\"40\" r=\"3\" fill=\"#E53935\"/> <circle cx=\"33\" cy=\"8\" r=\"2.4\" fill=\"#FB8C00\"/> <circle cx=\"70\" cy=\"8\" r=\"2.4\" fill=\"#43A047\"/> <circle cx=\"91\" cy=\"40\" r=\"3\" fill=\"#1E88E5\"/> <path d=\"M0,0 C-10,-9 -11,-25 0,-36 C11,-25 10,-9 0,0 Z\" transform=\"translate(50 54) rotate(-68) scale(1.05)\" fill=\"#E53935\"/> <path d=\"M0,0 C-10,-9 -11,-25 0,-36 C11,-25 10,-9 0,0 Z\" transform=\"translate(50 54) rotate(-34) scale(1.1)\" fill=\"#FB8C00\"/> <path d=\"M0,0 C-10,-9 -11,-25 0,-36 C11,-25 10,-9 0,0 Z\" transform=\"translate(50 54) scale(1.15)\" fill=\"#FDD835\"/> <path d=\"M0,0 C-10,-9 -11,-25 0,-36 C11,-25 10,-9 0,0 Z\" transform=\"translate(50 54) rotate(34) scale(1.1)\" fill=\"#43A047\"/> <path d=\"M0,0 C-10,-9 -11,-25 0,-36 C11,-25 10,-9 0,0 Z\" transform=\"translate(50 54) rotate(68) scale(1.05)\" fill=\"#1E88E5\"/> <rect x=\"43\" y=\"74\" width=\"14\" height=\"16\" fill=\"#1E88E5\"/> <path d=\"M17,100 C19,91 34,87 43,86 L57,86 C66,87 81,91 83,100 Z\" fill=\"#1E88E5\"/> <path d=\"M31,60 C31,46 69,46 69,60 L69,64 C69,76 60,83 50,83 C40,83 31,76 31,64 Z\" fill=\"#2B2730\"/> </g> <path d=\"M112.60546875 66.0H120.556640625V51.580078125C120.556640625 49.0869140625 120.3544921875 43.8310546875 120.2646484375 39.4287109375C121.41015625 44.1455078125 122.7802734375 49.109375 123.56640625 51.580078125L128.3955078125 66.0H135.021484375L139.783203125 51.580078125C140.591796875 49.01953125 142.0068359375 43.8310546875 143.107421875 39.046875C143.017578125 43.5615234375 142.8154296875 49.0419921875 142.8154296875 51.580078125V66.0H150.7890625V32.533203125H138.4130859375L134.212890625 45.560546875C133.5390625 47.8515625 132.505859375 52.658203125 131.7421875 56.65625C130.9560546875 52.658203125 129.9228515625 47.8515625 129.2265625 45.560546875L124.958984375 32.533203125H112.60546875ZM173.18359375 66.44921875C182.1455078125 66.44921875 189.0859375 60.3173828125 189.0859375 49.2890625C189.0859375 38.23828125 182.1455078125 32.083984375 173.18359375 32.083984375C164.1767578125 32.083984375 157.236328125 38.23828125 157.236328125 49.2890625C157.236328125 60.2724609375 164.1767578125 66.44921875 173.18359375 66.44921875ZM173.18359375 59.486328125C168.3095703125 59.486328125 165.3447265625 55.892578125 165.3447265625 49.2890625C165.3447265625 42.6630859375 168.3095703125 39.046875 173.18359375 39.046875C178.03515625 39.046875 181.0 42.640625 181.0 49.2890625C181.0 55.892578125 178.03515625 59.486328125 173.18359375 59.486328125ZM195.5556640625 66.0H203.484375V55.5556640625H209.0322265625C216.7138671875 55.5556640625 221.453125 50.99609375 221.453125 44.1005859375C221.453125 37.25 216.8037109375 32.533203125 209.2568359375 32.533203125H195.5556640625ZM203.484375 49.2890625V38.95703125H207.572265625C211.30078125 38.95703125 213.232421875 40.9560546875 213.232421875 44.1005859375C213.232421875 47.2001953125 211.30078125 49.2890625 207.5947265625 49.2890625Z\" fill=\"#2B2730\"/> </svg>", dark: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 230 100\" role=\"img\" aria-label=\"Mike Online Productions logo\"> <g id=\"mop-mark\"> <circle cx=\"10\" cy=\"40\" r=\"3\" fill=\"#E53935\"/> <circle cx=\"33\" cy=\"8\" r=\"2.4\" fill=\"#FB8C00\"/> <circle cx=\"70\" cy=\"8\" r=\"2.4\" fill=\"#43A047\"/> <circle cx=\"91\" cy=\"40\" r=\"3\" fill=\"#1E88E5\"/> <path d=\"M0,0 C-10,-9 -11,-25 0,-36 C11,-25 10,-9 0,0 Z\" transform=\"translate(50 54) rotate(-68) scale(1.05)\" fill=\"#E53935\"/> <path d=\"M0,0 C-10,-9 -11,-25 0,-36 C11,-25 10,-9 0,0 Z\" transform=\"translate(50 54) rotate(-34) scale(1.1)\" fill=\"#FB8C00\"/> <path d=\"M0,0 C-10,-9 -11,-25 0,-36 C11,-25 10,-9 0,0 Z\" transform=\"translate(50 54) scale(1.15)\" fill=\"#FDD835\"/> <path d=\"M0,0 C-10,-9 -11,-25 0,-36 C11,-25 10,-9 0,0 Z\" transform=\"translate(50 54) rotate(34) scale(1.1)\" fill=\"#43A047\"/> <path d=\"M0,0 C-10,-9 -11,-25 0,-36 C11,-25 10,-9 0,0 Z\" transform=\"translate(50 54) rotate(68) scale(1.05)\" fill=\"#1E88E5\"/> <rect x=\"43\" y=\"74\" width=\"14\" height=\"16\" fill=\"#1E88E5\"/> <path d=\"M17,100 C19,91 34,87 43,86 L57,86 C66,87 81,91 83,100 Z\" fill=\"#1E88E5\"/> <path d=\"M31,60 C31,46 69,46 69,60 L69,64 C69,76 60,83 50,83 C40,83 31,76 31,64 Z\" fill=\"#F2EFF5\"/> </g> <path d=\"M112.60546875 66.0H120.556640625V51.580078125C120.556640625 49.0869140625 120.3544921875 43.8310546875 120.2646484375 39.4287109375C121.41015625 44.1455078125 122.7802734375 49.109375 123.56640625 51.580078125L128.3955078125 66.0H135.021484375L139.783203125 51.580078125C140.591796875 49.01953125 142.0068359375 43.8310546875 143.107421875 39.046875C143.017578125 43.5615234375 142.8154296875 49.0419921875 142.8154296875 51.580078125V66.0H150.7890625V32.533203125H138.4130859375L134.212890625 45.560546875C133.5390625 47.8515625 132.505859375 52.658203125 131.7421875 56.65625C130.9560546875 52.658203125 129.9228515625 47.8515625 129.2265625 45.560546875L124.958984375 32.533203125H112.60546875ZM173.18359375 66.44921875C182.1455078125 66.44921875 189.0859375 60.3173828125 189.0859375 49.2890625C189.0859375 38.23828125 182.1455078125 32.083984375 173.18359375 32.083984375C164.1767578125 32.083984375 157.236328125 38.23828125 157.236328125 49.2890625C157.236328125 60.2724609375 164.1767578125 66.44921875 173.18359375 66.44921875ZM173.18359375 59.486328125C168.3095703125 59.486328125 165.3447265625 55.892578125 165.3447265625 49.2890625C165.3447265625 42.6630859375 168.3095703125 39.046875 173.18359375 39.046875C178.03515625 39.046875 181.0 42.640625 181.0 49.2890625C181.0 55.892578125 178.03515625 59.486328125 173.18359375 59.486328125ZM195.5556640625 66.0H203.484375V55.5556640625H209.0322265625C216.7138671875 55.5556640625 221.453125 50.99609375 221.453125 44.1005859375C221.453125 37.25 216.8037109375 32.533203125 209.2568359375 32.533203125H195.5556640625ZM203.484375 49.2890625V38.95703125H207.572265625C211.30078125 38.95703125 213.232421875 40.9560546875 213.232421875 44.1005859375C213.232421875 47.2001953125 211.30078125 49.2890625 207.5947265625 49.2890625Z\" fill=\"#FFFFFF\"/> </svg>" };
  class MopFooter extends HTMLElement {
    static get observedAttributes() { return ["theme", "label", "href", "size"]; }
    connectedCallback() {
      this.render();
      if (!this._mq && window.matchMedia) {
        this._mq = window.matchMedia("(prefers-color-scheme: dark)");
        this._onMq = () => { if (this.getAttribute("theme") === "auto") this.render(); };
        this._mq.addEventListener ? this._mq.addEventListener("change", this._onMq) : this._mq.addListener(this._onMq);
        this._mo = new MutationObserver(this._onMq);
        this._mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      }
    }
    disconnectedCallback() {
      if (this._mq) { this._mq.removeEventListener ? this._mq.removeEventListener("change", this._onMq) : this._mq.removeListener(this._onMq); this._mq = null; }
      if (this._mo) { this._mo.disconnect(); this._mo = null; }
    }
    isDark() {
      const t = this.getAttribute("theme");
      if (t === "dark") return true;
      if (t !== "auto") return false;
      const dt = document.documentElement.getAttribute("data-theme");
      if (dt === "dark") return true;
      if (dt === "light") return false;
      return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
    attributeChangedCallback() { if (this.isConnected) this.render(); }
    render() {
      const dark = this.isDark();
      const label = this.getAttribute("label") ?? "Een productie van";
      const href = this.getAttribute("href");
      const size = parseInt(this.getAttribute("size") || "28", 10);
      const root = this.shadowRoot || this.attachShadow({ mode: "open" });
      const badge = `<span class="logo" style="height:${size}px">${dark ? SVG.dark : SVG.light}</span>`;
      root.innerHTML = `
        <style>
          :host { display:block; padding:16px 0; text-align:center; }
          .wrap { display:inline-flex; align-items:center; gap:8px; text-decoration:none;
                  font:13px/1 Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
                  color:${dark ? "#C9C4CF" : "#6B6670"}; opacity:.9; }
          a.wrap:hover { opacity:1; }
          .logo { display:inline-block; }
          .logo svg { height:100%; width:auto; display:block; }
        </style>
        ${href ? `<a class="wrap" href="${href}" target="_blank" rel="noopener">` : `<span class="wrap">`}
          ${label ? `<span>${label}</span>` : ""}${badge}
        ${href ? "</a>" : "</span>"}`;
      root.querySelector("svg").setAttribute("aria-label", "Mike Online Productions");
    }
  }
  customElements.define("mop-footer", MopFooter);
})();
