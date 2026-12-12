<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<title>健身记录</title>
<link rel="manifest" href="./manifest.json">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<style>
:root{
  --bg:#f4f6f9; --card:#ffffff; --text:#1c1e21; --sub:#6b7280; --line:#eef0f3;
  --input-bg:#ffffff; --border:#d8dde6; --primary:#2563eb; --primary-soft:#dbeafe;
  --danger:#dc2626; --gray:#6b7280; --warm:#b45309;
}
*{box-sizing:border-box;margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
html,body{height:100%}
body{background:var(--bg);color:var(--text);padding-bottom:76px}
.page{display:none;padding:16px;max-width:480px;margin:0 auto}
.page.active{display:block}
.card{background:var(--card);border-radius:18px;padding:18px;margin-bottom:14px;box-shadow:0 2px 12px #0000000a}
h3{font-size:19px;margin-bottom:14px}
.row{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px}
input,select,button{font-size:16px;padding:12px;border-radius:12px;border:1px solid var(--border);background:var(--input-bg);color:var(--text)}
input,select{flex:1;min-width:96px}
button{background:var(--primary);color:#fff;border:none;cursor:pointer;flex:1;min-width:80px}
button.secondary{background:var(--gray)}
button.danger{background:var(--danger)}
button.ghost{background:transparent;border:1px solid var(--border);color:var(--sub)}
.mini{font-size:13px;padding:7px 10px;min-width:auto;flex:0 0 auto;border-radius:9px;background:var(--gray)}
.mini.danger{background:var(--danger)}
.muted{color:var(--sub);font-size:14px}
.item{padding:13px 4px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:8px}
.item:last-child{border-bottom:none}
.item-main{display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}
.item-sub{font-size:13px;color:var(--sub);word-break:break-all}
.item-actions{display:flex;gap:6px;flex:0 0 auto}
.warm-tag{font-size:12px;color:var(--warm);background:#fef3c7;border-radius:6px;padding:1px 6px;margin-left:6px}

/* ============ 底部 Tab ============ */
.tab-bar{position:fixed;bottom:0;left:50%;transform:translateX(-50%);right:auto;width:100%;max-width:480px;height:64px;background:var(--card);display:flex;border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)}
.tab-item{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:var(--sub);font-size:12px}
.tab-item .tab-ico{font-size:20px}
.tab-item.active{color:var(--primary);font-weight:bold}

/* ============ 主页：开场 ============ */
#splash{position:fixed;inset:0;background:var(--bg);display:flex;align-items:center;justify-content:center;z-index:50;transition:opacity .5s,visibility 0s .5s}
#splash.hide{opacity:0;pointer-events:none;visibility:hidden}
.splash-title{font-size:34px;font-weight:800;letter-spacing:2px;animation:riseIn 1.1s cubic-bezier(.2,.7,.3,1) forwards}
@keyframes riseIn{from{opacity:0;transform:translateY(50px)}to{opacity:1;transform:translateY(0)}}
.fade-in{animation:fadeIn .45s ease forwards}
@keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}

/* 部位 chips 多选 */
.chip-wrap{display:flex;flex-wrap:wrap;gap:10px}
.chip{padding:12px 18px;border-radius:14px;border:1px solid var(--border);background:var(--input-bg);color:var(--text);font-size:16px;flex:0 0 auto;min-width:0}
.chip.on{background:var(--primary);border-color:var(--primary);color:#fff}

/* ============ 滚轮 Picker ============ */
.picker-row{display:flex;gap:14px;margin:10px 0}
.picker-col{flex:1;text-align:center}
.picker-label{font-size:13px;color:var(--sub);margin-bottom:6px}
.picker{position:relative;height:150px;overflow:hidden;border-radius:14px;background:var(--bg)}
.picker-list{list-style:none;height:150px;padding:50px 0;scroll-snap-type:y mandatory;overflow-y:scroll;scrollbar-width:none}
.picker-list::-webkit-scrollbar{display:none}
.picker-list li{height:50px;line-height:50px;text-align:center;font-size:19px;scroll-snap-align:center;color:var(--sub)}
.picker-list li.active{color:var(--text);font-weight:700;font-size:21px}
.picker-mask{position:absolute;inset:0;pointer-events:none;background:linear-gradient(var(--bg),transparent 32%,transparent 68%,var(--bg))}
.picker-line{position:absolute;left:6px;right:6px;top:50%;height:50px;transform:translateY(-50%);border-top:1px solid var(--line);border-bottom:1px solid var(--line);border-radius:10px;pointer-events:none}

/* ============ 日历 ============ */
.cal-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.cal-head button{flex:0 0 auto;width:38px;height:38px;padding:0;border-radius:12px;background:var(--bg);color:var(--text);font-size:18px}
.cal-title{font-size:17px;font-weight:700}
.cal-week{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:12px;color:var(--sub);margin-bottom:6px}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}
.cal-cell{min-height:50px;border-radius:10px;padding:4px 2px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;cursor:pointer}
.cal-cell.other{opacity:.25}
.cal-num{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px}
.cal-cell.today .cal-num{background:var(--primary);color:#fff;font-weight:700}
.cal-cell.sel .cal-num{border:2px solid var(--primary)}
.cal-mark{font-size:9px;color:var(--sub);margin-top:2px;text-align:center;line-height:1.2;max-width:100%}

/* ============ 统计 ============ */
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.stat-box{background:var(--bg);border-radius:14px;padding:14px;text-align:center}
.stat-num{font-size:22px;font-weight:bold;color:var(--primary)}
.stat-label{font-size:12px;color:var(--sub);margin-top:4px}
.bars{display:flex;align-items:flex-end;gap:6px;height:130px;padding:8px 0}
.bar-col{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%}
.bar{width:100%;background:var(--primary);border-radius:4px 4px 0 0;min-height:2px}
.bar-label{font-size:10px;color:var(--sub);margin-top:4px}
.part-bar-row{margin-bottom:10px}
.part-bar-top{display:flex;justify-content:space-between;font-size:13px;color:var(--sub);margin-bottom:4px}
.part-bar-bg{height:10px;background:var(--line);border-radius:6px;overflow:hidden}
.part-bar-fill{height:100%;background:var(--primary);border-radius:6px}
.pr-row{display:flex;justify-content:space-between;font-size:14px;padding:10px 2px;border-bottom:1px solid var(--line)}
.pr-row:last-child{border-bottom:none}
.supplement-row{display:flex;align-items:center;gap:12px;margin:10px 0}
.supplement-tip{margin-top:10px;padding:12px;border-radius:12px;background:var(--primary-soft);color:var(--primary)}
.check-row{display:flex;align-items:center;gap:8px;margin:6px 0 12px;font-size:15px}
.check-row input{flex:0 0 auto;width:22px;height:22px;min-width:auto}
</style>
</head>
<body>

<!-- ============ 页面1：主页（训练录入） ============ -->
<div id="pageHome" class="page active">
  <!-- 部位选择层 -->
  <div id="homePart">
    <div class="card">
      <h3>今天练什么</h3>
      <div class="muted" style="margin-bottom:12px">可多选部位</div>
      <div class="chip-wrap" id="partChips"></div>
      <div class="row" style="margin-top:16px">
        <button onclick="goActionStep()">开始训练</button>
      </div>
    </div>
  </div>

  <!-- 动作录入层 -->
  <div id="homeAction" style="display:none">
    <div class="card">
      <div class="row" style="align-items:center">
        <button class="ghost" style="flex:0 0 auto;min-width:0;padding:10px 14px" onclick="backToPart()">‹ 返回</button>
        <span class="muted" id="selectedPartLabel"></span>
      </div>
      <div class="row">
        <select id="actionName" onchange="onActionChange()"></select>
      </div>
      <div class="row" id="customWrap" style="display:none">
        <input id="customAction" placeholder="输入自定义动作名">
      </div>
      <div class="row">
        <input id="weight" placeholder="重量(kg)" type="number" step="0.5">
      </div>
      <div class="picker-row">
        <div class="picker-col">
          <div class="picker-label">次数</div>
          <div class="picker" id="repPicker"></div>
        </div>
        <div class="picker-col">
          <div class="picker-label">组数</div>
          <div class="picker" id="setPicker"></div>
        </div>
      </div>
      <div class="check-row">
        <input type="checkbox" id="warm">
        <label for="warm">热身组（不计入容量）</label>
      </div>
      <div class="row">
        <input id="note" placeholder="备注（可留空）">
      </div>
      <div class="row">
        <button id="saveBtn" onclick="saveTrain()">保存本组</button>
        <button id="cancelEditBtn" class="secondary" style="display:none" onclick="cancelEdit()">取消编辑</button>
      </div>
    </div>
  </div>
</div>

<!-- ============ 页面2：记录（日历） ============ -->
<div id="pageRecord" class="page">
  <div class="card">
    <div class="cal-head">
      <button onclick="calMove(-1)">‹</button>
      <div class="cal-title" id="calTitle"></div>
      <button onclick="calMove(1)">›</button>
    </div>
    <div class="cal-week">
      <span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span>
    </div>
    <div class="cal-grid" id="calGrid"></div>
  </div>
  <div class="card">
    <h3 id="dayRecordTitle">当天记录</h3>
    <div id="dayRecordList"></div>
  </div>
</div>

<!-- ============ 页面3：补剂 ============ -->
<div id="pageSupp" class="page">
  <div class="card">
    <h3>今日喝水</h3>
    <div class="row">
      <button onclick="addWater(200)">+200ml</button>
      <button onclick="addWater(500)">+500ml</button>
      <input id="waterCustom" placeholder="自定义 ml" type="number">
      <button onclick="addCustomWater()">添加</button>
    </div>
    <div style="margin-top:10px;font-size:18px">今日水量：<span id="waterVal">0</span> ml</div>
    <div class="row" style="margin-top:12px">
      <button class="danger" onclick="clearWater()">清空今日喝水</button>
    </div>
  </div>

  <div class="card">
    <h3>补剂记录（每日一次）</h3>
    <div class="supplement-row">
      <span>蛋白粉：</span>
      <select id="pro">
        <option value="">未记录</option>
        <option value="yes">已喝</option>
        <option value="no">没喝</option>
      </select>
    </div>
    <div class="supplement-row">
      <span>肌酸：</span>
      <select id="creatine">
        <option value="">未记录</option>
        <option value="yes">已喝</option>
        <option value="no">没喝</option>
      </select>
    </div>
    <div class="row" style="margin-top:10px">
      <button onclick="saveSupplement()">保存今日补剂</button>
    </div>
    <div id="supplementTip" class="supplement-tip"></div>
  </div>
</div>

<!-- ============ 页面4：统计 ============ -->
<div id="pageStats" class="page">
  <div class="card">
    <h3>训练统计</h3>
    <div class="row">
      <select id="statRange" onchange="renderStats()">
        <option value="week">本周</option>
        <option value="month">本月</option>
        <option value="all">全部</option>
      </select>
    </div>
    <div class="grid2" style="margin-bottom:12px">
      <div class="stat-box"><div class="stat-num" id="stDays">0</div><div class="stat-label">训练天数</div></div>
      <div class="stat-box"><div class="stat-num" id="stSets">0</div><div class="stat-label">正式组数</div></div>
      <div class="stat-box"><div class="stat-num" id="stVol">0</div><div class="stat-label">总容量(kg)</div></div>
      <div class="stat-box"><div class="stat-num" id="stRecords">0</div><div class="stat-label">记录条数</div></div>
    </div>
    <h3 style="font-size:15px">容量趋势</h3>
    <div class="bars" id="trendBars"></div>
    <h3 style="font-size:15px;margin-top:14px">部位容量分布</h3>
    <div id="partDist"></div>
  </div>

  <div class="card">
    <h3>个人最佳（PR）</h3>
    <div class="muted" style="margin-bottom:8px">优先级：重量 → 次数 → 组数；热身组不计</div>
    <div id="prList"></div>
  </div>
</div>

<!-- ============ 底部 Tab ============ -->
<div class="tab-bar">
  <div class="tab-item active" data-page="pageHome" onclick="switchTab(this)"><span class="tab-ico">🏋️</span><span>主页</span></div>
  <div class="tab-item" data-page="pageRecord" onclick="switchTab(this)"><span class="tab-ico">📅</span><span>记录</span></div>
  <div class="tab-item" data-page="pageSupp" onclick="switchTab(this)"><span class="tab-ico">💧</span><span>补剂</span></div>
  <div class="tab-item" data-page="pageStats" onclick="switchTab(this)"><span class="tab-ico">📊</span><span>统计</span></div>
</div>

<!-- 开场 splash -->
<div id="splash"><div class="splash-title">今天练什么</div></div>

<script>
/* ================= 基础工具 ================= */
function pad(n){ return String(n).padStart(2,"0") }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;") }
function q(s){ return encodeURIComponent(s) }
function dq(s){ return decodeURIComponent(s) }
const DB = {
  get(k, def){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : def }catch(e){ return def } },
  set(k, v){ localStorage.setItem(k, JSON.stringify(v)) }
};
function getTodayStr(){ const d=new Date(); return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}` }
function parseTimeStr(time){
  const datePart = String(time).split(" ")[0];
  const p = datePart.split(/[\/\-]/).map(Number);
  if(p.length !== 3 || p.some(isNaN)) return null;
  let [a,b,c] = p;
  if(c > 31) return {y:c, m:a, d:b};        // 美式 MM/DD/YYYY
  return {y:a, m:b, d:c};                    // YYYY-MM-DD / YYYY/M/D
}
function dateOf(t){ return new Date(t.y, t.m-1, t.d) }
function dateKey(t){ return `${t.y}-${pad(t.m)}-${pad(t.d)}` }
function fmtDate(d){ return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}` }
function parseRowTime(row){
  // 优先用结构化 date 字段，避免 toLocaleString 受时区格式影响
  if(row.date){
    const p = String(row.date).split("-").map(Number);
    if(p.length===3 && !p.some(isNaN)) return {y:p[0], m:p[1], d:p[2]};
  }
  return parseTimeStr(row.time);
}

/* ================= Tab 切换 ================= */
function switchTab(el){
  document.querySelectorAll(".tab-item").forEach(t=>t.classList.remove("active"));
  el.classList.add("active");
  const target = el.dataset.page;
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById(target).classList.add("active");
  if(target === "pageRecord") renderCalendar();
  if(target === "pageStats") renderStats();
  window.scrollTo(0,0);
}

/* ================= 动作库 ================= */
const PARTS = ["胸","肩","背","腿","手臂","腹肌"];
const PART_ACTION_MAP = {
  "胸":["平板卧推","上斜卧推","绳索夹胸","俯卧撑","双杠臂屈伸"],
  "背":["引体向上","高位下拉","杠铃划船","单臂划船"],
  "腿":["深蹲","硬拉","腿举","腿弯举"],
  "肩":["站姿肩推","侧平举","面拉","俯身飞鸟"],
  "手臂":["杠铃弯举","绳索下压","锤式弯举"],
  "腹肌":["平板支撑","卷腹","俄罗斯转体"]
};
// 兼容旧数据：核心 → 腹肌
function legacyPart(p){ return p==="核心" ? "腹肌" : p }
const CUSTOM_OPT = "__custom__";

function getCustomMap(){
  try{
    const m = DB.get("customActions", {});
    if(Array.isArray(m) || typeof m!=="object" || m===null) return {};
    return m;
  }catch(e){ return {} }
}
function saveCustomMap(map){ DB.set("customActions", map) }
function rememberAction(part, name){
  if(!part || !name) return;
  if(PART_ACTION_MAP[part] && PART_ACTION_MAP[part].includes(name)) return;
  const map = getCustomMap();
  if(!map[part]) map[part] = [];
  if(map[part].includes(name)) return;
  map[part].push(name);
  saveCustomMap(map);
}

/* 旧格式迁移：数组 → 按部位分组 */
function migrate(){
  const raw = localStorage.getItem("customActions");
  if(!raw){ saveCustomMap({}); }
  else{
    let parsed;
    try{ parsed = JSON.parse(raw) }catch(e){ saveCustomMap({}); return }
    if(!Array.isArray(parsed)){
      if(typeof parsed!=="object"||parsed===null) saveCustomMap({});
      return;
    }
    const train = DB.get("train", []);
    const map = {};
    parsed.forEach(name=>{
      train.forEach(r=>{
        if(r.name!==name || !r.part) return;
        const p = legacyPart(r.part);
        if(!PART_ACTION_MAP[p]) return;
        if(!map[p]) map[p]=[];
        if(!map[p].includes(name)) map[p].push(name);
      });
    });
    saveCustomMap(map);
  }
  // 旧核心字段归一
  const train = DB.get("train", []);
  train.forEach(r=>{ if(r.part==="核心") r.part="腹肌" });
  DB.set("train", train);
}

/* ================= 主页：部位多选 ================= */
let selectedParts = [];
let editingIndex = null;
let repPicker, setPicker;

function renderPartChips(){
  const wrap = document.getElementById("partChips");
  wrap.innerHTML = "";
  PARTS.forEach(p=>{
    const on = selectedParts.includes(p);
    const btn = document.createElement("button");
    btn.className = "chip"+(on?" on":"");
    btn.textContent = p;
    btn.onclick = ()=>{
      selectedParts = on ? selectedParts.filter(x=>x!==p) : [...selectedParts, p];
      renderPartChips();
    };
    wrap.appendChild(btn);
  });
}

function goActionStep(){
  if(selectedParts.length===0){ alert("先选择至少一个部位"); return; }
  document.getElementById("homePart").style.display = "none";
  document.getElementById("homeAction").style.display = "block";
  document.getElementById("selectedPartLabel").textContent = selectedParts.join(" · ");
  fillActionSelect();
  // 动作层从隐藏变可见后，重新定位滚轮到当前值
  requestAnimationFrame(()=>{
    repPicker.set(repPicker.get());
    setPicker.set(setPicker.get());
  });
}
function backToPart(){
  document.getElementById("homeAction").style.display = "none";
  document.getElementById("homePart").style.display = "block";
}

function fillActionSelect(){
  const sel = document.getElementById("actionName");
  sel.innerHTML = "";
  const seen = new Set();
  selectedParts.forEach(p=>{
    (PART_ACTION_MAP[p]||[]).forEach(n=>{
      if(!seen.has(n)){ seen.add(n); const o=document.createElement("option"); o.value=n; o.textContent=n; sel.appendChild(o); }
    });
    (getCustomMap()[p]||[]).forEach(n=>{
      if(!seen.has(n)){ seen.add(n); const o=document.createElement("option"); o.value=n; o.textContent=n; sel.appendChild(o); }
    });
  });
  const o = document.createElement("option");
  o.value = CUSTOM_OPT; o.textContent = "＋自定义动作";
  sel.appendChild(o);
  document.getElementById("customWrap").style.display = "none";
  document.getElementById("customAction").value = "";
}

function resolvePart(name){
  for(const p of selectedParts){
    if((PART_ACTION_MAP[p]||[]).includes(name)) return p;
  }
  for(const p of selectedParts){
    if((getCustomMap()[p]||[]).includes(name)) return p;
  }
  return selectedParts[0];
}

function onActionChange(){
  const val = document.getElementById("actionName").value;
  const wrap = document.getElementById("customWrap");
  if(val === CUSTOM_OPT){
    wrap.style.display = "flex";
    document.getElementById("customAction").focus();
    return;
  }
  wrap.style.display = "none";
  document.getElementById("customAction").value = "";
  if(val) prefillWeight(val);
}
function prefillWeight(name){
  const arr = DB.get("train", []);
  for(let i=arr.length-1;i>=0;i--){
    if(arr[i].name===name && arr[i].weight){ document.getElementById("weight").value=arr[i].weight; return; }
  }
}

/* ================= 滚轮 Picker ================= */
const ITEM_H = 50;
function initPicker(el, min, max, def, onChange){
  let html = '<ul class="picker-list">';
  for(let i=min;i<=max;i++) html += `<li data-v="${i}">${i}</li>`;
  html += '</ul><div class="picker-line"></div><div class="picker-mask"></div>';
  el.innerHTML = html;
  const list = el.querySelector("ul");
  let current = def;
  function markActive(){
    list.querySelectorAll("li").forEach(li=>{
      li.classList.toggle("active", Number(li.dataset.v)===current);
    });
  }
  function sync(){
    const idx = Math.max(0, Math.min(max-min, Math.round(list.scrollTop/ITEM_H)));
    current = min+idx;
    markActive();
    onChange(current);
  }
  let timer;
  list.addEventListener("scroll", ()=>{
    clearTimeout(timer);
    timer = setTimeout(sync, 120);
  });
  list.scrollTop = (def-min)*ITEM_H;
  markActive();
  return {
    get(){ return current },
    set(v){ current=v; list.scrollTop=(v-min)*ITEM_H; markActive(); }
    // 注：直接定位，不用 smooth，避免隐藏→可见时动画位置错乱
  };
}

/* ================= 训练记录读写 ================= */
function getTrainRaw(){ return DB.get("train", []) }
function saveTrainRaw(arr){ DB.set("train", arr) }
function volumeOf(row){
  if(row.warm) return 0;
  return Number(row.weight||0)*Number(row.rep||0)*Number(row.set||0);
}

function saveTrain(){
  const selVal = document.getElementById("actionName").value;
  const customVal = document.getElementById("customAction").value.trim();
  let name = selVal===CUSTOM_OPT ? customVal : selVal;
  const weight = document.getElementById("weight").value.trim();
  const rep = repPicker.get();
  const set = setPicker.get();
  const warm = document.getElementById("warm").checked;
  const note = document.getElementById("note").value.trim();

  if(selectedParts.length===0){ alert("请先选择部位"); return; }
  if(!name){ alert("请选择动作，或填写自定义动作名"); return; }
  if(!weight){ alert("请填写重量"); return; }

  const part = resolvePart(name);
  const arr = getTrainRaw();
  if(editingIndex!==null){
    const old = arr[editingIndex];
    arr[editingIndex] = { part, name, weight, rep, set, warm, note, date: old?old.date:fmtDate(new Date()), time: old?old.time:new Date().toLocaleString() };
    editingIndex = null;
  }else{
    arr.push({ part, name, weight, rep, set, warm, note, date:fmtDate(new Date()), time:new Date().toLocaleString() });
  }
  saveTrainRaw(arr);
  rememberAction(part, name);

  document.getElementById("note").value = "";
  document.getElementById("warm").checked = false;
  updateSaveBtn();
  fillActionSelect();
  const sel = document.getElementById("actionName");
  if([...sel.options].some(o=>o.value===name)) sel.value = name;
  document.getElementById("weight").value = weight;
  alert("已保存");
}

function updateSaveBtn(){
  const btn = document.getElementById("saveBtn");
  const cancel = document.getElementById("cancelEditBtn");
  if(editingIndex===null){ btn.textContent="保存本组"; cancel.style.display="none"; }
  else{ btn.textContent="保存修改"; cancel.style.display=""; }
}

function cancelEdit(){
  editingIndex = null;
  document.getElementById("weight").value = "";
  document.getElementById("note").value = "";
  document.getElementById("warm").checked = false;
  updateSaveBtn();
}

/* 从记录页跳到主页编辑 */
function editTrain(i){
  const row = getTrainRaw()[i];
  if(!row) return;
  // 定位部位
  selectedParts = row.part ? [row.part] : [];
  if(selectedParts.length===0) selectedParts = ["胸"];
  renderPartChips();
  document.getElementById("homePart").style.display="none";
  document.getElementById("homeAction").style.display="block";
  document.getElementById("selectedPartLabel").textContent = selectedParts.join(" · ");
  fillActionSelect();
  const sel = document.getElementById("actionName");
  if(![...sel.options].some(o=>o.value===row.name)){
    const o=document.createElement("option"); o.value=row.name; o.textContent=row.name; sel.appendChild(o);
  }
  sel.value = row.name;
  document.getElementById("weight").value = row.weight;
  repPicker.set(Number(row.rep)||10);
  setPicker.set(Number(row.set)||3);
  document.getElementById("warm").checked = !!row.warm;
  document.getElementById("note").value = row.note||"";
  editingIndex = i;
  updateSaveBtn();
  switchTab(document.querySelector('[data-page="pageHome"]'));
  window.scrollTo({top:0,behavior:"smooth"});
}

function delTrain(i){
  if(!confirm("删除这条训练？")) return;
  const arr = getTrainRaw();
  arr.splice(i,1);
  saveTrainRaw(arr);
  if(editingIndex===i){ editingIndex=null; updateSaveBtn(); }
  renderCalendar();
}

/* ================= 日历 ================= */
const CAL_MIN = {y:2026, m:1}, CAL_MAX = {y:2028, m:12};
let calYear, calMonth, selectedDate;

function dateRecordMap(){
  const map = {};
  getTrainRaw().forEach((r, idx)=>{
    const t = parseRowTime(r);
    if(!t) return;
    const k = dateKey(t);
    if(!map[k]) map[k] = [];
    map[k].push({row:r, idx});
  });
  return map;
}

function renderCalendar(){
  const today = getTodayStr();
  if(!calYear){ const d=new Date(); calYear=d.getFullYear(); calMonth=d.getMonth()+1; }
  if(!selectedDate) selectedDate = today;

  document.getElementById("calTitle").textContent = `${calYear}年 ${pad(calMonth)}月`;

  const first = new Date(calYear, calMonth-1, 1);
  const startDow = first.getDay(); // 0=周日
  const daysInMonth = new Date(calYear, calMonth, 0).getDate();
  const prevDays = new Date(calYear, calMonth-1, 0).getDate();

  const map = dateRecordMap();
  const grid = document.getElementById("calGrid");
  grid.innerHTML = "";

  const cells = [];
  for(let i=0;i<startDow;i++) cells.push({day:prevDays-startDow+1+i, other:true});
  for(let d=1;d<=daysInMonth;d++) cells.push({day:d, other:false});
  while(cells.length%7!==0) cells.push({day:cells.length-daysInMonth-startDow+1, other:true});

  cells.forEach(c=>{
    let y=calYear, m=calMonth;
    if(c.other){
      if(c.day>15){ m=calMonth-1; if(m<1){m=12;y--} }
      else{ m=calMonth+1; if(m>12){m=1;y++} }
    }
    const key = `${y}-${pad(m)}-${pad(c.day)}`;
    const cell = document.createElement("div");
    cell.className = "cal-cell";
    if(c.other) cell.classList.add("other");
    if(key===today) cell.classList.add("today");
    if(key===selectedDate) cell.classList.add("sel");

    let mark = "";
    if(map[key]){
      const parts = [...new Set(map[key].map(x=>x.row.part).filter(Boolean))];
      if(parts.length) mark = parts.join("·");
    }
    cell.innerHTML = `<div class="cal-num">${c.day}</div>${mark?`<div class="cal-mark">${esc(mark)}</div>`:""}`;
    cell.onclick = ()=>{ selectedDate = key; renderCalendar(); };
    grid.appendChild(cell);
  });

  renderDayRecord();
}

function calMove(dir){
  let m = calMonth + dir, y = calYear;
  if(m<1){m=12;y--}
  if(m>12){m=1;y++}
  if(y<CAL_MIN.y || (y===CAL_MIN.y && m<CAL_MIN.m)) return;
  if(y>CAL_MAX.y || (y===CAL_MAX.y && m>CAL_MAX.m)) return;
  calYear=y; calMonth=m;
  renderCalendar();
}

function renderDayRecord(){
  const map = dateRecordMap();
  const list = map[selectedDate] || [];
  const title = document.getElementById("dayRecordTitle");
  title.textContent = selectedDate + (selectedDate===getTodayStr()?"（今天）":"");
  const box = document.getElementById("dayRecordList");
  if(list.length===0){
    box.innerHTML = '<div class="muted" style="padding:10px">这天没有记录</div>';
    return;
  }
  box.innerHTML = "";
  list.forEach(({row, idx})=>{
    const warmTag = row.warm ? '<span class="warm-tag">热身</span>' : "";
    const noteLine = row.note ? `<span class="item-sub">备注：${esc(row.note)}</span>` : "";
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `<div class="item-main">
        <span>${esc(row.part)}｜${esc(row.name)}｜${row.weight}kg × ${row.rep} × ${row.set}组${warmTag}</span>
        ${noteLine}
      </div>
      <div class="item-actions">
        <button class="mini" onclick="editTrain(${idx})">编辑</button>
        <button class="mini danger" onclick="delTrain(${idx})">删除</button>
      </div>`;
    box.appendChild(div);
  });
}

/* ================= 喝水 ================= */
function loadWater(){
  const all = DB.get("water", {});
  document.getElementById("waterVal").innerText = all[getTodayStr()]||0;
}
function addWater(ml){
  const all = DB.get("water", {});
  const today = getTodayStr();
  all[today] = Number(all[today]||0)+ml;
  DB.set("water", all);
  loadWater();
}
function addCustomWater(){
  const v = Number(document.getElementById("waterCustom").value);
  if(v>0){ addWater(v); document.getElementById("waterCustom").value=""; }
}
function clearWater(){
  if(!confirm("确定清空今日喝水记录？")) return;
  const all = DB.get("water", {});
  delete all[getTodayStr()];
  DB.set("water", all);
  loadWater();
}

/* ================= 补剂 ================= */
function loadSupplement(){
  const rec = DB.get("supplement", {})[getTodayStr()] || {};
  document.getElementById("pro").value = rec.pro||"";
  document.getElementById("creatine").value = rec.creatine||"";
  renderSupplementTip();
}
function saveSupplement(){
  const data = DB.get("supplement", {});
  const pro = document.getElementById("pro").value;
  const cr = document.getElementById("creatine").value;
  if(!pro || !cr){ alert("蛋白粉和肌酸都需要选择【已喝 / 没喝】"); return; }
  data[getTodayStr()] = {pro, creatine:cr};
  DB.set("supplement", data);
  renderSupplementTip();
}
function renderSupplementTip(){
  const rec = DB.get("supplement", {})[getTodayStr()];
  const tip = document.getElementById("supplementTip");
  if(!rec){ tip.innerText = "今日还没有记录补剂"; return; }
  if(rec.pro==="yes" && rec.creatine==="yes"){
    tip.innerText = "✅ 今天补剂达标，全部完成";
  }else if(rec.pro==="no" && rec.creatine==="no"){
    tip.innerText = "⚠️ 今天什么都没吃";
  }else{
    const miss=[];
    if(rec.pro==="no") miss.push("蛋白粉");
    if(rec.creatine==="no") miss.push("肌酸");
    tip.innerText = "⚠️ 今天缺：" + miss.join("、");
  }
}

/* ================= 统计 ================= */
function prBetter(a, b){
  if(Number(a.weight) > Number(b.weight)) return true;
  if(Number(a.weight) === Number(b.weight)){
    if(Number(a.rep) > Number(b.rep)) return true;
    if(Number(a.rep) === Number(b.rep) && Number(a.set) > Number(b.set)) return true;
  }
  return false;
}

function renderStats(){
  const range = document.getElementById("statRange").value;
  const all = getTrainRaw().filter(r=>parseRowTime(r));
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let from;
  if(range==="week"){ const dow=(now.getDay()+6)%7; from=new Date(todayStart); from.setDate(from.getDate()-dow); }
  else if(range==="month"){ from=new Date(now.getFullYear(), now.getMonth(),1); }
  else{ from=new Date(2000,0,1); }

  const list = [];
  all.forEach(r=>{ const t=parseRowTime(r); if(dateOf(t)>=from) list.push({row:r,t}); });

  const daySet = new Set();
  let totalSets=0, totalVol=0;
  list.forEach(({row,t})=>{
    daySet.add(dateKey(t));
    if(!row.warm){ totalSets+=Number(row.set||0); totalVol+=volumeOf(row); }
  });
  document.getElementById("stDays").innerText = daySet.size;
  document.getElementById("stSets").innerText = totalSets;
  document.getElementById("stVol").innerText = Math.round(totalVol);
  document.getElementById("stRecords").innerText = list.length;

  // 趋势
  const buckets=[];
  if(range==="week"){
    const dow=(now.getDay()+6)%7;
    const start=new Date(todayStart); start.setDate(start.getDate()-dow);
    const labels=["一","二","三","四","五","六","日"];
    for(let i=0;i<7;i++){ const d=new Date(start); d.setDate(start.getDate()+i); buckets.push({key:`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`,label:labels[i],vol:0}); }
    list.forEach(({row,t})=>{ const k=dateKey(t); const b=buckets.find(x=>x.key===k); if(b) b.vol+=volumeOf(row); });
  }else if(range==="month"){
    const daysInMonth=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
    const weeks=Math.ceil(daysInMonth/7);
    for(let w=1;w<=weeks;w++) buckets.push({label:"第"+w+"周",vol:0});
    list.forEach(({row,t})=>{ const idx=Math.floor((t.d-1)/7); if(buckets[idx]) buckets[idx].vol+=volumeOf(row); });
  }else{
    const map={};
    list.forEach(({row,t})=>{ const k=`${t.y}-${pad(t.m)}`; map[k]=(map[k]||0)+volumeOf(row); });
    Object.keys(map).sort().slice(-12).forEach(k=>{ const mm=Number(k.split("-")[1]); buckets.push({label:mm+"月",vol:map[k]}); });
  }
  const bars=document.getElementById("trendBars");
  const maxV=Math.max(1,...buckets.map(b=>b.vol));
  bars.innerHTML="";
  if(buckets.length===0){ bars.innerHTML='<div class="muted">该区间没有记录</div>'; }
  else{
    buckets.forEach(b=>{
      const h=b.vol>0?Math.max(4,Math.round(b.vol/maxV*100)):2;
      const col=document.createElement("div");
      col.className="bar-col";
      col.innerHTML=`<div class="bar" style="height:${h}%"></div><div class="bar-label">${b.label}</div>`;
      bars.appendChild(col);
    });
  }

  // 部位分布
  const partMap={};
  list.forEach(({row})=>{ const v=volumeOf(row); if(v<=0) return; partMap[row.part]=(partMap[row.part]||0)+v; });
  const partArr=Object.entries(partMap).sort((a,b)=>b[1]-a[1]);
  const partBox=document.getElementById("partDist");
  if(partArr.length===0){ partBox.innerHTML='<div class="muted">该区间没有容量数据</div>'; }
  else{
    const maxPart=partArr[0][1];
    partBox.innerHTML=partArr.map(([p,v])=>`
      <div class="part-bar-row">
        <div class="part-bar-top"><span>${esc(p)}</span><span>${Math.round(v)} kg</span></div>
        <div class="part-bar-bg"><div class="part-bar-fill" style="width:${Math.round(v/maxPart*100)}%"></div></div>
      </div>`).join("");
  }

  renderPR();
}

function renderPR(){
  const all = getTrainRaw().filter(r=>!r.warm && parseRowTime(r));
  const best={};
  all.forEach(r=>{
    if(!best[r.name] || prBetter(r, best[r.name])){
      best[r.name]={ weight:Number(r.weight||0), rep:Number(r.rep||0), set:Number(r.set||0), part:r.part, date:r.date||"" };
    }
  });
  const arr=Object.entries(best).sort((a,b)=>{
    const A=a[1],B=b[1];
    if(B.weight!==A.weight) return B.weight-A.weight;
    if(B.rep!==A.rep) return B.rep-A.rep;
    return B.set-A.set;
  });
  const box=document.getElementById("prList");
  if(arr.length===0){ box.innerHTML='<div class="muted">还没有数据</div>'; return; }
  box.innerHTML=arr.slice(0,12).map(([name,info])=>{
    const dStr=info.date||"";
    return `<div class="pr-row">
      <span>${esc(name)}<span class="muted" style="font-size:12px"> · ${esc(info.part||"")}</span></span>
      <span><b>${info.weight}kg</b><span class="muted" style="font-size:12px"> × ${info.rep}次 · ${info.set}组 · ${dStr}</span></span>
    </div>`;
  }).join("");
}

/* ================= 初始化 ================= */
migrate();
initRepSet();
renderPartChips();
loadWater();
loadSupplement();
renderCalendar();

function initRepSet(){
  repPicker = initPicker(document.getElementById("repPicker"),1,20,10, ()=>{});
  setPicker = initPicker(document.getElementById("setPicker"),1,6,3, ()=>{});
}

// 开场 splash：标题动画结束后淡出
setTimeout(()=>{
  document.getElementById("splash").classList.add("hide");
}, 1200);

if("serviceWorker" in navigator){ navigator.serviceWorker.register("./sw.js"); }
</script>
</body>
</html>
