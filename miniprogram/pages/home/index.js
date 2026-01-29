const app = getApp()
const { UNITS } = require("../../data/nursing")

function formatDate() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${m}-${day}`
}

function buildDeck(targetCount) {
  const deck = []
  let i = 0
  while (deck.length < targetCount) {
    deck.push(UNITS[i % UNITS.length])
    i++
  }
  return deck
}

Page({
  data: {
    dateText: formatDate(),
    plan: app.globalData.plan,
    status: "idle", // idle | in_progress | done
    statusText: "未开始",
    progress: 0
  },

  onShow() {
    if (this.getTabBar) {
      const tb = this.getTabBar()
      tb && tb.setData({ selected: 0 })
    }
    this._syncStatus()
  },

  _syncStatus() {
    const session = app.globalData.session
    if (!session || !session.total) {
      this.setData({ status: "idle", statusText: "未开始", progress: 0 })
      return
    }
    const done = (session.answered || 0)
    const total = session.total || 1
    const p = Math.min(100, Math.round((done / total) * 100))

    let status = "in_progress"
    let text = `进行中：已完成 ${done}/${total}`
    if (done >= total) {
      status = "done"
      text = "今日已完成"
    }
    this.setData({ status, statusText: text, progress: p })
  },

  setMinutes(e) {
    const m = Number(e.currentTarget.dataset.m)
    const plan = app.globalData.plan
    plan.minutes = m
    app.globalData.plan = plan
    this.setData({ plan })
  },

  _startSession(deck, modeLabel) {
    const now = Date.now()
    app.globalData.session = {
      mode: modeLabel,
      startAt: now,
      total: deck.length,
      answered: 0,
      known: 0,
      fuzzy: 0,
      unknown: 0,
      planSnapshot: { ...app.globalData.plan },
      deck
    }
    wx.switchTab({ url: "/pages/review/index" })
  },

  startNormal() {
    const minutes = app.globalData.plan.minutes || 10
    const target = minutes === 5 ? 8 : minutes === 20 ? 25 : 15
    const deck = buildDeck(target)
    this._startSession(deck, `今日${minutes}分钟`)
  },

  startMini() {
    const deck = buildDeck(8)
    this._startSession(deck, "保底3分钟")
  },

  startWeak() {
    const weak = app.globalData.plan.weakSpot.title
    const deck = UNITS.filter(u => u.topic === weak || u.title.includes(weak))
    const finalDeck = (deck.length ? deck : UNITS).slice(0, 5)
    this._startSession(finalDeck, "薄弱点加练")
  },

  continueSession() {
    wx.switchTab({ url: "/pages/review/index" })
  },

  goSummary() {
    wx.navigateTo({ url: "/pages/summary/index" })
  },

  resetToday() {
    app.globalData.session = null
    wx.showToast({ title: "已重置（演示）", icon: "success" })
    this._syncStatus()
  }
})
