Page({
  data: {
    cart: [],
    total: '0.00',
    address: { name: '秦先生', tel: '138****8888', addr: '广东省深圳市南山区xxx路xxx号' },
    remark: ''
  },
  onLoad() {
    const app = getApp()
    const cart = app.globalData.cart || []
    const total = cart.filter(i => i.selected !== false).reduce((s, i) => s + i.price * i.num, 0).toFixed(2)
    this.setData({ cart, total })
  },
  onRemark(e) { this.setData({ remark: e.detail.value }) },
  submitOrder() {
    const app = getApp()
    const { cart, address, remark } = this.data
    if (!cart.length) { wx.showToast({ title: '购物车为空', icon: 'none' }); return }
    // 虚拟商品：直接发货
    const order = {
      id: Date.now(),
      items: cart,
      total: this.data.total,
      address, remark,
      status: '待发货',
      time: new Date().toLocaleString()
    }
    app.globalData.orders = [...(app.globalData.orders || []), order]
    app.globalData.cart = []
    wx.showModal({
      title: '🎉 订单提交成功！',
      content: '虚拟商品将在24小时内发送到您的通知消息，请留意公众号推送',
      confirmText: '查看订单',
      success: (res) => {
        if (res.confirm) wx.navigateBack()
        else wx.navigateBack()
      }
    })
  }
})
