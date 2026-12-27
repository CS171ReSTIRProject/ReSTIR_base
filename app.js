'use strict';
const $ = (id) => document.getElementById(id);
const paths = {
  share: 'M12 3v12M7 8l5-5 5 5M8 11H5a2 2 0 00-2 2v6a2 2 0 002 2h14a2 2 0 002-2v-6a2 2 0 00-2-2h-3',
  notes: 'M4 3h16v18H4ZM8 8h8M8 12h8M8 16h5',
  screen: 'M5 4h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2Zm4 17h6m-3-3v3',
  split:
    'M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2Zm7-2v20M7 10l-2 2 2 2m10-4 2 2-2 2',
  film: 'M4 3h16a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1Zm3 0v18M17 3v18M3 9h4M3 15h4m10-6h4m-4 6h4M7 12h10',
  info: 'M22 12a10 10 0 11-20 0 10 10 0 1120 0Zm-13-3a3 3 0 116 0c0 3-3 2.5-3 5m0 3h.01',
  camera:
    'M9 4h6l2 3h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V9a2 2 0 012-2h3Zm7.1 9a4.1 4.1 0 11-8.2 0 4.1 4.1 0 118.2 0Z',
  expand: 'M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5',
  probe: 'M20 12a8 8 0 11-16 0 8 8 0 1116 0ZM12 1v5m0 12v5M1 12h5m12 0h5m-9 0a2 2 0 11-4 0 2 2 0 114 0Z',
  tune: 'M3 7h8m5 0h5M3 17h3m5 0h10M16 7a2.5 2.5 0 11-5 0 2.5 2.5 0 115 0Zm-5 10a2.5 2.5 0 11-5 0 2.5 2.5 0 115 0Z',
  layers: 'M12 2 1.8 7 12 12 22.2 7ZM2 12l10 5 10-5M2 17l10 5 10-5',
  grip: 'M9 7l-5 5 5 5m6-10 5 5-5 5',
  x: 'M6 6l12 12M6 18 18 6',
  arrow: 'M7 10l5 5 5-5',
  check: 'M4 12l5 5L20 6',
  step: 'M6 5l10 7-10 7ZM19 5v14',
  pause: 'M8 5v14m8-14v14',
  play: 'M6 4l13 8-13 8Z',
  stop: 'M5 5h14v14H5Z',
  reset: 'M4 11a8.5 8.5 0 118 10M4 5v6h6',
  rotate: 'M7 8C-3 10 1 17 12 17s15-7 5-9m-6 5 4 4-4 4',
  up: 'M6 10l6-6 6 6m-6-6v16',
  down: 'M6 14l6 6 6-6m-6 6V4',
  photo: 'M4 4h16a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1Zm-1 12 5-5 4 4 3-3 6 6M16 8h.01',
};
function icon(id) {
  const fill = ['play', 'stop'].includes(id) ? 'currentColor' : 'none';
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
    fill +
    '" stroke="currentColor" stroke-width="' +
    (id === 'pause' ? 3 : 1.8) +
    '" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[id] +
    '"/></svg>'
  );
}
document.querySelectorAll('[data-icon]').forEach((el) => {
  el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon));
  if (el.title) el.setAttribute('aria-label', el.title);
});
// The published bundle is a fixed set of pictures and recordings.
const scenes = {
  seven: 'Zero Day Seven',
  bistro: 'Bistro Café',
  day: 'Daylight',
  gallery: 'Gallery',
  studio: 'Studio 演示',
};
const notes = {
  seven: '机械舱 · 多光源',
  bistro: '咖啡街 · 夜景',
  day: '咖啡街 · 天空光',
  gallery: '展厅 · 光子缓存',
  studio: '桌面操作录像 · 52 秒',
};
const methods = {
  st: ['时空复用', 'Spatial + Temporal'],
  residual: ['残差着色', '回收 GI 候选颜色'],
  restcv: ['ReSTCV', '单阶段适配版'],
  base: ['纯基底', '移除残差项'],
  decoupled: ['解耦着色', '多候选着色对照'],
  ref: ['参考图', '高采样参考'],
  paperBase: ['Paper GI', '无光子缓存'],
  demandFinal: ['单半径光子', '按需查询'],
  ringDemand: ['双半径光子', '按需查询与融合'],
};
const modes = ['single', 'split', 'replay'];
const available = () =>
  scene === 'gallery'
    ? ['paperBase', 'demandFinal', 'ringDemand']
    : ['st', 'residual', 'restcv', 'base', 'decoupled', 'ref'];
