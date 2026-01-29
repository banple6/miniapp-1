const { UNITS } = require("../../data/nursing")
const app = getApp()

Page({
  data: { unit: {} },

  onLoad(query) {
    const id = query.id
    const unit = UNITS.find(u => u.id === id) || UNITS[0]
    this.setData({ unit })
  },

  addToPlan() {
    wx.showToast({ title: "已加入（演示）", icon: "success" })
  },

  practiceNow() {
    app.globalData.session = {
      mode: "单考点练习",
      startAt: Date.now(),
      total: 1,
      answered: 0,
      known: 0,
      fuzzy: 0,
      unknown: 0,
      planSnapshot: { ...app.globalData.plan },
      deck: [this.data.unit]
    }
    wx.switchTab({ url: "/pages/review/index" })
  }
})
