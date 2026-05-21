/* ============================================
   SignBridge · main.js — 通用 JS
   ============================================ */

// --- 返回按钮 ---
document.addEventListener('DOMContentLoaded', function () {
  const backBtn = document.querySelector('.nav-back');
  if (backBtn) {
    backBtn.addEventListener('click', function () {
      if (document.referrer && document.referrer.includes(location.host)) {
        history.back();
      } else {
        location.href = 'index.html';
      }
    });
  }
});

// --- Toast 提示 ---
function showToast(msg, duration) {
  duration = duration || 2000;
  var toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(function () {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, duration);
}

// --- 加载 JSON 数据 ---
function loadWordData(callback) {
  var xhr = new XMLHttpRequest();
  xhr.open('GET', 'data/demo_data.json', true);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      try {
        var data = JSON.parse(xhr.responseText);
        callback(null, data);
      } catch (e) {
        callback(e, null);
      }
    } else {
      callback(new Error('HTTP ' + xhr.status), null);
    }
  };
  xhr.onerror = function () {
    callback(new Error('Network error'), null);
  };
  xhr.send();
}

// --- 通过中文名查找词条 ---
function findWordByName(words, chinese) {
  for (var i = 0; i < words.length; i++) {
    if (words[i].chinese === chinese) {
      return words[i];
    }
  }
  return null;
}

// --- 显示 Loading ---
function showLoading(text) {
  text = text || '正在识别...';
  var overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.id = 'loadingOverlay';
  overlay.innerHTML =
    '<div class="loading-spinner"></div>' +
    '<p class="loading-text">' + text + '</p>';
  document.body.appendChild(overlay);
}

// --- 隐藏 Loading ---
function hideLoading() {
  var overlay = document.getElementById('loadingOverlay');
  if (overlay && overlay.parentNode) {
    overlay.parentNode.removeChild(overlay);
  }
}

// --- 从文件名提取可能的中文词 ---
function extractWordFromFilename(filename) {
  var keywords = ['医院', '谢谢', '帮助'];
  for (var i = 0; i < keywords.length; i++) {
    if (filename.indexOf(keywords[i]) !== -1) {
      return keywords[i];
    }
  }
  return null;
}
