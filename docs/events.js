// Only send fixed aggregate counters. No identifiers or URLs leave the page.
(() => {
  'use strict';
  if (location.origin !== 'https://bioagent-lab.github.io' ||
      !/^\/BioSenpai\/(index\.html)?$/.test(location.pathname)) return;
  const url = new URL(location.href);
  const query = url.searchParams;
  const flag = 'biosenpai:exclude';
  const last = 'biosenpai:visit-day';
  const toggle = document.getElementById('stats-choice');
  const status = document.getElementById('stats-state');
  const blocked = navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
    navigator.webdriver || /bot\b|spider|crawler|headless|lighthouse|preview|pagespeed/i.test(navigator.userAgent) ||
    ['rev','preview','release','test','audit'].some(k => query.has(k));
  let excluded = query.get('stats') === 'off';
  let persistent = true;
  try {
    if (excluded) localStorage.setItem(flag, '1');
    excluded ||= localStorage.getItem(flag) === '1';
  } catch { persistent = false; }
  if (query.has('stats')) {
    query.delete('stats');
    try { history.replaceState(history.state, '', url); } catch {}
  }
  function render() {
    toggle.hidden = !!blocked || !persistent;
    toggle.textContent = excluded ? '恢复统计' : '排除此浏览器';
    status.textContent = blocked || !persistent ? '当前环境未统计。' :
      excluded ? '此浏览器已排除。' : '当前浏览器参与计数。';
  }
  toggle.addEventListener('click', () => {
    try {
      if (excluded) localStorage.removeItem(flag);
      else localStorage.setItem(flag, '1');
      excluded = !excluded;
    } catch { persistent = false; }
    render();
  });
  render();
  if (blocked || excluded || !persistent) return;
  const hosts = {
    github:['github.com'], xhs:['xiaohongshu.com','xhslink.com'],
    douyin:['douyin.com','iesdouyin.com'], wechat:['weixin.qq.com','wechat.com'],
    qq:['qq.com'], bili:['bilibili.com','b23.tv'], zhihu:['zhihu.com'],
    search:['baidu.com','bing.com','google.com','google.com.hk','google.co.jp','duckduckgo.com','sogou.com']
  };
  function channel() {
    const tag = (query.get('utm_source') || query.get('src') || '').toLowerCase();
    if (Object.hasOwn(hosts,tag)) return tag;
    if (tag === 'xiaohongshu') return 'xhs';
    if (tag === 'weixin') return 'wechat';
    if (tag === 'bilibili') return 'bili';
    if (!document.referrer) return 'unknown';
    try {
      const host = new URL(document.referrer).hostname;
      for (const [key,domains] of Object.entries(hosts)) {
        if (domains.some(d => host === d || host.endsWith('.'+d))) return key;
      }
      return 'other';
    } catch { return 'unknown'; }
  }
  const source = channel();
  let day, viewed = false, clicked = false, played = false;
  function count(key) {
    if (excluded || !persistent) return;
    try {
      if (localStorage.getItem(flag) === '1') return;
      fetch('https://countapi.mileshilliard.com/api/v1/hit/bs97c4d82_'+day+'_'+key, {
        credentials:'omit', mode:'no-cors', cache:'no-store', keepalive:true,
        referrerPolicy:'no-referrer'
      }).catch(()=>{});
    } catch {}
  }
  function view() {
    if (viewed || document.visibilityState !== 'visible' || document.prerendering) return;
    day = new Date().toISOString().slice(0,10).replaceAll('-','');
    try {
      const first = localStorage.getItem(last) !== day;
      if (first) localStorage.setItem(last, day);
      viewed = true;
      count('view_'+source);
      if (first) count(navigator.userAgentData?.mobile ?? /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'uv_mobile' : 'uv_desktop');
    } catch { persistent = false; render(); }
  }
  const recent = new Map();
  function download(event) {
    if (!event.isTrusted || event.button > 1 || event.defaultPrevented || !viewed) return;
    const link = event.target.closest('a[href]');
    if (!link || link.origin !== 'https://github.com' || !link.pathname.startsWith('/BioAgent-Lab/BioSenpai/releases/download/')) return;
    const path = link.pathname;
    const kind = path.endsWith('-Standard-Setup-x64.exe') ? 'standard' :
      path.endsWith('-Setup-x64.exe') ? 'offline' : path.endsWith('-Win64.zip') ? 'portable' :
      path.endsWith('.pdf') ? 'pdf' : path.endsWith('SHA256.txt') ? 'checksum' : null;
    if (!kind || performance.now() - (recent.get(kind) ?? -Infinity) < 2000) return;
    recent.set(kind,performance.now());
    count('click_'+kind);
    if (!clicked && kind !== 'pdf' && kind !== 'checksum') {
      clicked = true;
      count('intent_'+source);
    }
  }
  document.addEventListener('visibilitychange',view);
  document.addEventListener('prerenderingchange',view);
  document.addEventListener('click',download);
  document.addEventListener('auxclick',download);
  document.getElementById('tour').addEventListener('playing', () => {
    if (viewed && !played) { played = true; count('video'); }
  });
  view();
})();
