const app = getApp()

Page({
  data: {
    mode: "",
    done: 0,
    total: 0,
    minutes: 0,
    fuzzyToKnown: 0,
    plan: app.globalData.plan
  },

  onShow() {
    const session = app.globalData.session
    if (!session) return

    const ms = Date.now() - (session.startAt || Date.now())
    const minutes = Math.max(1, Math.round(ms / 60000))

    const fuzzyToKnown = Math.min(session.known || 0, Math.max(1, Math.floor((session.fuzzy || 0) / 2)))

    this.setData({
      mode: session.mode || "复习",
      done: session.answered || 0,
      total: session.total || 0,
      minutes,
      fuzzyToKnown,
      plan: app.globalData.plan
    })
  },

  drillWeak() {
    wx.switchTab({ url: "/pages/home/index" })
    wx.showToast({ title: "去首页点击“薄弱点加练”", icon: "none" })
  },

  backHome() {
    wx.switchTab({ url: "/pages/home/index" })
  }
})