const entries = () =>
  mode === 'replay' ? ['seven', 'bistro', 'day', 'studio'] : ['seven', 'bistro', 'day', 'gallery'];
const pic = $('pic'),
  video = $('video'),
  ctx = pic.getContext('2d', { alpha: false, willReadFrequently: true });
const show = (id, value) => ($(id).hidden = !value);
function active(id, value) {
  $(id).classList.toggle('active', value);
  $(id).setAttribute('aria-pressed', value ? 'true' : 'false');
}
const limit = (v, min, max) => Math.max(min, Math.min(max, v));
const thumb = (s) => 'assets/' + (s === 'studio' ? 'seven' : s) + '-thumb.jpg';
const asset = (m) =>
  'assets/' + scene + '-' + m + (scene === 'gallery' || m === 'ref' ? '' : '-' + style) + '.png';
const pair = () => mode === 'split',
  movie = () => mode === 'replay';
let scene,
  mode,
  left,
  right,
  style,
  ratio,
  A,
  B,
  selection,
  panel = '',
  revision = 0,
  msgTimer,
  anchor;
function note(text) {
  $('toast').textContent = text;
  show('toast', true);
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => show('toast', false), 2400);
}
function defaults() {
  [left, right] = scene === 'gallery' ? ['paperBase', 'ringDemand'] : ['st', 'residual'];
  ratio = 0.5;
  selection = null;
}
function readURL() {
  const q = new URLSearchParams(location.hash.slice(1));
  mode = modes.includes(q.get('mode')) ? q.get('mode') : 'single';
  scene = entries().includes(q.get('scene')) ? q.get('scene') : 'seven';
  style = q.get('style') === 'raw' ? 'raw' : 'clean';
  defaults();
  if (available().includes(q.get('a'))) left = q.get('a');
  if (available().includes(q.get('b'))) right = q.get('b');
  if (q.has('cut') && Number.isFinite(+q.get('cut'))) ratio = limit(+q.get('cut'), 2, 98) / 100;
  const time = limit(Number(q.get('t')) || 0, 0, 52);
  render(time, time > 0);
}
function url(forCopy = false) {
  const q = new URLSearchParams({ scene, mode });
  if (scene !== 'studio' && scene !== 'gallery') q.set('style', style);
  if (!movie()) q.set('b', right);
  if (pair()) {
    q.set('a', left);
    q.set('cut', +(ratio * 100).toFixed(2));
  }
  if (movie() && forCopy && video.currentTime > 0) q.set('t', video.currentTime.toFixed(2));
  return location.href.split('#')[0] + '#' + q;
}
function remember() {
  if (location.protocol !== 'file:') history.replaceState(null, '', url());
}
function closeMenu() {
  show('menu', false);
  anchor = null;
}
function menu(id, title, items, current, change) {
  if (anchor === id) return closeMenu();
  anchor = id;
  const m = $('menu');
  (document.fullscreenElement || document.body).append(m);
  m.innerHTML = '<div class="caption">' + title + '</div>';
  for (const [key, label, detail, image] of items) {
    const el = document.createElement('button');
    el.innerHTML =
      (image ? '<img alt="" src="' + image + '">' : '') +
      '<span>' +
      label +
      '<small>' +
      detail +
      '</small></span>' +
      (key === current ? icon('check') : '');
    el.className = key === current ? 'active' : '';
    el.onclick = () => {
      closeMenu();
      change(key);
    };
    m.append(el);
  }
  show('menu', true);
  const r = $(id).getBoundingClientRect();
  m.style.left = limit(r.left, 10, innerWidth - m.offsetWidth - 10) + 'px';
  m.style.top = limit(r.top - m.offsetHeight - 9, 10, innerHeight - m.offsetHeight - 10) + 'px';
  m.scrollTop = 0;
}
document.addEventListener('pointerdown', (e) => {
  if (anchor && !$('menu').contains(e.target) && !$(anchor).contains(e.target)) closeMenu();
});
function update() {
  for (const m of modes) active(m, mode === m);
  for (const f of ['raw', 'clean']) active(f, f === style);
  const others = entries().filter((s) => s !== scene);
  $('scene').innerHTML =
    '<div class="stack">' +
    [others[2], others[0], scene].map((s) => '<img alt="" src="' + thumb(s) + '">').join('') +
    '</div><strong>' +
    scenes[scene] +
    '</strong>' +
    icon('arrow');
  $('scene').setAttribute('aria-label', scenes[scene] + ' · 切换场景');
  $('method').innerHTML = icon('layers') + methods[right][0] + icon('arrow');
  $('left').innerHTML = 'A · ' + methods[left][0] + icon('arrow');
  $('right').innerHTML = 'B · ' + methods[right][0] + icon('arrow');
  $('badge').innerHTML =
    icon('photo') + (scene === 'gallery' ? 'Gallery · F73' : 'PNG 原图') + '<i></i>1080p';
  show(
    'filter',
    scene !== 'studio' && scene !== 'gallery' && (movie() || right !== 'ref' || (pair() && left !== 'ref')),
  );
  show('method', mode === 'single');
  show('ab', pair());
  show('ruler', pair());
  show('pic', !movie());
  show('video', movie());
  for (const id of ['capture', 'probe', 'badge']) show(id, !movie());
  if (movie() && panel === 'probe') panel = '';
  side();
}
function load(src) {
  return new Promise((ok, fail) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = fail;
    img.src = src;
  });
}
function draw() {
  if (!B || movie()) return;
  ctx.drawImage(B, 0, 0);
  if (pair() && A) {
    const x = Math.round(pic.width * ratio);
    ctx.drawImage(A, 0, 0, x, pic.height, 0, 0, x, pic.height);
  }
  $('stage').style.setProperty('--line', 100 * ratio + '%');
  $('grip').setAttribute('aria-valuenow', Math.round(ratio * 100));
  inspect();
}
async function render(time = 0, paused = false) {
  const id = ++revision;
  closeMenu();
  update();
  remember();
  A = B = null;
  video.pause();
  video.onloadedmetadata = null;
  video.onerror = null;
  $('waiting').className = '';
  $('waiting').textContent = '正在加载高清画面…';
  show('waiting', !movie());
  if (movie()) {
    const rate = video.playbackRate;
    video.loop = scene !== 'studio';
    video.poster = thumb(scene);
    video.onloadedmetadata = () => {
      if (id !== revision) return;
      video.playbackRate = rate;
      if (time) video.currentTime = Math.min(time, video.duration - 0.05);
      if (time && location.protocol !== 'file:') history.replaceState(null, '', url(true));
      if (!paused) video.play().catch(() => {});
    };
    video.onerror = () => {
      if (id === revision) note('视频暂时不可用，请稍后再试或使用支持 H.264 的浏览器。');
    };
    video.src = 'assets/' + (scene === 'studio' ? 'studio' : scene + '-' + style) + '.mp4';
    video.preload = 'metadata';
    video.load();
    return;
  }
  if (video.hasAttribute('src')) {
    video.removeAttribute('src');
    video.removeAttribute('poster');
    video.load();
  }
  try {
    const images = await Promise.all([load(asset(right)), pair() ? load(asset(left)) : null]);
    if (id !== revision) return;
    [B, A] = images;
    show('waiting', false);
    draw();
  } catch {
    if (id !== revision) return;
    $('waiting').className = 'error';
    $('waiting').textContent = '加载未完成，点此重试';
  }
}
$('waiting').onclick = () => render();
$('scene').onclick = () =>
  menu(
    'scene',
    movie() ? '选择视频' : '切换场景',
    entries().map((s) => [s, scenes[s], notes[s], thumb(s)]),
    scene,
    (key) => {
      if (key === scene) return;
      const reset = (key === 'gallery') !== (scene === 'gallery');
      scene = key;
      selection = null;
      if (reset) defaults();
      render();
    },
  );
