"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?[x.source.section,x.source.page].filter(Boolean).join(" · "):pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
for(const x of all){
 x.en=x.titleEn;
 x.methods=["grading","homework","solution"];
}
let circuitRow=5,visibleCircuit=false;
const checkedCircuit=new Set();
function circuitDigits(i){return i.toString(2).padStart(3,"0")}
function addBits(i){return Array.from(circuitDigits(i)).reduce((s,d)=>s+Number(d),0)}
function product(){
 const bits=circuitDigits(circuitRow),total=addBits(circuitRow);
 for(let j=0;j<3;j++){
   const el=$("in"+j);
   el.querySelector("b").textContent=bits[j];
   toggle(el,bits[j]==="1");
   el.onclick=()=>{circuitRow^=4>>j;visibleCircuit=false;product()};
 }
 const svg=(tag,attrs,text="")=>{
   const el=document.createElementNS("http://www.w3.org/2000/svg",tag);
   for(const [key,value]of Object.entries(attrs))el.setAttribute(key,String(value));
   el.textContent=text;
   $("outputs").appendChild(el);
 };
 const sub="₀₁₂₃₄₅₆₇";
 $("outputs").replaceChildren();
 for(let i=0;i<8;i++){
   const active=i===circuitRow,stroke=active?"var(--accent)":"var(--muted)",y=23+i*22;
   svg("circle",{cx:230,cy:y,r:4,stroke,"stroke-width":1.8,fill:"var(--paper)"});
   svg("path",{d:"M234 "+y+"H268",stroke,"stroke-width":active?4:1.5});
   svg("text",{x:278,y:y+6,fill:stroke,"font-size":18,"font-weight":active?800:500},"Y"+sub[i]+(active?"=0":""));
 }
 msg("ask",t("切换 A、B、C 试算。进位输入是 C，和位 S 与进位 Cₒ 各是多少？","Toggle A, B and carry-in C. What are the sum S and carry-out Cₒ?"));
 msg("sum",visibleCircuit?total%2:"?");
 msg("carry",visibleCircuit?total>>1:"?");
 const result=bits.split("").join(" + ")+" = "+total;
 const low="Y"+sub[circuitRow];
 msg("why",visibleCircuit?result+t("，写成二进制是 "," in decimal, or ")+total.toString(2).padStart(2,"0")+t("。左边是进位，右边是和位。"," in binary. Carry on the left, sum on the right."):
  t("译码器已使能。ABC = "+bits+" 时，只有 "+low+" 输出低电平。","The decoder is enabled. With ABC = "+bits+", only "+low+" goes low."));
 $("reveal").onclick=()=>{visibleCircuit=true;checkedCircuit.add(circuitRow);product()};
 $("table").replaceChildren();
 const rows=["ABC  Co S"];
 for(let i=0;i<8;i++){
   const answer=checkedCircuit.has(i)?addBits(i).toString(2).padStart(2,"0"):"??";
   const digits=circuitDigits(i);
   const b=add($("table"),"button",digits);add(b,"span",answer);
   toggle(b,circuitRow===i);
   b.setAttribute("aria-label",t("试算输入 ","Try inputs ")+digits+" → "+answer);
   b.onclick=()=>{
    circuitRow=i;visibleCircuit=false;product();
    $("in0").focus({preventScroll:true});$("adder").scrollIntoView({block:"center"});
   };
   rows.push(digits+"   "+answer.split("").join(" "));
 }
 msg("countRows",checkedCircuit.size+t(" / 8 行已核对"," / 8 checked"));
 $("copyTable").onclick=()=>take("CircuitDrill 8.16\n"+rows.join("\n")+"\nhttps://yuxuan6426.github.io/CircuitDrill/?q=8.16");
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
