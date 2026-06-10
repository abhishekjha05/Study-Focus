// Study Focus - Professional Pomodoro Timer
class StudyFocusApp {
  constructor() {
    this.state = {
      running: false,
      sessionType: 'focus', // 'focus', 'short', 'long'
      timeLeft: 25 * 60,
      cycles: 0,
      dailyStats: this.loadDailyStats(),
      theme: this.loadTheme(),
    };

    this.settings = {
      focusDuration: 25,
      shortBreakDuration: 5,
      longBreakDuration: 15,
      cyclesUntilLong: 4,
      notificationsEnabled: true,
      soundAlertEnabled: true,
    };

    this.audioMap = {};
    this.currentAudio = null;
    this.timerInterval = null;
    this.tasks = this.loadTasks();

    this.init();
  }

  init() {
    this.cacheElements();
    this.loadSettings();
    this.setupEventListeners();
    this.setupAudio();
    this.applyTheme();
    this.render();
  }

  cacheElements() {
    this.elements = {
      timeDisplay: document.getElementById('timeDisplay'),
      sessionIndicator: document.getElementById('sessionIndicator'),
      sessionInfo: document.getElementById('sessionInfo'),
      cyclesInfo: document.getElementById('cyclesInfo'),
      startPauseBtn: document.getElementById('startPauseBtn'),
      skipBtn: document.getElementById('skipBtn'),
      resetBtn: document.getElementById('resetBtn'),
      themeToggleBtn: document.getElementById('themeToggleBtn'),
      settingsBtn: document.getElementById('settingsBtn'),
      statsBtn: document.getElementById('statsBtn'),
      settingsModal: document.getElementById('settingsModal'),
      statsModal: document.getElementById('statsModal'),
      closeSettingsBtn: document.getElementById('closeSettingsBtn'),
      closeStatsBtn: document.getElementById('closeStatsBtn'),
      focusModeBtn: document.getElementById('focusModeBtn'),
      resetAllBtn: document.getElementById('resetAllBtn'),
      taskForm: document.getElementById('taskForm'),
      taskInput: document.getElementById('taskInput'),
      taskList: document.getElementById('taskList'),
      notesArea: document.getElementById('notesArea'),
      soundRadios: document.querySelectorAll('input[name="sound"]'),
      volumeSlider: document.getElementById('volumeSlider'),
      volumePercent: document.getElementById('volumePercent'),
      customAudioInput: document.getElementById('customAudioInput'),
      focusDurationInput: document.getElementById('focusDurationInput'),
      shortBreakInput: document.getElementById('shortBreakInput'),
      longBreakInput: document.getElementById('longBreakInput'),
      cyclesInput: document.getElementById('cyclesInput'),
      notificationsToggle: document.getElementById('notificationsToggle'),
      soundToggle: document.getElementById('soundToggle'),
      progressRing: document.getElementById('progressRing'),
    };
  }

