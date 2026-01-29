Page({
  onShow() {
    if (this.getTabBar) {
      const tb = this.getTabBar()
      tb && tb.setData({ selected: 3 })
    }
  }
})
