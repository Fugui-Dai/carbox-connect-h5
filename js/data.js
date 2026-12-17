// 「好连接 HaoLink」车机盒子连接教程数据
// 文案原则：根据官方说明书整理，保留原文含义；仅按页面展示做分步归并，不添加说明书以外的判断、时长、灯色或入口。

window.CARBOX_MODELS = [
  {
    id: 'rk3528a',
    chip: '3528',
    code: 'H02L（3528）',
    image: 'h02l',
    pageFile: 'h02l.html',
    leds: [
      { id: 'boot', label: '红色灯闪', tone: 'warn', action: '正在连接。' },
      { id: 'ready', label: '蓝色常亮', tone: 'ready', action: '连接成功。' },
      { id: 'ok', label: '绿色快闪', tone: 'ok', action: '正在升级。' },
      { id: 'waitnet', label: '黄灯快闪', tone: 'amber', action: '等待联网升级。' },
    ],
  },
  {
    id: 'sm4450',
    chip: '4450',
    code: 'H16A（4450）',
    image: 'h16a',
    pageFile: 'h16a.html',
    leds: [
      { id: 'power', label: '电源指示灯', tone: 'neutral', action: '' },
    ],
  },
  {
    id: 'sc138',
    chip: '6125',
    code: 'H13A（6125）',
    image: 'h13a',
    pageFile: 'h13a.html',
    leds: [
      { id: 'power', label: '指示灯', tone: 'neutral', action: '' },
    ],
  },
];

window.CARBOX_CARS = [
  { id: 'bmw', name: '宝马' },
];

// H16A（4450）占位卡片：按 SM4450 官方用户手册整理，无正式视频前独立维护，不与其他型号共用数组。
// pending: true 表示暂无视频，页面以静态占位卡片展示，不请求任何视频文件。
// 后续接入正式视频时：去掉 pending，把 fileBase 设为 '4450/正式操作视频/文件名（不含扩展名）'，并补上 shareSlug。
function buildCarItems4450() {
  const items = [
    {
      title: '原车连盒子',
      dur: '00:50',
      fileBase: '',
      shareSlug: 'bmw-connect',
      steps: [
        '确认原车支持有线/无线 CarPlay 或有线 Android Auto，如模式不匹配先按「常见问题与排查 → 怎么切换 CarPlay / Android Auto 模式」切换；将电源线插入原车 USB 的 Type-C 端口为盒子供电（原车有线车型插线等待进入即可，部分车机需点击「CarPlay」）。',
        {
          text: '如为宝马等原车无线 CarPlay 车型，进入原车连接入口（看车机屏幕有哪个菜单选哪个）：',
          options: [
            { label: 'ID7：', text: '「应用程序」→「Apple CarPlay」' },
            { label: 'ID8：', text: '在原车系统 MENU 界面选择「移动设备」，点「连接新设备」' },
          ],
        },
        '选择「HI-BOX xxxx」启动配对，点「使用 Apple CarPlay」再点「继续」，即可进入 Hi-BOX 系统。',
      ],
    },
    {
      title: '苹果手机 CarPlay 连接',
      dur: '00:45',
      fileBase: '',
      shareSlug: 'iphone-carplay',
      steps: [
        '在盒子界面点击「CarPlay」图标进入连接界面。',
        '打开手机蓝牙，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        '蓝牙连接成功后，手机端弹出「连接 CarPlay 车载」提示窗时点击「连接」，等待进入 CarPlay 界面即可。',
      ],
    },
    {
      title: '华为手机 HiCar 配对码连接',
      dur: '01:13',
      fileBase: '',
      shareSlug: 'huawei',
      steps: [
        '进入盒子「HUAWEI HiCar」连接界面。',
        '打开手机蓝牙，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        '蓝牙连接成功后，按中控屏提示及手机弹窗完成后续操作（如配对、连接、输入配对码等），验证通过后完成连接。',
      ],
    },
    {
      title: 'OPPO 手机 CarLife 连接',
      dur: '01:18',
      fileBase: '',
      shareSlug: 'oppo',
      steps: [
        '进入盒子「百度 CarLife」界面，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        {
          text: '根据当前热点状态选择以下任意一种连接方式：',
          options: [
            { label: '手机热点模式：', text: '打开手机「设置 → 移动网络 → 个人热点」，并在盒子「设置」中连接手机热点；再进手机「设置 → 设备互联 → 智慧车载 → 连接车辆 → 通用连接 → 无线连接 → 百度 CarLife+」选择「连接手机热点」发起连接。' },
            { label: '盒子热点模式：', text: '进入盒子「设置」打开热点并用手机 WiFi 连接，再到手机「百度 CarLife+ → 选择连接方式 → 连接车辆热点」发起连接。' },
          ],
        },
        '按弹窗确认配对并允许访问通讯录后，点击「开始连接」即可进入投屏。',
      ],
    },
    {
      title: 'vivo 手机 CarLife 连接',
      dur: '01:02',
      fileBase: '',
      shareSlug: 'vivo',
      steps: [
        '进入盒子「百度 CarLife」界面，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        {
          text: '根据当前热点状态选择以下任意一种连接方式：',
          options: [
            { label: '手机热点模式：', text: '打开手机「设置 → 更多连接 → 个人热点」，并在盒子「设置」中连接手机热点；再进手机「设置 → 更多连接 → 智能车载 → 连接车辆 → 选择车型连接 → 无线连接 → 百度 CarLife+」点「开始连接」。' },
            { label: '盒子热点模式：', text: '进入盒子「设置」打开热点并用手机 WiFi 连接，再到手机「百度 CarLife+」中选择「车辆热点」发起连接。' },
          ],
        },
        '弹出权限或「检查车机蓝牙」提示时点击「允许 / 确定」，等待即可连接成功。',
      ],
    },
    {
      title: '小米手机 CarLife 连接',
      dur: '01:16',
      fileBase: '',
      shareSlug: 'xiaomi',
      steps: [
        '进入盒子「百度 CarLife」连接界面。',
        {
          text: '根据当前热点状态任选以下一种方式（不可跳过删记录直接切换方式）：',
          options: [
            { label: '方式一（手机热点模式）：', text: '打开手机「个人热点」，进入盒子「设置」WiFi 连接手机热点；配对盒子蓝牙（HI-BOX xxxx）后，进手机「设置 → 更多连接 → CarWith → CarLife 连接 → 无线连接 → 热点连接」，选设备点「下一步」→「开始连接」。' },
            { label: '方式二（盒子热点模式）：', text: '进入盒子「设置」打开热点并用手机 WiFi 连接；配对盒子蓝牙（HI-BOX xxxx）后，进手机「设置 → 更多连接 → CarWith → CarLife 连接 → 无线连接 → 车辆热点」，选中盒子设备点「下一步」→「开始连接」。' },
          ],
        },
      ],
    },
    {
      title: '荣耀手机 HiCar 配对码连接',
      dur: '01:18',
      fileBase: '',
      shareSlug: 'honor',
      steps: [
        '进入盒子「HUAWEI HiCar」连接界面。',
        '打开手机蓝牙，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        '按中控屏提示及手机弹窗完成后续操作（如配对、连接、输入配对码等），验证通过后完成连接。',
      ],
    },
  ];
  return items.map((it) => {
    it.pending = true;
    return it;
  });
}

