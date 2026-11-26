export interface BeginnerGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  updatedAt: string;
  summary: string;
  toc: string[];
  sections: Array<{ heading: string; paragraphs: string[] }>;
  officialLinks?: Array<{ label: string; url: string }>;
  sources: string[];
  relatedLinks: Array<{ label: string; href: string }>;
  faqs: Array<{ q: string; a: string }>;
}

export const BEGINNER_GUIDES: BeginnerGuide[] = [
  {
    slug: 'what-is-airport',
    title: '机场是什么？2027新手入门完整指南',
    metaTitle: '机场是什么？2027科学上网机场入门与工作原理指南 - 星月机场',
    metaDescription: '通俗解释什么是科学上网机场、机场订阅链接与节点的基本工作原理，以及新手第一次使用机场需要了解的核心概念。',
    category: '基础入门',
    updatedAt: '2026-11-26',
    summary: '很多初次接触跨境网络工具的用户会被“机场”“节点”“订阅”“分流”等术语绕晕。本文用通俗语言拆解机场的由来、核心工作原理以及新手入门的正确顺序。',
    toc: ['一、“机场”一词的由来与本质', '二、机场服务是如何工作的？', '三、机场生态中的四个核心组件', '四、新手入门必须记住的三条原则'],
    sections: [
      {
        heading: '一、“机场”一词的由来与本质',
        paragraphs: [
          '在中文互联网语境中，“机场”并不是实体交通枢纽，而是对“基于标准代理协议提供多地区服务器节点订阅服务”的网络代理服务商的统称。早期开源代理客户端（如 Shadowsocks）的图标是一架小纸飞机，久而久之，集中售卖节点账号的平台就被用户形象地称为“机场”。',
          '与传统单一软件服务不同，规范的机场通常不强制绑定某一个特定 App，而是通过一段“订阅链接”向用户交付一组分布在香港、日本、新加坡、美国等地区的加密代理服务器配置。',
        ],
      },
      {
        heading: '二、机场服务是如何工作的？',
        paragraphs: [
          '当您在手机或电脑上启动代理客户端（如 Clash Verge Rev 或 Shadowrocket）并开启规则分流后，客户端会先判断您正在访问的网站属于国内服务还是海外服务。国内请求直接通过本地宽带访问；需要跨境访问的请求，则会经本地客户端加密后发送至机场的接入服务器，再由海外落地服务器代为获取目标网页或 AI 接口数据并安全传回。',
        ],
      },
      {
        heading: '三、机场生态中的四个核心组件',
        paragraphs: [
          '完整使用一套机场服务通常由四部分组成：1. 机场服务商账号与有效套餐；2. 后台生成的一条个人订阅链接；3. 安装在您设备上的开源或正规商店客户端；4. 客户端内置的“规则（Rule）”分流配置。这四个环节缺一不可，且订阅链接相当于您的登录凭证，切勿公开泄露。',
        ],
      },
      {
        heading: '四、新手入门必须记住的三条原则',
        paragraphs: [
          '第一，首单坚持选择月付等短期套餐，在自己本地宽带与移动网络下实测晚高峰表现；第二，日常使用开启“规则模式”，不要长期开启全局代理以免拖慢国内软件并浪费流量；第三，注意查看服务商的节点倍率与设备并发限制，做到心中有数。',
        ],
      },
    ],
    sources: ['星月机场新手知识库（2026-11-26 核验）', '开源代理客户端通用规范'],
    relatedLinks: [
      { label: '返回新手指南中心', href: '/guides/buying/' },
      { label: '机场与 VPN 有什么区别？', href: '/beginner/airport-vs-vpn/' },
      { label: '浏览全部 18 家品牌档案', href: '/airports/' },
    ],
    faqs: [
      { q: '买完机场套餐就可以直接用吗？', a: '还需要在您的 Windows、macOS、Android 或 iOS 设备上安装兼容客户端，并将机场后台生成的订阅链接导入客户端后才能连接。' },
      { q: '机场和翻墙软件是一回事吗？', a: '机场是提供节点服务器和订阅的服务商，而 Clash、Shadowrocket 等才是运行在您设备上的客户端软件，两者配合使用。' },
    ],
  },
  {
    slug: 'airport-vs-vpn',
    title: '机场与 VPN 有什么区别？原理、速度与分流对比',
    metaTitle: '机场与VPN有什么区别？分流机制、兼容性与使用体验对比 - 星月机场',
    metaDescription: '详细对比科学上网机场与传统VPN在网络隧道原理、规则分流、多地区切换及国内使用体验上的本质差异。',
    category: '基础入门',
    updatedAt: '2026-11-26',
    summary: '新手常问“买机场和买传统商业 VPN 有什么区别？”两者的核心差异在于分流粒度、协议生态开放度以及国内复杂网络环境下的适配灵活性。',
    toc: ['一、转发机制差异：全局隧道 vs 规则分流', '二、国内应用体验与流量消耗对比', '三、协议灵活性与客户端生态', '四、不同场景下的选择建议'],
    sections: [
      {
        heading: '一、转发机制差异：全局隧道 vs 规则分流',
        paragraphs: [
          '传统商业 VPN（如基于 OpenVPN、WireGuard 全局隧道的产品）通常会在操作系统层面创建一张虚拟网卡，默认将设备上的所有网络流量统统送往海外服务器。这种方式配置简单，但在中国大陆网络环境下，会导致访问微信、淘宝、网银或国内视频平台时也要绕道海外，引发明显卡顿甚至触发异地登录风控。',
          '而机场订阅配合 Clash / Mihomo / Sing-box 等现代规则客户端使用时，可以通过精细的域名与 IP 规则库（Rule 模式）自动分流：国内流量直连本地网络，仅海外学术、工作、AI 或流媒体请求走代理节点。',
        ],
      },
      {
        heading: '二、国内应用体验与流量消耗对比',
        paragraphs: [
          '由于规则分流不会把国内大流量应用（如国内高清视频、系统更新或局域网传输）送入代理通道，机场套餐在相同配额下的有效利用率往往更高，也避免了频繁手动开关软件的麻烦。',
        ],
      },
      {
        heading: '三、协议灵活性与客户端生态',
        paragraphs: [
          '传统商业 VPN 多使用各自封闭的专有客户端；而支持标准订阅的机场允许用户自由选择开源透明的第三方客户端，并且可以在同一个客户端内同时管理多家机场作为主备切换。',
        ],
      },
      {
        heading: '四、不同场景下的选择建议',
        paragraphs: [
          '如果您需要接入海外公司内网（企业级 Site-to-Site 或专用接入），请遵照公司 IT 规范使用指定企业 VPN；如果是个人日常跨境资料检索、AI 工具协作与多地区访问，支持规则分流的机场订阅通常更契合国内网络习惯。',
        ],
      },
    ],
    sources: ['星月机场基础网络科普文档'],
    relatedLinks: [
      { label: '机场是什么？', href: '/beginner/what-is-airport/' },
      { label: 'Clash 客户端与订阅指南', href: '/beginner/clash/' },
      { label: '返回新手指南中心', href: '/guides/buying/' },
    ],
    faqs: [
      { q: '机场客户端需要开启系统 VPN 权限吗？', a: '在 iOS 和 Android 系统中，代理客户端需要借用系统提供的本地 VPN 接口来接管并分流手机流量，但这依然是在本机执行规则分流，与传统全局 VPN 不同。' },
    ],
  },
  {
    slug: 'buying-guide',
    title: '第一次使用机场需要准备什么？新手购买前必看清单',
    metaTitle: '第一次使用机场需要准备什么？2027新手购买流程与避坑 - 星月机场',
    metaDescription: '整理新手第一次购买机场前需要准备的设备条件、预算规划、20项核对清单以及首次下单避坑建议。',
    category: '购买指南',
    updatedAt: '2026-11-26',
    summary: '首次购买机场前做好三项准备——确认设备客户端获取条件、估算真实流量需求、坚持短期月付试错——就能顺利避开绝大多数新手坑。',
    toc: ['一、购买前需要准备的四项基础条件', '二、如何确定合理的入门预算', '三、下单前务必核对的条款边界'],
    sections: [
      {
        heading: '一、购买前需要准备的四项基础条件',
        paragraphs: [
          '1. 明确自己主力使用的设备系统（Windows、macOS、Android 或 iOS）；2. 若主力设备为 iPhone/iPad，需提前了解非中国大陆区 Apple ID 的准备方式以便下载 Shadowrocket 等工具；3. 估算每月大致需要的流量范围；4. 准备一个常用的电子邮箱用于接收服务商的账单通知与工单回复。',
        ],
      },
      {
        heading: '二、如何确定合理的入门预算',
        paragraphs: [
          '初次尝试不建议一上来就购买高价大流量年付套餐，也不建议贪图远低于合理带宽成本的“永久低价”。先预留十余元至三十元左右的月付试错预算，在自己常用宽带下实测两周以上最为稳妥。',
        ],
      },
      {
        heading: '三、下单前务必核对的条款边界',
        paragraphs: [
          '下单前请重点核对流量重置日、节点倍率（是否全线 1x 或存在高倍率）、同时在线设备数限制、是否支持第三方通用订阅以及退款政策。您可以使用新手指南页中的“购买前 20 项确认清单”逐项勾选确认。',
        ],
      },
    ],
    sources: ['星月机场购买前 20 项确认清单'],
    relatedLinks: [
      { label: '使用 20 项确认清单', href: '/guides/buying/#checklist-20' },
      { label: '月付 vs 年付对比', href: '/beginner/monthly-vs-yearly/' },
      { label: '智能流量预算计算器', href: '/guides/buying/#traffic-calculator' },
    ],
    faqs: [
      { q: '注册机场账号必须用真实个人隐私信息吗？', a: '一般仅需有效电子邮箱即可注册，建议避免使用包含个人敏感信息的密码，也不要在多个平台重复使用同一密码。' },
    ],
  },
  {
    slug: 'monthly-vs-yearly',
    title: '机场月付与年付哪个更划算？付款周期与风险评估',
    metaTitle: '机场月付与年付哪个更划算？新手付款周期决策指南 - 星月机场',
    metaDescription: '从试错成本、单月均价、运营商路由适配与服务商持续运营风险四个方面，分析新手该选月付、季付还是年付。',
    category: '购买指南',
    updatedAt: '2026-11-26',
    summary: '年付虽然账面单月均价更低，但一旦遇到本地宽带不兼容或服务商停止维护，沉没成本也最高。分阶段拉长周期才是理性策略。',
    toc: ['一、月付的核心价值：低成本验证本地网络', '二、年付的真实折扣与潜在风险', '三、新手推荐的三阶段采购节奏'],
    sections: [
      {
        heading: '一、月付的核心价值：低成本验证本地网络',
        paragraphs: [
          '不同地区的电信、联通、移动宽带以及高校校园网对同一家机场的路由友好度差异很大。月付的最大意义在于让您用最小的成本，完整检验该机场在自己日常活动场所的真实晚高峰表现。',
        ],
      },
      {
        heading: '二、年付的真实折扣与潜在风险',
        paragraphs: [
          '部分品牌年付仅提供 8–9 折优惠，但您却提前锁定了 12 个月的资金与服务预期；此外，行业内大多数机场对已激活使用一段时间的年付套餐不提供比例退款。若未经过充分实测直接年付，一旦出现线路大幅波动或停服将十分被动。',
        ],
      },
      {
        heading: '三、新手推荐的三阶段采购节奏',
        paragraphs: [
          '第一阶段（第 1 个月）：坚持月付试错；第二阶段（第 2–4 个月）：若体验满意可转季付观察节假日稳定性；第三阶段（半年以上）：确认客服响应与历史公告规范后，再结合性价比计算器评估是否升级半年付或年付。',
        ],
      },
    ],
    sources: ['星月机场周期成本模型'],
    relatedLinks: [
      { label: '打开性价比计算器', href: '/tools/calculator/' },
      { label: '购买前 20 项确认清单', href: '/guides/buying/#checklist-20' },
      { label: '长期购买年付注意事项', href: '/articles/long-term-annual-plan-notes/' },
    ],
    faqs: [
      { q: '学生党预算有限，可以先买一次性流量包吗？', a: '如果您每月仅用于查资料且消耗极低（如 10–20GB），确认有效期足够长的前提下，一次性按量流量包有时比每月重置套餐更省钱。' },
    ],
  },
  {
    slug: 'data-usage',
    title: '机场 100GB / 150GB 流量够用吗？不同场景流量测算',
    metaTitle: '机场100GB/150GB流量够用吗？2027视频、AI与下载流量测算 - 星月机场',
    metaDescription: '基于使用时间、视频码率、AI使用与文件下载量客观估算每月流量需求，不把单一固定数字套用到所有用户。',
    category: '流量研究',
    updatedAt: '2026-11-26',
    summary: '不存在“适合所有人的固定流量标准”。同样是 100GB 套餐，纯文字办公用户可能一个月用不完 20GB，而 4K 视频爱好者不到一周就会见底。',
    toc: ['一、为什么不能套用固定的流量标准？', '二、核心应用的理论流量消耗公式', '三、节点倍率对实际剩余流量的放大效应'],
    sections: [
      {
        heading: '一、为什么不能套用固定的流量标准？',
        paragraphs: [
          '不同用户的跨网活动类型完全不同。仅通过浏览器查阅文字资料、收发邮件、使用 AI 文字对话，每小时仅消耗十几 MB；但若每天观看 2 小时的 4K HDR 视频，一个月仅视频一项就会消耗 400GB 以上流量。',
        ],
      },
      {
        heading: '二、核心应用的理论流量消耗公式',
        paragraphs: [
          '理论月度原始流量 ≈（每日视频小时数 × 对应清晰度每小时 GB × 使用天数）+（每日网页与 AI 流量 × 使用天数）+（当月游戏/软件大文件下载总量）。请务必使用新手指南页的“智能流量预算计算器”代入您自己的真实习惯进行测算。',
        ],
      },
      {
        heading: '三、节点倍率对实际剩余流量的放大效应',
        paragraphs: [
          '理论测算出的原始流量还需乘以常用节点的平均倍率（例如 1x、1.5x 或 2x），并建议额外预留 20% 冗余空间，才能对应机场后台显示的实际扣费额度。',
        ],
      },
    ],
    sources: ['流媒体码率基准与 StarMoon 流量估算模型'],
    relatedLinks: [
      { label: '使用智能流量预算计算器', href: '/guides/buying/#traffic-calculator' },
      { label: '流量倍率是什么意思？', href: '/articles/traffic-multiplier-explained/' },
      { label: '不同流量套餐适用人群', href: '/articles/traffic-tiers-fit-guide/' },
    ],
    faqs: [
      { q: '为什么理论估算和机场后台记录有时不一样？', a: '因为理论估算基于平均码率，实际使用中软件自动后台更新、图片预加载、多设备同时在线以及节点倍率都会使真实消耗产生波动。' },
    ],
  },
  {
    slug: 'windows',
    title: 'Windows 10 / 11 机场客户端使用与配置教程',
    metaTitle: 'Windows 10/11 机场客户端使用教程｜Clash Verge Rev 配置指南 - 星月机场',
    metaDescription: 'Windows 10 与 Windows 11 系统机场客户端官方下载渠道、订阅导入、系统代理开启及常见冲突排查教程。',
    category: '设备教程',
    updatedAt: '2026-11-26',
    summary: 'Windows 桌面端生态成熟，推荐使用开源社区持续维护的 Clash Verge Rev 或 Mihomo Party，从官方 GitHub Release 获取安装包即可快速配置。',
    toc: ['一、Windows 主流开源客户端选择', '二、官方下载与安装注意事项', '三、导入机场订阅与开启系统代理', '四、常见 Windows 使用问题'],
    sections: [
      {
        heading: '一、Windows 主流开源客户端选择',
        paragraphs: [
          '目前 Windows 10 与 Windows 11 优先推荐使用基于 Mihomo 内核的 Clash Verge Rev 或 Mihomo Party，界面清晰且完整支持现代代理协议与规则集；若习惯轻量级经典界面，也可选择 v2rayN。',
        ],
      },
      {
        heading: '二、官方下载与安装注意事项',
        paragraphs: [
          '请务必通过项目官方 GitHub Releases 页面下载对应系统架构（通常为 x64 / amd64）的安装程序，切勿在不明网盘或第三方下载站获取修改版安装包。安装过程中无需关闭 Windows Defender 核心防护。',
        ],
      },
      {
        heading: '三、导入机场订阅与开启系统代理',
        paragraphs: [
          '登录机场后台复制通用订阅链接 -> 打开客户端“订阅（Profiles）”页面粘贴链接并点击导入 -> 选中刚导入的配置文件 -> 在“代理（Proxies）”中保持“规则（Rule）”模式 -> 回到首页打开“系统代理（System Proxy）”开关即可开始使用。',
        ],
      },
      {
        heading: '四、常见 Windows 使用问题',
        paragraphs: [
          '若遇到浏览器插件冲突（如残留的旧版代理扩展），请先禁用浏览器代理扩展并将连接模式设为直连或跟随系统代理；若遇到终端命令行工具不走代理，可在需要时开启 TUN（虚拟网卡）模式。',
        ],
      },
    ],
    officialLinks: [
      { label: 'Clash Verge Rev 官方 GitHub 发布页', url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases' },
      { label: 'v2rayN 官方 GitHub 发布页', url: 'https://github.com/2dust/v2rayN/releases' },
    ],
    sources: ['Clash Verge Rev 官方仓库说明', 'v2rayN 官方仓库说明'],
    relatedLinks: [
      { label: 'Clash 订阅导入详解', href: '/beginner/clash/' },
      { label: '连接成功却无法访问网页排查', href: '/beginner/troubleshooting/' },
      { label: '返回新手指南中心', href: '/guides/buying/' },
    ],
    faqs: [
      { q: 'Windows 10 和 Windows 11 的配置步骤一样吗？', a: '核心步骤完全一致，均是通过官方开源客户端导入订阅并开启系统代理，仅系统代理设置面板的 UI 外观略有差异。' },
    ],
  },
  {
    slug: 'macos',
    title: 'macOS (Intel / Apple Silicon) 机场客户端使用指南',
    metaTitle: 'macOS 机场客户端使用指南｜Mac 订阅导入与权限配置 - 星月机场',
    metaDescription: '详解 MacBook / iMac 在 macOS 下如何选择 Intel 或 M 系列芯片客户端、处理系统安全提示与导入机场订阅。',
    category: '设备教程',
    updatedAt: '2026-11-26',
    summary: 'macOS 用户在下载开源客户端时只需注意区分 Apple Silicon（aarch64/arm64）与 Intel（x64）版本，并按正规系统隐私流程授权运行即可。',
    toc: ['一、区分 Mac 芯片架构（M 系列 vs Intel）', '二、首次打开软件的 macOS 系统权限说明', '三、导入订阅与开启系统代理 / TUN'],
    sections: [
      {
        heading: '一、区分 Mac 芯片架构（M 系列 vs Intel）',
        paragraphs: [
          '点击屏幕左上角苹果菜单“关于本机”即可查看处理器类型：M1/M2/M3/M4 系列芯片请下载标注为 `arm64` 或 `aarch64` 的 `.dmg` 安装包；早期 Intel 芯片机型请下载 `x64` 版本。常见开源桌面客户端包括 Clash Verge Rev 与 Mihomo Party。',
        ],
      },
      {
        heading: '二、首次打开软件的 macOS 系统权限说明',
        paragraphs: [
          '部分开源软件因未购买商业公证签名，首次双击打开时可能弹出安全确认提示。此时无需关闭系统完整性保护（SIP），只需前往“系统设置 -> 隐私与安全性”，在底部点击“仍要打开”并输入开机密码即可正常使用。',
        ],
      },
      {
        heading: '三、导入订阅与开启系统代理 / TUN',
        paragraphs: [
          '导入机场订阅并切换至规则（Rule）模式后，打开系统代理开关即可接管浏览器与多数桌面应用流量。如需让终端命令行或不支持系统代理的 App 走代理，可按提示授权安装服务模式后开启 TUN 模式。',
        ],
      },
    ],
    officialLinks: [
      { label: 'Clash Verge Rev 官方 GitHub 发布页', url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases' },
    ],
    sources: ['macOS 官方安全与隐私规范', 'Clash Verge Rev 官方文档'],
    relatedLinks: [
      { label: 'Clash 与订阅知识专区', href: '/beginner/clash/' },
      { label: 'Windows 10/11 配置指南', href: '/beginner/windows/' },
      { label: '返回新手指南中心', href: '/guides/buying/' },
    ],
    faqs: [
      { q: 'Mac 上使用机场需要关闭系统 SIP 保护吗？', a: '不需要。切勿为了安装来历不明的软件而关闭 macOS 的系统完整性保护（SIP）。' },
    ],
  },
  {
    slug: 'android',
    title: 'Android 手机与平板机场使用教程',
    metaTitle: 'Android手机机场使用教程｜Clash Meta 与 v2rayNG 配置指南 - 星月机场',
    metaDescription: '安卓手机和平板电脑如何从官方开源仓库下载客户端、导入机场订阅链接以及处理后台保活设置。',
    category: '设备教程',
    updatedAt: '2026-11-26',
    summary: 'Android 设备支持直接使用开源免费的 Clash Meta for Android 或 v2rayNG，配置过程简单直观，重点在于核对官方渠道与允许本地 VPN 权限。',
    toc: ['一、Android 客户端官方获取渠道', '二、导入订阅与启动代理连接', '三、安卓后台保活与分应用代理'],
    sections: [
      {
        heading: '一、Android 客户端官方获取渠道',
        paragraphs: [
          '建议直接前往 MetaCubeX 官方 GitHub 仓库下载 Clash Meta for Android（通用版通常选择 `universal` 或 `arm64-v8a` APK），或使用 2dust 维护的 v2rayNG。切勿通过搜索引擎广告下载捆绑广告的盗版安装包。',
        ],
      },
      {
        heading: '二、导入订阅与启动代理连接',
        paragraphs: [
          '安装打开后进入“配置（Profiles）”界面，选择“从 URL 导入”，粘贴您的机场订阅链接并保存。返回首页选中该配置，点击顶部启动开关，并在系统弹出的“网络连接请求”窗口中点击“确定”授予本地 VPN 通道权限。',
        ],
      },
      {
        heading: '三、安卓后台保活与分应用代理',
        paragraphs: [
          '部分国产安卓系统会在锁屏后自动清理后台进程，导致断连。建议在系统电池优化设置中允许客户端“后台高耗电/无限制运行”，并可在客户端的访问控制中设置仅对特定海外应用开启代理。',
        ],
      },
    ],
    officialLinks: [
      { label: 'Clash Meta for Android 官方发布页', url: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases' },
      { label: 'v2rayNG 官方发布页', url: 'https://github.com/2dust/v2rayNG/releases' },
    ],
    sources: ['MetaCubeX 官方仓库', 'v2rayNG 官方仓库'],
    relatedLinks: [
      { label: 'iPhone 与 iPad 使用指南', href: '/beginner/ios/' },
      { label: '网络故障排查中心', href: '/beginner/troubleshooting/' },
      { label: '返回新手指南中心', href: '/guides/buying/' },
    ],
    faqs: [
      { q: '安卓手机安装 APK 提示“未受信任来源”怎么办？', a: '确认安装包确实来自上述官方 GitHub 仓库后，在系统安装提示中允许该次安装即可；请勿随意安装来源不明的第三方 APK。' },
    ],
  },
  {
    slug: 'ios',
    title: 'iPhone 与 iPad 机场使用指南（iOS 合法下载与配置）',
    metaTitle: 'iPhone与iPad机场使用指南｜Shadowrocket 合法下载与订阅配置 - 星月机场',
    metaDescription: '详解 iOS / iPadOS 用户如何通过非中国大陆区 App Store 合法获取 Shadowrocket 等客户端并导入机场订阅。',
    category: '设备教程',
    updatedAt: '2026-11-26',
    summary: '由于中国大陆区 App Store 未上架代理工具，iOS 用户需通过合规的非国区 Apple ID 在 App Store 获取 Shadowrocket、Stash 或 Quantumult X。',
    toc: ['一、iOS 客户端的合法获取前提', '二、Shadowrocket 导入订阅与开启连接', '三、iPhone 使用时的常见注意事项'],
    sections: [
      {
        heading: '一、iOS 客户端的合法获取前提',
        paragraphs: [
          '在 iPhone 与 iPad 上，Shadowrocket（小火箭）、Stash 与 Quantumult X 等工具均为 App Store 付费正版应用。用户需使用非中国大陆地区的 Apple ID 在 App Store 登录并购买下载。切勿在“设置 -> iCloud”中登录来历不明的他人共享账号，以免造成设备锁机或隐私泄露风险，仅应在 App Store 商店内切换下载。',
        ],
      },
      {
        heading: '二、Shadowrocket 导入订阅与开启连接',
        paragraphs: [
          '安装完成后，在机场官网控制面板点击“一键导入 Shadowrocket”或复制订阅 URL -> 打开 Shadowrocket 点击右上角“+”号选择“Subscribe（订阅）”粘贴链接 -> 全局路由保持“配置（Config）”模式 -> 打开顶部连接开关并按提示添加本地 VPN 描述文件即可。',
        ],
      },
      {
        heading: '三、iPhone 使用时的常见注意事项',
        paragraphs: [
          '使用完毕或切换网络后如发现订阅节点变更，可在客户端内左滑订阅条目点击更新；若在 Wi-Fi 与 5G 之间频繁切换同时电脑也在线，请注意核对服务商允许的同时在线 IP 限制。',
        ],
      },
    ],
    officialLinks: [
      { label: 'Shadowrocket (App Store 官方页面)', url: 'https://apps.apple.com/us/app/shadowrocket/id932747118' },
    ],
    sources: ['Apple App Store 官方应用页面'],
    relatedLinks: [
      { label: 'Android 手机使用教程', href: '/beginner/android/' },
      { label: 'Clash 与订阅知识专区', href: '/beginner/clash/' },
      { label: '返回新手指南中心', href: '/guides/buying/' },
    ],
    faqs: [
      { q: 'iPhone 有免费的代理软件吗？', a: 'App Store 上极少数开源工具（如部分基于 Sing-box 的客户端）免费，但 Shadowrocket、Stash 等主流成熟工具均为一次性付费购买，请在官方 App Store 核实。' },
    ],
  },
  {
    slug: 'clash',
    title: 'Clash 客户端与订阅链接导入、规则模式完整教程',
    metaTitle: 'Clash客户端与订阅导入教程｜规则模式、节点选择与常见问题 - 星月机场',
    metaDescription: '全面介绍 Clash 及 Mihomo 生态客户端、官方客户端与第三方客户端差异、订阅链接导入与更新、Rule规则模式与订阅失败排查。',
    category: '客户端知识',
    updatedAt: '2026-11-26',
    summary: '掌握 Clash/Mihomo 生态的使用逻辑，意味着您不仅能轻松配置任意兼容机场，还拥有随时跨品牌迁移的主动权。',
    toc: ['一、Clash 与 Mihomo 内核简介', '二、官方定制客户端 vs 第三方通用客户端', '三、订阅链接导入、更新与节点选择', '四、Rule 规则模式 vs Global 全局模式与失败排查'],
    sections: [
      {
        heading: '一、Clash 与 Mihomo 内核简介',
        paragraphs: [
          'Clash 曾是最受欢迎的跨平台规则代理核心，原核心停止维护后，目前社区普遍采用兼容度更高的 Mihomo（Clash.Meta）内核。包括 Clash Verge Rev、Mihomo Party 与 Clash Meta for Android 在内的现代客户端均基于该生态构建。',
        ],
      },
      {
        heading: '二、官方定制客户端 vs 第三方通用客户端',
        paragraphs: [
          '部分机场会提供自家封装的“一键登录式”官方客户端，优势是新手免去复制订阅链接；但缺点是通常只支持该品牌自家节点，且并非所有机场都开放第三方订阅导出。购买前务必在品牌档案中确认具体政策，不可把个别品牌的规则套用到全部机场。',
        ],
      },
      {
        heading: '三、订阅链接导入、更新与节点选择',
        paragraphs: [
          '将机场提供的标准订阅 URL 粘贴至客户端“配置/订阅”栏即可下载节点列表。日常可根据延迟测速或地区需求（如访问 AI 工具选择美/日/新，日常网页选择港/台）手动点选节点，并定期点击“更新订阅”同步最新服务器变更。切勿公开分享您的私人订阅链接。',
        ],
      },
      {
        heading: '四、Rule 规则模式 vs Global 全局模式与失败排查',
        paragraphs: [
          '日常请始终保持在 Rule（规则）模式；仅在排查特定网站是否被规则漏掉时临时切至 Global（全局）验证。若遇到订阅下载失败，常见原因包括本地已开启代理导致拉取订阅域名超时、订阅链接被重置或客户端版本过旧。',
        ],
      },
    ],
    sources: ['Mihomo 官方内核文档', '星月机场订阅知识中心'],
    relatedLinks: [
      { label: '订阅与独立客户端对比', href: '/articles/subscription-vs-client/' },
      { label: 'Windows 10/11 配置教程', href: '/beginner/windows/' },
      { label: 'macOS 配置教程', href: '/beginner/macos/' },
    ],
    faqs: [
      { q: '为什么导入订阅时提示 YAML 格式错误？', a: '可能是服务商后台下发的是 Base64 或非标准链接，或者链接在复制过程中被截断，可检查链接是否完整或确认客户端是否支持该订阅格式。' },
    ],
  },
  {
    slug: 'troubleshooting',
    title: '机场连接超时、无法访问网页与晚高峰卡顿排查指南',
    metaTitle: '机场连接超时与无法访问网页排查指南｜15项常见网络故障诊断 - 星月机场',
    metaDescription: '系统梳理机场节点连接超时、已连接但无法打开网页、晚高峰卡顿、DNS解析异常与设备超限等15类常见故障的排查步骤。',
    category: '故障排查',
    updatedAt: '2026-11-26',
    summary: '遇到连不上节点或网页打不开时，不要盲目重装系统。按照“时间与流量 -> 订阅更新 -> 代理模式 -> 本地宽带对比”的顺序排查，能快速定位大多数问题。',
    toc: ['一、连接超时与完全无法握手的常见原因', '二、显示已连接但打不开网页怎么办？', '三、晚高峰变慢与运营商宽带差异排查'],
    sections: [
      {
        heading: '一、连接超时与完全无法握手的常见原因',
        paragraphs: [
          '首先检查设备系统时间是否准确（误差超过 1 分钟会导致 TLS 握手失败）；其次登录机场面板确认套餐是否过期或流量是否已经耗尽；最后更新一次订阅并切换不同国家地区节点测试。',
        ],
      },
      {
        heading: '二、显示已连接但打不开网页怎么办？',
        paragraphs: [
          '检查客户端“系统代理”开关是否真正开启，排查浏览器是否安装并启用了其他冲突的代理扩展；如果仍无效，可在客户端中尝试刷新 DNS 缓存或切换 TUN 模式。',
        ],
      },
      {
        heading: '三、晚高峰变慢与运营商宽带差异排查',
        paragraphs: [
          '每天 20:00–23:30 出现降速多与国际出口及中转拥塞有关，建议对比手机 4G/5G 流量与家庭 Wi-Fi 的表现以排除本地宽带限速。若服务商官方发布机房维护公告，请耐心等待维护完成。由于网络链路受多方因素影响，任何单一步骤均不能保证百分百解决所有环境下的故障。',
        ],
      },
    ],
    sources: ['星月机场新手网络故障排查中心'],
    relatedLinks: [
      { label: '查看 15 项完整故障速查表', href: '/guides/buying/#troubleshooting' },
      { label: '不同网络环境对体验的影响', href: '/articles/network-environment-impact/' },
      { label: '返回新手指南中心', href: '/guides/buying/' },
    ],
    faqs: [
      { q: '为什么只有某一个网站打不开，其他海外网站正常？', a: '可能是该网站未被内置分流规则命中，可尝试临时切换至全局模式验证，或更换出口地区（如部分 AI 站点不支持香港 IP）。' },
    ],
  },
];

export function getBeginnerGuideBySlug(slug: string): BeginnerGuide | undefined {
  return BEGINNER_GUIDES.find((g) => g.slug === slug);
}
