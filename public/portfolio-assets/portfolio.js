(() => {
  const cleanName = (value) => value.normalize("NFKD").toLowerCase()
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const readLines = (value) => value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const number = (value, label, min = 1) => {
    const parsed = Number(value);
    if (!String(value).trim() || !Number.isFinite(parsed) || parsed < min) {
      throw new Error(`Enter a valid ${label}.`);
    }
    return parsed;
  };
  const timeMinutes = (value) => {
    const [hour, minute] = value.split(":").map(Number);
    return hour * 60 + minute;
  };
  const calculations = {
    "net-worth": ({cash,invested,debts}) => "Net worth: " + (number(cash,"cash amount",0)+number(invested,"asset value",0)-number(debts,"debt balance",0)).toLocaleString(undefined,{maximumFractionDigits:2}),
    "savings-goal": ({goal,saved,months}) => {
      const remaining=Math.max(0,number(goal,"goal",0)-number(saved,"savings",0));
      const count=number(months,"number of months");
      if(!Number.isInteger(count)) throw Error("Enter a whole number of months.");
      return (Math.ceil(remaining/count*100)/100).toLocaleString(undefined,{minimumFractionDigits:2})+" per month";
    },
    "tailwind-spacing": ({pixels,root}) => {
      const px=number(pixels,"spacing",0), rem=px/number(root,"root font size",0.01), step=rem*4;
      const suffix=Number.isInteger(step)?String(step):"["+px+"px]";
      return rem.toFixed(4).replace(/\.?0+$/,"")+" rem · "+["p","m","gap"].map(prefix=>prefix+"-"+suffix).join("  ");
    },
    "aspect-ratio": ({ width, height, target }) => {
      const w = number(width, "original width"), h = number(height, "original height");
      const next = number(target, "new width");
      return `${next} × ${Math.max(1, Math.round(next * h / w))} px`;
    },
    "campaign-url": ({ url, source, medium, campaign }) => {
      const destination = new URL(url);
      if (!["http:", "https:"].includes(destination.protocol) || destination.username || destination.password) {
        throw new Error("Enter an HTTP or HTTPS destination without account credentials.");
      }
      for (const [field, value] of Object.entries({ source, medium, campaign })) {
        if (value.trim()) destination.searchParams.set(`utm_${field}`, value.trim());
      }
      return destination.href;
    },
    "page-outline": ({ names }) => readLines(names).map((line, index) =>
      `${String(index).padStart(2, "0")} ${line}`).join("\n"),
    "nap-duration": ({ start, end, overnight }) => {
      const duration = timeMinutes(end) - timeMinutes(start) + (overnight ? 1440 : 0);
      if (!Number.isFinite(duration) || duration < 0 || duration >= 1440) {
        throw new Error("Check the two times and whether the nap ended the next day.");
      }
      return `${Math.floor(duration / 60)} hr ${duration % 60} min`;
    },
    "reaction-name": ({ names }) => [...new Set(readLines(names).map(cleanName).filter(Boolean))]
      .map((name) => `:${name}:`).join("\n"),
    "clip-polygon": ({ names }) => {
      const points = readLines(names).map((line) => {
        const parts = line.split(",");
        if (parts.length !== 2) throw new Error("Use one comma-separated X,Y pair per line.");
        return parts.map((part) => {
          const value = number(part, "coordinate", 0);
          if (value > 100) throw new Error("Coordinates must be within 0 to 100.");
          return `${value}%`;
        }).join(" ");
      });
      if (points.length < 3) throw new Error("Add at least three points.");
      return `clip-path: polygon(${points.join(", ")});`;
    },
    "svg-viewbox": ({ width, height, x, y }) => {
      const left = number(x, "minimum X", -1e9), top = number(y, "minimum Y", -1e9);
      return `viewBox="${left} ${top} ${number(width, "width", 0.001)} ${number(height, "height", 0.001)}"`;
    },
    "file-name": ({ page, mode, width }) =>
      `${cleanName(page) || "page"}-${cleanName(mode) || "capture"}-${number(width, "width")}px.png`,
  };

  function updatePlan(picker) {
    const choices = JSON.parse(picker.dataset.plan);
    const interval = picker.querySelector("[data-price-interval]:checked")?.value;
    const seat = interval === "individual" ? 0 : (picker.querySelector("select")?.selectedIndex ?? 0);
    const result = choices[interval]?.[seat];
    if (!result) return;
    picker.querySelector("[data-price-value]").textContent = result.amount;
    picker.querySelector("[data-price-link]").href = result.url;
    const label = picker.querySelector("[data-price-label]");
    if (label) label.textContent = result.label || label.dataset.default;
  }

  function handlePlanChange(event) {
    const picker = event.target.closest("[data-plan]");
    if (picker) updatePlan(picker);
  }

  // The static pricing markup is interactive while the surrounding app hydrates.
  window.addEventListener("input", handlePlanChange, { capture: true });
  window.addEventListener("change", handlePlanChange, { capture: true });

  document.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-utility]");
    if (!form) return;
    event.preventDefault();
    const output = form.querySelector("output");
    const fields = Object.fromEntries(new FormData(form));
    const copy = form.querySelector("[data-copy]");
    copy.disabled = true;
    try {
      const result = calculations[form.dataset.utility](fields);
      if (!result) throw new Error("Enter at least one usable value.");
      output.textContent = result;
      copy.disabled = false;
      const shape = form.querySelector(".portfolio-shape");
      if (shape) shape.style.clipPath = result.slice("clip-path: ".length, -1);
    } catch (error) {
      output.textContent = error instanceof Error ? error.message : "Check the input values.";
    }
  });

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    const form = button.closest("form");
    const status = form.querySelector("[data-copy-status]");
    try {
      await navigator.clipboard.writeText(form.querySelector("output").textContent);
      status.textContent = "Copied.";
    } catch {
      status.textContent = "Select the result to copy it.";
    }
  });
  window.portfolioEnhancementsReady = true;
})();


