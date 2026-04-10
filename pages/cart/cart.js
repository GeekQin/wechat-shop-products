Page({
  data: { cart: [], total: '0.00', allSelected: true },
  onShow() { this._load() },
  _load() {
    const app = getApp()
    const cart = app.globalData.cart || []
    this.setData({ cart })
    this._calc()
  },
  toggleSelect(e) {
    const idx = e.currentTarget.dataset.idx
    const cart = [...this.data.cart]
    cart[idx].selected = !cart[idx].selected
    this.setData({ cart, allSelected: cart.every(i => i.selected) })
    this._calc()
  },
  toggleAll() {
    const v = !this.data.allSelected
    const cart = this.data.cart.map(i => ({ ...i, selected: v }))
    this.setData({ cart, allSelected: v })
    this._calc()
  },
  changeNum(e) {
    const idx = e.currentTarget.dataset.idx, delta = parseInt(e.currentTarget.dataset.delta)
    const cart = [...this.data.cart]
    cart[idx].num = Math.max(1, cart[idx].num + delta)
    this.setData({ cart })
    this._calc()
  },
  removeItem(e) {
    const idx = e.currentTarget.dataset.idx
    const cart = [...this.data.cart]
    cart.splice(idx, 1)
    getApp().globalData.cart = cart
    this.setData({ cart })
    this._calc()
  },
  _calc() {
    const list = this.data.cart.filter(i => i.selected)
    const total = list.reduce((s, i) => s + i.price * i.num, 0).toFixed(2)
    this.setData({ total })
  },
  goOrder() {
    if (this.data.cart.filter(i => i.selected).length === 0) {
      wx.showToast({ title: '请选择商品', icon: 'none' }); return
    }
    wx.navigateTo({ url: '/pages/order/order' })
  }
})
