(() => {
  const $ = id => document.getElementById(id);
  const STORAGE = 'still-focus-subject-data-v2';
  const FPKEY = 'still-focus-footprint-v1';
  const LANGUAGE_KEY = 'still-language-v1';
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const read = () => { try { return JSON.parse(localStorage.getItem(FPKEY) || '{}'); } catch { return {}; } };
  const getLang = () => {
    const lang = typeof window.stillGetLanguage === 'function' ? window.stillGetLanguage() : (() => { try { return localStorage.getItem(LANGUAGE_KEY); } catch { return 'ko'; } })();
    return ['ko', 'en', 'ja', 'zh'].includes(lang) ? lang : 'ko';
  };
  const UI_COPY = {
    ko: {
      rest: '휴식일',
      posted: '게시 완료',
      recorded: '기록됨',
      empty: '기록 없음',
      dayTitle: (n, d) => `${n}일 차 · ${d}`,
      tileAria: (n, d) => `${n}일 차 ${d} 미리보기`,
      pickImage: '이미지 파일을 선택해 주세요.',
      noFile: '선택된 파일 없음',
      photoSelected: '사진 선택됨',
      readErr: '사진을 읽지 못했습니다. 다시 선택해 주세요.',
      loadErr: '이미지를 불러오지 못했습니다.',
      showErr: '저장한 사진을 표시하지 못했습니다.',
      storageErr: '사진 저장 공간이 부족합니다. 더 작은 사진을 선택해 주세요.',
      newConfirm: '새 작품을 시작할까요? 공부 시간 기록은 유지됩니다.',
      savedCover: '표지 이미지를 저장했어요.',
      savedReport: '리포트 이미지를 저장했어요.',
      savedBoth: '두 이미지를 모두 저장했어요.',
      saveErr: '이미지를 저장하지 못했어요. 권한을 확인해 주세요.',
      bgNames: { sage: '세이지', night: '나이트', ocean: '오션', sand: '샌드' }
    },
    en: {
      rest: 'Rest day',
      posted: 'Posted',
      recorded: 'Recorded',
      empty: 'No records',
      dayTitle: (n, d) => `Day ${n} · ${d}`,
      tileAria: (n, d) => `Day ${n} ${d} preview`,
      pickImage: 'Please select an image file.',
      noFile: 'No file chosen',
      photoSelected: 'Photo selected',
      readErr: 'Could not read the photo. Please select another one.',
      loadErr: 'Could not load the image.',
      showErr: 'Could not display the saved photo.',
      storageErr: 'Not enough storage space for this photo. Please choose a smaller image.',
      newConfirm: 'Start a new artwork? Your study records will be kept.',
      savedCover: 'Cover image saved.',
      savedReport: 'Report image saved.',
      savedBoth: 'Both images saved.',
      saveErr: 'Could not save images. Please check permissions.',
      bgNames: { sage: 'Sage', night: 'Night', ocean: 'Ocean', sand: 'Sand' }
    },
    ja: {
      rest: '休息日',
      posted: '投稿完了',
      recorded: '記録あり',
      empty: '記録なし',
      dayTitle: (n, d) => `${n}日目 · ${d}`,
      tileAria: (n, d) => `${n}日目 ${d} プレビュー`,
      pickImage: '画像ファイルを選択してください。',
      noFile: 'ファイルが選択されていません',
      photoSelected: '写真を選択済み',
      readErr: '写真を読み込めませんでした。もう一度選択してください。',
      loadErr: '画像を読み込めませんでした。',
      showErr: '保存した写真を表示できませんでした。',
      storageErr: '保存容量が不足しています。より小さい写真を選択してください。',
      newConfirm: '新しい作品を始めますか？学習記録は保持されます。',
      savedCover: '表紙画像を保存しました。',
      savedReport: 'レポート画像を保存しました。',
      savedBoth: '2枚の画像を保存しました。',
      saveErr: '画像を保存できませんでした。権限をご確認ください。',
      bgNames: { sage: 'セージ', night: 'ナイト', ocean: 'オーシャン', sand: 'サンド' }
    },
    zh: {
      rest: '休息日',
      posted: '已发布',
      recorded: '已记录',
      empty: '暂无记录',
      dayTitle: (n, d) => `第 ${n} 天 · ${d}`,
      tileAria: (n, d) => `第 ${n} 天 ${d} 预览`,
      pickImage: '请选择图片文件。',
      noFile: '未选择文件',
      photoSelected: '已选择照片',
      readErr: '无法读取照片，请重新选择。',
      loadErr: '无法加载图片。',
      showErr: '无法显示已保存的照片。',
      storageErr: '照片存储空间不足，请选择更小的图片。',
      newConfirm: '要开始新作品吗？学习时间记录将会保留。',
      savedCover: '已保存封面图片。',
      savedReport: '已保存报告图片。',
      savedBoth: '已保存两张图片。',
      saveErr: '无法保存图片，请检查权限设置。',
      bgNames: { sage: '鼠尾草绿', night: '夜色', ocean: '海洋蓝', sand: '沙色' }
    }
  };
  const uiCopy = () => UI_COPY[getLang()] || UI_COPY.ko;
  const DATE_LOCALES = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', zh: 'zh-CN' };

  let fp = read(), photo = null, selected = 0, bg = 'sage';
  if (!fp.start) fp.start = today();
  if (!fp.tiles) fp.tiles = {};
  if (fp.photoData) { photo = new Image(); photo.onload = () => render(); photo.src = fp.photoData; }

  const persist = () => localStorage.setItem(FPKEY, JSON.stringify(fp));
  const dayAt = i => { const d = new Date(`${fp.start}T12:00:00`); d.setDate(d.getDate() + i); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const getState = () => { try { return JSON.parse(localStorage.getItem(STORAGE) || '{}'); } catch { return {}; } };
  const uiDateLabel = d => new Date(`${d}T12:00:00`).toLocaleDateString(DATE_LOCALES[getLang()] || 'ko-KR', { month: 'short', day: 'numeric', weekday: 'short' });
  const reportDateLabel = d => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' });

  function tileData(i) {
    const day = dayAt(i), s = getState(), subjects = s.subjects || [], seconds = Number(s.dailySeconds?.[day] || 0), by = s.subjectDays?.[day] || {};
    const rows = Object.entries(by).map(([id, v]) => {
      const subj = subjects.find(x => x.id === id);
      const name = !subj || subj.id === 'other' ? 'Other' : subj.name;
      return { name, seconds: Number(v.timer || 0) + Number(v.pomodoro || 0) + Number(v.stopwatch || 0) };
    }).filter(x => x.seconds > 0).sort((a, b) => b.seconds - a.seconds);
    const segments = (s.timeSegments || []).filter(x => {
      const t = new Date(x.start);
      return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}` === day;
    });
    return { day, seconds, rows, segments, rest: !!fp.tiles[day]?.rest, posted: !!fp.tiles[day]?.posted };
  }

  // 인스타그램 프로필 타일 비율(3:4)에 맞춰 사진 중앙을 3:4로 자른 뒤 3×3으로 분할합니다.
  // 게시물은 최신순으로 보이므로 1일 차는 우하단, 9일 차는 좌상단에 배치합니다.
  function photoTileRect(i) {
    if (!photo || !photo.complete || !photo.naturalWidth || !photo.naturalHeight) return null;
    const cropW = Math.min(photo.naturalWidth, photo.naturalHeight * 3 / 4), cropH = cropW * 4 / 3, left = (photo.naturalWidth - cropW) / 2, top = (photo.naturalHeight - cropH) / 2, tileW = cropW / 3, tileH = cropH / 3;
    return { sx: left + (i % 3) * tileW, sy: top + Math.floor(i / 3) * tileH, sw: tileW, sh: tileH };
  }
  function artworkTileIndex(dayIndex) { return 8 - dayIndex; }

  // Keep English text inside generated Cover and Report PNG images.
  const COVER_FONT = '"DIN Alternate", "Bahnschrift", "DIN Condensed", "Arial Narrow", sans-serif';
  function drawCover() {
    const c = $('footprintCover'), x = c.getContext('2d'), d = tileData(selected), i = artworkTileIndex(selected), w = c.width, h = c.height;
    x.clearRect(0, 0, w, h);
    if (photo && photo.complete && photo.naturalWidth) {
      const r = photoTileRect(i);
      x.drawImage(photo, r.sx, r.sy, r.sw, r.sh, 0, 0, w, h);
    } else {
      const colors = { sage: ['#31483d', '#17231f'], night: ['#17233e', '#080d1b'], ocean: ['#285064', '#14232d'], sand: ['#51412d', '#2a241c'] };
      const g = x.createLinearGradient(0, 0, w, h);
      (colors[bg] || colors.sage).forEach((v, j) => g.addColorStop(j, v));
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
      for (let n = 0; n < 130; n++) {
        x.fillStyle = `rgba(255,255,255,${Math.random() * .45})`;
        x.beginPath();
        x.arc(Math.random() * w, Math.random() * h, Math.random() * 3 + 1, 0, Math.PI * 2);
        x.fill();
      }
    }
    x.fillStyle = 'rgba(0,0,0,.26)';
    x.fillRect(0, 0, w, h);
    const scrim = x.createLinearGradient(0, 0, 0, h);
    scrim.addColorStop(0, 'rgba(0,0,0,.38)');
    scrim.addColorStop(0.36, 'rgba(0,0,0,.04)');
    scrim.addColorStop(0.78, 'rgba(0,0,0,.04)');
    scrim.addColorStop(1, 'rgba(0,0,0,.34)');
    x.fillStyle = scrim;
    x.fillRect(0, 0, w, h);
    const mins = Math.round(d.seconds / 60);
    const fmt = n => {
      const total = Math.max(0, Math.round(Number(n) || 0));
      return `${String(Math.floor(total / 60)).padStart(2, '0')}H ${String(total % 60).padStart(2, '0')}M`;
    };
    x.fillStyle = '#fff';
    x.textAlign = 'left';
    x.shadowColor = 'rgba(0,0,0,.78)';
    x.shadowBlur = 18;
    x.shadowOffsetY = 4;
    x.font = `700 50px ${COVER_FONT}`;
    x.fillText(`DAY ${String(selected + 1).padStart(2, '0')}  ·  ${reportDateLabel(d.day).toUpperCase()}`, 70, 134);
    x.font = `800 176px ${COVER_FONT}`;
    x.fillText(d.rest ? 'REST DAY' : fmt(mins), 70, 326);
    x.font = `700 46px ${COVER_FONT}`;
    const longest = Math.max(0, ...d.segments.map(s => (Number(s.end) - Number(s.start)) / 60000));
    x.fillText(d.rest ? 'TAKE A BREATH' : `LONGEST FOCUS  ${fmt(longest)}`, 70, 412);
    x.font = `700 40px ${COVER_FONT}`;
    x.fillText(`${d.rows.length} SUBJECTS  ·  STILL`, 70, h - 68);
    x.shadowOffsetY = 0;
  }

  function drawReport() {
    const c = $('footprintReport'), x = c.getContext('2d'), d = tileData(selected);
    x.fillStyle = '#f4f1e9';
    x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = '#26372e';
    x.font = '600 48px Arial';
    x.fillText('DAILY STUDY REPORT', 70, 105);
    x.font = '28px Arial';
    x.fillText(reportDateLabel(d.day), 70, 155);
    x.font = '600 72px Arial';
    const reportMins = Math.max(0, Math.round(d.seconds / 60));
    x.fillText(`${Math.floor(reportMins / 60)}H ${reportMins % 60}M`, 70, 270);
    x.font = '24px Arial';
    x.fillText('TOTAL STUDY TIME', 70, 315);
    x.fillStyle = '#879b88';
    x.fillRect(70, 365, 940, 3);
    x.fillStyle = '#26372e';
    x.font = '600 34px Arial';
    x.fillText('SUBJECT BREAKDOWN', 70, 435);
    const total = d.rows.reduce((a, b) => a + b.seconds, 0) || 1;
    d.rows.slice(0, 5).forEach((r, i) => {
      const y = 500 + i * 105;
      x.font = '26px Arial';
      x.fillText(r.name, 70, y);
      x.fillStyle = '#d8ddd4';
      x.fillRect(330, y - 25, 650, 24);
      x.fillStyle = '#829b86';
      x.fillRect(330, y - 25, 650 * r.seconds / total, 24);
      x.fillStyle = '#26372e';
      x.textAlign = 'right';
      x.fillText(`${Math.round(r.seconds / 60)} MIN`, 1010, y);
      x.textAlign = 'left';
    });
    const base = 1030;
    x.fillStyle = '#26372e';
    x.font = '600 34px Arial';
    x.fillText('FOCUS SESSIONS', 70, base);
    d.segments.slice(0, 5).forEach((s, i) => {
      const y = base + 65 + i * 48;
      x.font = '24px Arial';
      x.fillText(`${new Date(s.start).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}  —  ${Math.round((s.end - s.start) / 60000)} MIN`, 70, y);
    });
    if (!d.rows.length) {
      x.font = '26px Arial';
      x.fillText(d.rest ? 'A DAY TO REST' : 'No study records yet', 70, 560);
    }
    x.font = '22px Arial';
    x.fillStyle = '#788078';
    x.fillText('MADE WITH STILL  ·  FOCUS FOOTPRINT', 70, 1390);
  }

  function render() {
    const grid = $('footprintGrid');
    const copy = uiCopy();
    grid.innerHTML = '';
    let count = 0;
    for (let position = 0; position < 9; position++) {
      const dayIndex = 8 - position, d = tileData(dayIndex), b = document.createElement('button');
      const dLabel = uiDateLabel(d.day);
      b.type = 'button';
      b.className = 'footprint-tile' + (dayIndex === selected ? ' selected' : '') + (d.posted ? ' done' : '');
      b.setAttribute('aria-label', copy.tileAria(dayIndex + 1, dLabel));
      const thumb = document.createElement('canvas');
      thumb.width = 300;
      thumb.height = 400;
      thumb.className = 'footprint-thumb';
      drawThumb(thumb, artworkTileIndex(dayIndex), d, dayIndex);
      const label = document.createElement('span');
      label.className = 'footprint-thumb-label';
      label.textContent = `${dayIndex + 1} · ${d.rest ? copy.rest : d.posted ? copy.posted : dLabel}`;
      b.append(thumb, label);
      b.addEventListener('click', () => { selected = dayIndex; render(); });
      grid.append(b);
      if (d.posted) count++;
    }
    $('footprintProgress').textContent = `${count} / 9`;
    $('footprintStart').value = fp.start;
    const selectedData = tileData(selected);
    $('footprintDayTitle').textContent = copy.dayTitle(selected + 1, uiDateLabel(dayAt(selected)));
    $('footprintDayState').textContent = selectedData.posted ? copy.posted : selectedData.rest ? copy.rest : selectedData.seconds > 0 ? copy.recorded : copy.empty;
    const restBtn = $('footprintRest');
    if (restBtn) {
      restBtn.classList.toggle('is-checked', selectedData.rest);
      restBtn.setAttribute('aria-checked', String(selectedData.rest));
    }
    if ($('footprintPhotoName')) {
      $('footprintPhotoName').textContent = fp.photoData ? (fp.photoName || copy.photoSelected) : copy.noFile;
    }
    if ($('footprintSettingsSummary')) {
      const bgLabel = fp.photoData ? (fp.photoName || copy.photoSelected) : ((copy.bgNames && copy.bgNames[bg]) || bg);
      $('footprintSettingsSummary').textContent = `${bgLabel} · ${fp.start}`;
    }
    document.querySelectorAll('[data-footprint-bg]').forEach(btn => {
      btn.classList.toggle('active', !fp.photoData && btn.dataset.footprintBg === bg);
    });
    drawCover();
    drawReport();
  }

  function drawThumb(c, i, d, dayIndex) {
    const x = c.getContext('2d'), w = c.width, h = c.height;
    x.clearRect(0, 0, w, h);
    if (photo && photo.complete && photo.naturalWidth) {
      const r = photoTileRect(i);
      x.drawImage(photo, r.sx, r.sy, r.sw, r.sh, 0, 0, w, h);
    } else {
      const colors = { sage: ['#31483d', '#17231f'], night: ['#17233e', '#080d1b'], ocean: ['#285064', '#14232d'], sand: ['#51412d', '#2a241c'] }, g = x.createLinearGradient(0, 0, w, h);
      (colors[bg] || colors.sage).forEach((v, j) => g.addColorStop(j, v));
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    }
    x.fillStyle = 'rgba(0,0,0,.29)';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#fff';
    x.shadowColor = 'rgba(0,0,0,.78)';
    x.shadowBlur = 8;
    x.font = `700 30px ${COVER_FONT}`;
    x.textAlign = 'left';
    x.fillText(`DAY ${String(dayIndex + 1).padStart(2, '0')}`, 16, 40);
    x.font = `800 40px ${COVER_FONT}`;
    const mins = Math.round(d.seconds / 60), value = d.rest ? 'REST' : `${Math.floor(mins / 60)}H ${mins % 60}M`;
    x.fillText(value, 16, 92);
    if (d.posted) {
      x.fillStyle = '#fff';
      x.beginPath();
      x.arc(w - 25, 25, 13, 0, Math.PI * 2);
      x.fill();
      x.fillStyle = '#24382d';
      x.font = 'bold 18px Arial';
      x.fillText('✓', w - 32, 32);
    }
  }

  function notifyUser(message) {
    const toast = $('toast');
    if (toast) {
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(notifyUser.timeout);
      notifyUser.timeout = setTimeout(() => toast.classList.remove('show'), 2400);
    } else {
      alert(message);
    }
  }
  function canvasToBlob(canvas) {
    return new Promise((resolve, reject) => {
      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob(blob => {
          if (blob) resolve(blob);
          else reject(new Error('Canvas export failed'));
        }, 'image/png');
        return;
      }
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const parts = dataUrl.split(',');
        const bin = atob(parts[1]);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        resolve(new Blob([arr], { type: 'image/png' }));
      } catch (err) {
        reject(err);
      }
    });
  }
  function triggerBlobDownload(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.download = name;
    a.href = url;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  async function downloadImages(items, successKey) {
    const copy = uiCopy();
    const stillSys = window.Capacitor?.Plugins?.StillSystem;
    if (stillSys && typeof stillSys.saveImages === 'function') {
      try {
        const payload = items.map(({ canvas, name }) => ({
          fileName: name,
          base64: canvas.toDataURL('image/png')
        }));
        const res = await stillSys.saveImages({ images: payload });
        markSelectedPosted();
        if (res?.destination !== 'share') {
          notifyUser(copy[successKey]);
        }
        return;
      } catch (err) {
        notifyUser(copy.saveErr);
        return;
      }
    }

    try {
      const blobs = await Promise.all(items.map(item => canvasToBlob(item.canvas)));
      const isMobileTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
        /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '');
      if (isMobileTouch && typeof navigator.canShare === 'function' && typeof File === 'function') {
        const files = blobs.map((blob, i) => new File([blob], items[i].name, { type: 'image/png' }));
        if (navigator.canShare({ files })) {
          try {
            await navigator.share({ files, title: 'STILL · Focus Footprint' });
            markSelectedPosted();
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }
      }

      blobs.forEach((blob, idx) => {
        if (idx === 0) triggerBlobDownload(blob, items[idx].name);
        else setTimeout(() => triggerBlobDownload(blob, items[idx].name), idx * 350);
      });
      markSelectedPosted();
      notifyUser(copy[successKey]);
    } catch {
      notifyUser(copy.saveErr);
    }
  }

  $('footprintPhoto').addEventListener('change', e => {
    const f = e.target.files?.[0];
    if (!f) return;
    const copy = uiCopy();
    if (!f.type.startsWith('image/')) { alert(copy.pickImage); return; }
    const reader = new FileReader();
    reader.onerror = () => alert(uiCopy().readErr);
    reader.onload = () => {
      const im = new Image();
      im.onerror = () => alert(uiCopy().loadErr);
      im.onload = () => {
        try {
          const max = 1800, scale = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), cw = Math.max(1, Math.round(im.naturalWidth * scale)), ch = Math.max(1, Math.round(im.naturalHeight * scale)), tmp = document.createElement('canvas');
          tmp.width = cw;
          tmp.height = ch;
          tmp.getContext('2d').drawImage(im, 0, 0, cw, ch);
          const data = tmp.toDataURL('image/jpeg', .88);
          fp.photoData = data;
          fp.photoName = f.name;
          persist();
          photo = new Image();
          photo.onload = () => render();
          photo.onerror = () => alert(uiCopy().showErr);
          photo.src = data;
        } catch (err) {
          alert(uiCopy().storageErr);
        }
      };
      im.src = reader.result;
    };
    reader.readAsDataURL(f);
  });

  $('footprintSettingsToggle')?.addEventListener('click', () => {
    const body = $('footprintSettingsBody');
    const toggle = $('footprintSettingsToggle');
    if (!body || !toggle) return;
    body.hidden = !body.hidden;
    toggle.setAttribute('aria-expanded', String(!body.hidden));
  });
  $('footprintPhotoBtn')?.addEventListener('click', () => $('footprintPhoto')?.click());
  document.querySelectorAll('[data-footprint-bg]').forEach(b => b.addEventListener('click', () => { bg = b.dataset.footprintBg; fp.photoData = ''; fp.photoName = ''; persist(); render(); }));
  $('footprintStart').addEventListener('change', e => { if (e.target.value) { fp.start = e.target.value; selected = 0; persist(); render(); } });
  $('footprintRest').addEventListener('click', () => {
    const d = dayAt(selected);
    const nextRest = !fp.tiles[d]?.rest;
    const nextTile = { ...(fp.tiles[d] || {}), rest: nextRest };
    if (!nextRest) delete nextTile.rest;
    if (!nextTile.rest && !nextTile.posted) delete fp.tiles[d];
    else fp.tiles[d] = nextTile;
    persist();
    render();
  });
  $('footprintNew').addEventListener('click', () => { if (!confirm(uiCopy().newConfirm)) return; fp = { ...fp, start: today(), tiles: {} }; selected = 0; persist(); render(); });
  function markSelectedPosted() {
    const d = dayAt(selected);
    if (!fp.tiles[d]?.posted) {
      fp.tiles[d] = { ...(fp.tiles[d] || {}), posted: true };
      persist();
      render();
    }
  }
  $('downloadCover').addEventListener('click', () => {
    downloadImages([{ canvas: $('footprintCover'), name: `still-footprint-${dayAt(selected)}-cover.png` }], 'savedCover');
  });
  $('downloadReport').addEventListener('click', () => {
    downloadImages([{ canvas: $('footprintReport'), name: `still-footprint-${dayAt(selected)}-report.png` }], 'savedReport');
  });
  $('downloadBoth').addEventListener('click', () => {
    downloadImages([
      { canvas: $('footprintCover'), name: `still-footprint-${dayAt(selected)}-cover.png` },
      { canvas: $('footprintReport'), name: `still-footprint-${dayAt(selected)}-report.png` }
    ], 'savedBoth');
  });

  window.addEventListener('still:language-change', () => render());
  window.addEventListener('still:records-updated', () => render());
  window.addEventListener('still:screen-change', e => { if (e.detail?.target === 'footprint') render(); });
  window.addEventListener('still:records-reset', () => {
    fp = { start: today(), tiles: {} };
    photo = null;
    selected = 0;
    bg = 'sage';
    if ($('footprintPhoto')) $('footprintPhoto').value = '';
    render();
  });

  render();
})();
