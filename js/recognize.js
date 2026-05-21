/* ============================================
   SignBridge · recognize.js — 假识别逻辑
   ============================================ */

// --- 识别入口: 点击样例卡片 ---
function recognizeSample(wordChinese) {
  loadWordData(function (err, data) {
    if (err) {
      showToast('数据加载失败，请刷新重试');
      return;
    }
    var word = findWordByName(data.words, wordChinese);
    if (!word) {
      showToast('词条数据未找到');
      return;
    }
    showLoading('正在识别「' + wordChinese + '」...');
    setTimeout(function () {
      hideLoading();
      showResult(word);
    }, 1500);
  });
}

// --- 识别入口: 上传视频 ---
function recognizeUpload(file) {
  if (!file) return;

  // 检查文件类型
  var validTypes = ['video/mp4', 'video/quicktime'];
  var validExt = file.name.toLowerCase().endsWith('.mp4') || file.name.toLowerCase().endsWith('.mov');

  if (validTypes.indexOf(file.type) === -1 && !validExt) {
    showToast('仅支持 .mp4 / .mov 格式');
    return;
  }

  // 尝试从文件名匹配
  var matchedWord = extractWordFromFilename(file.name);

  showLoading('正在识别「' + file.name + '」...');

  setTimeout(function () {
    hideLoading();

    if (matchedWord) {
      loadWordData(function (err, data) {
        if (err) {
          showToast('数据加载失败');
          return;
        }
        var word = findWordByName(data.words, matchedWord);
        if (word) {
          showResult(word);
        } else {
          showNotFound(file.name);
        }
      });
    } else {
      showNotFound(file.name);
    }
  }, 1500);
}

// --- 显示识别结果 ---
function showResult(word) {
  var confidence = (88 + Math.random() * 4).toFixed(1);
  var container = document.getElementById('resultArea');
  if (!container) return;

  var diffHTML = '';
  if (word.difference_note) {
    diffHTML = '<div class="result-diff">' + word.difference_note + '</div>';
  }

  var videoHTML = '';
  if (word.std_video) {
    videoHTML =
      '<video class="result-video" controls playsinline>' +
      '  <source src="' + word.std_video + '" type="video/mp4">' +
      '  您的浏览器不支持视频播放' +
      '</video>' +
      '<p style="font-size:0.7rem;color:var(--text-light);margin-top:4px;">' +
      '  ⬆ 国家通用手语标准演示' +
      '</p>';
  } else {
    videoHTML =
      '<div class="video-placeholder">' +
      '  标准演示视频加载中...<br>' +
      '  <small>（' + word.chinese + ' — 国家通用手语）</small>' +
      '</div>';
  }

  container.innerHTML =
    '<div class="result-card">' +
    '  <h3 style="margin-bottom:4px;">🔍 识别结果</h3>' +
    '  <div class="confidence-bar">' +
    '    <span style="font-size:0.75rem;color:var(--text-secondary);">置信度</span>' +
    '    <div class="confidence-track">' +
    '      <div class="confidence-fill" style="width:' + confidence + '%;"></div>' +
    '    </div>' +
    '    <span class="confidence-value">' + confidence + '%</span>' +
    '  </div>' +
    '  <div class="result-word">' + word.chinese + '</div>' +
    '  <div class="result-english">' + word.english + '</div>' +
    '  <div class="result-scenario">📋 ' + word.scenario + '</div>' +
    diffHTML +
    videoHTML +
    '  <div class="result-actions mt-16">' +
    '    <a href="course.html" class="btn btn-primary">📚 进入「' + word.chinese + '」课程包</a>' +
    '    <button class="btn btn-outline" onclick="resetUpload()">🔄 重新上传</button>' +
    '  </div>' +
    '</div>';

  container.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// --- 显示未收录兜底 ---
function showNotFound(filename) {
  var container = document.getElementById('resultArea');
  if (!container) return;

  var displayName = filename.length > 20 ? filename.substring(0, 20) + '...' : filename;

  container.innerHTML =
    '<div class="result-card not-found-card">' +
    '  <div class="not-found-icon">🔍</div>' +
    '  <div class="not-found-word">暂未收录：' + displayName + '</div>' +
    '  <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:16px;">' +
    '    该手语表达尚未纳入首期 20 词库。<br>' +
    '    我们正在不断扩展词库覆盖范围。' +
    '  </p>' +
    '  <a href="community.html" class="btn btn-primary btn-block">🤝 参与公益共建，收录这个词</a>' +
    '  <button class="btn btn-outline btn-block mt-12" onclick="resetUpload()">🔄 重新上传</button>' +
    '</div>';

  container.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// --- 重置上传状态 ---
function resetUpload() {
  var container = document.getElementById('resultArea');
  if (container) {
    container.innerHTML = '';
  }
  var fileInput = document.getElementById('fileInput');
  if (fileInput) {
    fileInput.value = '';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
