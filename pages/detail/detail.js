Page({
  data: {
    product: null,
    skuList: [],
    selectedSku: null,
    num: 1
  },
  onLoad(e) {
    const id = parseInt(e.id || 1)
    const products = [
      { id:1, name:'ChatGPT注册教程', desc:'手把手教你完成海外ChatGPT账号注册，包含接码平台推荐、支付方式、常见问题解决', price:9.9, origPrice:49, img:'https://picsum.photos/600/400?random=1', sold:328, tags:['图文教程','永久更新'], content:'第一章：注册前的准备工作\n第二章：接码平台注册与充值\n第三章：正式注册ChatGPT\n第四章：Plus订阅与支付\n第五章：常见问题FAQ' },
      { id:2, name:'小红书爆款标题合集', desc:'500+经过市场验证的高点击率标题模板，覆盖美妆/穿搭/家居/职场等20+品类', price:19.9, origPrice:99, img:'https://picsum.photos/600/400?random=2', sold:156, tags:['PDF文档','永久更新'], content:'一、爆款标题黄金公式\n二、20个行业标题模板\n三、情绪化标题技巧\n四、避坑指南与案例拆解' },
      { id:3, name:'AI头像定制服务', desc:'上传1张照片，AI生成9款风格头像（动漫/3D/插画/赛博朋克等）', price:29.9, origPrice:99, img:'https://picsum.photos/600/400?random=3', sold:512, tags:['24h内交付','9款风格'], content:'提交照片后，24小时内交付9款不同风格的AI头像\n包含：动漫风、3D卡通、赛博朋克、国风插画、证件照等' }
    ]
    this.setData({ product: products.find(p=>p.id===id) || products[0] })
  },
  addCart() {
    const app = getApp()
    const { product, num } = this.data
    const exist = app.globalData.cart.find(i => i.id === product.id)
    if (exist) exist.num += num
    else app.globalData.cart.push({ ...product, num })
    wx.showToast({ title: '已加入购物车 🛒', icon: 'success' })
    this.setData({ cartCount: (app.globalData.cart.reduce((s,i)=>s+i.num,0)) })
  },
  goBuy() {
    const app = getApp()
    const { product, num } = this.data
    app.globalData.cart = [{ ...product, num }]
    wx.navigateTo({ url: '/pages/order/order' })
  }
})