// H13A（6125）占位卡片：按 QCM6125 官方用户手册整理，无正式视频前独立维护，不与其他型号共用数组。
// pending: true 表示暂无视频，页面以静态占位卡片展示，不请求任何视频文件。
// 后续接入正式视频时：去掉 pending，把 fileBase 设为 '6125/正式操作视频/文件名（不含扩展名）'，并补上 shareSlug。
function buildCarItems6125() {
  const items = [
    {
      title: '原车连盒子',
      dur: '00:50',
      fileBase: '',
      shareSlug: 'bmw-connect',
      steps: [
        '确认原车支持有线/无线 CarPlay 或有线 Android Auto，如模式不匹配先按「常见问题与排查 → 怎么切换 CarPlay / Android Auto 模式」切换；将电源线插入原车 USB 的 Type-C 端口为盒子供电（原车有线车型插线等待进入即可，部分车机需点击「CarPlay」）。',
        {
          text: '如为宝马等原车无线 CarPlay 车型，进入原车连接入口（看车机屏幕有哪个菜单选哪个）：',
          options: [
            { label: 'ID7：', text: '「应用程序」→「Apple CarPlay」' },
            { label: 'ID8：', text: '在原车系统 MENU 界面选择「移动设备」，点「连接新设备」' },
          ],
        },
        '选择「HI-BOX xxxx」启动配对，点「使用 Apple CarPlay」再点「继续」，即可进入 Hi-BOX 系统。',
      ],
    },
    {
      title: '苹果手机 CarPlay 连接',
      dur: '00:45',
      fileBase: '',
      shareSlug: 'iphone-carplay',
      steps: [
        '在盒子界面点击「CarPlay」图标进入连接界面。',
        '打开手机蓝牙，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        '蓝牙连接成功后，手机端弹出「连接 CarPlay 车载」提示窗时点击「连接」，等待进入 CarPlay 界面即可。',
      ],
    },
    {
      title: '华为手机 HiCar 配对码连接',
      dur: '01:13',
      fileBase: '',
      shareSlug: 'huawei',
      steps: [
        '进入盒子「HUAWEI HiCar」连接界面。',
        '打开手机蓝牙，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        '蓝牙连接成功后，按中控屏提示及手机弹窗完成后续操作（如配对、连接、输入配对码等），验证通过后完成连接。',
      ],
    },
    {
      title: 'OPPO 手机 CarLife 连接',
      dur: '01:18',
      fileBase: '',
      shareSlug: 'oppo',
      steps: [
        '进入盒子「百度 CarLife」界面，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        {
          text: '根据当前热点状态选择以下任意一种连接方式：',
          options: [
            { label: '手机热点模式：', text: '打开手机「设置 → 移动网络 → 个人热点」，并在盒子「设置」中连接手机热点；再进手机「设置 → 设备互联 → 智慧车载 → 连接车辆 → 通用连接 → 无线连接 → 百度 CarLife+」选择「连接手机热点」发起连接。' },
            { label: '盒子热点模式：', text: '进入盒子「设置」打开热点并用手机 WiFi 连接，再到手机「百度 CarLife+ → 选择连接方式 → 连接车辆热点」发起连接。' },
          ],
        },
        '按弹窗确认配对并允许访问通讯录后，点击「开始连接」即可进入投屏。',
      ],
    },
    {
      title: 'vivo 手机 CarLife 连接',
      dur: '01:02',
      fileBase: '',
      shareSlug: 'vivo',
      steps: [
        '进入盒子「百度 CarLife」界面，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        {
          text: '根据当前热点状态选择以下任意一种连接方式：',
          options: [
            { label: '手机热点模式：', text: '打开手机「设置 → 更多连接 → 个人热点」，并在盒子「设置」中连接手机热点；再进手机「设置 → 更多连接 → 智能车载 → 连接车辆 → 选择车型连接 → 无线连接 → 百度 CarLife+」点「开始连接」。' },
            { label: '盒子热点模式：', text: '进入盒子「设置」打开热点并用手机 WiFi 连接，再到手机「百度 CarLife+」中选择「车辆热点」发起连接。' },
          ],
        },
        '弹出权限或「检查车机蓝牙」提示时点击「允许 / 确定」，等待即可连接成功。',
      ],
    },
    {
      title: '小米手机 CarLife 连接',
      dur: '01:16',
      fileBase: '',
      shareSlug: 'xiaomi',
      steps: [
        '进入盒子「百度 CarLife」连接界面。',
        {
          text: '根据当前热点状态任选以下一种方式（不可跳过删记录直接切换方式）：',
          options: [
            { label: '方式一（手机热点模式）：', text: '打开手机「个人热点」，进入盒子「设置」WiFi 连接手机热点；配对盒子蓝牙（HI-BOX xxxx）后，进手机「设置 → 更多连接 → CarWith → CarLife 连接 → 无线连接 → 热点连接」，选设备点「下一步」→「开始连接」。' },
            { label: '方式二（盒子热点模式）：', text: '进入盒子「设置」打开热点并让手机连接；配对盒子蓝牙（HI-BOX xxxx）后，进手机「设置 → 更多连接 → CarWith → CarLife 连接 → 无线连接 → 车辆热点」，选中盒子设备点「下一步」→「开始连接」。' },
          ],
        },
      ],
    },
    {
      title: '荣耀手机 HiCar 配对码连接',
      dur: '01:18',
      fileBase: '',
      shareSlug: 'honor',
      steps: [
        '进入盒子「HUAWEI HiCar」连接界面。',
        '打开手机蓝牙，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        '按中控屏提示及手机弹窗完成后续操作（如配对、连接、输入配对码等），验证通过后完成连接。',
      ],
    },
  ];
  return items.map((it) => {
    it.pending = true;
    return it;
  });
}

