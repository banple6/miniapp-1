const { UNITS } = require("../../data/nursing")

Page({
  data: {
    q: "",
    units: UNITS,
    filtered: UNITS
  },

  onShow() {
    if (this.getTabBar) {
      const tb = this.getTabBar()
      tb && tb.setData({ selected: 2 })
    }
  },

  onInput(e) {
    const q = (e.detail.value || "").trim()
    const filtered = this.data.units.filter(u => {
      const hay = `${u.title} ${u.topic} ${u.chapter} ${(u.keywords || []).join(" ")}`
      return q === "" ? true : hay.includes(q)
    })
    this.setData({ q, filtered })
  },

  open(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/unit/index?id=${id}` })
  }
})
