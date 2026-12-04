const APP_ORIGIN = "https://www.ogmail.tech";
const BOT_RE = /whatsapp|facebookexternalhit|facebot|telegrambot|twitterbot|xbot|discordbot|slackbot|linkedinbot|skypeuripreview|googlebot|bingbot|crawler|spider|preview/i;
const RESERVED = new Set(["api", "media", "go", "privacy", "terms", "favicon.ico", "robots.txt", "health"]);
const encoder = new TextEncoder();
import QRCode from "qrcode";

const APP_HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f5f7f6"><title>LinkMint — useful links, clear insight</title><meta name="description" content="Create branded short links with accurate social previews and transparent analytics."><style>
:root{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#17231f;background:#f5f7f6;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-height:100vh}button,input,textarea,select{font:inherit}button{cursor:pointer}.hidden{display:none!important}.muted{color:#6c7c74}.brand{display:flex;align-items:center;gap:10px;font-size:18px;font-weight:800;color:#183b2d;text-decoration:none}.brand-mark{height:34px;width:34px;border-radius:11px;background:#167a54;color:#fff;display:grid;place-items:center;font-size:18px}.auth-wrap{min-height:100vh;display:grid;grid-template-columns:minmax(320px,1fr) minmax(320px,480px);background:#f5f7f6}.auth-story{padding:52px 8vw;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(140deg,#e5f4eb,#f4f7f5 58%,#e8f0ec)}.story-copy{max-width:560px;margin:auto 0}.eyebrow{font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:#16805a;font-weight:800}.story-copy h1{font-size:clamp(38px,5vw,66px);line-height:1.02;letter-spacing:-.055em;margin:18px 0}.story-copy p{font-size:17px;line-height:1.7;color:#53675d;max-width:500px}.story-note{font-size:12px;color:#62746a}.auth-panel{display:flex;align-items:center;padding:40px clamp(24px,5vw,64px);background:#fff}.auth-box{width:100%;max-width:370px;margin:auto}.auth-box h2{font-size:28px;letter-spacing:-.04em;margin:12px 0 6px}.auth-box>p{font-size:14px;line-height:1.6;color:#687a70}.switcher{display:flex;gap:5px;padding:4px;background:#f1f5f2;border-radius:12px;margin:26px 0 20px}.switcher button{flex:1;border:0;background:transparent;color:#607067;border-radius:9px;padding:10px;font-weight:700}.switcher button.active{background:white;color:#1b3e30;box-shadow:0 1px 4px #173b2a12}.field{display:block;margin:14px 0;font-size:12px;font-weight:700;color:#33473d}.field small{float:right;font-size:11px;color:#87958e;font-weight:500}.field input,.field textarea,.field select{display:block;width:100%;margin-top:7px;border:1px solid #dbe4de;border-radius:10px;background:#fff;padding:11px 12px;outline:none;color:#17231f}.field input:focus,.field textarea:focus{border-color:#4aa27b;box-shadow:0 0 0 3px #37a06a1a}.field textarea{min-height:76px;resize:vertical}.btn{border:0;border-radius:10px;background:#167a54;color:#fff;font-weight:750;padding:11px 15px;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:transform .15s,background .15s}.btn:hover{background:#116744;transform:translateY(-1px)}.btn:disabled{opacity:.55;cursor:wait;transform:none}.btn.secondary{background:#fff;color:#284738;border:1px solid #dce5df}.btn.secondary:hover{background:#f6f9f7}.btn.danger{background:#fff;color:#a7473b;border:1px solid #f0d7d3}.btn.small{padding:7px 9px;font-size:12px;border-radius:8px}.btn.full{width:100%;margin-top:9px}.message{padding:10px 12px;border-radius:10px;font-size:13px;margin:12px 0;line-height:1.45}.message.error{color:#9c3e34;background:#fff0ed}.message.ok{color:#176442;background:#eaf7ef}.auth-footer{font-size:11px;line-height:1.6;color:#819087;margin-top:20px}.app{min-height:100vh;display:grid;grid-template-columns:250px minmax(0,1fr)}.sidebar{background:#fff;border-right:1px solid #e6ece8;padding:24px 16px;display:flex;flex-direction:column;min-height:100vh}.sidebar .brand{padding:0 10px 26px}.workspace{display:flex;gap:10px;align-items:center;padding:11px 10px;border:1px solid #e8eeea;border-radius:12px;margin-bottom:24px}.avatar{width:34px;height:34px;border-radius:11px;background:#e4f3ea;color:#1b7652;font-weight:800;display:grid;place-items:center;flex:none}.workspace-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:700}.workspace-name small{display:block;color:#88978f;font-size:10px;margin-top:3px;font-weight:500}.nav-label{font-size:10px;letter-spacing:.12em;color:#9aa69f;font-weight:800;padding:0 11px 8px}.nav{display:grid;gap:4px}.nav button{border:0;background:transparent;text-align:left;color:#627168;border-radius:10px;padding:10px 11px;font-size:13px;font-weight:650;display:flex;align-items:center;gap:11px}.nav button.active,.nav button:hover{background:#edf6f0;color:#176d4b}.nav .nav-icon{font-size:16px;width:18px;text-align:center}.side-bottom{margin-top:auto}.side-card{background:#f2f8f4;border:1px solid #e1efe5;padding:14px;border-radius:13px;margin:20px 2px}.side-card b{font-size:12px}.side-card p{font-size:11px;color:#667b6f;line-height:1.5;margin:7px 0 0}.user-row{border-top:1px solid #edf0ee;padding:14px 7px 0;display:flex;align-items:center;gap:9px;font-size:12px;font-weight:650;min-width:0}.user-row span.email{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}.user-row button{border:0;background:none;color:#718078;font-size:17px}.main{min-width:0}.topbar{height:66px;background:#fff;border-bottom:1px solid #e8eeea;display:flex;align-items:center;justify-content:space-between;padding:0 clamp(18px,4vw,52px);position:sticky;top:0;z-index:2}.crumb{font-size:12px;color:#88958d}.crumb b{color:#34493e}.topright{display:flex;align-items:center;gap:14px;font-size:11px;color:#698075}.secure{display:flex;align-items:center;gap:6px}.content{max-width:1220px;padding:34px clamp(18px,4vw,52px) 50px;margin:0 auto}.heading-row{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:22px}.heading-row h1{font-size:clamp(26px,3vw,34px);letter-spacing:-.045em;margin:7px 0}.heading-row p{margin:0;color:#6f8076;font-size:13px}.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:22px}.stat{background:#fff;border:1px solid #e6ece8;border-radius:14px;padding:16px}.stat span{font-size:11px;color:#718179}.stat strong{display:block;font-size:25px;letter-spacing:-.04em;margin:10px 0 3px}.stat small{font-size:10px;color:#95a199}.panel{background:#fff;border:1px solid #e4ebe6;border-radius:15px;padding:20px;margin-bottom:18px;box-shadow:0 4px 20px #1c50330a}.panel-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:17px}.panel-head h2{font-size:16px;margin:0;letter-spacing:-.02em}.panel-head p{font-size:11px;color:#829087;margin:5px 0 0}.badge{font-size:9px;font-weight:800;letter-spacing:.08em;padding:6px 8px;border-radius:99px;background:#edf6f0;color:#307654}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.span2{grid-column:1/-1}.form-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px}.check{display:flex;align-items:flex-start;gap:9px;font-size:12px;color:#3f574a}.check input{accent-color:#167a54;margin-top:2px}.check small{display:block;color:#85948c;font-size:10px;margin-top:3px}.file-preview{display:flex;align-items:center;gap:10px;color:#687a70;font-size:11px;margin:3px 0 10px}.file-preview img{width:54px;height:38px;border-radius:7px;object-fit:cover}.result{display:flex;align-items:center;gap:11px;background:#eff8f2;border:1px solid #d9eddf;border-radius:11px;padding:12px;margin-top:15px;flex-wrap:wrap}.result a{color:#176d4b;font-weight:700;font-size:12px;overflow-wrap:anywhere}.result .grow{flex:1}.table-tools{display:flex;gap:8px;align-items:center}.search{border:1px solid #e0e8e3;border-radius:9px;padding:8px 10px;font-size:12px;min-width:160px}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;min-width:660px}th{text-align:left;color:#94a098;font-size:9px;letter-spacing:.09em;padding:10px 9px;border-bottom:1px solid #edf1ee}td{padding:12px 9px;border-bottom:1px solid #f0f3f1;font-size:12px;vertical-align:middle}tr:last-child td{border-bottom:0}.short-link{font-weight:750;color:#176d4b;text-decoration:none}.short-link:hover{text-decoration:underline}.subtext{display:block;font-size:10px;color:#87958d;margin-top:4px;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dest{color:#677a70;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;text-decoration:none}.status{border:0;border-radius:99px;padding:5px 8px;font-size:10px;font-weight:750}.status.on{background:#e8f5ec;color:#28774f}.status.off{background:#f3f4f3;color:#7a837e}.row-actions{display:flex;gap:5px;justify-content:flex-end}.empty{padding:36px 12px;text-align:center;color:#829087;font-size:12px}.empty b{display:block;color:#3d5348;margin-bottom:5px}.bar-list{display:grid;gap:10px}.bar-row{display:grid;grid-template-columns:100px 1fr 55px;gap:9px;align-items:center;font-size:11px;color:#65786e}.bar{height:7px;border-radius:99px;background:#edf3ef;overflow:hidden}.bar i{display:block;height:100%;border-radius:99px;background:#21825b}.analytics-grid{display:grid;grid-template-columns:1.3fr 1fr;gap:14px}.legal{max-width:800px;margin:auto}.legal h1{letter-spacing:-.04em}.legal p{color:#66786f;line-height:1.7;font-size:14px}.toast{position:fixed;right:20px;bottom:20px;background:#172c22;color:white;padding:11px 15px;border-radius:10px;font-size:12px;box-shadow:0 9px 30px #0003;z-index:9;max-width:330px}.mobile-menu{display:none}.footer{font-size:10px;color:#93a098;display:flex;justify-content:space-between;gap:12px;margin-top:28px}.toggle{display:flex;align-items:center;gap:10px}.admin-form textarea{min-height:180px;font-family:ui-monospace,SFMono-Regular,monospace;font-size:12px}.modal{position:fixed;inset:0;background:#0b1b1288;display:grid;place-items:center;z-index:5;padding:20px}.modal-card{width:min(560px,100%);background:white;border-radius:16px;padding:22px;max-height:90vh;overflow:auto}.modal-head{display:flex;justify-content:space-between;align-items:center}.modal-head button{border:0;background:transparent;font-size:22px;color:#75837b}.modal-actions{display:flex;justify-content:flex-end;gap:9px;margin-top:16px}
@media(max-width:920px){.app{grid-template-columns:210px 1fr}.stats{grid-template-columns:repeat(2,1fr)}}@media(max-width:700px){.auth-wrap{grid-template-columns:1fr}.auth-story{min-height:240px;padding:25px 24px 20px}.story-copy{margin:42px 0 22px}.story-copy h1{font-size:40px}.story-copy p{font-size:14px}.story-note{display:none}.app{display:block}.sidebar{min-height:auto;position:sticky;top:0;z-index:3;padding:10px 14px;border-right:0;border-bottom:1px solid #e6ece8;display:block}.sidebar .brand{padding:0}.workspace,.nav-label,.side-bottom{display:none}.nav{display:flex;overflow-x:auto;margin-top:10px}.nav button{white-space:nowrap;padding:8px 10px}.topbar{display:none}.content{padding:24px 14px 35px}.heading-row{align-items:flex-start;flex-direction:column}.form-grid{grid-template-columns:1fr}.span2{grid-column:auto}.panel{padding:15px}.stats{gap:8px}.stat{padding:12px}.stat strong{font-size:20px}.analytics-grid{grid-template-columns:1fr}.footer{flex-direction:column}.search{min-width:120px}.panel-head{align-items:center}}
</style></head><body><div id="root"></div><div id="toast" class="toast hidden"></div><script>
(function(){
var root=document.getElementById('root'),toastNode=document.getElementById('toast'),ownerEmail='';
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function notify(s){toastNode.textContent=s;toastNode.classList.remove('hidden');setTimeout(function(){toastNode.classList.add('hidden')},3200)}
async function api(path,opts){opts=opts||{};opts.credentials='same-origin';opts.headers=Object.assign({'Content-Type':'application/json'},opts.headers||{});var r=await fetch(path,opts);var data={};try{data=await r.json()}catch(e){}if(!r.ok)throw new Error(data.error||('Request failed ('+r.status+')'));return data}
function showAuth(mode,msg){
  root.innerHTML='<div class="auth-wrap"><section class="auth-story"><a class="brand" href="/"><span class="brand-mark">↗</span>linkmint</a><div class="story-copy"><div class="eyebrow">SMART LINKS, CLEAR RESULTS</div><h1>Links that do more.</h1><p>Shorten, share, and understand every destination from one calm workspace. Preview exactly what people and social platforms will see.</p></div><div class="story-note">Transparent redirects · Useful analytics · Your links stay yours</div></section><section class="auth-panel"><div class="auth-box"><div class="eyebrow">YOUR WORKSPACE</div><h2>Sign in</h2><p>Use the credentials provided by the site owner. Only the site owner can create client accounts.</p><div id="authMsg" class="message error '+(msg?'':'hidden')+'">'+esc(msg||'')+'</div><form id="authForm"><label class="field">Username or owner email<input name="email" type="text" required autocomplete="username" maxlength="320" placeholder="client-name or owner@example.com"></label><label class="field">Password<input name="password" type="password" required minlength="6" autocomplete="current-password" placeholder="Your password"></label><button class="btn full" id="submitAuth" type="submit">Sign in</button></form><div class="auth-footer">Need an account? Contact the site owner. If login fails inside an in-app browser, open https://www.ogmail.tech in Chrome or your regular browser.</div></div></section></div>';
  document.getElementById('authForm').onsubmit=async function(e){e.preventDefault();var fd=new FormData(e.currentTarget),btn=document.getElementById('submitAuth');btn.disabled=true;try{await api('/api/login',{method:'POST',body:JSON.stringify({email:fd.get('email'),password:fd.get('password')})});await load()}catch(err){var message=err&&err.name==='TypeError'?'Unable to reach LinkMint from this browser. Check your connection or open the site in Chrome.':err.message;document.getElementById('authMsg').textContent=message;document.getElementById('authMsg').classList.remove('hidden')}finally{btn.disabled=false}};
}
var state={me:null,links:[],page:'Overview',search:'',settings:null,analytics:null,history:null};
function short(code){return location.origin+'/'+encodeURIComponent(code)}
async function load(){try{var r=await api('/api/me');state.me=r.user;await loadLinks();render()}catch(e){state.me=null;showAuth('login')}}
async function loadLinks(){state.links=(await api('/api/links')).links}
function render(){if(!state.me){showAuth('login');return}var total=state.links.reduce(function(n,l){return n+l.clicks},0);var active=state.links.filter(function(l){return l.enabled&&(!l.expiresAt||l.expiresAt>Date.now())&&(l.clickLimit==null||l.clicks<l.clickLimit)}).length;var nav=['Overview','My links','Analytics','Settings'];if(state.me.role==='admin')nav.push('Admin settings');var current=state.page;var displayName=state.me.role==='admin'?'Admin Panel':state.me.email;
root.innerHTML='<div class="app"><aside class="sidebar"><a class="brand" href="/"><span class="brand-mark">↗</span>linkmint</a><div class="workspace"><span class="avatar">'+esc((displayName||'U').slice(0,1).toUpperCase())+'</span><span class="workspace-name">'+esc(displayName)+'<small>'+(state.me.role==='admin'?'Site administrator':'Personal workspace')+'</small></span></div><div class="nav-label">WORKSPACE</div><nav class="nav">'+nav.map(function(n){var icon=n==='Overview'?'◫':n==='My links'?'↗':n==='Analytics'?'▥':'⚙';return '<button data-page="'+esc(n)+'" class="'+(current===n?'active':'')+'"><span class="nav-icon">'+icon+'</span>'+esc(n)+'</button>'}).join('')+'</nav><div class="side-bottom"><div class="side-card"><b>LinkMint insights</b><p>See real continuations, compare link performance, and keep your destinations up to date.</p></div><div class="user-row"><span class="avatar">'+esc((displayName||'U').slice(0,1).toUpperCase())+'</span><span class="email">'+esc(displayName)+'</span><button id="logout" title="Sign out">↪</button></div></div></aside><main class="main"><header class="topbar"><div class="crumb">Workspace&nbsp; / &nbsp;<b>'+esc(current)+'</b></div><div class="topright"><span class="secure">● Secure workspace</span><span>'+esc(displayName)+'</span></div></header><div class="content"><div class="heading-row"><div><div class="eyebrow">LINKMINT WORKSPACE</div><h1>'+esc(current==='Overview'?'Your links, at a glance.':current==='My links'?'Manage your links':current==='Analytics'?'Traffic that tells a story.':current==='Settings'?'Account security':'Site monetization settings')+'</h1><p>'+esc(current==='Overview'?'Create, share, and keep tabs on the links that matter.':current==='My links'?'Update destinations, aliases, and link status.':current==='Analytics'?'A privacy-conscious view of human link continuations.':'Manage the global advertising placement and disclosure.')+'</p></div><button class="btn secondary" id="refresh">↻ Refresh</button></div>'+ (current==='Admin settings'?adminView():current==='Settings'?settingsView():current==='Analytics'?analyticsView():current==='My links'?linksView():overviewView(total,active))+'<footer class="footer"><span>LinkMint · Transparent links, useful insight.</span><span><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · Earnings are unavailable without a real reporting feed.</span></footer></div></main></div>';
root.querySelectorAll('[data-page]').forEach(function(b){b.onclick=function(){state.page=b.dataset.page;render();if(state.page==='Analytics')loadAnalytics()}});
document.getElementById('logout').onclick=async function(){try{await api('/api/logout',{method:'POST',body:'{}'})}catch(e){}state.me=null;showAuth('login')};document.getElementById('refresh').onclick=async function(){await loadLinks();render();notify('Workspace refreshed')};wireActions();
}
function overviewView(total,active){return '<section class="stats"><div class="stat"><span>Recorded visits</span><strong>'+total.toLocaleString()+'</strong><small>Human continuations; recognized preview crawlers excluded</small></div><div class="stat"><span>Active links</span><strong>'+active.toLocaleString()+'</strong><small>Enabled and within expiry/click limits</small></div><div class="stat"><span>Links created</span><strong>'+state.links.length.toLocaleString()+'</strong><small>Across your workspace</small></div><div class="stat"><span>Ad earnings</span><strong style="font-size:18px">Not connected</strong><small>No reporting integration is configured</small></div></section>'+createView()+'<section class="panel"><div class="panel-head"><div><h2>Recent links</h2><p>Continue actions are recorded; crawler requests are not.</p></div><button class="btn secondary small" data-page="My links">All links</button></div>'+linksTable(state.links.slice(0,8))+'</section>'}
function createView(){return '<section class="panel"><div class="panel-head"><div><h2>Make a new short link</h2><p>Set a safe destination and customize its social preview.</p></div><span class="badge">QUICK CREATE</span></div><form id="createForm" class="form-grid" novalidate><label class="field span2">Destination URL <small>Required · HTTP or HTTPS</small><input type="url" name="destination" required maxlength="2048" placeholder="https://example.com/your-long-link"></label><label class="field">Custom alias <small>Optional</small><input name="code" maxlength="32" pattern="[A-Za-z0-9_-]{3,32}" placeholder="your-alias"></label><label class="field">Social title <small>Optional</small><input name="title" maxlength="200" placeholder="A clear, accurate title"></label><label class="field span2">Description <small>Optional · 500 characters</small><textarea name="description" maxlength="500" placeholder="Tell people what they will find at the destination."></textarea></label><label class="field span2">Social preview image <small>JPEG, PNG, or WEBP · max 5 MB</small><input id="imageFile" name="image" type="file" accept="image/jpeg,image/png,image/webp"></label><div id="imagePreview" class="file-preview hidden"></div><label class="field span2">Or paste a direct image URL <small>Public HTTPS image URL ending in .jpg, .png, or .webp</small><input name="imageUrl" type="url" maxlength="2048" placeholder="https://cdn.example.com/preview.webp"></label><label class="field">Expires at <small>Optional</small><input type="datetime-local" name="expiresAt"></label><label class="field">Maximum continuations <small>Optional</small><input type="number" name="clickLimit" min="1" step="1" placeholder="No limit"></label><div class="form-row span2"><label class="check"><input type="checkbox" name="monetize" checked><span><b>Transparent interstitial</b><small>Keep a disclosure and explicit Continue step. Ads only appear if the site admin configured a placement.</small></span></label><button class="btn" type="submit" id="createBtn">＋ Create short link</button></div></form><div id="createResult"></div></section>'}
function linksTable(rows){if(!rows.length)return '<div class="empty"><b>No links yet</b>Create a destination above to make your first short link.</div>';return '<div class="table-wrap"><table><thead><tr><th>SHORT LINK</th><th>DESTINATION</th><th>VISITS</th><th>STATUS</th><th></th></tr></thead><tbody>'+rows.map(function(l){var status=l.enabled&&(!l.expiresAt||l.expiresAt>Date.now())&&(l.clickLimit==null||l.clicks<l.clickLimit);return '<tr><td><a class="short-link" href="/'+encodeURIComponent(l.code)+'" target="_blank" rel="noopener">www.ogmail.tech/'+esc(l.code)+'</a><span class="subtext">'+esc(l.title)+'</span></td><td><span class="dest" title="'+esc(l.destination)+'">'+esc(l.destination)+'</span><span class="subtext">'+(l.monetize?'Monetization enabled':'No ads')+(l.expiresAt?' · expires '+new Date(l.expiresAt).toLocaleDateString():'')+'</span></td><td><b>'+Number(l.clicks).toLocaleString()+'</b></td><td><button class="status '+(status?'on':'off')+'" data-toggle="'+esc(l.id)+'">'+(status?'Active':'Paused')+'</button></td><td><div class="row-actions"><button class="btn secondary small" data-copy="'+esc(l.code)+'" title="Copy link">Copy</button><a class="btn secondary small" href="/api/qr?code='+encodeURIComponent(l.code)+'" target="_blank" rel="noopener" title="Open QR code">QR</a><button class="btn secondary small" data-edit="'+esc(l.id)+'" title="Edit">Edit</button><button class="btn danger small" data-delete="'+esc(l.id)+'" title="Delete">×</button></div></td></tr>'}).join('')+'</tbody></table></div>'}
function linksView(){return '<section class="panel"><div class="panel-head"><div><h2>All your short links</h2><p>Search, copy, edit, pause, and remove destinations.</p></div><div class="table-tools"><input class="search" id="search" type="search" placeholder="Search links" value="'+esc(state.search)+'"><button class="btn secondary small" data-page="Overview">＋ New link</button></div></div><div id="linkRows">'+linksTable(filterLinks())+'</div></section>'}
function filterLinks(){var q=state.search.toLowerCase();return state.links.filter(function(l){return (l.code+' '+l.title+' '+l.destination).toLowerCase().indexOf(q)>=0})}
function analyticsView(){var a=state.analytics;if(!a)return '<section class="panel"><div class="empty">Loading analytics…</div></section>';return '<section class="stats"><div class="stat"><span>All-time continuations</span><strong>'+Number(a.total||0).toLocaleString()+'</strong><small>Recorded after a human Continue action</small></div><div class="stat"><span>Recent 30 days</span><strong>'+Number(a.recent||0).toLocaleString()+'</strong><small>Recorded continuation events</small></div><div class="stat"><span>Top browser</span><strong style="font-size:20px">'+esc((a.browsers||[])[0]?.browser||'—')+'</strong><small>Based on captured user-agent family</small></div><div class="stat"><span>Countries</span><strong style="font-size:18px">Not collected</strong><small>Country-level analytics are disabled</small></div></section><div class="analytics-grid"><section class="panel"><div class="panel-head"><div><h2>Daily visits</h2><p>Last 14 days</p></div></div><div class="bar-list">'+(a.days||[]).map(function(d){var max=Math.max.apply(null,(a.days||[]).map(function(x){return x.count}).concat([1]));return '<div class="bar-row"><span>'+esc(d.day)+'</span><span class="bar"><i style="width:'+Math.round(100*d.count/max)+'%"></i></span><b>'+d.count+'</b></div>'}).join('')+'</div></section><section class="panel"><div class="panel-head"><div><h2>Top links</h2><p>Recorded visits by destination</p></div></div>'+linksTable((a.topLinks||[]).map(function(l){return state.links.find(function(x){return x.id===l.id})||l}))+'</section></div><section class="panel"><div class="panel-head"><div><h2>Device and browser mix</h2><p>Coarse user-agent categories; raw IP addresses are not stored.</p></div></div><div class="analytics-grid"><div>'+breakdown('Devices',a.devices,'device')+'</div><div>'+breakdown('Browsers',a.browsers,'browser')+'</div></div></section>'+historyView()}
function historyView(){var h=state.history;if(!h)return '<section class="panel"><div class="empty">Loading click history…</div></section>';var summary=h.summary||[];return '<section class="panel"><div class="panel-head"><div><h2>Click history</h2><p>Today: '+esc(h.today)+' · Yesterday: '+esc(h.yesterday)+'</p></div><span class="badge">ACCOUNT HISTORY</span></div><div class="stats">'+summary.map(function(x){return '<div class="stat"><span>'+esc(x.code)+'</span><strong>'+Number(x.today||0).toLocaleString()+'</strong><small>Today · yesterday '+Number(x.yesterday||0).toLocaleString()+'</small></div>'}).join('')+'</div><div class="form-row"><label class="field">Day<select id="historyDay"><option value="today" '+(h.selectedDay==='today'?'selected':'')+'>Today</option><option value="yesterday" '+(h.selectedDay==='yesterday'?'selected':'')+'>Yesterday</option></select></label><label class="field">Link<select id="historyLink"><option value="">All links</option>'+summary.map(function(x){return '<option value="'+esc(x.id)+'" '+(String(h.linkId||'')===String(x.id)?'selected':'')+'>'+esc(x.code)+'</option>'}).join('')+'</select></label></div>'+(h.events&&h.events.length?'<div class="table-wrap"><table><thead><tr><th>TIME</th><th>LINK</th><th>DEVICE</th><th>BROWSER</th><th>REFERRER</th></tr></thead><tbody>'+h.events.map(function(e){return '<tr><td>'+esc(new Date(e.createdAt).toLocaleString())+'</td><td>'+esc(e.code)+'</td><td>'+esc(e.device)+'</td><td>'+esc(e.browser)+'</td><td>'+esc(e.referrer||'Direct')+'</td></tr>'}).join('')+'</tbody></table></div>':'<div class="empty"><b>No clicks for this filter</b>Try today, yesterday, or another link.</div>')+'</section>'}
function breakdown(title,rows,key){if(!rows||!rows.length)return '<p class="muted">No visit data yet.</p>';return '<h3 style="font-size:13px">'+title+'</h3><div class="bar-list">'+rows.map(function(r){return '<div class="bar-row"><span>'+esc(r[key])+'</span><span class="bar"><i style="width:'+Math.min(100,r.percent||0)+'%"></i></span><b>'+r.count+'</b></div>'}).join('')+'</div>'}
function settingsView(){return '<section class="panel"><div class="panel-head"><div><h2>Change password</h2><p>Use your current password, then enter the new password twice.</p></div><span class="badge">ACCOUNT SECURITY</span></div><form id="passwordForm" class="form-grid"><label class="field span2">Current password<input name="oldPassword" type="password" required minlength="6" autocomplete="current-password"></label><label class="field">New password<input name="newPassword" type="password" required minlength="6" maxlength="128" autocomplete="new-password"><small>Minimum 6 characters</small></label><label class="field">Confirm new password<input name="confirmPassword" type="password" required minlength="6" maxlength="128" autocomplete="new-password"></label><div class="form-row span2"><span class="muted">Your password is stored as a salted hash.</span><button class="btn" type="submit">Change password</button></div></form><div id="passwordResult"></div></section>'}\nfunction adminView(){return '<section class="panel"><div class="panel-head"><div><h2>Create client account</h2><p>Only the site owner can create accounts. Share the username and password directly with each client.</p></div><span class="badge">OWNER ONLY</span></div><form id="clientForm" class="form-grid"><label class="field">Username<input name="username" required minlength="3" maxlength="64" pattern="[A-Za-z0-9._-]{3,64}" placeholder="client-name"></label><label class="field">Password<input name="password" type="password" required minlength="6" maxlength="128" placeholder="At least 12 characters"></label><div class="form-row span2"><span class="muted">Give clients their credentials privately.</span><button class="btn" type="submit">Create client account</button></div></form><div id="clientResult"></div></section><section class="panel"><div class="panel-head"><div><h2>Client accounts</h2><p>Delete a client to remove the account, its links, analytics, and uploaded preview images.</p></div><span class="badge">ADMIN ONLY</span></div><div id="clientRows"><div class="empty">Loading clients…</div></div></section><section class="panel"><div class="panel-head"><div><h2>Reset reading counts</h2><p>Set all readings for your admin-owned links to 0 without deleting links, destinations, or images.</p></div><span class="badge">OWNER ONLY</span></div><div class="form-row"><span class="muted">This permanently deletes the admin account’s click history. Client histories remain separate.</span><button class="btn danger" id="resetAnalytics" type="button">Reset all counts to 0</button></div><div id="resetAnalyticsResult"></div></section>'}
async function wireActions(){var createForm=document.getElementById('createForm');if(createForm){var fi=document.getElementById('imageFile');fi.onchange=function(){var f=fi.files&&fi.files[0],box=document.getElementById('imagePreview');if(!f){box.classList.add('hidden');return}if(f.size>5*1024*1024||['image/jpeg','image/png','image/webp'].indexOf(f.type)<0){notify('Choose a JPEG, PNG, or WEBP image no larger than 5 MB.');fi.value='';box.classList.add('hidden');return}box.innerHTML='<img alt="preview" src="'+URL.createObjectURL(f)+'"><span>'+esc(f.name)+'</span>';box.classList.remove('hidden')};createForm.onsubmit=async function(e){e.preventDefault();var b=document.getElementById('createBtn'),fd=new FormData(createForm),imageKey=null,imageUrl=String(fd.get('imageUrl')||'').trim();b.disabled=true;try{var destination=String(fd.get('destination')||'').trim();var parsed;try{parsed=new URL(destination)}catch(_){throw new Error('Enter a complete destination URL starting with http:// or https://.')}if(!['http:','https:'].includes(parsed.protocol))throw new Error('Destination must start with http:// or https://.');if(!imageUrl&&fi.files&&fi.files[0]){var uploadFile=fi.files[0];if(uploadFile.size>500*1024){try{var bitmap=await createImageBitmap(uploadFile),maxSide=1200,scale=Math.min(1,maxSide/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);var compressed=await new Promise(function(resolve){canvas.toBlob(resolve,'image/jpeg',.78)});if(compressed&&compressed.size<uploadFile.size)uploadFile=new File([compressed],'preview.jpg',{type:'image/jpeg'});bitmap.close()}catch(_){}}var form=new FormData();form.append('image',uploadFile);var up=await fetch('/api/image',{method:'POST',credentials:'same-origin',body:form});var ud={};try{ud=await up.json()}catch(_){ }if(!up.ok)throw new Error(ud.error||'Image upload failed. Please choose a valid JPEG, PNG, or WEBP image.');imageKey=ud.imageKey}var payload={destination:fd.get('destination'),code:fd.get('code'),title:fd.get('title'),description:fd.get('description'),monetize:fd.get('monetize')==='on',expiresAt:(fd.get('expiresAt')?new Date(fd.get('expiresAt')).toISOString():null),clickLimit:fd.get('clickLimit')||null,imageKey:imageKey,imageUrl:imageUrl||null};var out=await api('/api/links',{method:'POST',body:JSON.stringify(payload)});document.getElementById('createResult').innerHTML='<div class="result"><span>✓</span><div class="grow"><b>Your link is ready</b><br><a href="/'+encodeURIComponent(out.link.code)+'" target="_blank" rel="noopener">'+esc(location.origin+'/'+out.link.code)+'</a></div><button class="btn secondary small" data-copy="'+esc(out.link.code)+'">Copy</button></div>';createForm.reset();await loadLinks();state.page='Overview';render();notify('Short link created')}catch(err){var message=err&&err.message?err.message:'Unable to create the short link. Please try again.';var result=document.getElementById('createResult');if(result)result.innerHTML='<div class="message error">'+esc(message)+'</div>';notify(message)}finally{b.disabled=false}}}
root.querySelectorAll('input[type="password"]').forEach(function(input){var toggle=document.createElement('button');toggle.type='button';toggle.className='btn secondary small';toggle.textContent='👁';toggle.title='Show password';toggle.style.marginTop='6px';toggle.onclick=function(){var shown=input.type==='text';input.type=shown?'password':'text';toggle.textContent=shown?'👁':'🙈';toggle.title=shown?'Show password':'Hide password'};input.parentNode.appendChild(toggle)});var search=document.getElementById('search');if(search)search.oninput=function(){state.search=search.value;document.getElementById('linkRows').innerHTML=linksTable(filterLinks());wireActions()};
root.querySelectorAll('[data-copy]').forEach(function(b){b.onclick=async function(){try{await navigator.clipboard.writeText(short(b.dataset.copy));notify('Short link copied')}catch(e){notify(short(b.dataset.copy))}}});
root.querySelectorAll('[data-toggle]').forEach(function(b){b.onclick=async function(){var l=state.links.find(function(x){return x.id===b.dataset.toggle});try{await api('/api/links/'+encodeURIComponent(l.id),{method:'PATCH',body:JSON.stringify({enabled:!l.enabled})});await loadLinks();render()}catch(e){notify(e.message)}}});
root.querySelectorAll('[data-delete]').forEach(function(b){b.onclick=async function(){if(!confirm('Delete this short link and its analytics? This cannot be undone.'))return;try{await api('/api/links/'+encodeURIComponent(b.dataset.delete),{method:'DELETE',body:'{}'});await loadLinks();render();notify('Link deleted')}catch(e){notify(e.message)}}});
root.querySelectorAll('[data-edit]').forEach(function(b){b.onclick=function(){var l=state.links.find(function(x){return x.id===b.dataset.edit});editModal(l)}});
if(document.getElementById('historyDay')){document.getElementById('historyDay').onchange=function(){loadHistory(this.value,document.getElementById('historyLink').value).then(render).catch(function(e){notify(e.message)})};document.getElementById('historyLink').onchange=function(){loadHistory(document.getElementById('historyDay').value,this.value).then(render).catch(function(e){notify(e.message)})}}var passwordForm=document.getElementById('passwordForm');if(passwordForm){passwordForm.onsubmit=async function(e){e.preventDefault();var f=new FormData(passwordForm),result=document.getElementById('passwordResult');if(f.get('newPassword')!==f.get('confirmPassword')){result.innerHTML='<div class="message error">New password and confirmation do not match.</div>';return}var b=passwordForm.querySelector('button');b.disabled=true;try{await api('/api/account/password',{method:'POST',body:JSON.stringify({oldPassword:f.get('oldPassword'),newPassword:f.get('newPassword'),confirmPassword:f.get('confirmPassword')})});passwordForm.reset();result.innerHTML='<div class="message ok">Password changed successfully.</div>';notify('Password changed successfully')}catch(er){result.innerHTML='<div class="message error">'+esc(er.message)+'</div>';notify(er.message)}finally{b.disabled=false}}}var clientForm=document.getElementById('clientForm');if(clientForm){clientForm.onsubmit=async function(e){e.preventDefault();var f=new FormData(clientForm);try{var r=await api('/api/admin/clients',{method:'POST',body:JSON.stringify({username:f.get('username'),password:f.get('password')})});document.getElementById('clientResult').innerHTML='<div class="result"><b>Account created</b><span class="grow">Username: '+esc(r.username)+'<br>Password: '+esc(f.get('password'))+'<br><small>Save these credentials now; the password cannot be recovered later.</small></span></div>';clientForm.reset();notify('Client account created. Share credentials privately.')}catch(er){notify(er.message)}}}if(state.me.role==='admin'&&document.getElementById('clientRows'))loadClients();var resetAnalytics=document.getElementById('resetAnalytics');if(resetAnalytics){resetAnalytics.onclick=async function(){if(!confirm('Reset all readings and click history for your admin links? Links and images will remain. This cannot be undone.'))return;resetAnalytics.disabled=true;try{var r=await api('/api/admin/analytics/reset',{method:'POST',body:'{}'});var rr=document.getElementById('resetAnalyticsResult');if(rr)rr.innerHTML='<div class="message ok">Reset complete. '+Number(r.eventsDeleted||0).toLocaleString()+' reading records removed and link counts set to 0.</div>';await loadLinks();notify('All admin reading counts reset to 0')}catch(er){notify(er.message)}finally{resetAnalytics.disabled=false}}}
}
function editModal(l){var box=document.createElement('div');box.className='modal';box.innerHTML='<section class="modal-card"><div class="modal-head"><h2 style="margin:0">Edit short link</h2><button type="button" id="closeEdit">×</button></div><form id="editForm"><label class="field">Destination URL<input name="destination" type="url" maxlength="2048" required value="'+esc(l.destination)+'"></label><label class="field">Custom alias<input name="code" maxlength="32" pattern="[A-Za-z0-9_-]{3,32}" required value="'+esc(l.code)+'"></label><label class="field">Social title<input name="title" maxlength="200" value="'+esc(l.title)+'"></label><label class="field">Description<textarea name="description" maxlength="500">'+esc(l.description)+'</textarea></label><label class="field">Expiry date<input name="expiresAt" type="datetime-local" value="'+(l.expiresAt?new Date(l.expiresAt).toISOString().slice(0,16):'')+'"></label><label class="field">Click limit<input name="clickLimit" type="number" min="1" value="'+(l.clickLimit||'')+'"></label><label class="check"><input name="monetize" type="checkbox" '+(l.monetize?'checked':'')+'><span><b>Transparent interstitial</b><small>Show the site ad placement when configured.</small></span></label><div class="modal-actions"><button class="btn secondary" type="button" id="cancelEdit">Cancel</button><button class="btn" type="submit">Save changes</button></div></form></section>';document.body.appendChild(box);function close(){box.remove()}box.querySelector('#closeEdit').onclick=close;box.querySelector('#cancelEdit').onclick=close;box.onclick=function(e){if(e.target===box)close()};box.querySelector('#editForm').onsubmit=async function(e){e.preventDefault();var f=new FormData(e.currentTarget);try{await api('/api/links/'+encodeURIComponent(l.id),{method:'PATCH',body:JSON.stringify({destination:f.get('destination'),code:f.get('code'),title:f.get('title'),description:f.get('description'),expiresAt:f.get('expiresAt')||null,clickLimit:f.get('clickLimit')||null,monetize:f.get('monetize')==='on'})});close();await loadLinks();render();notify('Link updated')}catch(er){notify(er.message)}}}
async function loadClients(){try{var box=document.getElementById('clientRows');if(!box)return;var data=await api('/api/admin/clients');if(!data.clients.length){box.innerHTML='<div class="empty">No client accounts yet.</div>';return}box.innerHTML='<div class="table-wrap"><table><thead><tr><th>USERNAME</th><th>CREATED</th><th>LINKS</th><th>TODAY</th><th>YESTERDAY</th><th>TOTAL RECORDS</th><th></th></tr></thead><tbody>'+data.clients.map(function(c){var detail='<details style="margin-top:9px"><summary>View per-link records and history</summary><div style="padding:10px 0"><div class="stats"><div class="stat"><span>Today</span><strong>'+Number(c.todayRecords||0).toLocaleString()+'</strong></div><div class="stat"><span>Yesterday</span><strong>'+Number(c.yesterdayRecords||0).toLocaleString()+'</strong></div><div class="stat"><span>All time</span><strong>'+Number(c.totalRecords||0).toLocaleString()+'</strong></div></div><div class="table-wrap"><table><thead><tr><th>LINK</th><th>TODAY</th><th>YESTERDAY</th><th>ALL TIME</th></tr></thead><tbody>'+((c.links||[]).map(function(l){return '<tr><td>'+esc(l.code)+'</td><td>'+Number(l.todayRecords||0).toLocaleString()+'</td><td>'+Number(l.yesterdayRecords||0).toLocaleString()+'</td><td>'+Number(l.totalRecords||0).toLocaleString()+'</td></tr>'}).join('')||'<tr><td colspan="4">No links</td></tr>')+'</tbody></table></div><h4>Recent click history (latest 500)</h4><div class="table-wrap"><table><thead><tr><th>TIME</th><th>LINK</th><th>DEVICE</th><th>BROWSER</th><th>REFERRER</th></tr></thead><tbody>'+((c.history||[]).map(function(e){return '<tr><td>'+esc(new Date(e.createdAt).toLocaleString())+'</td><td>'+esc(e.code)+'</td><td>'+esc(e.device)+'</td><td>'+esc(e.browser)+'</td><td>'+esc(e.referrer||'Direct')+'</td></tr>'}).join('')||'<tr><td colspan="5">No records</td></tr>')+'</tbody></table></div></div></details>';return '<tr><td><b>'+esc(c.email)+'</b><span class="subtext">Password hidden for security</span>'+detail+'</td><td>'+new Date(c.createdAt).toLocaleDateString()+'</td><td>'+Number(c.linkCount||0)+'</td><td>'+Number(c.todayRecords||0).toLocaleString()+'</td><td>'+Number(c.yesterdayRecords||0).toLocaleString()+'</td><td>'+Number(c.totalRecords||0).toLocaleString()+'</td><td><button class="btn danger small" data-client-delete="'+esc(c.id)+'">Delete</button></td></tr>'}).join('')+'</tbody></table></div><p class="muted">Dates use UTC. History is capped at the latest 500 records per client.</p>';box.querySelectorAll('[data-client-delete]').forEach(function(btn){btn.onclick=async function(){if(!confirm('Delete this client, all of their links, analytics, and images? This cannot be undone.'))return;try{await api('/api/admin/clients/'+encodeURIComponent(btn.dataset.clientDelete),{method:'DELETE',body:'{}'});await loadClients();notify('Client and all linked data deleted')}catch(e){notify(e.message)}}})}catch(e){notify(e.message)}}
async function loadHistory(day,linkId){var q=new URLSearchParams();if(day)q.set('day',day);if(linkId)q.set('linkId',linkId);state.history=await api('/api/history?'+q.toString())}
async function loadAnalytics(){try{state.analytics=await api('/api/analytics');await loadHistory();render()}catch(e){notify(e.message)}}
if(location.pathname==='/privacy'||location.pathname==='/terms'){root.innerHTML='<div class="content legal"><a class="brand" href="/"><span class="brand-mark">↗</span>linkmint</a><h1>'+(location.pathname==='/privacy'?'Privacy policy':'Terms of use')+'</h1><p>LinkMint stores account email addresses, salted password hashes, link destinations, optional social-preview details and uploaded preview images so the service can operate. Short links and metadata are public to anyone who has the URL. LinkMint records continuation events, timestamp, coarse device/browser family and referrer host. Raw IP addresses are not stored; a daily rotating keyed pseudonym is used for deduplication. Recognized preview crawlers do not count as visits.</p><p>Use only destinations and advertising placements you are authorized to share. LinkMint does not endorse destinations, verify ad-network policy compliance, or report earnings unless a genuine reporting integration is configured. There is no public signup; client accounts are provisioned by the site owner. Do not submit sensitive data in URLs or descriptions.</p><p>For account or data deletion, contact the site owner. These starter terms/privacy notes should be reviewed and adapted by the service owner before commercial use.</p><a class="btn secondary" href="/">Return to LinkMint</a></div>';return}
load();
})();
</script></body></html>`;

function b64url(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function fromB64url(str) {
  const raw = atob(str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4));
  return Uint8Array.from(raw, c => c.charCodeAt(0));
}
function hex(bytes) { return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join(""); }
function unhex(str) { return Uint8Array.from(str.match(/.{2}/g) || [], x => parseInt(x, 16)); }
function equalText(a, b) {
  const aa = encoder.encode(String(a || "")); const bb = encoder.encode(String(b || ""));
  let diff = aa.length ^ bb.length; const n = Math.max(aa.length, bb.length);
  for (let i = 0; i < n; i++) diff |= (aa[i] || 0) ^ (bb[i] || 0);
  return diff === 0;
}
async function hmac(keyText, value) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(keyText), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(value)));
}
async function passHash(password, saltHex) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: unhex(saltHex), iterations: 100000, hash: "SHA-256" }, key, 256);
  return hex(new Uint8Array(bits));
}
async function createSession(user, env) {
  const payload = b64url(encoder.encode(JSON.stringify({ id: user.id, email: user.email, role: user.role, exp: Math.floor(Date.now() / 1000) + 604800 })));
  const signature = b64url(await hmac(env.SESSION_SECRET, payload));
  return payload + "." + signature;
}
async function session(request, env) {
  const cookies = request.headers.get("Cookie") || "";
  const token = cookies.split(";").map(x => x.trim()).find(x => x.startsWith("lm_session="))?.slice(11);
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  try {
    const expected = b64url(await hmac(env.SESSION_SECRET, parts[0]));
    if (!equalText(expected, parts[1])) return null;
    const data = JSON.parse(new TextDecoder().decode(fromB64url(parts[0])));
    if (!data.id || !data.exp || data.exp < Math.floor(Date.now() / 1000)) return null;
    const user = await env.DB.prepare("SELECT id,email,role FROM users WHERE id=? LIMIT 1").bind(data.id).first();
    return user ? { id: user.id, email: user.email, role: user.role } : null;
  } catch (_) { return null; }
}
function cookieHeader(token, clear = false) {
  return "lm_session=" + (clear ? "" : token) + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + (clear ? "0" : "604800");
}
function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers } });
}
function page(html, status = 200, headers = {}) {
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Content-Security-Policy": "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'", ...headers } });
}
function err(message, status = 400) { return json({ error: message }, status); }
async function readJson(request, max = 100000) {
  if (Number(request.headers.get("Content-Length") || 0) > max) throw new Error("Request is too large.");
  try { return await request.json(); } catch (_) { throw new Error("Invalid JSON request."); }
}
function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}
function validDestination(value) {
  if (typeof value !== "string" || value.length > 2048) return null;
  try { const u = new URL(value); if (!["http:", "https:"].includes(u.protocol) || u.username || u.password) return null; return u.toString(); } catch (_) { return null; }
}
function usable(link) {
  return !!link && Number(link.enabled) === 1 && (!link.expires_at || Number(link.expires_at) > Date.now()) && (link.click_limit == null || Number(link.clicks) < Number(link.click_limit));
}
function codeOk(code) { return typeof code === "string" && /^[A-Za-z0-9_-]{3,32}$/.test(code); }
function getCode(request) { const p = new URL(request.url).pathname.split("/").filter(Boolean); return p[0] || ""; }
function deviceOf(ua) { return /mobile|android|iphone|ipad/i.test(ua) ? "mobile" : "desktop"; }
function browserOf(ua) { if (/edg\//i.test(ua)) return "Edge"; if (/firefox\//i.test(ua)) return "Firefox"; if (/chrome\//i.test(ua)) return "Chrome"; if (/safari\//i.test(ua)) return "Safari"; return "Other"; }
function escapeHtml(value) { return String(value || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
function noLink() { return page("<!doctype html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>Link unavailable — LinkMint</title><style>body{font:16px system-ui;background:#f5f7f6;color:#183126;display:grid;place-items:center;min-height:100vh;margin:0}.card{background:white;border:1px solid #e3ebe6;border-radius:18px;padding:32px;max-width:540px;margin:20px}a{color:#167a54}</style></head><body><main class=card><h1>This link is unavailable</h1><p>It may have expired, reached its limit, or been disabled.</p><a href='/'>Go to LinkMint</a></main></body></html>", 404, { "X-Robots-Tag": "noindex" }); }
function validImage(bytes, type) {
  if (type === "image/jpeg") return bytes.length > 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  if (type === "image/png") return bytes.length > 8 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71 && bytes[4] === 13 && bytes[5] === 10 && bytes[6] === 26 && bytes[7] === 10;
  if (type === "image/webp") return bytes.length > 12 && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  return false;
}
async function requireUser(request, env) { const user = await session(request, env); return user; }
async function getLink(env, code) {
  return env.DB.prepare("SELECT l.*,u.email AS owner_email FROM short_links l JOIN users u ON u.id=l.owner_id WHERE l.code=? COLLATE NOCASE LIMIT 1").bind(code).first();
}
async function updateOwnerImage(env, userId, key) {
  if (key == null || key === "") return null;
  if (typeof key === "string" && key.startsWith("url:")) return key;
  if (typeof key !== "string" || !/^[a-f0-9-]{36}$/.test(key)) return false;
  const r = await env.MEDIA.getWithMetadata("img/" + key, "arrayBuffer");
  if (!r || !r.metadata || String(r.metadata.ownerId) !== String(userId)) return false;
  return key;
}
async function apiRoutes(request, env, ctx, url) {
  const path = url.pathname;
  const method = request.method.toUpperCase();
  if (method === "GET" && path === "/api/health") return json({ ok: true, service: "linkmint", database: "cloudflare-d1", storage: "cloudflare-kv" });
  if (method !== "GET" && !sameOrigin(request)) return err("Cross-origin request rejected.", 403);
  if (method === "POST" && path === "/api/signup") return err("Public signup is disabled. Only the site owner can create client accounts.", 403);
  if (method === "POST" && path === "/api/login") {
    let body; try { body = await readJson(request, 20000); } catch (e) { return err(e.message); }
    const email = String(body.email || "").trim().toLowerCase(); const password = String(body.password || "");
    if (email.length > 320 || password.length > 128) return err("Email or password is not valid.", 400);
    const user = await env.DB.prepare("SELECT id,email,role,salt,password_hash FROM users WHERE email=? COLLATE NOCASE LIMIT 1").bind(email).first();
    if (!user || !equalText(await passHash(password, user.salt), user.password_hash)) return err("Email or password is incorrect.", 401);
    const safe = { id: user.id, email: user.email, role: user.role };
    return json({ user: safe }, 200, { "Set-Cookie": cookieHeader(await createSession(safe, env)) });
  }
  if (method === "POST" && path === "/api/logout") return json({ ok: true }, 200, { "Set-Cookie": cookieHeader("", true) });
  if (method === "GET" && path === "/api/qr") {
    const code = url.searchParams.get("code") || "";
    if (!codeOk(code)) return err("Invalid short code.");
    const link = await getLink(env, code);
    if (!link) return err("Link is unavailable.", 404);
    const svg = await QRCode.toString((env.APP_ORIGIN || APP_ORIGIN) + "/" + encodeURIComponent(link.code), { type: "svg", margin: 1, width: 240 });
    return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=3600", "X-Content-Type-Options": "nosniff" } });
  }
  const adMatch = path.match(/^\/api\/ad\/([A-Za-z0-9_-]{3,32})$/);
  if (method === "GET" && adMatch) {
    const link = await getLink(env, adMatch[1]);
    if (!usable(link) || !link.monetize) return new Response(null, { status: 404 });
    const settings = await env.DB.prepare("SELECT enabled,placement_html FROM ad_settings WHERE id=1").first();
    if (!settings?.enabled || !String(settings.placement_html || "").trim()) return new Response(null, { status: 404 });
    const adDocument = "<!doctype html><html><head><meta charset=utf-8><meta name=referrer content=no-referrer><meta name=viewport content=width=device-width,initial-scale=1></head><body style='margin:0;min-height:100vh;display:grid;place-items:center;background:#fff'>" + settings.placement_html + "</body></html>";
    return new Response(adDocument, { headers: { "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "sandbox allow-scripts allow-popups; default-src https: data:; script-src 'unsafe-inline' 'unsafe-eval' https:; style-src 'unsafe-inline' https:; img-src https: data:; frame-src https:; connect-src https:", "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" } });
  }
  const user = await requireUser(request, env);
  if (method === "GET" && path === "/api/me") return user ? json({ user }) : err("Please sign in.", 401);
  if (!user) return err("Please sign in.", 401);
  if (method === "POST" && path === "/api/account/password") {
    let b; try { b = await readJson(request, 20000); } catch (e) { return err(e.message); }
    const oldPassword = String(b.oldPassword || ""); const newPassword = String(b.newPassword || ""); const confirmPassword = String(b.confirmPassword || "");
    if (oldPassword.length < 6 || oldPassword.length > 128) return err("Current password is not valid.");
    if (newPassword.length < 6 || newPassword.length > 128) return err("Use a new password between 6 and 128 characters.");
    if (newPassword !== confirmPassword) return err("New password and confirmation do not match.");
    const current = await env.DB.prepare("SELECT salt,password_hash FROM users WHERE id=? LIMIT 1").bind(user.id).first();
    if (!current || !equalText(await passHash(oldPassword, current.salt), current.password_hash)) return err("Current password is incorrect.", 401);
    const salt = hex(crypto.getRandomValues(new Uint8Array(16))); const hash = await passHash(newPassword, salt);
    await env.DB.prepare("UPDATE users SET salt=?,password_hash=? WHERE id=?").bind(salt, hash, user.id).run();
    return json({ ok: true });
  }
  if (method === "GET" && path === "/api/admin/clients") {
    if (user.role !== "admin") return err("Administrator access is required.", 403);
    const r = await env.DB.prepare("SELECT u.id,u.email,u.created_at AS createdAt,COUNT(l.id) AS linkCount FROM users u LEFT JOIN short_links l ON l.owner_id=u.id WHERE u.role='user' GROUP BY u.id ORDER BY u.created_at DESC").all();
    const today = new Date().toISOString().slice(0, 10); const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const clients = await Promise.all((r.results || []).map(async client => {
      const [links, history] = await Promise.all([
        env.DB.prepare("SELECT l.id,l.code,l.title,l.clicks AS totalRecords,COALESCE(SUM(CASE WHEN strftime('%Y-%m-%d',e.created_at/1000,'unixepoch')=? THEN 1 ELSE 0 END),0) AS todayRecords,COALESCE(SUM(CASE WHEN strftime('%Y-%m-%d',e.created_at/1000,'unixepoch')=? THEN 1 ELSE 0 END),0) AS yesterdayRecords FROM short_links l LEFT JOIN click_events e ON e.link_id=l.id WHERE l.owner_id=? GROUP BY l.id ORDER BY l.created_at DESC").bind(today, yesterday, client.id).all(),
        env.DB.prepare("SELECT e.created_at AS createdAt,l.code,e.device,e.browser,e.referrer FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=? ORDER BY e.created_at DESC LIMIT 500").bind(client.id).all()
      ]);
      const linkRows = links.results || [];
      return { ...client, totalRecords: linkRows.reduce((n, link) => n + Number(link.totalRecords || 0), 0), todayRecords: linkRows.reduce((n, link) => n + Number(link.todayRecords || 0), 0), yesterdayRecords: linkRows.reduce((n, link) => n + Number(link.yesterdayRecords || 0), 0), links: linkRows, history: history.results || [] };
    }));
    return json({ today, yesterday, clients });
  }
  const clientMatch = path.match(/^\/api\/admin\/clients\/(\d+)$/);
  if (clientMatch && method === "DELETE") {
    if (user.role !== "admin") return err("Administrator access is required.", 403);
    const clientId = Number(clientMatch[1]);
    const client = await env.DB.prepare("SELECT id,email FROM users WHERE id=? AND role='user'").bind(clientId).first();
    if (!client) return err("Client not found.", 404);
    const images = await env.DB.prepare("SELECT image_key FROM short_links WHERE owner_id=? AND image_key IS NOT NULL").bind(clientId).all();
    await env.DB.prepare("DELETE FROM users WHERE id=? AND role='user'").bind(clientId).run();
    for (const row of images.results || []) if (row.image_key && !String(row.image_key).startsWith("url:")) ctx.waitUntil(env.MEDIA.delete("img/" + row.image_key));
    return json({ ok: true, email: client.email });
  }
  if (method === "POST" && path === "/api/admin/clients") {
    if (user.role !== "admin") return err("Administrator access is required.", 403);
    let b; try { b = await readJson(request, 20000); } catch (e) { return err(e.message); }
    const username = String(b.username || "").trim().toLowerCase(); const password = String(b.password || "");
    if (!/^[a-z0-9._-]{3,64}$/.test(username)) return err("Username must be 3–64 letters, numbers, dots, hyphens, or underscores.");
    if (password.length < 6 || password.length > 128) return err("Use a password between 6 and 128 characters.");
    const salt = hex(crypto.getRandomValues(new Uint8Array(16))); const hash = await passHash(password, salt);
    try { await env.DB.prepare("INSERT INTO users(email,salt,password_hash,role,created_at) VALUES(?,?,?,'user',?)").bind(username, salt, hash, Date.now()).run(); }
    catch (_) { return err("That username is already in use.", 409); }
    return json({ ok: true, username });
  }
  if (method === "GET" && path === "/api/links") {
    const r = await env.DB.prepare("SELECT id,code,destination,title,description,image_key,enabled,monetize,expires_at AS expiresAt,click_limit AS clickLimit,clicks,created_at AS createdAt FROM short_links WHERE owner_id=? ORDER BY created_at DESC LIMIT 500").bind(user.id).all();
    return json({ links: (r.results || []).map(l => ({ ...l, enabled: !!l.enabled, monetize: !!l.monetize, imageUrl: l.image_key ? (l.image_key.startsWith("url:") ? l.image_key.slice(4) : "/media/" + l.image_key) : null })) });
  }
  if (method === "POST" && path === "/api/image") {
    let form; try { form = await request.formData(); } catch (_) { return err("Choose an image file."); }
    const file = form.get("image");
    if (!file || typeof file.arrayBuffer !== "function") return err("Choose an image file.");
    if (file.size > 5 * 1024 * 1024) return err("Image must be no larger than 5 MB.");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return err("Only JPEG, PNG, and WEBP images are accepted.");
    const bytes = new Uint8Array(await file.arrayBuffer()); if (!validImage(bytes, file.type)) return err("Image contents do not match the declared file type.");
    const key = crypto.randomUUID();
    try {
      await env.MEDIA.put("img/" + key, bytes, { metadata: { ownerId: String(user.id), contentType: file.type } });
    } catch (storageError) {
      console.error("image storage failed", storageError);
      const detail = String(storageError?.message || storageError || "").toLowerCase();
      if (detail.includes("free usage limit") || detail.includes("429") || detail.includes("quota")) {
        return err("Image uploads are temporarily unavailable because today's media-storage quota has been reached. Please try again after the daily quota resets.", 429);
      }
      return err("Image upload failed. Please try again.", 503);
    }
    return json({ imageKey: key, imageUrl: "/media/" + key }, 201);
  }
  if (method === "POST" && path === "/api/links") {
    let b; try { b = await readJson(request, 30000); } catch (e) { return err(e.message); }
    const destination = validDestination(b.destination); if (!destination) return err("Use a valid HTTP or HTTPS destination URL without embedded credentials.");
    let code = String(b.code || "").trim(); if (!code) code = Array.from(crypto.getRandomValues(new Uint8Array(7)), x => "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"[x % 62]).join("");
    if (!codeOk(code)) return err("Alias must use 3–32 letters, numbers, hyphens, or underscores.");
    const title = String(b.title || new URL(destination).hostname).trim().slice(0, 200) || new URL(destination).hostname;
    const description = String(b.description || "").trim().slice(0, 500);
    const expiresAt = b.expiresAt ? new Date(b.expiresAt).getTime() : null;
    if (b.expiresAt && (!Number.isFinite(expiresAt) || expiresAt <= Date.now())) return err("Expiry must be a future date and time.");
    const clickLimit = b.clickLimit == null || b.clickLimit === "" ? null : Number(b.clickLimit);
    if (clickLimit != null && (!Number.isInteger(clickLimit) || clickLimit < 1 || clickLimit > 1000000000)) return err("Click limit must be a positive whole number.");
    let imageKey = null;
    if (b.imageUrl) {
      let external; try { external = new URL(String(b.imageUrl).trim()); } catch (_) { return err("Image URL must be a valid public HTTP or HTTPS URL."); }
      if (!['http:', 'https:'].includes(external.protocol) || external.username || external.password) return err("Image URL must be a public HTTP or HTTPS URL without login credentials.");
      if (external.toString().length > 2048 || !/\.(?:jpe?g|png|webp|gif)$/i.test(external.pathname)) return err("Image URL must end in .jpg, .jpeg, .png, .webp, or .gif.");
      imageKey = "url:" + external.toString();
    } else {
      imageKey = await updateOwnerImage(env, user.id, b.imageKey);
      if (imageKey === false) return err("Preview image does not belong to this account.", 403);
    }
    const id = crypto.randomUUID(), now = Date.now();
    try {
      await env.DB.prepare("INSERT INTO short_links(id,owner_id,code,destination,title,description,image_key,enabled,monetize,expires_at,click_limit,clicks,created_at,updated_at) VALUES(?,?,?,?,?,?,?,1,?,?,?,?,?,?)").bind(id, user.id, code, destination, title, description, imageKey, b.monetize === false ? 0 : 1, expiresAt, clickLimit, 0, now, now).run();
    } catch (_) { return err("That short alias is already in use. Choose another one.", 409); }
    const link = await env.DB.prepare("SELECT id,code,destination,title,description,image_key,enabled,monetize,expires_at AS expiresAt,click_limit AS clickLimit,clicks,created_at AS createdAt FROM short_links WHERE id=?").bind(id).first();
    return json({ link: { ...link, enabled: !!link.enabled, monetize: !!link.monetize, imageUrl: link.image_key ? "/media/" + link.image_key : null } }, 201);
  }
  const linkMatch = path.match(/^\/api\/links\/([a-f0-9-]{36})$/i);
  if (linkMatch && method === "PATCH") {
    let b; try { b = await readJson(request, 30000); } catch (e) { return err(e.message); }
    const link = await env.DB.prepare("SELECT * FROM short_links WHERE id=? AND owner_id=?").bind(linkMatch[1], user.id).first(); if (!link) return err("Link not found.", 404);
    const fields = []; const values = [];
    if (b.destination !== undefined) { const d = validDestination(b.destination); if (!d) return err("Use a valid HTTP or HTTPS destination URL without embedded credentials."); fields.push("destination=?"); values.push(d); }
    if (b.code !== undefined) { const c = String(b.code).trim(); if (!codeOk(c)) return err("Alias must use 3–32 letters, numbers, hyphens, or underscores."); fields.push("code=?"); values.push(c); }
    if (b.title !== undefined) fields.push("title=?"), values.push(String(b.title).trim().slice(0, 200) || "Link");
    if (b.description !== undefined) fields.push("description=?"), values.push(String(b.description).trim().slice(0, 500));
    if (b.enabled !== undefined) fields.push("enabled=?"), values.push(b.enabled ? 1 : 0);
    if (b.monetize !== undefined) fields.push("monetize=?"), values.push(b.monetize ? 1 : 0);
    if (b.expiresAt !== undefined) { const x = b.expiresAt ? new Date(b.expiresAt).getTime() : null; if (b.expiresAt && (!Number.isFinite(x) || x <= Date.now())) return err("Expiry must be a future date and time."); fields.push("expires_at=?"); values.push(x); }
    if (b.clickLimit !== undefined) { const n = b.clickLimit == null || b.clickLimit === "" ? null : Number(b.clickLimit); if (n != null && (!Number.isInteger(n) || n < 1 || n > 1000000000)) return err("Click limit must be a positive whole number."); fields.push("click_limit=?"); values.push(n); }
    if (b.imageKey !== undefined) { let imageKey = null;
    if (b.imageUrl) {
      let external; try { external = new URL(String(b.imageUrl).trim()); } catch (_) { return err("Image URL must be a valid public HTTP or HTTPS URL."); }
      if (!['http:', 'https:'].includes(external.protocol) || external.username || external.password) return err("Image URL must be a public HTTP or HTTPS URL without login credentials.");
      if (external.toString().length > 2048 || !/\.(?:jpe?g|png|webp|gif)$/i.test(external.pathname)) return err("Image URL must end in .jpg, .jpeg, .png, .webp, or .gif.");
      imageKey = "url:" + external.toString();
    } else {
      imageKey = await updateOwnerImage(env, user.id, b.imageKey);
      if (imageKey === false) return err("Preview image does not belong to this account.", 403);
    } fields.push("image_key=?"); values.push(imageKey); }
    if (!fields.length) return err("No changes supplied."); fields.push("updated_at=?"); values.push(Date.now()); values.push(link.id, user.id);
    try { await env.DB.prepare("UPDATE short_links SET " + fields.join(",") + " WHERE id=? AND owner_id=?").bind(...values).run(); }
    catch (_) { return err("That alias is already in use.", 409); }
    return json({ ok: true });
  }
  if (linkMatch && method === "DELETE") {
    const existing = await env.DB.prepare("SELECT image_key FROM short_links WHERE id=? AND owner_id=?").bind(linkMatch[1], user.id).first();
    if (!existing) return err("Link not found.", 404);
    await env.DB.prepare("DELETE FROM short_links WHERE id=? AND owner_id=?").bind(linkMatch[1], user.id).run();
    if (existing.image_key && !String(existing.image_key).startsWith("url:")) ctx.waitUntil(env.MEDIA.delete("img/" + existing.image_key));
    return json({ ok: true });
  }
  if (method === "GET" && path === "/api/history") {
    const rawDay = url.searchParams.get("day") || "today"; const offset = rawDay === "yesterday" ? 1 : 0; const selectedDay = offset ? "yesterday" : "today";
    const today = new Date().toISOString().slice(0, 10); const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10); const date = offset ? yesterday : today; const linkId = url.searchParams.get("linkId") || null;
    let eventsQuery = "SELECT e.created_at AS createdAt,l.code,e.device,e.browser,e.referrer FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=? AND strftime('%Y-%m-%d',e.created_at/1000,'unixepoch')=?"; const binds = [user.id, date]; if (linkId) { eventsQuery += " AND l.id=?"; binds.push(linkId); } eventsQuery += " ORDER BY e.created_at DESC LIMIT 500";
    const [events, summary] = await Promise.all([env.DB.prepare(eventsQuery).bind(...binds).all(), env.DB.prepare("SELECT l.id,l.code,l.title,COALESCE(SUM(CASE WHEN strftime('%Y-%m-%d',e.created_at/1000,'unixepoch')=? THEN 1 ELSE 0 END),0) AS today,COALESCE(SUM(CASE WHEN strftime('%Y-%m-%d',e.created_at/1000,'unixepoch')=? THEN 1 ELSE 0 END),0) AS yesterday FROM short_links l LEFT JOIN click_events e ON e.link_id=l.id WHERE l.owner_id=? GROUP BY l.id ORDER BY l.created_at DESC").bind(today, yesterday, user.id).all()]);
    return json({ today, yesterday, selectedDay, linkId, events: events.results || [], summary: summary.results || [] });
  }
  if (method === "GET" && path === "/api/analytics") {
    const [total, recent, days, devices, browsers, top] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS n FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=?").bind(user.id).first(),
      env.DB.prepare("SELECT COUNT(*) AS n FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=? AND e.created_at>=?").bind(user.id, Date.now() - 30 * 86400000).first(),
      env.DB.prepare("SELECT strftime('%Y-%m-%d',e.created_at/1000,'unixepoch') AS day,COUNT(*) AS count FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=? AND e.created_at>=? GROUP BY day ORDER BY day").bind(user.id, Date.now() - 14 * 86400000).all(),
      env.DB.prepare("SELECT e.device,COUNT(*) AS count FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=? GROUP BY e.device ORDER BY count DESC").bind(user.id).all(),
      env.DB.prepare("SELECT e.browser,COUNT(*) AS count FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=? GROUP BY e.browser ORDER BY count DESC").bind(user.id).all(),
      env.DB.prepare("SELECT l.id,l.code,l.title,l.destination,l.clicks,l.enabled,l.monetize,l.expires_at AS expiresAt,l.click_limit AS clickLimit,COUNT(e.id) AS visits FROM short_links l LEFT JOIN click_events e ON e.link_id=l.id WHERE l.owner_id=? GROUP BY l.id ORDER BY visits DESC LIMIT 10").bind(user.id).all()
    ]);
    const pct = rows => { const max = Math.max(1, ...(rows.results || []).map(r => Number(r.count))); return (rows.results || []).map(r => ({ ...r, percent: Math.round(Number(r.count) * 100 / max) })); };
    const dayMap = new Map((days.results || []).map(x => [x.day, Number(x.count)])); const daily = [];
    for (let i = 13; i >= 0; i--) { const d = new Date(Date.now() - i * 86400000); const key = d.toISOString().slice(0, 10); daily.push({ day: key.slice(5), count: dayMap.get(key) || 0 }); }
    return json({ total: Number(total?.n || 0), recent: Number(recent?.n || 0), days: daily, devices: pct(devices), browsers: pct(browsers), topLinks: top.results || [] });
  }
  if (method === "POST" && path === "/api/admin/analytics/reset") {
    if (user.role !== "admin") return err("Administrator access is required.", 403);
    const removed = await env.DB.prepare("SELECT COUNT(*) AS n FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=?").bind(user.id).first();
    await env.DB.batch([
      env.DB.prepare("DELETE FROM click_events WHERE link_id IN (SELECT id FROM short_links WHERE owner_id=?)").bind(user.id),
      env.DB.prepare("UPDATE short_links SET clicks=0 WHERE owner_id=?").bind(user.id)
    ]);
    return json({ ok: true, eventsDeleted: Number(removed?.n || 0) });
  }
  if (path === "/api/admin/settings" && (method === "GET" || method === "POST")) {
    if (user.role !== "admin") return err("Administrator access is required.", 403);
    if (method === "GET") { const s = await env.DB.prepare("SELECT enabled,countdown_seconds AS countdownSeconds,placement_html AS placementHtml FROM ad_settings WHERE id=1").first(); return json({ settings: { ...s, enabled: !!s.enabled } }); }
    let b; try { b = await readJson(request, 30000); } catch (e) { return err(e.message); }
    const sec = Number(b.countdownSeconds); const html = String(b.placementHtml || "");
    if (!Number.isInteger(sec) || sec < 0 || sec > 60) return err("Countdown must be between 0 and 60 seconds.");
    if (html.length > 20000) return err("Placement HTML must be 20,000 characters or fewer.");
    await env.DB.prepare("UPDATE ad_settings SET enabled=?,countdown_seconds=?,placement_html=?,updated_at=? WHERE id=1").bind(b.enabled ? 1 : 0, sec, html, Date.now()).run();
    return json({ ok: true });
  }
  return err("API route not found.", 404);
}

async function shortLinkPage(request, env, ctx, link) {
  const ua = request.headers.get("User-Agent") || ""; const url = new URL(request.url); const origin = env.APP_ORIGIN || APP_ORIGIN;
  if (!usable(link)) return noLink();
  const title = escapeHtml(link.title); const targetHost = escapeHtml(new URL(link.destination).hostname);
  const description = escapeHtml(link.description || "This short link redirects to " + targetHost + ".");
  const canonical = origin + "/" + encodeURIComponent(link.code); const image = link.image_key ? (String(link.image_key).startsWith("url:") ? String(link.image_key).slice(4) : origin + "/media/" + encodeURIComponent(link.image_key) + ".png") : "";
  const imageType = image ? (/\.webp(?:$|\?)/i.test(image) ? "image/webp" : /\.jpe?g(?:$|\?)/i.test(image) ? "image/jpeg" : /\.gif(?:$|\?)/i.test(image) ? "image/gif" : "image/png") : "";
  const ogImage = image ? '<meta property="og:image" content="' + escapeHtml(image) + '"><meta property="og:image:secure_url" content="' + escapeHtml(image) + '"><meta property="og:image:type" content="' + imageType + '"><meta property="og:image:alt" content="' + escapeHtml(title) + '"><meta name="twitter:image" content="' + escapeHtml(image) + '">' : "";
  const preview = image ? '<img src="' + escapeHtml(image) + '" alt="Social preview" style="display:block;width:100%;max-height:260px;object-fit:contain;border:1px solid #e0e9e4;border-radius:12px;background:#f5f7f6;margin:18px 0">' : "";
  const meta = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + title + '</title><meta name="description" content="' + description + '"><link rel="canonical" href="' + canonical + '"><meta property="og:title" content="' + title + '"><meta property="og:description" content="' + description + '"><meta property="og:url" content="' + canonical + '"><meta property="og:type" content="website">' + ogImage + '<meta name="twitter:card" content="' + (image ? "summary_large_image" : "summary") + '"><meta name="twitter:title" content="' + title + '"><meta name="twitter:description" content="' + description + '"><meta name="robots" content="noindex,nofollow">';
  if (BOT_RE.test(ua)) return page('<!doctype html><html lang="en"><head>' + meta + '</head><body><main><h1>' + title + '</h1><p>' + description + '</p><p>Redirect link. Destination: <a href="' + escapeHtml(link.destination) + '">' + targetHost + '</a></p></main></body></html>', 200, { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" });
  return await continueLink(request, env, ctx, link.code);
  let settings = null;
  if (link.monetize) settings = await env.DB.prepare("SELECT enabled,countdown_seconds AS countdownSeconds,placement_html AS placementHtml FROM ad_settings WHERE id=1").first();
  const hasAd = !!settings?.enabled && !!String(settings?.placementHtml || "").trim(); const seconds = hasAd ? Number(settings.countdownSeconds) : 0;
  const ad = hasAd ? '<iframe title="Advertisement" src="/api/ad/' + encodeURIComponent(link.code) + '" sandbox="allow-scripts allow-popups" referrerpolicy="no-referrer" style="display:block;width:100%;min-height:150px;border:1px solid #e6ebe8;border-radius:10px;background:#fff;margin:14px 0"></iframe>' : "";
  const disclosure = hasAd ? "This link is supported by advertising. You do not need to click any advertisement to continue." : link.monetize ? "No ad placement is configured, so no ad is shown. Continue when ready." : "This link redirects to the destination shown below.";
  const html = '<!doctype html><html lang="en"><head>' + meta + '<style>body{margin:0;background:#f5f7f6;color:#17231f;font:16px system-ui,-apple-system,sans-serif}.wrap{max-width:680px;margin:8vh auto;padding:24px}.card{background:white;border:1px solid #e0e9e4;border-radius:22px;padding:32px;box-shadow:0 16px 48px #183a2910}.brand{color:#13865d;font-weight:800;font-size:18px}h1{font-size:32px;letter-spacing:-1px;margin:28px 0 8px}.disclosure{background:#eff8f3;padding:16px;border-radius:12px;margin:22px 0}.dest{overflow-wrap:anywhere;color:#49665a}.button{display:inline-block;background:#13865d;color:white;border:0;border-radius:12px;padding:14px 22px;font-weight:700;cursor:pointer}.fine{color:#697b73;font-size:13px}@media(max-width:600px){.wrap{margin:3vh auto;padding:14px}.card{padding:23px}}</style></head><body><main class="wrap"><section class="card"><div class="brand">↗ LinkMint</div><h1>One quick step to your link</h1><p>' + description + '</p><div class="disclosure"><strong>' + (hasAd ? "Advertisement-supported redirect" : "Redirect information") + '</strong><p class="dest">Destination: ' + targetHost + '</p><p>' + disclosure + '</p></div>' + preview + ad + (seconds ? '<p id="timer">Continue available in ' + seconds + ' seconds.</p>' : '') + '<form method="post" action="/go/' + encodeURIComponent(link.code) + '" data-destination="' + escapeHtml(link.destination) + '"><button class="button" id="continue" ' + (seconds ? "disabled" : "") + '>Continue to destination</button></form><p class="fine">You will be sent to the destination shown above. LinkMint does not ask you to click ads.</p></section></main><script>(()=>{let n=' + seconds + ';const b=document.getElementById("continue"),t=document.getElementById("timer"),f=b&&b.form;if(n&&b&&t){const id=setInterval(()=>{n--;t.textContent=n>0?"Continue available in "+n+" seconds.":"You can continue now.";if(n<=0){b.disabled=false;clearInterval(id)}},1000)}if(f){f.addEventListener("submit",e=>{e.preventDefault();b.disabled=true;fetch(f.action,{method:"POST",credentials:"same-origin",redirect:"manual",keepalive:true}).catch(()=>{});location.replace(f.dataset.destination)})}})()</script></body></html>';
  return page(html, 200, { "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "Content-Security-Policy": "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; frame-src 'self'; form-action 'self'; base-uri 'none'; object-src 'none'" });
}
async function continueLink(request, env, ctx, code) {
  const link = await getLink(env, code); if (!usable(link)) return new Response("This link is unavailable or expired.", { status: 410, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  const ua = request.headers.get("User-Agent") || ""; if (BOT_RE.test(ua)) return new Response("Redirect is available to people using this link.", { status: 403, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const day = new Date().toISOString().slice(0, 10); const visitHash = hex(await hmac(env.SESSION_SECRET, day + "|" + ip + "|" + ua.slice(0, 240))); const bucket = Math.floor(Date.now() / 900000);
  const prior = await env.DB.prepare("SELECT id FROM click_events WHERE link_id=? AND visitor_hash=? AND window_bucket=? LIMIT 1").bind(link.id, visitHash, bucket).first();
  if (!prior) {
    const up = await env.DB.prepare("UPDATE short_links SET clicks=clicks+1,updated_at=? WHERE id=? AND enabled=1 AND (expires_at IS NULL OR expires_at>?) AND (click_limit IS NULL OR clicks<click_limit)").bind(Date.now(), link.id, Date.now()).run();
    if (!up.meta || Number(up.meta.changes) < 1) return new Response("This link has reached its limit or is no longer available.", { status: 410, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    let referrer = null; try { const r = request.headers.get("Referer"); referrer = r ? new URL(r).hostname.slice(0, 200) : null; } catch (_) {}
    await env.DB.prepare("INSERT OR IGNORE INTO click_events(link_id,visitor_hash,window_bucket,device,browser,referrer,country,created_at) VALUES(?,?,?,?,?,?,?,?)").bind(link.id, visitHash, bucket, deviceOf(ua), browserOf(ua), referrer, request.cf?.country || null, Date.now()).run();
  }
  return Response.redirect(link.destination, 303);
}
async function getImage(request, env, key) {
  if (!/^[a-f0-9-]{36}$/.test(key)) return new Response("Not found", { status: 404 });
  const obj = await env.MEDIA.getWithMetadata("img/" + key, "stream");
  if (!obj || !obj.value) return new Response("Not found", { status: 404 });
  const headers = new Headers({ "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=31536000, immutable", "Cross-Origin-Resource-Policy": "same-origin" });
  const contentType = obj.metadata && obj.metadata.contentType;
  if (contentType) headers.set("Content-Type", String(contentType));
  return new Response(obj.value, { headers });
}
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url); const path = url.pathname;
    try {
      if (path === "/api/health") return json({ ok: true, service: "linkmint", database: "cloudflare-d1", storage: "cloudflare-kv" });
      if (path.startsWith("/api/")) return await apiRoutes(request, env, ctx, url);
      const media = path.match(/^\/media\/([a-f0-9-]{36})(?:\.(?:jpg|jpeg|png|webp))?$/i); if (media && request.method === "GET") return await getImage(request, env, media[1]);
      const go = path.match(/^\/go\/([A-Za-z0-9_-]{3,32})$/); if (go && request.method === "POST") return await continueLink(request, env, ctx, go[1]);
      if (path === "/" && request.method === "GET") return page(APP_HTML);
      if (path === "/privacy" && request.method === "GET") return page(APP_HTML);
      if (path === "/terms" && request.method === "GET") return page(APP_HTML);
      if (path === "/robots.txt") return new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });
      if (path === "/favicon.ico") return new Response(null, { status: 204 });
      if (request.method === "GET") {
        const code = decodeURIComponent(path.slice(1));
        if (!codeOk(code) || RESERVED.has(code.toLowerCase())) return noLink();
        const link = await getLink(env, code); if (!usable(link)) return noLink(); return await shortLinkPage(request, env, ctx, link);
      }
      return new Response("Method not allowed", { status: 405, headers: { Allow: "GET,POST,PATCH,DELETE,OPTIONS" } });
    } catch (error) {
      console.error("LinkMint request failed", error);
      if (path.startsWith("/api/")) return err("The service is temporarily unavailable.", 503);
      return new Response("The service is temporarily unavailable.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
    }
  }
};