// H02L(3528) 专属：使用正式操作视频，视频文件名保留用户原始编号命名。
// 路径由 js/media.js 的 getVideoPath / getCoverPath 统一按段 encodeURIComponent 拼接。
function buildCarItems3528() {
  return [
    {
      title: '原车连盒子',
      dur: '00:30',
      fileBase: '3528/正式操作视频/1-盒子连接宝马车机',
      shareSlug: 'bmw-connect',
      steps: [
        '确认原车带 CarPlay 功能后，将电源线插入原车 USB 的 Type-C 端口为盒子供电。',
        {
          text: '进入原车连接入口（看车机屏幕有哪个菜单选哪个）：',
          options: [
            { label: 'ID7：', text: '「应用程序」→「Apple CarPlay」' },
            { label: 'ID8：', text: '在原车系统 MENU 界面选择「移动设备」，点「连接新设备」' },
          ],
        },
        '选择「HI-BOX xxxx」启动配对，点「使用 Apple CarPlay」再点「继续」。',
      ],
    },
    {
      title: '苹果手机 CarPlay 连接',
      dur: '00:18',
      fileBase: '3528/正式操作视频/2-苹果手机连接CarPlay',
      shareSlug: 'iphone-carplay',
      steps: [
        '在车载中控屏点击盒子界面上的「CarPlay」图标进入连接界面。',
        '打开手机蓝牙，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        '蓝牙连接成功后，手机端弹出「连接 CarPlay 车载」提示窗时点击「连接」，等待进入 CarPlay 界面即可。',
      ],
    },
    {
      title: '华为手机 HiCar 配对码连接',
      dur: '00:31',
      fileBase: '3528/正式操作视频/3-华为手机配对码连接',
      shareSlug: 'huawei-paircode',
      steps: [
        '在车载中控屏点击盒子界面上的「HiCar」图标进入，连接方式选择「配对码」。',
        '打开手机蓝牙，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx），弹出请求时点击「配对」并允许访问通讯录。',
        '蓝牙连接成功后，盒子界面会弹出配对码；在手机点击「连接」并输入该配对码即可完成连接。',
      ],
    },
    {
      title: '华为手机 HiCar 二维码连接',
      dur: '00:33',
      fileBase: '3528/正式操作视频/4-华为手机二维码连接',
      shareSlug: 'huawei-qr',
      steps: [
        '在车载中控屏点击盒子界面上的「HiCar」图标进入，连接方式选择「二维码」，点击「连接新设备」生成二维码。',
        '打开华为手机自带的「扫一扫」，扫描车载中控屏上显示的二维码。',
        '扫描成功后弹出蓝牙配对请求，点击「配对」并允许访问通讯录，等待即可连接成功。',
      ],
    },
    {
      title: '荣耀手机 HiCar 二维码连接',
      dur: '00:28',
      fileBase: '3528/正式操作视频/5-荣耀手机二维码连接',
      shareSlug: 'honor-qr',
      steps: [
        '在车载中控屏点击盒子界面上的「HiCar」图标进入，连接方式选择「二维码」，点击「连接新设备」生成二维码。',
        '打开荣耀手机自带的「扫一扫」，扫描车载中控屏上显示的二维码。',
        '扫描后在手机弹窗中点击「连接」，随后弹出蓝牙配对请求时点击「配对」并允许访问通讯录，等待即可连接成功。',
      ],
    },
    {
      title: '小米手机 CarLife 连接',
      dur: '01:09',
      fileBase: '3528/正式操作视频/10-小米手机CarLife热点连接1080P',
      shareSlug: 'xiaomi-hotspot-1080p',
      steps: [
        '在车载中控屏点击盒子界面上的「CarLife」图标进入，连接方式选择「手机热点」，点击「连接手机热点」。',
        '打开手机「设置 → 个人热点」开启「WLAN 热点」，在中控屏选择该热点并输入密码点击「连接」，连上后返回盒子「CarLife」界面。',
        '进手机「设置 → 更多连接 → CarWith → CarLife 连接 → 无线连接 → 热点连接」，点击「前往蓝牙设置」连接盒子蓝牙（HI-BOX xxxx），弹窗点「配对」并允许访问通讯录后返回上一页。',
        '选中「HI-BOX xxxx」连续点击「下一步」再点「开始连接」，如中控屏弹出确认提示点击「确定」，等待即可连接成功。',
      ],
    },
    {
      title: 'vivo 手机 CarLife 连接',
      dur: '01:10',
      fileBase: '3528/正式操作视频/11-vivo手机CarLife热点连接',
      shareSlug: 'vivo-hotspot',
      steps: [
        '在车载中控屏点击盒子界面上的「CarLife」图标进入，连接方式选择「手机热点」，点击「连接手机热点」。',
        '进手机「设置 → 更多连接 → 个人热点」开启热点，在中控屏选择该热点并输入密码点击「连接」，连上后返回。',
        '返回手机「更多连接」页，进入「智能车载 → 连接车辆 → 选择车型连接」，在「无线连接 → 百度 CarLife+」中点「手机端连接车机蓝牙」，连接盒子蓝牙（HI-BOX xxxx）并点「允许」后返回上一页。',
        '点击「开始连接」，手机弹出「检查车机蓝牙」提示时点击「确定」，等待即可连接成功。',
      ],
    },
    {
      title: 'OPPO 手机 CarLife 连接',
      dur: '01:20',
      fileBase: '3528/正式操作视频/12-OPPO手机CarLife热点连接',
      shareSlug: 'oppo-hotspot',
      steps: [
        '在车载中控屏点击盒子界面上的「CarLife」图标进入，连接方式选择「手机热点」，点击「连接手机热点」。',
        '进手机「设置 → 移动网络 → 个人热点」开启热点，在中控屏选择该热点并输入密码点击「连接」，连上后返回。',
        '返回手机设置首页，进入「设备互联 → 智慧车载 → 连接车辆 → 通用连接 → 无线连接 → 百度 CarLife+」，将「选择连接方式」选为「连接手机热点」。',
        '点击「确认已连接车载蓝牙」连接盒子蓝牙（HI-BOX xxxx），弹窗点「配对」并允许访问通讯录；返回上一页点「开始连接」，再点「确认并继续」即可连接成功。',
      ],
    },
  ];
}

