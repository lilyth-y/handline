/**
 * ANDROID-SHELL — loaded only in the Capacitor Android copy of the site
 * (injected by android-app/scripts/sync-www.mjs). Not used on hoadosa.com.
 *
 * Adds: back-button screen navigation, native share sheet fallback,
 * share-link deep links, and a simple offline banner.
 */
(function () {
  'use strict';
  window.HOA_ANDROID_APP = true;

  function cap() {
    return window.Capacitor && window.Capacitor.Plugins ? window.Capacitor.Plugins : null;
  }

  function activeScreen() {
    return document.querySelector('.screen.active');
  }

  function goScreen(id) {
    var next = document.getElementById(id);
    if (!next) return false;
    document.querySelectorAll('.screen').forEach(function (s) {
      s.classList.toggle('active', s.id === id);
    });
    try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
    return true;
  }

  function modalOpen() {
    var m = document.getElementById('card-modal');
    return m && !m.classList.contains('hidden');
  }

  function closeModal() {
    var btn = document.getElementById('card-close');
    if (btn) btn.click();
    else {
      var m = document.getElementById('card-modal');
      if (m) m.classList.add('hidden');
    }
  }

  function handleBack() {
    if (modalOpen()) { closeModal(); return; }
    var s = activeScreen();
    var id = s && s.id;
    if (id === 's-privacy') {
      var back = document.getElementById('privacy-back');
      if (back) { back.click(); return; }
      goScreen('s-intro');
      return;
    }
    if (id === 's-compare') {
      var toRes = document.getElementById('c-to-result');
      if (toRes) { toRes.click(); return; }
      goScreen('s-result');
      return;
    }
    if (id === 's-result' || id === 's-error' || id === 's-analyzing') {
      goScreen('s-capture');
      return;
    }
    if (id === 's-capture') {
      goScreen('s-intro');
      return;
    }
    var App = cap() && cap().App;
    if (App && App.exitApp) App.exitApp();
  }

  function polyfillShare() {
    var Share = cap() && cap().Share;
    if (!Share || !Share.share) return;
    if (typeof navigator.share === 'function') return;
    navigator.share = function (data) {
      data = data || {};
      var payload = {
        title: data.title || '',
        text: data.text || '',
        url: data.url || '',
        dialogTitle: data.title || ''
      };
      return Share.share(payload);
    };
  }

  function localPathFromLaunch(url) {
    try {
      var u = new URL(url);
      var host = (u.hostname || '').replace(/^www\./, '');
      if (host !== 'hoadosa.com' && host !== 'hoa-palm.vercel.app') return null;
      return u.pathname + u.search + u.hash;
    } catch (e) {
      return null;
    }
  }

  function openLocal(path) {
    if (!path) return;
    if (path[0] !== '/') path = '/' + path;
    var here = location.pathname + location.search + location.hash;
    if (here === path) return;
    location.href = path;
  }

  function hookDeepLinks() {
    var App = cap() && cap().App;
    if (!App) return;
    if (App.addListener) {
      App.addListener('appUrlOpen', function (event) {
        var path = localPathFromLaunch(event && event.url);
        if (path) openLocal(path);
      });
    }
    if (App.getLaunchUrl) {
      Promise.resolve(App.getLaunchUrl()).then(function (res) {
        var url = res && (res.url || res);
        var path = typeof url === 'string' ? localPathFromLaunch(url) : null;
        if (path) openLocal(path);
      }).catch(function () { /* ignore */ });
    }
  }

  function ensureBanner() {
    var el = document.getElementById('hoa-android-offline');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'hoa-android-offline';
    el.setAttribute('role', 'status');
    el.style.cssText = [
      'display:none',
      'position:fixed',
      'left:12px',
      'right:12px',
      'bottom:16px',
      'z-index:9999',
      'padding:12px 16px',
      'border-radius:14px',
      'background:#2a1d00',
      'color:#ffe6a6',
      'border:1px solid #f3cc6b88',
      'font:600 14px/1.45 -apple-system,sans-serif',
      'box-shadow:0 8px 24px #0006',
      'text-align:center'
    ].join(';');
    el.textContent = '인터넷에 연결되어 있지 않아요. 손금 분석은 이 기기 안에서 그대로 할 수 있어요.';
    (document.body || document.documentElement).appendChild(el);
    return el;
  }

  function syncOffline() {
    var el = ensureBanner();
    var offline = typeof navigator.onLine === 'boolean' ? !navigator.onLine : false;
    el.style.display = offline ? 'block' : 'none';
    el.lang = (document.documentElement.getAttribute('data-lang') || document.documentElement.lang || 'ko');
    if (el.lang.indexOf('en') === 0) {
      el.textContent = 'You appear to be offline. Palm reading still works on this device.';
    } else if (el.lang.indexOf('ja') === 0) {
      el.textContent = 'オフラインのようです。手相の分析はこの端末の中でそのままできます。';
    } else if (el.lang.indexOf('zh') === 0) {
      el.textContent = '目前似乎沒有網路。手相分析仍可在這台裝置上進行。';
    } else {
      el.textContent = '인터넷에 연결되어 있지 않아요. 손금 분석은 이 기기 안에서 그대로 할 수 있어요.';
    }
  }

  function boot() {
    polyfillShare();
    hookDeepLinks();
    syncOffline();
    window.addEventListener('offline', syncOffline);
    window.addEventListener('online', syncOffline);
    var App = cap() && cap().App;
    if (App && App.addListener) {
      App.addListener('backButton', function () { handleBack(); });
    }
    document.addEventListener('backbutton', function (e) {
      if (e && e.preventDefault) e.preventDefault();
      handleBack();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
