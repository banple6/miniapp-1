Component({
  data: {
    selected: 0
  },
  methods: {
    go(e) {
      const path = e.currentTarget.dataset.path
      wx.switchTab({ url: path })
    }
  }
})