// 每个型号的卡片数据各自维护，不使用跨型号共用兜底。
window.CARBOX_MODEL_CAR_ITEMS = {
  rk3528a: { bmw: buildCarItems3528() },
  sm4450: { bmw: buildCarItems4450() },
  sc138: { bmw: buildCarItems6125() },
};

// 备选操作视频清单（按型号各自维护，供 scripts/build-share.mjs 生成单视频分享页与客服索引页）
// 正式视频已由 CARBOX_MODEL_CAR_ITEMS 自动纳入生成；这里只需登记未上教程页的备选视频。
window.CARBOX_MODEL_BACKUP_VIDEOS = {
  rk3528a: [
    {
      title: '谷歌手机连接 Android Auto',
      dur: '00:30',
      fileBase: '3528/备选操作视频/6-谷歌手机连接AndroidAuto',
      shareSlug: 'google',
      steps: [
        '在车载中控屏点击盒子界面上的「Android Auto」图标进入。',
        '打开手机「设置 → 已连接的设备 → 与新设备配对」，搜索并连接车载中控屏右上角显示的盒子蓝牙（HI-BOX xxxx）。',
        '手机弹出配对确认窗口时点击「配对」并允许访问通讯录，等待即可进入 Android Auto 界面。',
      ],
    },
    {
      title: '小米手机 CarLife WLAN 直连',
      dur: '00:53',
      fileBase: '3528/备选操作视频/7-小米手机CarLifeWLAN直连',
      shareSlug: 'xiaomi-wlan',
      steps: [
        {
          text: '在车载中控屏点击盒子界面上的「CarLife」图标进入，连接方式选择「WLAN 直连」。',
          warn: '注意：使用「WLAN 直连」前请确认手机已关闭「个人热点」，否则同时开热点会连接不上。',
        },
        '确认手机已打开「WLAN」和「蓝牙」，进入「设置 → 更多连接 → CarWith → CarLife 连接 → 无线连接 → WLAN 直连」。',
        '点击「前往蓝牙设置」搜索并连接盒子蓝牙（HI-BOX xxxx），弹窗点「配对」并允许访问通讯录后返回上一页。',
        '选中「HI-BOX xxxx」连续点击「下一步」，再点击「开始连接」（如中控屏弹出确认提示点击「确定」），即可连接成功。',
      ],
    },
    {
      title: 'OPPO 手机 CarLife WLAN 直连',
      dur: '00:57',
      fileBase: '3528/备选操作视频/8-OPPO手机CarLifeWLAN直连',
      shareSlug: 'oppo-wlan',
      steps: [
        {
          text: '在车载中控屏点击盒子界面上的「CarLife」图标进入，连接方式选择「WLAN 直连」。',
          warn: '注意：使用「WLAN 直连」前请确认手机已关闭「个人热点」，否则同时开热点会连接不上。',
        },
        '进手机「设置 → 设备互联 → 智慧车载 → 连接车辆 → 通用连接 → 无线连接 → 百度 CarLife+」，将「选择连接方式」选为「WLAN 直连」。',
        '点击「确认已连接车载蓝牙」连接盒子蓝牙（HI-BOX xxxx），弹窗点「配对」并允许访问通讯录，连接成功后返回上一页。',
        '点击「开始连接」，手机弹出提示时点击「确认并继续」，等待即可进入百度 CarLife+ 界面。',
      ],
    },
    {
      title: 'vivo 手机 CarLife WLAN 直连',
      dur: '00:46',
      fileBase: '3528/备选操作视频/9-vivo手机CarLifeWLAN直连',
      shareSlug: 'vivo-wlan',
      steps: [
        {
          text: '在车载中控屏点击盒子界面上的「CarLife」图标进入，连接方式选择「WLAN 直连」。',
          warn: '注意：使用「WLAN 直连」前请确认手机已关闭「个人热点」，否则同时开热点会连接不上。',
        },
        '进手机「设置 → 更多连接 → 智能车载 → 连接车辆 → 选择车型连接 → 无线连接 → 百度 CarLife+」，在页面上方点击「WLAN 直连」。',
        '点击「手机端连接车机蓝牙」，搜索并连接盒子蓝牙（HI-BOX xxxx），连接成功后返回上一页。',
        '点击「开始连接」，手机弹出「检查车机蓝牙」提示时点击「确定」，等待即可连接成功。',
      ],
    },
    {
      title: '小米手机 CarLife 热点连接 720P',
      dur: '01:09',
      fileBase: '3528/备选操作视频/10小米手机CarLife热点连接720P',
      shareSlug: 'xiaomi-hotspot',
      steps: [
        '在车载中控屏点击盒子界面上的「CarLife」图标进入，连接方式选择「手机热点」，点击「连接手机热点」。',
        '打开手机「设置 → 个人热点」开启「WLAN 热点」，在中控屏选择该热点并输入密码点击「连接」，连上后返回盒子「CarLife」界面。',
        '进手机「设置 → 更多连接 → CarWith → CarLife 连接 → 无线连接 → 热点连接」，点击「前往蓝牙设置」连接盒子蓝牙（HI-BOX xxxx），弹窗点「配对」并允许访问通讯录后返回上一页。',
        '选中「HI-BOX xxxx」连续点击「下一步」再点「开始连接」，如中控屏弹出确认提示点击「确定」，等待即可连接成功。',
      ],
    },
  ],
  sm4450: [],
  sc138: [],
};