for (const id of ['left', 'right', 'method'])
  $(id).onclick = () =>
    menu(
      id,
      id === 'left' ? '左侧 · A' : id === 'right' ? '右侧 · B' : '着色方法',
      available().map((k) => [k, ...methods[k]]),
      id === 'left' ? left : right,
      (m) => {
        if (id === 'left') left = m;
        else right = m;
        render();
      },
    );
for (const id of modes)
  $(id).onclick = () => {
    if (id === mode) return;
    mode = id;
    if (!entries().includes(scene)) {
      scene = 'seven';
      defaults();
    }
    selection = null;
    if (pair() && left === right) left = available().find((m) => m !== right);
    render();
  };
for (const f of ['clean', 'raw'])
  $(f).onclick = () => {
    if (f === style) return;
    style = f;
    render(video.currentTime || 0, video.paused);
  };
function move(e) {
  const r = pic.getBoundingClientRect();
  ratio = limit((e.clientX - r.left) / r.width, 0.02, 0.98);
  draw();
}
for (const el of [$('grip'), pic]) {
  el.onpointerdown = (e) => {
    if (el === pic && panel === 'probe') {
      const r = pic.getBoundingClientRect();
      selection = [
        limit(Math.floor((pic.width * (e.clientX - r.left)) / r.width), 0, pic.width - 1),
        limit(Math.floor((pic.height * (e.clientY - r.top)) / r.height), 0, pic.height - 1),
      ];
      inspect();
      return;
    }
    if (!pair()) return;
    el.setPointerCapture(e.pointerId);
    move(e);
  };
  el.onpointermove = (e) => {
    if (el.hasPointerCapture(e.pointerId)) move(e);
  };
  el.onlostpointercapture = remember;
}
$('grip').onkeydown = (e) => {
  if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
    ratio = limit(ratio + (e.key === 'ArrowLeft' ? -0.02 : 0.02), 0.02, 0.98);
    draw();
    remember();
  }
};
function inspect() {
  const on = selection && B && !movie() && panel === 'probe';
  show('target', !!on);
  show('reading', !!on);
  if (!on || !$('pixel')) return;
  const [x, y] = selection,
    r = pic.getBoundingClientRect(),
    stage = $('stage').getBoundingClientRect();
  $('target').style.left = r.left - stage.left + ((x + 0.5) / pic.width) * r.width + 'px';
  $('target').style.top = r.top - stage.top + ((y + 0.5) / pic.height) * r.height + 'px';
  const name = methods[pair() && x < Math.round(pic.width * ratio) ? left : right][0];
  try {
    const rgb = Array.from(ctx.getImageData(x, y, 1, 1).data)
      .slice(0, 3)
      .join(', ');
    $('reading').textContent = name + ' · (' + x + ', ' + y + ') · RGB ' + rgb;
    $('pixel').innerHTML =
      row('算法', name) +
      row('坐标', x + ', ' + y) +
      '<div class="swatch" style="background:rgb(' +
      rgb +
      ')"></div>' +
      row('RGB · 8 bit', rgb);
  } catch {
    $('pixel').textContent = '浏览器限制了本地图片读取。请通过网站链接查看。';
  }
}
function row(k, v) {
  return '<div class="row"><span>' + k + '</span><b>' + v + '</b></div>';
}
function side() {
  const el = document.querySelector('aside');
  el.hidden = !panel;
  $('layout').classList.toggle('open', !!panel);
  active('probe', panel === 'probe');
  active('details', panel === 'details');
  $('stage').className = panel === 'probe' ? 'inspect' : '';
  if (!panel) {
    inspect();
    return;
  }
  const info = $('body');
  el.querySelector('h2').textContent = panel === 'probe' ? '像素检查器' : movie() ? '录像说明' : '实验说明';
  if (panel === 'probe') {
    info.innerHTML =
      '<div id="pixel"></div><p>点击图像读取 PNG 的 8 位显示色值。分屏时移动中线，可在同一位置查看不同算法的结果。</p><p>图像经过显示映射，色值不代表线性光能量。</p>';
  } else if (movie()) {
    info.innerHTML =
      scene === 'studio'
        ? '<h3>桌面软件录屏</h3><p>52 秒演示包含相机移动、算法切换、历史检查与光子命中。页面播放的是操作录像。</p>'
        : '<h3>同机位漫游</h3>' +
          row('左半幅', 'RIS') +
          row('右半幅', 'ReSTIR DI + GI') +
          row('视频', '1080p · 24 fps') +
          '<p>两侧包含直接和间接光。静态图中的后续残差和光子改进未加入这组视频。</p><p>暂停后切换原始与降噪可以查看相同时刻。视频经过网络压缩，逐像素检查请查看画廊原图。</p>';
  } else if (scene === 'gallery') {
    info.innerHTML =
      '<h3>相机转回之后</h3><p>第 73 帧回到同一机位。新露出的表面缺少屏幕空间历史，世界空间的光子缓存可以补充间接光。</p><h3>全图显示域 RMSE</h3>' +
      row('Paper GI', '0.07917') +
      row('单半径', '0.05318') +
      row('双半径', '0.05284') +
      '<p>参考为 8192 spp。各方法采用相同采样设置，未配平时间。双半径还改变了融合与限幅，墙面仍可见低频斑块。</p>';
  } else {
    info.innerHTML =
      '<h3>' +
      scenes[scene] +
      '</h3>' +
      row('发光三角形', scene === 'seven' ? '10,961' : '20,638') +
      row('场景三角形', scene === 'seven' ? '6,095,264' : '2,832,120') +
      '<h3>残差着色</h3><p>传统时空复用最终选出一个样本。我们保留已算出的多候选颜色，再用最终样本估计剩余项。可在原始画面比较彩色噪声和遮挡边界。</p><p>纯基底去掉了残差修正。ReSTCV 使用单阶段适配版本。单帧展示不代表整体性能排名。</p><h3>直接光可见性</h3><p>另一个静态挡板实验中，硬剔除后按总数归一使边缘列亮度仅为参考的 69.72%。推迟到最终着色检查可见性后，该列亮度恢复至约 100%。</p>';
  }
  if (panel === 'details' && scene !== 'studio') {
    info.insertAdjacentHTML('beforeend', '<button id="more">观看 52 秒操作录像 →</button>');
    $('more').onclick = watch;
  }
  requestAnimationFrame(inspect);
}
function toggle(p) {
  panel = p === panel ? '' : p;
  side();
}
$('close').onclick = () => toggle(panel);
$('details').onclick = () => toggle('details');
$('probe').onclick = () => toggle('probe');
function watch() {
  $('guide').close();
  mode = 'replay';
  scene = 'studio';
  panel = '';
  render();
}
$('watch').onclick = watch;
$('help').onclick = () => $('guide').showModal();
$('dismiss').onclick = () => $('guide').close();
$('done').onclick = () => $('copybox').close();
$('save').onclick = () => {
  if (!B) return;
  const link = document.createElement('a');
  link.download = scene + '-' + (pair() ? left + '-vs-' : '') + right + '-' + style + '.png';
  if (!pair()) {
    link.href = asset(right);
    link.click();
    return;
  }
  try {
    pic.toBlob((blob) => {
      link.href = URL.createObjectURL(blob);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 2000);
    });
  } catch {
    note('请通过网站链接保存分屏图。');
  }
};
$('share').onclick = async () => {
  if (location.protocol === 'file:') return note('请将整个展示包发给朋友。');
  const address = url(true);
  try {
    await navigator.clipboard.writeText(address);
    note('已复制当前视图链接');
  } catch {
    $('shareurl').value = address;
    $('copybox').showModal();
    $('shareurl').select();
  }
};
$('expand').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await $('stage').requestFullscreen();
  } catch {
    note('当前浏览器不支持全屏。');
  }
};
document.addEventListener('fullscreenchange', () => {
  closeMenu();
  document.body.append($('menu'));
  inspect();
});
window.addEventListener('resize', () => {
  closeMenu();
  inspect();
});
window.addEventListener('hashchange', readURL);
document.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape') {
    if (anchor) closeMenu();
    else if (!document.fullscreenElement && panel) toggle(panel);
  }
  if (!movie() && e.key.toLowerCase() === 'f') $('expand').click();
  if (!movie() && e.key.toLowerCase() === 'i') $('probe').click();
});
readURL();
