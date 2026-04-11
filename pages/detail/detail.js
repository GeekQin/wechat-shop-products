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
      { id:1, name:'ChatGPT注册保姆级教程', desc:'海外手机号接码+Plus订阅完整攻略，手把手带你从零注册ChatGPT账号', price:9.9, origPrice:49, img:'https://picsum.photos/600/400?random=1', sold:2380, tags:['图文教程','永久更新','接码指导'], content:'第一章：注册前的准备工作（科学上网+浏览器设置）\n第二章：接码平台注册与充值（推荐平台+省钱技巧）\n第三章：正式注册ChatGPT账号（图文步骤演示）\n第四章：ChatGPT Plus订阅（信用卡+支付保姆教程）\n第五章：常见问题FAQ（被封号/收不到码等）\n\n适合人群：想用ChatGPT但卡在注册环节的所有人\n附赠：最新可用的接码平台清单（实时更新）' },
      { id:2, name:'小红书爆款标题500+', desc:'500+高点击率标题模板，覆盖20+品类，附赠标题公式和情绪词库', price:19.9, origPrice:99, img:'https://picsum.photos/600/400?random=2', sold:1156, tags:['PDF文档','永久更新','含公式'], content:'一、爆款标题黄金公式（3大底层逻辑）\n二、20个行业标题模板（美妆/穿搭/家居/职场/美食等）\n三、情绪化标题技巧（引发好奇/共鸣/焦虑/爽感）\n四、避坑指南与真实案例拆解\n五、500+爆款标题合集（可直接套用）\n\n适用平台：小红书 / 公众号 / 知乎 / 今日头条\n附赠：标题情绪词库Excel表格' },
      { id:3, name:'AI头像定制×9款风格', desc:'上传1张照片，24小时内AI生成9种风格头像，动漫/3D/国风/赛博朋克', price:29.9, origPrice:99, img:'https://picsum.photos/600/400?random=3', sold:3512, tags:['24h内交付','9款风格','含源文件'], content:'下单后请将照片发送到客服：公众号「币圈老秦」\n\n交付内容（共9款）：\n• 动漫风头像 × 2款\n• 3D卡通头像 × 2款\n• 国风插画头像 × 2款\n• 赛博朋克风 × 1款\n• 证件照风格 × 1款\n• 油画质感 × 1款\n\n交付格式：PNG高清原图（可商用）\n交付时间：24小时内\n注：照片要求五官清晰，正面照效果最佳' },
      { id:4, name:'高通过率简历模板100+', desc:'100+中英文简历Word模板，HR实名推荐，覆盖校招/社招/转行/留学申请', price:9.9, origPrice:39, img:'https://picsum.photos/600/400?random=4', sold:5890, tags:['Word可编辑','含求职信','永久更新'], content:'包含内容：\n• 100+精选简历模板（Word可编辑）\n• 20+行业专属简历模板\n• 中英文简历模板各50款\n• 求职信模板20款\n• 简历自检清单（HR审核维度）\n\n适用场景：校招 / 社招 / 转行 / 留学申请 / 实习\n格式：Word+PDF双格式，可直接编辑\n附赠：简历自检10问（通过率提升50%）' },
      { id:5, name:'Midjourney咒语2000+', desc:'2000+核心咒语词+风格词+负面词，PDF高清版，持续更新', price:39.9, origPrice:199, img:'https://picsum.photos/600/400?random=5', sold:834, tags:['PDF高清版','持续更新','含视频教程'], content:'包含内容：\n• 2000+核心咒语词库（按场景分类）\n• 500+风格关键词大全\n• 200+负面提示词（避免翻车）\n• 各风格实战案例（含原咒语+效果图）\n• Midjourney参数大全（--ar/--style/--q等）\n\n适用：电商主图 / 产品设计 / 头像生成 / 海报设计 / 插画创作\n附赠：30分钟快速上手视频教程（百度网盘链接）\n更新承诺：购买后永久免费更新' },
      { id:6, name:'Notion效率模板50套', desc:'项目管理/读书笔记/习惯追踪/周报日报，50套可直接用的模板', price:19.9, origPrice:89, img:'https://picsum.photos/600/400?random=6', sold:2445, tags:['Notion模板','50套','含教程'], content:'模板清单（共50套）：\n\n📊 项目管理（10套）\n• 敏捷看板 / OKR追踪 / 甘特图\n📚 读书笔记（10套）\n• 深度阅读 / 速读 / 主题阅读\n🎯 习惯追踪（10套）\n• 每日打卡 / 习惯叠加 / 奖励机制\n📋 周报日报（10套）\n• 月度复盘 / 年度计划 / 目标分解\n💰 财务管理（10套）\n• 预算管理 / 支出追踪 / 投资记录\n\n附赠：Notion入门视频教程（15分钟）' },
      { id:7, name:'微信截图对话生成器', desc:'虚拟聊天截图/朋友圈截图/群聊截图，一键生成高清导出', price:9.9, origPrice:29, img:'https://picsum.photos/600/400?random=7', sold:8203, tags:['在线工具','高清导出','永久使用'], content:'功能说明：\n• 微信聊天截图生成（双人/群聊均可）\n• 朋友圈截图生成（可设置时间/点赞数）\n• 发送/接收消息自由编辑\n• 支持添加图片、表情、红包\n• 一键导出高清PNG图片\n\n适用场景：\n• 恶搞朋友（仅供娱乐）\n• 社交媒体展示（保护隐私）\n• 创意内容创作\n\n注：本工具仅供娱乐和创意用途，请勿用于造谣诽谤等违法用途' },
      { id:8, name:'原创Logo设计源文件20款', desc:'20款AI辅助设计的原创Logo，Figma+SVG+PNG三格式，可直接商用', price:49.9, origPrice:299, img:'https://picsum.photos/600/400?random=8', sold:278, tags:['含源文件','可商用','Figma格式'], content:'包含内容：\n• 20款原创Logo设计（AI辅助+人工优化）\n• 适用行业：餐饮/科技/服饰/美妆/教育/电商等\n\n交付格式：\n• Figma源文件（可编辑文字/颜色/布局）\n• SVG矢量文件（无损缩放）\n• PNG高清图（透明背景）\n• 版权声明：购买后可用于个人及商业用途\n\n注：下单后24小时内发送到您的公众号消息' },
      { id:9, name:'自媒体运营工具包', desc:'选题表/排期表/数据分析看板/竞品分析，Excel+Notion双格式', price:19.9, origPrice:69, img:'https://picsum.photos/600/400?random=9', sold:3367, tags:['Excel+Notion','持续更新','附赠教程'], content:'工具包内容（共10个文件）：\n\n📌 选题管理\n• 选题收集表（灵感随时记录）\n• 选题优先级评估表\n\n📅 内容排期\n• 30天内容日历模板\n• 节假日内容规划表\n\n📊 数据分析\n• 爆款内容分析看板\n• 月度数据复盘表\n• 粉丝增长追踪表\n\n👥 竞品分析\n• 竞品内容监测表\n• 竞品标题词频分析\n\n附赠：自媒体运营入门指南PDF（50页）\n更新频率：每月更新新模板' },
      { id:10, name:'公众号变现全攻略', desc:'从0到月入过万，涨粉/接广告/知识付费/商业变现实战方法论', price:49.9, origPrice:199, img:'https://picsum.photos/600/400?random=10', sold:4621, tags:['实战方法','持续更新','附赠资源包'], content:'课程大纲：\n\n第一章：公众号变现底层逻辑（3种主要路径）\n第二章：快速涨粉的10个实战技巧\n第三章：广告主报价指南（如何从500涨到5000粉）\n第四章：知识付费变现全流程（选品/定价/交付）\n第五章：公众号+小程序联动变现打法\n第六章：月入过万案例复盘（3个真实案例）\n\n附赠资源包：\n• 公众号简介模板50款\n• 涨粉裂变海报模板\n• 知识付费课程框架模板\n• 商业合作报价单模板\n\n更新承诺：购买后永久更新，持续补充新玩法' }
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
