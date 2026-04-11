Page({
  data: {
    curCat: 'all',
    searchKey: '',
    cartCount: 0,
    cartTotal: '0.00',
    products: [
      { id: 1, name: 'ChatGPT注册保姆级教程', desc: '海外手机号接码+Plus订阅完整攻略', price: 9.9, origPrice: 49, img: 'https://picsum.photos/300/200?random=1', tag: '热卖', cat: 'course', sold: 2380 },
      { id: 2, name: '小红书爆款标题500+', desc: '500+高点击标题模板·覆盖20+品类', price: 19.9, origPrice: 99, img: 'https://picsum.photos/300/200?random=2', tag: '新品', cat: 'template', sold: 1156 },
      { id: 3, name: 'AI头像定制×9款风格', desc: '上传1张照片·AI生成9种风格头像', price: 29.9, origPrice: 99, img: 'https://picsum.photos/300/200?random=3', tag: '热卖', cat: 'ai', sold: 3512 },
      { id: 4, name: '高通过率简历模板100+', desc: '100+中英文简历Word模板·HR推荐', price: 9.9, origPrice: 39, img: 'https://picsum.photos/300/200?random=4', tag: '热卖', cat: 'template', sold: 5890 },
      { id: 5, name: 'Midjourney咒语2000+', desc: '2000+核心咒语+风格词+负面词PDF', price: 39.9, origPrice: 199, img: 'https://picsum.photos/300/200?random=5', tag: '新品', cat: 'course', sold: 834 },
      { id: 6, name: 'Notion效率模板50套', desc: '项目管理/读书笔记/习惯追踪/周报', price: 19.9, origPrice: 89, img: 'https://picsum.photos/300/200?random=6', tag: '新品', cat: 'tools', sold: 2445 },
      { id: 7, name: '微信截图对话生成器', desc: '虚拟聊天截图·朋友圈截图·一键导出', price: 9.9, origPrice: 29, img: 'https://picsum.photos/300/200?random=7', tag: '热卖', cat: 'tools', sold: 8203 },
      { id: 8, name: '原创Logo设计源文件', desc: '20款AI辅助Logo设计·Figma+SVG源文件', price: 49.9, origPrice: 299, img: 'https://picsum.photos/300/200?random=8', tag: '新品', cat: 'other', sold: 278 },
      { id: 9, name: '自媒体运营工具包', desc: '选题表/排期表/数据分析看板Excel+Notion', price: 19.9, origPrice: 69, img: 'https://picsum.photos/300/200?random=9', tag: '热卖', cat: 'template', sold: 3367 },
      { id: 10, name: '公众号变现全攻略', desc: '从0到月入过万·涨粉/接单/知识付费', price: 49.9, origPrice: 199, img: 'https://picsum.photos/300/200?random=10', tag: '热卖', cat: 'course', sold: 4621 }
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
