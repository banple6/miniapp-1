const app = getApp()

Page({
  data: {
    mode: "复习",
    deck: [],
    index: 0,
    total: 0,
    unit: {},
    showAnswer: false,

    known: 0,
    fuzzy: 0,
    unknown: 0,
    progress: 0,

    reciting: false,
    reciteSec: 0,
    _timer: null
  },

  onShow() {
    if (this.getTabBar) {
      const tb = this.getTabBar()
      tb && tb.setData({ selected: 1 })
    }

    const session = app.globalData.session
    if (!session || !session.deck || session.deck.length === 0) {
      this.setData({
        mode: "暂无会话",
        deck: [],
        total: 0,
        unit: {},
        showAnswer: false,
        known: 0,
        fuzzy: 0,
        unknown: 0,
        progress: 0
      })
      return
    }

    const idx = Math.min(this.data.index, session.deck.length - 1)
    this._syncFromSession(idx)
  },

  goHome() {
    wx.switchTab({ url: "/pages/home/index" })
  },

  _syncFromSession(idx) {
    const session = app.globalData.session
    const deck = session.deck
    const total = deck.length
    const unit = deck[idx]

    const answered = session.answered || 0
    const progress = total > 0 ? Math.round((answered / total) * 100) : 0

    this.setData({
      mode: session.mode || "复习",
      deck,
      index: idx,
      total,
      unit,
      showAnswer: false,
      known: session.known || 0,
      fuzzy: session.fuzzy || 0,
      unknown: session.unknown || 0,
      progress
    })
  },

  reveal() {
    this.setData({ showAnswer: true })
  },

  rate(e) {
    const r = e.currentTarget.dataset.r
    const session = app.globalData.session
    if (!session) return

    if (r === "known") session.known++
    if (r === "fuzzy") session.fuzzy++
    if (r === "unknown") session.unknown++
    session.answered = (session.answered || 0) + 1

    const nextIndex = this.data.index + 1
    const done = nextIndex >= this.data.total

    this._stopTimer()

    if (done) {
      wx.navigateTo({ url: "/pages/summary/index" })
      return
    }

    this._syncFromSession(nextIndex)
  },

  toggleRecite() {
    if (this.data.reciting) {
      this._stopTimer()
      return
    }
    this.setData({ reciting: true, reciteSec: 0 })
    const t = setInterval(() => {
      this.setData({ reciteSec: this.data.reciteSec + 1 })
    }, 1000)
    this.setData({ _timer: t })
  },

  _stopTimer() {
    const t = this.data._timer
    if (t) clearInterval(t)
    this.setData({ _timer: null, reciting: false })
  },

  onUnload() {
    this._stopTimer()
  }
})