  setupEventListeners() {
    this.elements.startPauseBtn.addEventListener('click', () => this.toggleTimer());
    this.elements.skipBtn.addEventListener('click', () => this.skipSession());
    this.elements.resetBtn.addEventListener('click', () => this.resetSession());
    this.elements.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    this.elements.settingsBtn.addEventListener('click', () => this.openSettingsModal());
    this.elements.statsBtn.addEventListener('click', () => this.openStatsModal());
    this.elements.closeSettingsBtn.addEventListener('click', () => this.closeSettingsModal());
    this.elements.closeStatsBtn.addEventListener('click', () => this.closeStatsModal());
    this.elements.focusModeBtn.addEventListener('click', () => this.enterFocusMode());
    this.elements.resetAllBtn.addEventListener('click', () => this.resetAll());
    this.elements.taskForm.addEventListener('submit', (e) => this.addTask(e));
    this.elements.notesArea.addEventListener('input', () => this.saveNotes());
    this.elements.customAudioInput.addEventListener('change', (e) => this.handleCustomAudio(e));
    this.elements.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
    this.elements.soundRadios.forEach(radio => radio.addEventListener('change', () => this.changeAmbientSound()));

    // Settings changes
    this.elements.focusDurationInput.addEventListener('change', () => this.updateSettings());
    this.elements.shortBreakInput.addEventListener('change', () => this.updateSettings());
    this.elements.longBreakInput.addEventListener('change', () => this.updateSettings());
    this.elements.cyclesInput.addEventListener('change', () => this.updateSettings());
    this.elements.notificationsToggle.addEventListener('change', () => this.saveSettings());
    this.elements.soundToggle.addEventListener('change', () => this.saveSettings());

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        this.toggleTimer();
      }
      if (e.key.toLowerCase() === 'f') this.enterFocusMode();
    });

    // Click outside modal to close
    this.elements.settingsModal.addEventListener('click', (e) => {
      if (e.target === this.elements.settingsModal) this.closeSettingsModal();
    });
    this.elements.statsModal.addEventListener('click', (e) => {
      if (e.target === this.elements.statsModal) this.closeStatsModal();
    });
  }

  setupAudio() {
    const audioSources = {
      rain: 'https://cdn.jsdelivr.net/gh/anars/places-sounds@latest/rain.mp3',
      cafe: 'https://cdn.jsdelivr.net/gh/anars/places-sounds@latest/cafe.mp3',
      forest: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_5a0f4e2c2f.mp3?filename=forest-ambience-11994.mp3',
      lofi: 'https://cdn.pixabay.com/download/audio/2021/08/04/audio_fa4e2d6c2e.mp3?filename=relaxing-piano-11151.mp3',
    };

    Object.entries(audioSources).forEach(([key, src]) => {
      const audio = document.getElementById(`audio-${key}`);
      if (audio) {
        audio.src = src;
        audio.loop = true;
        this.audioMap[key] = audio;
      }
    });
  }

  toggleTimer() {
    this.state.running = !this.state.running;
    if (this.state.running) {
      this.elements.startPauseBtn.textContent = '⏸ Pause';
      this.startTimer();
    } else {
      this.elements.startPauseBtn.textContent = '▶ Start';
      this.pauseTimer();
    }
  }

  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => this.tick(), 1000);
  }

  pauseTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
  }

  tick() {
    if (this.state.timeLeft > 0) {
      this.state.timeLeft--;
      this.updateProgressRing();
      this.render();
    } else {
      this.completeSession();
    }
  }

  completeSession() {
    this.pauseTimer();
    this.state.running = false;

    // Track stats
    if (this.state.sessionType === 'focus') {
      this.state.dailyStats.completed++;
      this.state.dailyStats.focusTime += this.settings.focusDuration * 60;
      this.saveDailyStats();
    }

    // Notify
    this.notify();

    // Move to next session
    this.state.cycles++;
    if (this.state.cycles % this.settings.cyclesUntilLong === 0) {
      this.state.sessionType = 'long';
    } else if (this.state.sessionType === 'focus') {
      this.state.sessionType = 'short';
    } else {
      this.state.sessionType = 'focus';
    }

    this.resetTimeLeft();
    this.elements.startPauseBtn.textContent = '▶ Start';
    this.render();
  }

  skipSession() {
    this.pauseTimer();
    this.state.running = false;
    this.state.cycles++;
    this.state.sessionType = this.state.cycles % this.settings.cyclesUntilLong === 0 ? 'long' : (this.state.sessionType === 'focus' ? 'short' : 'focus');
    this.resetTimeLeft();
    this.elements.startPauseBtn.textContent = '▶ Start';
    this.render();
  }

  resetSession() {
    this.pauseTimer();
    this.state.running = false;
    this.state.sessionType = 'focus';
    this.resetTimeLeft();
    this.elements.startPauseBtn.textContent = '▶ Start';
    this.render();
  }

  resetTimeLeft() {
    if (this.state.sessionType === 'focus') {
      this.state.timeLeft = this.settings.focusDuration * 60;
    } else if (this.state.sessionType === 'short') {
      this.state.timeLeft = this.settings.shortBreakDuration * 60;
    } else {
      this.state.timeLeft = this.settings.longBreakDuration * 60;
    }
  }

  changeAmbientSound() {
    const selected = document.querySelector('input[name="sound"]:checked')?.value;
    this.stopAllAudio();
    if (selected && selected !== 'none' && this.audioMap[selected]) {
      this.currentAudio = this.audioMap[selected];
      this.currentAudio.volume = this.elements.volumeSlider.value / 100;
      this.currentAudio.play().catch(() => {});
    }
  }

  stopAllAudio() {
    Object.values(this.audioMap).forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
    }
  }

  setVolume(value) {
    this.elements.volumePercent.textContent = value + '%';
    if (this.currentAudio) this.currentAudio.volume = value / 100;
    localStorage.setItem('studyfocus:volume', value);
  }

  handleCustomAudio(e) {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const audio = new Audio(url);
      audio.loop = true;
      this.audioMap.custom = audio;
      document.querySelector('input[name="sound"][value="custom"]').checked = true;
      this.changeAmbientSound();
    }
  }

  notify() {
    if (this.settings.notificationsEnabled) {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Study Focus', {
          body: `${this.state.sessionType === 'focus' ? 'Focus session' : 'Break'} complete!`,
          icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="%237dd3fc"/></svg>'
        });
      }
    }

    if (this.settings.soundAlertEnabled) {
      const sound = new Audio('https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg');
      sound.play().catch(() => {});
    }
  }

  addTask(e) {
    e.preventDefault();
    const text = this.elements.taskInput.value.trim();
    if (!text) return;
    this.tasks.push({ id: Date.now(), text, completed: false });
    this.elements.taskInput.value = '';
    this.saveTasks();
    this.renderTasks();
  }

  removeTask(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveTasks();
    this.renderTasks();
  }

  toggleTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
    this.saveTasks();
    this.renderTasks();
  }

  renderTasks() {
    this.elements.taskList.innerHTML = this.tasks.map(task => `
      <li class="task-item ${task.completed ? 'completed' : ''}">
        <div style="flex: 1; display: flex; align-items: center;">
          <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="app.toggleTask(${task.id})">
          <span>${this.escapeHtml(task.text)}</span>
        </div>
        <div class="task-actions">
          <button onclick="app.removeTask(${task.id})" title="Delete">🗑</button>
        </div>
      </li>
    `).join('');
  }

  saveNotes() {
    localStorage.setItem('studyfocus:notes', this.elements.notesArea.value);
  }

  updateSettings() {
    this.settings.focusDuration = parseInt(this.elements.focusDurationInput.value) || 25;
    this.settings.shortBreakDuration = parseInt(this.elements.shortBreakInput.value) || 5;
    this.settings.longBreakDuration = parseInt(this.elements.longBreakInput.value) || 15;
    this.settings.cyclesUntilLong = parseInt(this.elements.cyclesInput.value) || 4;
    this.saveSettings();
    if (!this.state.running) this.resetTimeLeft();
    this.render();
  }

  enterFocusMode() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  resetAll() {
    if (confirm('Reset all data? This cannot be undone.')) {
      localStorage.clear();
      this.tasks = [];
      this.state.dailyStats = { completed: 0, focusTime: 0, date: new Date().toISOString().split('T')[0] };
      this.resetSession();
      this.renderTasks();
      this.elements.notesArea.value = '';
      this.render();
    }
  }

  openSettingsModal() {
    this.elements.focusDurationInput.value = this.settings.focusDuration;
    this.elements.shortBreakInput.value = this.settings.shortBreakDuration;
    this.elements.longBreakInput.value = this.settings.longBreakDuration;
    this.elements.cyclesInput.value = this.settings.cyclesUntilLong;
    this.elements.notificationsToggle.checked = this.settings.notificationsEnabled;
    this.elements.soundToggle.checked = this.settings.soundAlertEnabled;
    this.elements.settingsModal.classList.remove('hidden');
  }

  closeSettingsModal() {
    this.elements.settingsModal.classList.add('hidden');
  }

  openStatsModal() {
    this.updateStatsDisplay();
    this.elements.statsModal.classList.remove('hidden');
  }

  closeStatsModal() {
    this.elements.statsModal.classList.add('hidden');
  }

  updateStatsDisplay() {
    const stats = this.state.dailyStats;
    document.getElementById('todayPomodoros').textContent = stats.completed;
    document.getElementById('totalFocusTime').textContent = `${Math.floor(stats.focusTime / 3600)}h`;
  }

  updateProgressRing() {
    const totalTime = this.state.sessionType === 'focus' 
      ? this.settings.focusDuration * 60
      : (this.state.sessionType === 'short' ? this.settings.shortBreakDuration * 60 : this.settings.longBreakDuration * 60);
    const progress = (totalTime - this.state.timeLeft) / totalTime;
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - progress);
    this.elements.progressRing.style.strokeDashoffset = offset;
  }

  toggleTheme() {
    this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme();
    this.saveTheme();
  }

  applyTheme() {
    document.body.classList.remove('light-mode', 'dark-mode');
    document.body.classList.add(`${this.state.theme}-mode`);
    const emoji = this.state.theme === 'dark' ? '☀️' : '🌙';
    this.elements.themeToggleBtn.textContent = emoji;
  }

  render() {
    const minutes = Math.floor(this.state.timeLeft / 60);
    const seconds = this.state.timeLeft % 60;
    this.elements.timeDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    const sessionLabels = { focus: 'Focus Session', short: 'Short Break', long: 'Long Break' };
    this.elements.sessionIndicator.textContent = sessionLabels[this.state.sessionType];

    const sessionInfoText = {
      focus: 'Time to focus!',
      short: 'Take a short break',
      long: 'Take a long break'
    };
    this.elements.sessionInfo.textContent = sessionInfoText[this.state.sessionType];

    const cycleDisplay = (this.state.cycles % this.settings.cyclesUntilLong) + 1;
    this.elements.cyclesInfo.textContent = `Cycle ${cycleDisplay} / ${this.settings.cyclesUntilLong}`;

    this.updateProgressRing();
    this.renderTasks();
  }

  saveTasks() {
    localStorage.setItem('studyfocus:tasks', JSON.stringify(this.tasks));
  }

  loadTasks() {
    try {
      return JSON.parse(localStorage.getItem('studyfocus:tasks')) || [];
    } catch {
      return [];
    }
  }

  saveSettings() {
    localStorage.setItem('studyfocus:settings', JSON.stringify(this.settings));
  }

  loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem('studyfocus:settings')) || {};
      this.settings = { ...this.settings, ...saved };
    } catch {
      // Use defaults
    }
    this.resetTimeLeft();
  }

  saveDailyStats() {
    const today = new Date().toISOString().split('T')[0];
    if (this.state.dailyStats.date !== today) {
      this.state.dailyStats = { completed: 0, focusTime: 0, date: today };
    }
    localStorage.setItem('studyfocus:stats', JSON.stringify(this.state.dailyStats));
  }

  loadDailyStats() {
    try {
      const saved = JSON.parse(localStorage.getItem('studyfocus:stats')) || {};
      const today = new Date().toISOString().split('T')[0];
      if (saved.date === today) return saved;
      return { completed: 0, focusTime: 0, date: today };
    } catch {
      return { completed: 0, focusTime: 0, date: new Date().toISOString().split('T')[0] };
    }
  }

  saveTheme() {
    localStorage.setItem('studyfocus:theme', this.state.theme);
  }

  loadTheme() {
    return localStorage.getItem('studyfocus:theme') || 'dark';
  }

  escapeHtml(text) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.replace(/[&<>"']/g, m => map[m]);
  }
}

// Request notification permission
if ('Notification' in window && Notification.permission === 'default') {
  Notification.requestPermission();
}

// Load previous notes
if (document.getElementById('notesArea')) {
  document.getElementById('notesArea').value = localStorage.getItem('studyfocus:notes') || '';
}

// Load previous volume
if (document.getElementById('volumeSlider')) {
  const savedVol = localStorage.getItem('studyfocus:volume') || '50';
  document.getElementById('volumeSlider').value = savedVol;
  document.getElementById('volumePercent').textContent = savedVol + '%';
}

// Initialize app
const app = new StudyFocusApp();