(() => {
  if (!("ResizeObserver" in window)) return;
  const styles = new CSSStyleSheet();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, styles];
  let sidebar;
  function size() {
    const required = sidebar ? Math.ceil(sidebar.getBoundingClientRect().height + 96) : 0;
    styles.replaceSync(required ? "@media (min-width:901px) and (min-height:" + required + "px){.portfolio-grid .portfolio-sidebar, [data-guide-sidebar] {position:sticky;top:5rem}}" : "");
  }
  const observer = new ResizeObserver(size);
  function register() {
    const next = document.querySelector("aside.portfolio-sidebar, [data-guide-sidebar]");
    if (next === sidebar) return;
    if (sidebar) observer.unobserve(sidebar);
    sidebar = next;
    if (sidebar) observer.observe(sidebar);
    size();
  }
  new MutationObserver(register).observe(document.body,{childList:true,subtree:true});
  register();
})();

(() => {
  const values = {
    Hexagon: [[25,0],[75,0],[100,50],[75,100],[25,100],[0,50]],
    Triangle: [[50,0],[100,100],[0,100]],
    Diamond: [[50,0],[100,50],[50,100],[0,50]],
    Chevron: [[0,0],[70,0],[100,50],[70,100],[0,100],[30,50]],
    Trapezoid: [[20,0],[80,0],[100,100],[0,100]]
  };
  function parseSVG(text) {
    const doc = new DOMParser().parseFromString(text, "image/svg+xml");
    if (doc.querySelector("parsererror") || doc.documentElement.localName !== "svg") throw Error("Enter valid SVG markup.");
    doc.documentElement.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    return new XMLSerializer().serializeToString(doc.documentElement);
  }
  function encode(form) {
    const svg = parseSVG(form.elements.svg.value);
    const uri = "data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g,"%27");
    form.querySelector("img").src = uri;
    const quote = form.elements.quotes.value === "single" ? "\x27" : '"';
    return form.elements.format.value === "Data URL" ? uri : "background-image: url(" + quote + uri + quote + ");";
  }
  document.addEventListener("submit",e=>{
    const f=e.target;
    if(f.dataset.utility!=="svg-url-encoder") return;
    e.preventDefault(); e.stopImmediatePropagation();
    const out=f.querySelector("output"), copy=f.querySelector("[data-copy]");
    try {out.textContent=encode(f);copy.disabled=false}
    catch(err){out.textContent=err.message;copy.disabled=true;f.querySelector("img").removeAttribute("src")}
  },true);
  const state=new WeakMap();
  function previewEmoji() {
    const form=document.querySelector('form[data-utility="reaction-name"]');
    if (!form || state.has(form) || form.closest("[data-resource-client]")?.dataset.enhance !== "ready") return;
    const record = {};
    state.set(form,record);
    const image = new Image();
    image.onload=() => {
      if (state.get(form) !== record) return;
      record.image=image;
      form.elements.emoji.value="react";
      draw(form,image);
    };
    image.src="/images/reactjs.svg";
  }
  if (document.readyState === "complete") previewEmoji();
  else window.addEventListener("load",previewEmoji,{once:true});
  document.addEventListener("portfolio:enhance", previewEmoji);
  function draw(form,image) {
    const key=form.dataset.utility;
    if(key==="reaction-name"){
      const name=form.elements.emoji.value.trim().replace(/^:|:$/g,"");
      const valid=/^[a-z0-9_-]+$/.test(name);
      const scale=128/Math.max(image.width,image.height)*Number(form.elements.zoom.value)/100;
      const w=image.width*scale,h=image.height*scale;
      for(const canvas of form.querySelectorAll("canvas")){
        const ctx=canvas.getContext("2d");ctx.clearRect(0,0,128,128);ctx.drawImage(image,(128-w)/2,(128-h)/2,w,h);
      }
      form.querySelector("output").textContent=valid ? ":"+name+":" : "Use lowercase letters, digits, hyphens or underscores.";
      form.querySelector("[data-copy]").disabled=!valid;
      form.querySelector("[data-export]").disabled=!valid;
    }else{
      const [w,h]=form.elements.size.value.split("x").map(Number), tile=Number(form.elements.repeat.value);
      const canvas=form.querySelector("canvas");canvas.width=w;canvas.height=h;
      const ctx=canvas.getContext("2d"), cell=document.createElement("canvas");
      cell.width=cell.height=tile;
      const scale=tile/Math.max(image.width,image.height), cw=image.width*scale,ch=image.height*scale;
      cell.getContext("2d").drawImage(image,(tile-cw)/2,(tile-ch)/2,cw,ch);
      ctx.fillStyle=ctx.createPattern(cell,"repeat");ctx.fillRect(0,0,w,h);
      form.querySelector("output").textContent=w+" × "+h+" pixels · "+tile+" px tile";
      form.querySelectorAll("[data-export]").forEach(b=>b.disabled=false);
    }
  }
  document.addEventListener("input",async e=>{
    const el=e.target, form=el.closest("form[data-utility]");if(!form)return;
    const key=form.dataset.utility;
    if(key==="clip-polygon"){if(el.name==="preset")form.elements.names.value=values[el.value].map(p=>p.join(",")).join("\n");form.requestSubmit();return}
    if(key==="svg-url-encoder"){form.requestSubmit();return}
    if(!["pattern-generator","reaction-name"].includes(key))return;
    if(el.type!=="file"){if(state.get(form)?.image)draw(form,state.get(form).image);return}
    const record={};state.set(form,record);
    form.querySelectorAll("[data-export],[data-copy]").forEach(b=>b.disabled=true);
    const file=el.files[0];if(!file)return;
    try{
      const image=new Image();
      const blob=key==="pattern-generator"?new Blob([parseSVG(await file.text())],{type:"image/svg+xml"}):file;
      const uri=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(blob)});
      image.src=uri;await image.decode();if(state.get(form)!==record)return;
      if(key==="reaction-name")form.elements.emoji.value=file.name.replace(/\.[^.]+$/,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||"custom-emoji";
      Object.assign(record,{image,uri});draw(form,image);
    }catch{if(state.get(form)===record)form.querySelector("output").textContent="Choose a readable image file."}
  });
  document.addEventListener("click",async e=>{
    const btn=e.target.closest("[data-export]");if(!btn)return;
    const f=btn.closest("form"), stateForForm=state.get(f);if(!stateForForm?.image)return;
    const canvas=f.querySelector("canvas"), type=btn.dataset.export;
    let blob;
    if(type==="svg"){
      const size=Number(f.elements.repeat.value);
      blob=new Blob(['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+canvas.width+'" height="'+canvas.height+'"><defs><pattern id="tile" width="'+size+'" height="'+size+'" patternUnits="userSpaceOnUse"><image width="'+size+'" height="'+size+'" xlink:href="'+stateForForm.uri+'"/></pattern></defs><rect width="100%" height="100%" fill="url(#tile)"/></svg>'],{type:"image/svg+xml"});
    }else blob=await new Promise(ok=>canvas.toBlob(ok,"image/png"));
    if(!blob)return;
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=type==="emoji"?f.elements.emoji.value+".png":"pattern."+type;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  });
  function initial(){for(const f of document.querySelectorAll('form[data-utility="clip-polygon"],form[data-utility="svg-url-encoder"]')) f.requestSubmit()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initial);else initial();
})();
document.addEventListener("change", event => {
  if (event.target.name === "edition") {
    event.target.closest(".portfolio-pricing").querySelectorAll("[data-edition]").forEach(panel => {
      panel.hidden = panel.dataset.edition !== event.target.value;
    });
  }
});

(() => {
  const sources = {
    Instagram: "https://help.instagram.com/1631821640426723",
    "X (Twitter)": "https://help.x.com/en/managing-your-account/how-to-customize-your-profile",
    LinkedIn: "https://www.linkedin.com/help/linkedin/answer/a568217",
    Pinterest: "https://help.pinterest.com/en/business/article/pinterest-product-specs",
    Facebook: "https://www.facebook.com/business/ads-guide"
  };
  const social = {
    Instagram: [["Square post",1080,1080],["Portrait post",1080,1350],["Story or Reel",1080,1920]],
    "X (Twitter)": [["Landscape post",1600,900],["Profile photo",400,400],["Profile header",1500,500]],
    LinkedIn: [["Landscape post",1200,627],["Square post",1200,1200],["Personal cover",1584,396]],
    Pinterest: [["Standard Pin",1000,1500],["Square Pin",1000,1000],["Vertical video",1080,1920]],
    Facebook: [["Square feed post",1080,1080],["Story",1080,1920],["Landscape post",1200,630]]
  };
  const devices = {
    Phone: [["Compact portrait",360,640],["Tall portrait",390,844],["Wide portrait",430,932],["Landscape",844,390]],
    Tablet: [["Small portrait",768,1024],["Large portrait",1024,1366],["Landscape",1180,820]],
    Desktop: [["Small laptop",1280,800],["Laptop",1440,900],["Large desktop",1920,1080]]
  };
  function element(tag,text) { const el=document.createElement(tag); if(text!==undefined)el.textContent=text; return el; }
  function sizes(root,data) {
    const select=root.querySelector("select"),body=root.querySelector("tbody"),source=root.querySelector("[data-source-link]");
    Object.keys(data).forEach(name=>select.add(new Option(name,name)));
    function refresh(){
      const gcd=(a,b)=>b?gcd(b,a%b):a;
      const rows=data[select.value].map(([label,w,h])=>{
        const row=element("tr"), divisor=gcd(w,h);
        row.append(element("th",label),element("td",w+" × "+h+" px"),element("td",w/divisor+":"+h/divisor));return row;
      });
      body.replaceChildren(...rows);source.replaceChildren();
      if(data===social){const a=element("a",select.value+" image guidance");a.href=sources[select.value];source.append(a);}
    }
    select.addEventListener("change",refresh);refresh();
  }
  function highlight(root,value,language) {
    const code=root.querySelector("pre code"), tokens=language==="SVG" ? /(<\/?[\w:-]+|\/?>|[\w:-]+(?==)|"[^"]*")/g : /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[\w-]+(?=:|\()|\d+(?:\.\d+)?%?)/g;
    const frag=document.createDocumentFragment();
    for(const [index,part] of value.split(tokens).entries()){
      if(index%2){const span=element("span",part);span.className=/^["']/.test(part)?"code-string":"code-token";frag.append(span);}
      else frag.append(part);
    }
    code.replaceChildren(frag);
    root.querySelector("[data-code-label]").textContent=language==="Data URL" ? language : language+" code";
  }
  function download(blob,name) {
    const a=element("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  function svgText(text){
    const doc=new DOMParser().parseFromString(text,"image/svg+xml");
    if(doc.querySelector("parsererror") || doc.documentElement.localName!=="svg")throw Error("Choose a valid SVG.");
    doc.documentElement.setAttribute("xmlns","http://www.w3.org/2000/svg");
    return new XMLSerializer().serializeToString(doc.documentElement);
  }
  function svgURI(text){return "data:image/svg+xml,"+encodeURIComponent(text).replace(/'/g,"%27");}
  function encoder(root){
    function refresh(){
      try{
        const uri=svgURI(svgText(root.querySelector("textarea").value)), format=root.querySelector("[name=format]:checked").value;
        root.querySelector("[name=quotes]").closest("fieldset").hidden = format === "Data URL";
        const quote=root.querySelector("[name=quotes]:checked").value==="double"?'"':"'";
        root.querySelector("img").src=uri;
        highlight(root,format==="Data URL"?uri:"background-image: url("+quote+uri+quote+");",format==="Data URL"?format:"CSS");
        root.querySelector("[data-code-copy]").disabled=false;root.querySelector("[data-tool-status]").textContent="";
      }catch{root.querySelector("img").removeAttribute("src");highlight(root,"","CSS");root.querySelector("[data-code-copy]").disabled=true;root.querySelector("[data-tool-status]").textContent="Enter a valid SVG to generate code.";}
    }root.addEventListener("input",refresh);refresh();
  }
  function polygon(root){
    const options=[...root.querySelectorAll("[data-polygon]")];
    function select(btn){options.forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));const rule="polygon("+btn.dataset.polygon+")";root.querySelector("[data-shape]").style.clipPath=rule;highlight(root,"clip-path: "+rule+";","CSS");}
    options.forEach(b=>b.addEventListener("click",()=>select(b)));select(options[0]);
  }
  function outline(root){
    const list=root.querySelector("[data-pages]"),title=root.querySelector("[name=templateName]"),save=root.querySelector("[data-save]");
    function refresh(){
      const pages=[...list.children].map(row=>({id:row.dataset.id,name:row.querySelector("input").value.trim(),type:row.querySelector("select").value}));
      const valid=title.value.trim()&&pages.length&&pages.every(p=>p.name);
      highlight(root,valid?JSON.stringify([{templateName:title.value.trim(),pages}],null,2):"","JSON");
      save.disabled=root.querySelector("[data-code-copy]").disabled=!valid;
      root.querySelector("[data-tool-status]").textContent=valid?"":"Give the template and each page a name.";
      [...list.children].forEach((row,i)=>{row.querySelector("[data-up]").disabled=i===0;row.querySelector("[data-down]").disabled=i===pages.length-1;});
    }
    function add(name){
      const row=element("div");row.className="page-row";row.dataset.id=crypto.randomUUID();
      const field=element("input");field.value=name;field.maxLength=120;field.setAttribute("aria-label","Page name");
      const type=element("select");type.setAttribute("aria-label","Page type");[["Page","page"],["Divider","divider"],["Nested page","nestedPage"]].forEach(([l,v])=>type.add(new Option(l,v)));
      row.append(field,type);
      for(const [key,text,label] of [["up","↑","Move up"],["down","↓","Move down"],["remove","×","Remove page"]]){
        const b=element("button",text);b.type="button";b.dataset[key]="";b.setAttribute("aria-label",label);b.onclick=()=>{if(key==="remove")row.remove();else if(key==="up"&&row.previousElementSibling)list.insertBefore(row,row.previousElementSibling);else if(key==="down"&&row.nextElementSibling)list.insertBefore(row.nextElementSibling,row);refresh();};row.append(b);
      }list.append(row);refresh();return field;
    }
    ["Cover","Research","Design","Handoff"].forEach(add);
    root.addEventListener("input",refresh);root.querySelector("[data-add]").onclick=()=>add("").focus();
    save.onclick=()=>download(new Blob([root.querySelector("code").textContent],{type:"application/json"}),"PageGeniusPro-templates.json");
  }
  function pattern(root){
    const sample='<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><path d="M48 8Q53 41 88 48Q53 54 48 88Q41 54 8 48Q41 41 48 8Z" fill="#8061d5"/><circle cx="12" cy="12" r="5" fill="#f3a75b"/></svg>';
    const preview=root.querySelector("canvas"),tile=root.querySelector("[name=repeat]"),size=root.querySelector("[name=size]"),status=root.querySelector("[data-tool-status]");
    let image,uri,revision=0;
    function draw(canvas){
      const n=Number(tile.value),cell=element("canvas");cell.width=cell.height=n;
      const scale=n/Math.max(image.naturalWidth,image.naturalHeight),w=scale*image.naturalWidth,h=scale*image.naturalHeight;
      cell.getContext("2d").drawImage(image,(n-w)/2,(n-h)/2,w,h);
      const ctx=canvas.getContext("2d");ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle=ctx.createPattern(cell,"repeat");ctx.fillRect(0,0,canvas.width,canvas.height);
    }
    function refresh(){
      if(!image)return;draw(preview);const [w,h]=size.value.split("x"),n=tile.value;
      root.querySelector("[data-scale]").textContent=n+" px";
      highlight(root,'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">\n  <defs>\n    <pattern id="tile" width="'+n+'" height="'+n+'" patternUnits="userSpaceOnUse">\n      <image width="'+n+'" height="'+n+'" href="'+uri+'"/>\n    </pattern>\n  </defs>\n  <rect width="100%" height="100%" fill="url(#tile)"/>\n</svg>',"SVG");
    }
    async function load(textOrFile){
      const current=++revision;
      try{const source=typeof textOrFile==="string"?textOrFile:await textOrFile.text(),next=svgURI(svgText(source)),img=new Image();img.src=next;await img.decode();if(current!==revision)return;
        image=img;uri=next;root.querySelector("[data-tile-preview]").src=next;status.textContent="";refresh();
      }catch{if(current===revision)status.textContent="That tile could not be opened. Choose a valid SVG file.";}
    }
    root.querySelector("[name=tile]").onchange=e=>{if(e.target.files[0])load(e.target.files[0]);};
    tile.oninput=refresh;size.onchange=refresh;
    root.querySelector("[data-save-svg]").onclick=()=>{if(image)download(new Blob([root.querySelector("code").textContent],{type:"image/svg+xml"}),"pattern.svg");};
    root.querySelector("[data-save-png]").onclick=()=>{if(!image)return;const canvas=element("canvas");[canvas.width,canvas.height]=size.value.split("x").map(Number);draw(canvas);canvas.toBlob(blob=>{if(blob)download(blob,"pattern.png");});};
    load(sample);
  }
  const builders={"social-media-sizes":r=>sizes(r,social),"device-sizes":r=>sizes(r,devices),"page-outline":outline,"clip-polygon":polygon,"pattern-generator":pattern,"svg-url-encoder":encoder};
  function mount(el){
    const boundary = el.closest("[data-resource-client]");
    if (boundary && boundary.dataset.enhance !== "ready") return;
    const init=builders[el.dataset.designTool];if(!init||el.dataset.ready)return;el.dataset.ready="true";init(el);el.removeAttribute("inert");
    const copy=el.querySelector("[data-code-copy]");if(copy)copy.onclick=async()=>{const status=el.querySelector("[data-tool-status]");try{await navigator.clipboard.writeText(el.querySelector("code").textContent);status.textContent="Copied.";}catch{status.textContent="Select the code and copy it manually.";}};
  }
  function scan(node){if(node.matches?.("[data-design-tool]"))mount(node);node.querySelectorAll?.("[data-design-tool]").forEach(mount);}
  document.addEventListener("portfolio:enhance", event => scan(event.detail));
  scan(document);
})();

/* Shared Plus UI newsletter UI. The service owns validation and double opt-in. */
(() => {
  if (window.__plusUiNewsletterInstalled) return;
  window.__plusUiNewsletterInstalled = true;
  const origin = 'https://server.plusuidesign.com';

  function verify(source) {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    const nonce = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
    return new Promise((resolve, reject) => {
      const previous = document.activeElement;
      const dialog = document.createElement('dialog');
      dialog.className = 'pui-verification';
      dialog.setAttribute('aria-label', 'Verify newsletter signup');
      const heading = document.createElement('h2');
      heading.textContent = 'Verify your signup';
      const frame = document.createElement('iframe');
      frame.title = 'Newsletter signup verification';
      frame.src = `${origin}/marketing/challenge?nonce=${nonce}&source=${encodeURIComponent(source)}`;
      const cancel = document.createElement('button');
      cancel.type = 'button';
      cancel.textContent = 'Cancel';
      const cleanup = () => {
        clearTimeout(timer);
        window.removeEventListener('message', receive);
        dialog.close();
        dialog.remove();
        if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
      };
      const stop = () => { cleanup(); reject(new Error('Signup cancelled. You can try again.')); };
      const receive = event => {
        if (event.origin !== origin || event.source !== frame.contentWindow ||
            event.data?.type !== 'plus-ui-verified' || event.data?.nonce !== nonce ||
            typeof event.data?.token !== 'string' || !event.data.token) return;
        cleanup();
        resolve(event.data.token);
      };
      const timer = setTimeout(() => { cleanup(); reject(new Error('Verification timed out. Please try again.')); }, 120000);
      window.addEventListener('message', receive);
      cancel.addEventListener('click', stop);
      dialog.addEventListener('cancel', event => { event.preventDefault(); stop(); });
      dialog.append(heading, frame, cancel);
      document.body.append(dialog);
      dialog.showModal();
      cancel.focus();
    });
  }

  document.addEventListener('submit', async event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.matches('[data-pui-newsletter]')) return;
    event.preventDefault();
    if (!form.reportValidity() || form.dataset.busy === 'true') return;
    const input = form.querySelector('input[type="email"]');
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[role="status"]');
    const email = input.value.trim();
    const source = form.dataset.source;
    const controller = new AbortController();
    let timeout;
    form.dataset.busy = 'true';
    button.disabled = true;
    button.textContent = 'Verifying…';
    status.textContent = '';
    delete status.dataset.error;
    try {
      const challengeToken = await verify(source);
      button.textContent = 'Submitting…';
      timeout = setTimeout(() => controller.abort(), 20000);
      const response = await fetch(`${origin}/marketing/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source, fields: { Email: email }, challengeToken }),
        signal: controller.signal,
      });
      const details = await response.json().catch(() => ({}));
      if (!response.ok || details.success !== true) {
        throw new Error(typeof details.error === 'string' ? details.error : 'Unable to subscribe. Please try again.');
      }
      input.value = '';
      status.textContent = 'Thank you. If confirmation is needed, check your inbox to confirm your subscription.';
    } catch (error) {
      status.dataset.error = 'true';
      status.textContent = error.name === 'AbortError' ? 'The request timed out. Please try again.' : error.message;
    } finally {
      clearTimeout(timeout);
      delete form.dataset.busy;
      button.disabled = false;
      button.textContent = 'Subscribe';
    }
  });
})();