// 三款产品（3528 / 4450 / 6125）共用的通用操作视频：只存 1 份，供生成独立分享链接与客服索引页使用，不混入单型号页面。
window.CARBOX_COMMON_VIDEOS = [
  {
    title: '宝马 ID8 车机删除设备',
    dur: '00:14',
    fileBase: 'common/宝马ID8删除设备',
    shareSlug: 'bmw-id8-remove',
    steps: [
      '在宝马 ID8 车机主界面点击底部或屏幕上的「菜单」图标。',
      '在「菜单」界面找到并点击「移动设备」。',
      '在「我的设备」列表中找到已连接的盒子蓝牙（HI-BOX xxxx），点击进入设备详情。',
      '向下滑动列表并点击「移除设备」，界面提示「没有连接设备」即删除完成。',
    ],
  },
  {
    title: '盒子无法进入程序抓 Log',
    dur: '00:12',
    fileBase: 'common/盒子不能进入程序抓取log',
    shareSlug: 'cant-enter-grab-log',
    steps: [
      '在电脑上新建名为「boxlog」的文件夹，并将该文件夹拷贝到 SD 卡根目录。',
      '将 SD 卡插入盒子 SD 卡槽，给盒子通电并连接车机，保持通电运行以复现无法进入的问题。',
      '取出 SD 卡插回电脑，打开根目录下的「boxlog」文件夹即可看到自动抓取的「.txt」日志文件，将文件发给售后人员排查即可。',
    ],
  },
];

