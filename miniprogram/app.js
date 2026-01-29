App({
  globalData: {
    // 今日计划（后续接后端就从服务端返回）
    plan: {
      minutes: 10,
      minuteOptions: [5, 10, 20],
      required: 18,
      newCount: 6,
      drill: 6,
      weakSpot: { title: "无菌技术", coverage: 62 }
    },
    // 当前复习会话（由首页生成）
    session: null
  }
})
