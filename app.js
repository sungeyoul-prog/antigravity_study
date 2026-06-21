/**
 * MoodTune - Core Application Logic
 * 상태 관리, 폼 처리, 달력 렌더링, 즐겨찾기 연동 및 UI 동작을 제어합니다.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 상태 변수 ---
  let selectedMood = null;
  let favorites = [];
  let records = {};
  
  // 달력 상태
  const today = new Date();
  let currentYear = today.getFullYear();
  let currentMonth = today.getMonth(); // 0 ~ 11

  // 감정별 HSL/Hex 테마 컬러 맵 (CSS와 연동)
  const moodThemeColors = {
    행복: { hex: '#facc15', rgb: '250, 204, 21' },
    슬픔: { hex: '#3b82f6', rgb: '59, 130, 246' },
    화남: { hex: '#ef4444', rgb: '239, 68, 68' },
    피곤: { hex: '#c084fc', rgb: '192, 132, 252' },
    평온: { hex: '#10b981', rgb: '16, 185, 129' },
    신남: { hex: '#ec4899', rgb: '236, 72, 153' },
    불안: { hex: '#f97316', rgb: '249, 115, 22' },
    설렘: { hex: '#f472b6', rgb: '244, 114, 182' }
  };

  const moodEmojis = {
    행복: '😊',
    슬픔: '😭',
    화남: '😡',
    피곤: '🥱',
    평온: '😌',
    신남: '😆',
    불안: '😰',
    설렘: '🥰'
  };

  // --- DOM 요소 참조 ---
  const todayDateText = document.getElementById('today-date-text');
  const moodButtons = document.querySelectorAll('.mood-btn');
  const memoInput = document.getElementById('memo-input');
  const charCounter = document.getElementById('char-counter');
  const submitBtn = document.getElementById('submit-btn');
  
  // 탭 관련
  const tabRecommend = document.getElementById('tab-recommend');
  const tabCalendar = document.getElementById('tab-calendar');
  const contentRecommend = document.getElementById('content-recommend');
  const contentCalendar = document.getElementById('content-calendar');
  
  // 플레이리스트 및 즐겨찾기 영역
  const playlistResults = document.getElementById('playlist-results');
  const favList = document.getElementById('fav-list');
  
  // 달력 영역
  const calMonthYear = document.getElementById('cal-month-year');
  const prevMonthBtn = document.getElementById('prev-month');
  const nextMonthBtn = document.getElementById('next-month');
  const calendarDaysGrid = document.getElementById('calendar-days-grid');
  
  // 모달 영역
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDate = document.getElementById('modal-date');
  const modalMoodBadge = document.getElementById('modal-mood-badge');
  const modalMemoContent = document.getElementById('modal-memo-content');
  const modalPlaylistList = document.getElementById('modal-playlist-list');
  const modalThemeColor = document.getElementById('modal-card');

  // --- 초기화 작업 ---
  function init() {
    loadLocalStorage();
    setTodayDateDisplay();
    setupEventListeners();
    
    // 오늘 날짜 문자열 키 구하기
    const todayStr = getLocalDateString(today);
    
    // 이미 오늘 작성한 기록이 있다면 복원해서 보여주기
    if (records[todayStr]) {
      const todayRecord = records[todayStr];
      restoreTodayRecord(todayRecord);
      showToast('오늘 기록한 감정과 플레이리스트를 불러왔습니다.');
    }
    
    renderCalendar(currentYear, currentMonth);
    renderFavorites();
    lucide.createIcons();
  }

  // --- LocalStorage 연동 ---
  function loadLocalStorage() {
    try {
      const savedFavorites = localStorage.getItem('moodtune_favorites');
      const savedRecords = localStorage.getItem('moodtune_records');
      
      favorites = savedFavorites ? JSON.parse(savedFavorites) : [];
      records = savedRecords ? JSON.parse(savedRecords) : {};
    } catch (e) {
      console.error('LocalStorage 로딩 오류:', e);
      favorites = [];
      records = {};
    }
  }

  function saveFavorites() {
    localStorage.setItem('moodtune_favorites', JSON.stringify(favorites));
  }

  function saveRecords() {
    localStorage.setItem('moodtune_records', JSON.stringify(records));
  }

  // --- 날짜 도우미 함수 ---
  function getLocalDateString(dateObj) {
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function setTodayDateDisplay() {
    const daysOfWeek = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const date = today.getDate();
    const dayName = daysOfWeek[today.getDay()];
    
    if (todayDateText) {
      todayDateText.innerHTML = `<span>${year}년</span> ${month}월 ${date}일 ${dayName}`;
    }
  }

  // --- 공통 알림(Toast) 표시 ---
  function showToast(message, isError = false) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'error' : ''}`;
    
    const iconName = isError ? 'alert-circle' : 'info';
    toast.innerHTML = `<i data-lucide="${iconName}"></i><span>${message}</span>`;
    
    container.appendChild(toast);
    lucide.createIcons();

    // 3초 후 토스트 제거
    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s forwards';
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, 3000);
  }

  // CSS fadeOut 키프레임 동적 삽입
  if (!document.getElementById('toast-fadeout-style')) {
    const style = document.createElement('style');
    style.id = 'toast-fadeout-style';
    style.textContent = `
      @keyframes fadeOut {
        to { opacity: 0; transform: translate(-50%, -20px); }
      }
    `;
    document.head.appendChild(style);
  }

  // --- 이벤트 리스너 설정 ---
  function setupEventListeners() {
    // 1. 감정 버튼 클릭 이벤트
    moodButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const mood = btn.getAttribute('data-mood');
        selectMoodTheme(mood);
      });
    });

    // 2. 메모 입력 글자 수 카운팅
    memoInput.addEventListener('input', (e) => {
      let text = e.target.value;
      if (text.length > 50) {
        text = text.substring(0, 50);
        e.target.value = text;
      }
      const len = text.length;
      charCounter.textContent = `${len} / 50`;
      
      if (len >= 45) {
        charCounter.classList.add('warning');
      } else {
        charCounter.classList.remove('warning');
      }
    });

    // 3. 폼 제출 (추천 받기)
    submitBtn.addEventListener('click', handleFormSubmit);

    // 4. 탭 전환
    tabRecommend.addEventListener('click', () => switchTab('recommend'));
    tabCalendar.addEventListener('click', () => switchTab('calendar'));

    // 5. 달력 달 이동
    prevMonthBtn.addEventListener('click', () => navigateMonth(-1));
    nextMonthBtn.addEventListener('click', () => navigateMonth(1));

    // 6. 모달 닫기
    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // --- 감정 선택 처리 ---
  function selectMoodTheme(mood) {
    selectedMood = mood;
    
    // 버튼 클래스 업데이트
    moodButtons.forEach(btn => {
      if (btn.getAttribute('data-mood') === mood) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // CSS 변수 동적 업데이트 (--theme-color 및 glow)
    const colorInfo = moodThemeColors[mood];
    if (colorInfo) {
      document.documentElement.style.setProperty('--theme-color', colorInfo.hex);
      document.documentElement.style.setProperty('--theme-color-rgb', colorInfo.rgb);
    }
  }

  // --- 탭 전환 로직 ---
  function switchTab(tabName) {
    if (tabName === 'recommend') {
      tabRecommend.classList.add('active');
      tabCalendar.classList.remove('active');
      contentRecommend.classList.add('active');
      contentCalendar.classList.remove('active');
    } else {
      tabRecommend.classList.remove('active');
      tabCalendar.classList.add('active');
      contentRecommend.classList.remove('active');
      contentCalendar.classList.add('active');
      // 달력 탭 선택 시 캘린더 리렌더링
      renderCalendar(currentYear, currentMonth);
    }
  }

  // --- 오늘 등록된 기록 복원 및 표시 ---
  function restoreTodayRecord(record) {
    selectMoodTheme(record.mood);
    memoInput.value = record.memo;
    charCounter.textContent = `${record.memo.length} / 50`;
    
    renderPlaylists(record.playlists);
  }

  // --- 폼 제출 및 추천 받기 ---
  function handleFormSubmit() {
    if (!selectedMood) {
      showToast('오늘 감정을 선택해주세요', true);
      
      // 감정 버튼 영역으로 스크롤 및 진동/강조 효과 구현 가능
      const moodSection = document.querySelector('.mood-grid');
      moodSection.style.animation = 'shake 0.4s ease-in-out';
      moodSection.addEventListener('animationend', () => {
        moodSection.style.animation = '';
      });
      return;
    }

    const memoText = memoInput.value.trim();
    
    // 플레이리스트 매칭
    const recommended = window.MoodTunePlaylists.getPlaylistsForMood(selectedMood, memoText);
    
    // 기록 저장
    const todayStr = getLocalDateString(today);
    const newRecord = {
      date: todayStr,
      mood: selectedMood,
      memo: memoText,
      playlists: recommended
    };

    records[todayStr] = newRecord;
    saveRecords();
    
    // UI 업데이트
    renderPlaylists(recommended);
    renderCalendar(currentYear, currentMonth);
    
    showToast('감정이 기록되었고 플레이리스트가 추천되었습니다!');
    
    // 결과 탭으로 전환
    switchTab('recommend');
  }

  // shake 애니메이션 CSS 추가
  if (!document.getElementById('shake-style')) {
    const style = document.createElement('style');
    style.id = 'shake-style';
    style.textContent = `
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20%, 60% { transform: translateX(-6px); }
        40%, 80% { transform: translateX(6px); }
      }
    `;
    document.head.appendChild(style);
  }

  // --- 플레이리스트 렌더링 ---
  function renderPlaylists(playlists) {
    if (!playlists || playlists.length === 0) {
      playlistResults.innerHTML = `
        <div class="empty-state">
          <i data-lucide="music" class="empty-icon"></i>
          <p>오늘의 감정을 기록하면 맞춤형 플레이리스트가 추천됩니다.</p>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    let html = '<div class="playlist-list">';
    
    playlists.forEach(pl => {
      const isFav = favorites.some(fav => fav.id === pl.id);
      
      // 플레이리스트 카드 렌더링
      html += `
        <div class="playlist-card" data-playlist-id="${pl.id}">
          <div class="playlist-cover-wrapper">
            <div class="playlist-cover">
              <i data-lucide="disc"></i>
            </div>
          </div>
          <div class="playlist-info">
            <div class="playlist-title-row">
              <div class="playlist-title" title="${pl.title}">${pl.title}</div>
            </div>
            <div class="playlist-description" title="${pl.description}">${pl.description}</div>
            <div class="playlist-meta">
              <i data-lucide="music-2" style="width:12px;height:12px;"></i>
              <span>${pl.trackCount} Tracks</span>
            </div>
          </div>
          <div class="playlist-actions">
            <a href="${pl.spotifyUrl}" target="_blank" class="btn-link spotify" title="Spotify에서 듣기">
              <i data-lucide="play" style="width:16px;height:16px;fill:currentColor;"></i>
            </a>
            <a href="${pl.youtubeUrl}" target="_blank" class="btn-link youtube" title="YouTube에서 듣기">
              <i data-lucide="video" style="width:16px;height:16px;"></i>
            </a>
            <button class="btn-fav ${isFav ? 'active' : ''}" data-playlist-id="${pl.id}" title="마음에 들어요">
              <i data-lucide="heart" style="width:18px;height:18px;"></i>
            </button>
          </div>
        </div>
      `;
    });

    html += '</div>';
    playlistResults.innerHTML = html;
    lucide.createIcons();

    // 즐겨찾기 버튼 이벤트 바인딩
    playlistResults.querySelectorAll('.btn-fav').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const playlistId = btn.getAttribute('data-playlist-id');
        toggleFavorite(playlistId, playlists);
      });
    });
  }

  // --- 즐겨찾기 토글 기능 ---
  function toggleFavorite(playlistId, sourceList) {
    const isFav = favorites.some(fav => fav.id === playlistId);
    
    if (isFav) {
      // 즐겨찾기 해제
      favorites = favorites.filter(fav => fav.id !== playlistId);
      showToast('즐겨찾기에서 제거되었습니다.');
    } else {
      // 즐겨찾기 등록
      // 전체 플레이리스트 데이터 풀에서 객체 찾기
      let playlistObj = sourceList.find(pl => pl.id === playlistId);
      if (!playlistObj) {
        // 백업으로 전체 목록에서 스캔
        for (const moodKey in window.MoodTunePlaylists.playlistsData) {
          const found = window.MoodTunePlaylists.playlistsData[moodKey].find(pl => pl.id === playlistId);
          if (found) {
            playlistObj = { ...found, moodTag: moodKey };
            break;
          }
        }
      } else {
        playlistObj = { ...playlistObj, moodTag: selectedMood };
      }

      if (playlistObj) {
        favorites.push(playlistObj);
        showToast('즐겨찾기에 등록되었습니다.');
      }
    }

    saveFavorites();
    renderFavorites();
    
    // 추천 결과 리스트 상태 동기화 리렌더링
    const todayStr = getLocalDateString(today);
    if (records[todayStr]) {
      renderPlaylists(records[todayStr].playlists);
    } else if (selectedMood) {
      // 폼은 썼으나 아직 제출 안 한 상태 대응
      const currentRecs = window.MoodTunePlaylists.getPlaylistsForMood(selectedMood, memoInput.value.trim());
      renderPlaylists(currentRecs);
    }
  }

  // --- 즐겨찾기 목록 렌더링 ---
  function renderFavorites() {
    if (!favList) return;

    if (favorites.length === 0) {
      favList.innerHTML = `
        <div class="empty-state" style="padding: 30px 10px;">
          <i data-lucide="heart" class="empty-icon" style="font-size:2rem;margin-bottom:12px;"></i>
          <p style="font-size:0.85rem;">마음에 드는 플레이리스트를<br>즐겨찾기에 담아보세요.</p>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    let html = '';
    favorites.forEach(fav => {
      const moodColor = moodThemeColors[fav.moodTag || '행복']?.hex || '#a855f7';
      const moodEmoji = moodEmojis[fav.moodTag || '행복'] || '🎵';
      
      html += `
        <div class="fav-item">
          <div class="fav-item-info">
            <div class="fav-item-title" title="${fav.title}">${fav.title}</div>
            <span class="fav-item-mood" style="border-left: 2px solid ${moodColor}">
              <span>${moodEmoji}</span><span>${fav.moodTag || '기타'}</span>
            </span>
          </div>
          <div class="playlist-actions" style="gap:6px;">
            <a href="${fav.spotifyUrl}" target="_blank" class="btn-link spotify" style="width:28px;height:28px;" title="Spotify">
              <i data-lucide="play" style="width:12px;height:12px;fill:currentColor;"></i>
            </a>
            <a href="${fav.youtubeUrl}" target="_blank" class="btn-link youtube" style="width:28px;height:28px;" title="YouTube">
              <i data-lucide="video" style="width:12px;height:12px;"></i>
            </a>
            <button class="btn-fav active" data-playlist-id="${fav.id}" style="padding: 2px;" title="해제">
              <i data-lucide="heart-off" style="width:14px;height:14px;"></i>
            </button>
          </div>
        </div>
      `;
    });

    favList.innerHTML = html;
    lucide.createIcons();

    // 즐겨찾기 목록 내의 해제 버튼 리스너 바인딩
    favList.querySelectorAll('.btn-fav').forEach(btn => {
      btn.addEventListener('click', () => {
        const playlistId = btn.getAttribute('data-playlist-id');
        toggleFavorite(playlistId, favorites);
      });
    });
  }

  // --- 달력 네비게이션 ---
  function navigateMonth(direction) {
    currentMonth += direction;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear -= 1;
    } else if (currentMonth > 11) {
      currentMonth = 0;
      currentYear += 1;
    }
    renderCalendar(currentYear, currentMonth);
  }

  // --- 달력 렌더링 ---
  function renderCalendar(year, month) {
    if (!calendarDaysGrid) return;
    
    // 달력 연/월 헤더 갱신
    calMonthYear.textContent = `${year}년 ${String(month + 1).padStart(2, '0')}월`;

    // 달력 칸 비우기
    calendarDaysGrid.innerHTML = '';

    // 이번 달 첫째 날 객체 생성
    const firstDay = new Date(year, month, 1);
    // 첫째 날 요일 인덱스 (0: 일, 1: 월 ... 6: 토)
    const startDayIndex = firstDay.getDay();

    // 이번 달 마지막 날짜 구하기
    const lastDay = new Date(year, month + 1, 0);
    const totalDays = lastDay.getDate();

    // 1. 첫째 날 이전의 빈 칸 추가
    for (let i = 0; i < startDayIndex; i++) {
      const emptyCell = document.createElement('div');
      emptyCell.className = 'cal-cell empty';
      calendarDaysGrid.appendChild(emptyCell);
    }

    // 2. 1일부터 말일까지 셀 추가
    for (let dayNum = 1; dayNum <= totalDays; dayNum++) {
      const cell = document.createElement('div');
      cell.className = 'cal-cell';
      
      const dayNumSpan = document.createElement('span');
      dayNumSpan.className = 'cal-day-num';
      dayNumSpan.textContent = dayNum;
      cell.appendChild(dayNumSpan);

      // 날짜 문자열 키 생성 (yyyy-mm-dd)
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      
      // 만약 오늘 날짜라면 하이라이트 클래스 적용
      const todayStr = getLocalDateString(today);
      if (dateStr === todayStr) {
        cell.classList.add('today-cell');
        // 오늘 날짜 보더/글로우 스타일 적용을 위해 CSS용 인라인 속성
        cell.style.border = '1px dashed var(--theme-color)';
      }

      // 해당 일자에 감정 기록이 있는지 확인
      if (records[dateStr]) {
        const record = records[dateStr];
        cell.classList.add('logged');
        cell.setAttribute('data-mood', record.mood);
        
        // 감정 이모지 표시
        const emojiDiv = document.createElement('div');
        emojiDiv.className = 'cal-cell-emoji';
        emojiDiv.textContent = moodEmojis[record.mood] || '🎵';
        cell.appendChild(emojiDiv);

        // 클릭 시 기록 상세 팝업 열기
        cell.addEventListener('click', () => {
          openRecordModal(record);
        });
      } else {
        // 기록이 없는 날짜 클릭 시 기록 유도
        cell.addEventListener('click', () => {
          // 클릭한 날짜가 오늘이라면 폼 포커싱
          if (dateStr === todayStr) {
            memoInput.focus();
            showToast('감정을 입력해 오늘 하루를 기록해보세요!');
          } else {
            showToast(`${dayNum}일 기록이 없습니다. 감정 다이어리는 오늘 날짜만 쓸 수 있어요.`);
          }
        });
      }

      calendarDaysGrid.appendChild(cell);
    }
  }

  // --- 기록 상세 모달 열기 ---
  function openRecordModal(record) {
    if (!modalOverlay) return;

    // 날짜 포맷 변환 (2026-06-21 -> 2026년 06월 21일)
    const parts = record.date.split('-');
    const formattedDate = `${parts[0]}년 ${parts[1]}월 ${parts[2]}일`;
    
    modalDate.textContent = formattedDate;
    
    // 감정 배치 세팅
    const emoji = moodEmojis[record.mood] || '🎵';
    modalMoodBadge.innerHTML = `<span>${emoji}</span> <span>${record.mood}</span>`;
    
    // 테마 컬러 모달 카드 보더에 적용
    const colorInfo = moodThemeColors[record.mood] || moodThemeColors['행복'];
    modalThemeColor.style.borderColor = colorInfo.hex;
    modalThemeColor.style.boxShadow = `0 25px 50px rgba(0,0,0,0.5), 0 0 40px rgba(${colorInfo.rgb}, 0.15)`;
    
    // 메모 본문
    modalMemoContent.textContent = record.memo || '(입력한 메모가 없습니다)';
    
    // 추천 플레이리스트 항목 나열
    let plHtml = '';
    if (record.playlists && record.playlists.length > 0) {
      record.playlists.forEach(pl => {
        const isFav = favorites.some(fav => fav.id === pl.id);
        
        plHtml += `
          <div class="fav-item" style="background: rgba(255,255,255,0.01); border-color: rgba(255,255,255,0.05); margin-bottom:8px;">
            <div class="fav-item-info">
              <div class="fav-item-title" style="font-size: 0.85rem;" title="${pl.title}">${pl.title}</div>
            </div>
            <div class="playlist-actions" style="gap:6px;">
              <a href="${pl.spotifyUrl}" target="_blank" class="btn-link spotify" style="width:26px;height:26px;" title="Spotify">
                <i data-lucide="play" style="width:10px;height:10px;fill:currentColor;"></i>
              </a>
              <a href="${pl.youtubeUrl}" target="_blank" class="btn-link youtube" style="width:26px;height:26px;" title="YouTube">
                <i data-lucide="video" style="width:10px;height:10px;"></i>
              </a>
              <button class="btn-modal-fav ${isFav ? 'active' : ''}" data-playlist-id="${pl.id}" style="background:none; border:none; cursor:pointer; color: ${isFav ? 'var(--color-excited)' : 'var(--text-muted)'}; padding:2px;" title="마음에 들어요">
                <i data-lucide="heart" style="width:14px;height:14px; ${isFav ? 'fill:currentColor;' : ''}"></i>
              </button>
            </div>
          </div>
        `;
      });
    } else {
      plHtml = '<p style="font-size:0.85rem;color:var(--text-muted);">추천된 플레이리스트 정보가 없습니다.</p>';
    }
    
    modalPlaylistList.innerHTML = plHtml;
    lucide.createIcons();

    // 모달 내부 즐겨찾기 클릭 제어
    modalPlaylistList.querySelectorAll('.btn-modal-fav').forEach(btn => {
      btn.addEventListener('click', () => {
        const playlistId = btn.getAttribute('data-playlist-id');
        toggleFavorite(playlistId, record.playlists);
        
        // 즐겨찾기 변경 후 모달 내부 버튼 아이콘 상태 갱신
        const isNowFav = favorites.some(fav => fav.id === playlistId);
        btn.classList.toggle('active', isNowFav);
        btn.style.color = isNowFav ? 'var(--color-excited)' : 'var(--text-muted)';
        
        const iconSvg = btn.querySelector('svg');
        if (iconSvg) {
          if (isNowFav) {
            iconSvg.style.fill = 'currentColor';
          } else {
            iconSvg.style.fill = 'none';
          }
        }
      });
    });

    // 모달 활성화
    modalOverlay.classList.add('active');
  }

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  }

  // --- 초기화 호출 ---
  init();
});