// 排查内容按型号完整分开，每个型号只使用自己的条目，不共用数组、不互相引用。
window.CARBOX_MODEL_TROUBLES = {
  rk3528a: [
    {
      id: 'no-power',
      title: '插上没反应、灯不亮',
      summary: '确认原车支持 CarPlay 并改用原装 USB 接口供电',
      steps: [
        '前置条件：本系统仅支持原车带 CarPlay 的车型；请使用车辆原装 USB 接口或符合产品要求的电源接口连接本产品。',
        '插上线后红灯闪烁表示正在连接，支持原车有线 CarPlay 的车型通常在 1 分钟以内自动连接成功（蓝灯常亮）；宝马等无线车机请按第一条视频「原车连盒子」完成一次配对。连接过程中切勿频繁拔插电源线。',
      ],
    },
    {
      id: 'auto-connect',
      title: '上车不能自动重连怎么设置',
      summary: '首次使用需开启手机端自动连接开关（不支持第三方 CarLife）',
      steps: [
        '正常情况下，首次使用时盒子与手机只需成功配对一次，后续上车会自动回连。为确保车辆启动后能自动连接，请在首次使用时开启手机端自动连接开关（若关闭，车辆启动后可能不会主动提示或无法连接盒子）。',
        {
          text: '手机端开启示例（不同品牌和系统版本入口名称可能不同，请按手机实际菜单操作）：',
          options: [
            { label: 'CarLife（小米示例）：', text: '进入「设置 → 更多连接 → CarWith → HI-BOX xxxx」，开启「连接与提示」和「无线自动连接」开关。' },
            { label: 'CarLife（vivo 示例）：', text: '进入「设置 → 更多连接 → 智慧车载 → HI-BOX xxxx → 车辆设置」，开启「自动连接」开关。' },
            { label: 'HiCar（荣耀示例）：', text: '进入「设置 → 更多连接 → HiCar 智行 → HICAR」，开启「自动连接」开关。' },
          ],
        },
        '兼容性说明：第三方 CarLife 应用受限于系统权限无法实现自动连接，且存在较高的失败率与延迟风险，请使用原生系统支持 CarLife 的手机。',
      ],
    },
    {
      id: 'cant-connect',
      title: '连不上，或想换连接方式',
      summary: '先删除手机端和盒子端已保存的连接记录再重连',
      steps: [
        {
          text: '「手机热点」和「WLAN 直连」不能直接切换，需先删除以下已保存的连接记录，再重新选择连接方式进行配对：',
          warn: '注意：使用「WLAN 直连」时，如果手机同时开启了「个人热点」会导致连接不上；使用「WLAN 直连」前请先关闭「个人热点」。',
          options: [
            { label: '盒子端：', text: '进入「设备管理」界面，点击手机设备名称，再点击「忘记此设备」。' },
            { label: '手机端：', text: '小米可进入「设置 → 更多连接 → CarWith → HI-BOX xxxx → 删除车辆」；其他品牌手机可在系统「蓝牙」已配对列表中取消配对/忽略「HI-BOX xxxx」，或在「智能车载 / 智慧车载」中删除已连接车辆。' },
          ],
        },
        '若点击「开始连接」后长时间无响应或提示连接失败，请检查手机是否已开启「WLAN 直连」功能。部分机型因省电策略默认关闭或限制该功能，需手动开启后重新执行上述连接步骤。',
        '「WLAN 直连」开启方法：在「设置」页面顶部搜索框输入「WLAN 直连」直接跳转；少数机型入口位于「设置 → 更多设置 → 开发者选项」，向下滑动找到并点击「WLAN 直连」（开发者选项需先在「关于手机」中连续点击「版本号」7 次开启）。',
        '如清理记录后仍连接异常，可进入盒子「设置」界面点击底栏「恢复出厂」，待重启后重新配对连接。',
      ],
    },
    {
      id: 'screen',
      title: 'CarLife 画面卡顿、黑边、拉伸',
      summary: '在 CarLife 中调整投屏分辨率与码率',
      steps: [
        '如出现卡顿、黑边、拉伸，请在「CarLife」中点击「设置 → 显示 → 投屏分辨率与码率」。',
        '选择一个合适的分辨率后点击「选择并重建」，等待「CarLife」重启并自动连接即可。',
      ],
    },
    {
      id: 'factory-reset',
      title: '恢复出厂设置',
      summary: '在盒子设置中恢复出厂状态并重新配对',
      steps: [
        '进入盒子「设置」→ 点击「恢复出厂」→「确认」。',
        '等待盒子重启完成后，重新配对连接即可。',
      ],
    },
    {
      id: 'upgrade',
      title: '怎么升级盒子',
      summary: 'SD 卡本地升级 / 热点在线升级',
      steps: [
        '本地升级：在 SD 卡根目录放入升级文件（update.img），进入盒子「设置」→「更新」→「本地升级」，注意升级过程中切勿断电，升级完成后会自动连接。',
        '在线升级：将手机热点名称设置成 BOX（全大写）、密码 12345678 并提前打开热点，进入盒子「设置」点击「更新」→「在线升级」→「确定」，等待一分钟左右，升级完成会自动连接（绿灯快闪升级过程中切勿断电）。',
      ],
    },
    {
      id: 'log',
      title: '怎么传日志',
      summary: '通过复制日志上传到服务器',
      steps: [
        {
          text: '在盒子「设置」界面点击「复制日志」→ 上传服务器。',
          warn: '注意：日志上传，盒子不能断电，上传的才有效。',
        },
      ],
    },
  ],
  sm4450: [
    {
      id: 'no-power',
      title: '插上没反应、连不上原车',
      summary: '改用原车原装 USB 接口，并核对 CarPlay / Android Auto 模式',
      steps: [
        '请使用车辆原装 USB 接口或符合产品要求的电源接口连接本产品；如车机供电不足可选配使用「辅助供电线 Y 型」，异常卡死可通过机身复位孔重启。',
        '如原车插上无法识别，先确认下方「怎么切换 CarPlay / Android Auto 模式」，模式选错会导致设备无法正常连接；连接过程中切勿频繁拔插。',
      ],
    },
    {
      id: 'mode-switch',
      title: '怎么切换 CarPlay / Android Auto 模式',
      summary: '根据原车支持的互联模式切换，切换后需重新插拔设备',
      steps: [
        '本产品支持原车有线 CarPlay、无线 CarPlay 及有线 Android Auto，请根据车辆原车支持的互联模式切换对应模式（选错会导致无法连接）：① CarPlay 模式适用于原车支持有线/无线 Apple CarPlay 的车辆；② Android Auto 模式适用于原车支持有线 Android Auto 的车辆。',
        '切换方法：① 在盒子屏幕主界面 → ② 下拉屏幕点击「更多」→ ③ 点击「关于」→ ④ 连续点击「版本号」两次 → ⑤ 找到「Android Auto」开关（开启 = Android Auto 模式；关闭 = CarPlay 模式），切换后请重新插拔设备。',
      ],
    },
    {
      id: 'auto-connect',
      title: '上车不能自动重连怎么设置',
      summary: '首次使用需开启手机端自动连接开关（不支持第三方 CarLife）',
      steps: [
        '为确保车辆启动后能自动连接，请在首次使用时开启手机端自动连接开关（若关闭，车辆启动后可能不会主动提示或无法连接盒子）。',
        {
          text: '手机端开启示例（不同品牌和系统版本入口名称可能不同，请按手机实际菜单操作）：',
          options: [
            { label: 'CarLife（小米示例）：', text: '进入「设置 → 更多连接 → CarWith → HI-BOX xxxx」，开启「连接与提示」和「无线自动连接」开关。' },
            { label: 'CarLife（vivo 示例）：', text: '进入「设置 → 更多连接 → 智慧车载 → HI-BOX xxxx → 车辆设置」，开启「自动连接」开关。' },
            { label: 'HiCar（荣耀示例）：', text: '进入「设置 → 更多连接 → HiCar 智行 → HICAR」，开启「自动连接」开关。' },
          ],
        },
        '兼容性说明：第三方 CarLife 应用受限于系统权限无法实现自动连接，且存在较高的失败率与延迟风险，请使用原生系统支持 CarLife 的手机。',
      ],
    },
    {
      id: 'cant-connect',
      title: '手机连不上，或想换 CarLife 连接方式',
      summary: '更换方式需先在手机端删除已保存的盒子设备再重连',
      steps: [
        '本型号「百度 CarLife」支持「手机热点模式」与「盒子热点模式」两种连接方式。如需更换连接方式，请先在手机端删除已保存的盒子设备，再按新的连接方式重新连接。',
        '删除示例：小米可打开「设置 → 更多连接 → CarWith → 我的汽车」删除设备；其他品牌手机可在系统「蓝牙」已配对列表取消配对「HI-BOX xxxx」，或在「智能车载 / 智慧车载」中删除已连接车辆。',
      ],
    },
    {
      id: 'protocol-enable',
      title: 'Apple CarPlay / Android Auto / HiCar / CarLife 不能用',
      summary: '检查盒子 HI BOX 设置中对应互联功能是否已设置启动',
      steps: [
        '若「Apple CarPlay」、「Android Auto」、「HiCar」或「CarLife」无法使用，先进入盒子「设置」→「HI BOX」。',
        '找到对应的「Apple CarPlay / Android Auto」、「HiCar」或「CarLife」选项，将其设置为启动后再重新连接。',
      ],
    },
    {
      id: 'screen',
      title: 'CarLife 画面卡顿、黑边、拉伸',
      summary: '在 CarLife 中调整投屏分辨率与码率',
      steps: [
        '如出现卡顿、黑边、拉伸，请在「CarLife」中点击「设置 → 显示 → 投屏分辨率与码率」。',
        '选择一个合适的分辨率后点击「选择并重建」，等待「CarLife」重启并自动连接即可。',
      ],
    },
    {
      id: 'app-display-size',
      title: '第三方应用显示大小 / 分辨率不正常',
      summary: '在盒子扩展设置中调整显示大小（大 / 中 / 小）',
      steps: [
        '如第三方应用出现分辨率或显示大小异常，请进入盒子「设置」→「HI BOX」→「扩展设置」→「第三方应用显示大小」。',
        '根据车载中控屏实际显示效果，选择「大」、「中」或「小」即可。',
      ],
    },
    {
      id: 'nav-bar',
      title: '系统导航栏移动（隐藏 / 左侧 / 右侧）',
      summary: '在盒子扩展设置中切换导航栏隐藏或左/右侧显示',
      steps: [
        '进入盒子「设置」→「HI BOX」→「扩展设置」→「系统导航栏」。',
        '根据驾驶习惯，选择「隐藏」、「显示在左侧」或「显示在右侧」即可。',
      ],
    },
    {
      id: 'desktop-widget',
      title: '桌面组件切换（默认高德地图）',
      summary: '在盒子扩展设置中更换桌面窗口展示的已下载应用',
      steps: [
        '进入盒子「设置」→「HI BOX」→「扩展设置」→「窗口应用选择」。',
        '从列表中选择已下载的其他应用，即可替换默认的「高德地图」桌面组件。',
      ],
    },
    {
      id: 'gps-source',
      title: 'GPS 定位切换（原车 GPS / 内置 GPS）',
      summary: '在盒子设置中切换使用「原车GPS」或「内置GPS」',
      steps: [
        '进入盒子「设置」→「HI BOX」→「导航」→「GPS定位来源」。',
        '根据实际使用情况，选择「原车GPS」或「内置GPS」即可。',
      ],
    },
    {
      id: 'nav-audio-mix',
      title: '导航声音混音 / 切换',
      summary: '在盒子导航设置中调整导航声音模式与导航混音比例',
      steps: [
        '进入盒子「设置」→「HI BOX」→「导航」→「导航声音模式」，按实际需要切换导航声音模式。',
        '在「导航声音模式」下方可找到「导航混音比例」，按实际听感调整混音比例即可。',
      ],
    },
    {
      id: 'gps-status',
      title: '查看 GPS 信号状态',
      summary: '在盒子导航设置中查看当前 GPS 信号情况',
      steps: [
        '进入盒子「设置」→「HI BOX」→「导航」→「GPS 状态」，即可查看当前 GPS 信号状态。',
      ],
    },
    {
      id: 'amap-login',
      title: '高德地图显示「网络异常，请检查网络后重试」',
      summary: '需先扫码登录高德地图账号',
      steps: [
        '若盒子端「高德地图」提示「网络异常，请检查网络后重试」，请先在「高德地图」中扫码登录高德地图账号。',
        '扫码登录完成后重新使用导航功能即可（如仍提示异常，请确认盒子已正常联网）。',
      ],
    },
    {
      id: 'voice-assistant',
      title: '「你好小T」语音设置（名称、音乐与导航）',
      summary: '在盒子语音设置中自定义唤醒名称并绑定车载版音乐/导航',
      steps: [
        '进入盒子「设置」→「HI BOX」→「语音」→「设置」。',
        {
          text: '在设置界面中可自定义唤醒名称，并设置「音乐控制」和「导航控制」对应的应用。',
          warn: '注意：音乐控制和导航控制必须是车载版应用，手机版本不会显示。',
        },
      ],
    },
    {
      id: 'version-check',
      title: '查看版本号',
      summary: '支持通过日志应用或系统设置查看设备版本号',
      steps: [
        '方式一：打开盒子「上传日志」应用（日志上传），查看「设备信息」。',
        '方式二：进入盒子「设置」→「关于本机」→ 查看「Build 号」。',
      ],
    },
    {
      id: 'factory-reset',
      title: '恢复出厂设置',
      summary: '在盒子系统设置中清除所有数据并恢复出厂状态',
      steps: [
        '进入盒子「设置」→「系统」→「重置选项」→「清除所有数据（恢复出厂设置）」。',
        '按屏幕提示确认清除，等待设备重启后即可恢复出厂状态。',
      ],
    },
    {
      id: 'upgrade',
      title: '怎么升级盒子',
      summary: 'SD 卡系统升级 / HCT-OTA MCU 升级',
      steps: [
        '系统升级：下载 update.zip 升级包，将其复制到 SD 卡的根目录；盒子接通电源，插入 SD 卡，出现升级提示后，勾选「清除所有内存数据并格式化」，点击「安装」，设备将自动升级并重启（升级过程中请勿拔出 SD 卡或断开电源）。',
        'MCU 升级：在手机安装「HCT-OTA」APP，把升级文件存储到手机；在盒子主界面下拉进入「升级」，保持在此界面；在手机 HCT-OTA 设备界面搜索（设备名称一般为 Hi-BOX），搜到后点击连接；进入升级页面，找到升级文件，选中文件点击「升级」，等待进度完成即可。',
      ],
    },
    {
      id: 'log',
      title: '怎么传日志',
      summary: '打开上传日志应用提交售后排查',
      steps: [
        {
          text: '打开盒子中的「上传日志」应用，点击「上传日志」按钮，等待上传完成。',
          warn: '注意：日志上传，盒子不能断电，上传的才有效。',
        },
        '上传成功后，请将设备型号、故障现象和发生时间一并提供给售后人员。',
      ],
    },
  ],
  sc138: [
    {
      id: 'no-power',
      title: '插上没反应、连不上原车',
      summary: '改用原车原装 USB 接口，并核对 CarPlay / Android Auto 模式',
      steps: [
        '请使用车辆原装 USB 接口或符合产品要求的电源接口连接本产品；异常卡死可通过机身复位孔重启（机身含 Type-C、SIM 卡及 TF 卡接口）。',
        '如原车插上无法识别，先确认下方「怎么切换 CarPlay / Android Auto 模式」，模式选错会导致设备无法正常连接；连接过程中切勿频繁拔插。',
      ],
    },
    {
      id: 'mode-switch',
      title: '怎么切换 CarPlay / Android Auto 模式',
      summary: '根据原车支持的互联模式切换，切换后需重新插拔设备',
      steps: [
        '本产品支持原车有线 CarPlay、无线 CarPlay 及有线 Android Auto，请根据车辆原车支持的互联模式切换对应模式（选错会导致无法连接）：① CarPlay 模式适用于原车支持有线/无线 Apple CarPlay 的车辆；② Android Auto 模式适用于原车支持有线 Android Auto 的车辆。',
        '切换方法：① 在盒子屏幕主界面 → ② 下拉屏幕点击「更多」→ ③ 点击「关于」→ ④ 连续点击「版本号」两次 → ⑤ 找到「Android Auto」开关（开启 = Android Auto 模式；关闭 = CarPlay 模式），切换后请重新插拔设备。',
      ],
    },
    {
      id: 'auto-connect',
      title: '上车不能自动重连怎么设置',
      summary: '首次使用需开启手机端自动连接开关（不支持第三方 CarLife）',
      steps: [
        '为确保车辆启动后能自动连接，请在首次使用时开启手机端自动连接开关（若关闭，车辆启动后可能不会主动提示或无法连接盒子）。',
        {
          text: '手机端开启示例（不同品牌和系统版本入口名称可能不同，请按手机实际菜单操作）：',
          options: [
            { label: 'CarLife（小米示例）：', text: '进入「设置 → 更多连接 → CarWith → HI-BOX xxxx」，开启「连接与提示」和「无线自动连接」开关。' },
            { label: 'CarLife（vivo 示例）：', text: '进入「设置 → 更多连接 → 智慧车载 → HI-BOX xxxx → 车辆设置」，开启「自动连接」开关。' },
            { label: 'HiCar（荣耀示例）：', text: '进入「设置 → 更多连接 → HiCar 智行 → HICAR」，开启「自动连接」开关。' },
          ],
        },
        '兼容性说明：第三方 CarLife 应用受限于系统权限无法实现自动连接，且存在较高的失败率与延迟风险，请使用原生系统支持 CarLife 的手机。',
      ],
    },
    {
      id: 'cant-connect',
      title: '手机连不上，或想换 CarLife 连接方式',
      summary: '更换方式需先在手机端删除已保存的盒子设备再重连',
      steps: [
        '本型号「百度 CarLife」支持「手机热点模式」与「盒子热点模式」两种连接方式。如需更换连接方式，请先在手机端删除已保存的盒子设备，再按新的连接方式重新连接。',
        '删除示例：小米可打开「设置 → 更多连接 → CarWith → 我的汽车」删除设备；其他品牌手机可在系统「蓝牙」已配对列表取消配对「HI-BOX xxxx」，或在「智能车载 / 智慧车载」中删除已连接车辆。',
      ],
    },
    {
      id: 'protocol-enable',
      title: 'Apple CarPlay / Android Auto / HiCar / CarLife 不能用',
      summary: '检查盒子 HI BOX 设置中对应互联功能是否已设置启动',
      steps: [
        '若「Apple CarPlay」、「Android Auto」、「HiCar」或「CarLife」无法使用，先进入盒子「设置」→「HI BOX」。',
        '找到对应的「Apple CarPlay / Android Auto」、「HiCar」或「CarLife」选项，将其设置为启动后再重新连接。',
      ],
    },
    {
      id: 'screen',
      title: 'CarLife 画面卡顿、黑边、拉伸',
      summary: '在 CarLife 中调整投屏分辨率与码率',
      steps: [
        '如出现卡顿、黑边、拉伸，请在「CarLife」中点击「设置 → 显示 → 投屏分辨率与码率」。',
        '选择一个合适的分辨率后点击「选择并重建」，等待「CarLife」重启并自动连接即可。',
      ],
    },
    {
      id: 'app-display-size',
      title: '第三方应用显示大小 / 分辨率不正常',
      summary: '在盒子扩展设置中调整显示大小（大 / 默认 / 小）',
      steps: [
        '如第三方应用出现分辨率或显示大小异常，请进入盒子「设置」→「HI BOX」→「扩展设置」→「第三方应用显示大小调整」。',
        '根据车载中控屏实际显示效果，选择「大」、「默认」或「小」即可。',
      ],
    },
    {
      id: 'desktop-widget',
      title: '桌面组件切换（默认高德地图）',
      summary: '在盒子设置中更换桌面窗口展示的已下载应用',
      steps: [
        '进入盒子「设置」→「HI BOX」→「窗口应用选择」。',
        '从列表中选择已下载的其他应用，即可替换默认的「高德地图」桌面组件。',
      ],
    },
    {
      id: 'gps-source',
      title: 'GPS 定位切换（圆屏 / 不带圆屏）',
      summary: '圆屏版无内置 GPS 需用原车 GPS；不带圆屏版内置 GPS 可切换',
      steps: [
        {
          text: '6125 分「圆屏」与「不带圆屏」两个硬件版本，定位支持情况不同：',
          options: [
            { label: '圆屏版本：', text: '不自带 GPS（无「GPS定位来源」切换项），需使用「原车 GPS」。' },
            { label: '不带圆屏版本：', text: '自带内置 GPS，可进入盒子「设置」→「HI BOX」→「导航」→「GPS定位来源」，选择「原车GPS」或「内置GPS」。' },
          ],
        },
      ],
    },
    {
      id: 'nav-audio-mix',
      title: '导航混音设置',
      summary: '在盒子导航设置中将导航声音模式设为「混音」',
      steps: [
        '进入盒子「设置」→「HI BOX」→「导航」→「导航声音模式」。',
        '选择「混音」即可。',
      ],
    },
    {
      id: 'gps-status',
      title: '查看 GPS 信号状态',
      summary: '在盒子导航设置中查看当前 GPS 信号情况',
      steps: [
        '进入盒子「设置」→「HI BOX」→「导航」→「GPS 状态」，即可查看当前 GPS 信号状态。',
      ],
    },
    {
      id: 'version-check',
      title: '查看版本号',
      summary: '在「关于设备」中双击「版本号」查看显示编号',
      steps: [
        '进入盒子「设置」→「关于设备」→「版本号」，双击即可显示编号。',
      ],
    },
    {
      id: 'factory-reset',
      title: '恢复出厂设置',
      summary: '在盒子系统设置中清除所有数据并恢复出厂状态',
      steps: [
        '进入盒子「设置」→「系统」→「重置选项」→「清除所有数据（恢复出厂设置）」。',
        '按屏幕提示确认清除，等待设备重启后即可恢复出厂状态。',
      ],
    },
    {
      id: 'upgrade',
      title: '怎么升级盒子',
      summary: 'SD 卡系统升级 / HCT-OTA MCU 升级',
      steps: [
        '系统升级：下载 update.zip 升级包，将其复制到 SD 卡的根目录；盒子接通电源，插入 SD 卡，出现升级提示后，勾选「清除所有内存数据并格式化」，点击「安装」，设备将自动升级并重启（升级过程中请勿拔出 SD 卡或断开电源）。',
        'MCU 升级：在手机安装「HCT-OTA」APP，把升级文件存储到手机；在盒子主界面下拉进入「升级」，保持在此界面；在手机 HCT-OTA 设备界面搜索（设备名称一般为 Hi-BOX），搜到后点击连接；进入升级页面，找到升级文件，选中文件点击「升级」，等待进度完成即可。',
      ],
    },
    {
      id: 'log',
      title: '怎么传日志',
      summary: '打开上传日志应用提交售后排查',
      steps: [
        {
          text: '打开盒子中的「上传日志」应用，点击「上传日志」按钮，等待上传完成。',
          warn: '注意：日志上传，盒子不能断电，上传的才有效。',
        },
        '上传成功后，请将设备型号、故障现象和发生时间一并提供给售后人员。',
      ],
    },
  ],
};
