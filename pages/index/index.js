Page({
  data: {
    curCat: 'all',
    searchKey: '',
    cartCount: 0,
    cartTotal: '0.00',
    products: [
      { id: 1, name: 'ChatGPT注册教程', desc: '海外手机号接码完整攻略', price: 9.9, origPrice: 49, img: 'https://picsum.photos/300/200?random=1', tag: '热卖', cat: 'course', sold: 328 },
      { id: 2, name: '小红书爆款标题合集', desc: '500+高点击标题模板', price: 19.9, origPrice: 99, img: 'https://picsum.photos/300/200?random=2', tag: '新品', cat: 'template', sold: 156 },
      { id: 3, name: 'AI头像定制服务', desc: '上传照片AI生成头像×9款', price: 29.9, origPrice: 99, img: 'https://picsum.photos/300/200?random=3', tag: '热卖', cat: 'ai', sold: 512 },
      { id: 4, name: '简历模板大合集', desc: '100+中英文简历Word模板', price: 9.9, origPrice: 39, img: 'https://picsum.photos/300/200?random=4', tag: '热卖', cat: 'template', sold: 890 },
      { id: 5, name: 'Midjourney咒语大全', desc: '2000+核心咒语词合集PDF', price: 39.9, origPrice: 199, img: 'https://picsum.photos/300/200?random=5', tag: '新品', cat: 'course', sold: 234 },
      { id: 6, name: 'Notion模板库', desc: '50套效率管理Notion模板', price: 19.9, origPrice: 89, img: 'https://picsum.photos/300/200?random=6', tag: '新品', cat: 'tools', sold: 445 },
      { id: 7, name: '微信对话生成器', desc: '截图制作神器 · 虚拟朋友圈', price: 9.9, origPrice: 29, img: 'https://picsum.photos/300/200?random=7', tag: '热卖', cat: 'tools', sold: 1203 },
      { id: 8, name: 'Logo设计源文件', desc: '20款原创Logo设计AI源文件', price: 49.9, origPrice: 299, img: 'https://picsum.photos/300/200?random=8', tag: '新品', cat: 'other', sold: 78 },
      { id: 9, name: '数据分析模板', desc: 'Excel/Notion数据分析看板', price: 19.9, origPrice: 69, img: 'https://picsum.photos/300/200?random=9', tag: '热卖', cat: 'template', sold: 367 },
      { id: 10, name: '自媒体变现指南', desc: '公众号+小红书变现全攻略', price: 49.9, origPrice: 199, img: 'https://picsum.photos/300/200?random=10', tag: '热卖', cat: 'course', sold: 621 }
    ],
    filteredList: []
  },

  onLoad() {
    this.setData({ filteredList: this.data.products })
    this._calcCart()
  },

  switchCat(e) {
    const cat = e.currentTarget.dataset.cat
    this.setData({ curCat: cat })
    if (cat === 'all') {
      this.setData({ filteredList: this._doSearch(this.data.products, this.data.searchKey) })
    } else {
      const list = this.data.products.filter(p => p.cat === cat)
      this.setData({ filteredList: this._doSearch(list, this.data.searchKey) })
    }
  },

  onSearch(e) {
    const key = e.detail.value
    this.setData({ searchKey: key })
    const base = this.data.curCat === 'all' ? this.data.products : this.data.products.filter(p => p.cat === this.data.curCat)
    this.setData({ filteredList: this._doSearch(base, key) })
  },

  _doSearch(list, key) {
    if (!key) return list
    return list.filter(p => p.name.includes(key) || p.desc.includes(key))
  },

  goDetail(e) { wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id }) },
  goCart() { wx.switchTab ? wx.switchTab({ url: '/pages/cart/cart' }) : wx.navigateTo({ url: '/pages/cart/cart' }) },

  _calcCart() {
    const app = getApp()
    const cart = app.globalData.cart || []
    const count = cart.reduce((s, i) => s + i.num, 0)
    const total = cart.reduce((s, i) => s + i.price * i.num, 0).toFixed(2)
    this.setData({ cartCount: count, cartTotal: total })
  },

  onShow() { this._calcCart() }
})
