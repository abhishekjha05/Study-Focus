# Study Focus 🎯

A professional, feature-rich Pomodoro timer and productivity app for deep work and focused study sessions.

## Features

✨ **Professional UI**
- Modern dark/light theme with glassmorphic design
- Responsive layout for desktop, tablet, and mobile
- Smooth animations and transitions
- Accessibility-first design

⏱️ **Advanced Pomodoro Timer**
- Customizable focus, short break, and long break durations
- Visual progress ring
- Cycle tracking (auto-transition between sessions)
- Keyboard shortcuts (Space to start/pause, F for focus mode)

🎵 **Ambient Sounds**
- Rain, cafe, forest, and lo-fi music presets
- Upload custom audio files
- Volume control with smooth audio switching
- Local-only audio (no uploads to servers)

📋 **Task Management**
- Add, complete, and delete tasks
- Persistent task list (localStorage)
- Quick task actions during focus sessions

📝 **Quick Notes**
- Lightweight note-taking
- Auto-saves to localStorage
- Perfect for capturing ideas during breaks

📊 **Statistics Dashboard**
- Track daily pomodoros completed
- Monitor total focus time
- Weekly productivity charts
- Streak tracking

⚙️ **Settings Panel**
- Customize timer durations
- Toggle notifications and sound alerts
- Theme selection
- Import/export settings

🌙 **Focus Mode**
- Fullscreen distraction-free interface
- Screen wake-lock support (prevents device sleep)
- Keyboard shortcuts for quick access

## How to Use

1. **Start a Session**: Click "Start" or press Space
2. **Take a Break**: Timer automatically transitions to breaks
3. **Play Ambient Sound**: Select a sound from the options
4. **Manage Tasks**: Add tasks before or during focus sessions
5. **Enter Focus Mode**: Click "Focus Mode" or press F for fullscreen
6. **View Statistics**: Click "Stats" to see your productivity metrics
7. **Customize**: Use "Settings" to adjust durations and preferences

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Space | Start/Pause timer |
| F | Toggle focus mode (fullscreen) |

## Installation & Deployment

### Local
1. Clone the repository: `git clone https://github.com/abhishekjha05/study-focus.git`
2. Open `index.html` in your browser
3. No build tools or dependencies required!

### GitHub Pages
1. Repository is already set up
2. Go to Settings → Pages
3. Select "Deploy from a branch" → "main"
4. Your site is live at `https://abhishekjha05.github.io/study-focus`

### Docker (Optional)
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern design (Flexbox, Grid, Animations)
- **Vanilla JavaScript** - No dependencies
- **localStorage** - Client-side persistence
- **Web Audio API** - Audio playback and control

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Privacy & Security

✅ **100% Client-Side**
- No data sent to servers
- No analytics or tracking
- No ads
- All data stored locally in your browser

✅ **Secure**
- No authentication required
- No personal information collected
- HTTPS-safe (works on secure contexts)

## Contributing

We welcome contributions! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Future Enhancements

- [ ] Stats export (CSV, JSON)
- [ ] Focus group/multiplayer mode
- [ ] Custom notifications
- [ ] Calendar view
- [ ] Sync across devices (cloud backup)
- [ ] Mobile app (PWA)
- [ ] Website blocker integration
- [ ] Community playlists

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

Found a bug? Have a suggestion?
- Open an [Issue](https://github.com/abhishekjha05/study-focus/issues)
- Start a [Discussion](https://github.com/abhishekjha05/study-focus/discussions)

---

**Made with ❤️ for focused learners and productivity enthusiasts.**

Start your focus session now! 🚀