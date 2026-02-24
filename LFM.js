// ==UserScript==
// @name         LFM 专业汉化工具 (正则+路由增强版)
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  支持正则匹配(如 Season 21)与路由分批汉化
// @author       YourName
// @match        https://lowfuelmotorsport.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    /**
     * 【汉化字典配置区】
     * 1. 普通文本：'English': '中文'
     * 2. 正则表达式：以 're:' 开头，使用 $1, $2 捕获变量
     */
    const i18nData = {
        // --- 全局通用 (所有页面生效) ---
        'global': {
            // 顶部个人信息栏
            'Notifications': '通知',
            'You have 0 new notifications.': '您有0条新通知。',
            'All fine! No notifications right now.': '一切正常！目前没有通知。',
            'Mark all as read': '全部标记为已读',
            'My Account': '我的账户',
            'Profile Page': '个人主页',
            'My Liveries': '我的涂装',
            'Messages': '消息',
            'Bright Mode': '亮色模式',
            'Dark Mode': '亮色模式',
            '退出登录': '退出登录',

            // 菜单栏
            'Home': '主页',
            'FAQ': '常见问题',
            'LFM Hub Client': 'LFM Hub 客户端',
            'Seasons': '赛季',
            're:Season (\\d+)': '第 $1 赛季',
            'ACC Balance Of Performance': 'ACC BOP',
            'ACC Connector Tutorial': 'ACC Connector 教程',
            'Rules & Information': '规则与信息',
            'Penalties': '处罚',
            'Season Archive': '赛季存档',
            'Events': '赛事',
            'LFM Official Events': 'LFM 官方赛事',
            'Hosted Events': '主办赛事',
            'Hotlaps': '圈速榜',
            // 'Setups': '调校',
            'Race Engineer': '赛车工程师',
            'Teams': '车队',
            'Statistics': '统计数据',
            'Rating Leaderboard': '评分排行榜',
            'Safety Rating Leaderboard': '安全评分排行榜',
            'Most Active Drivers': '最活跃车手',
            'Driver Performance': '车手表现',
            'Track Records': '赛道记录',
            'Lap Times by Elo Range (NEW!)': '按 Elo 分段圈速 (新!)',
            'Car Statistics': '赛车统计',
            'User Development': '用户发展',
            'Community Spread': '社区分布',
            'ELO Rating Distribution': 'ELO 评分分布',
            'Safety Rating Distribution': '安全评分分布',
            'Patreon': 'Patreon',
            'Merch': '周边',
            'Logout': '退出登录',

            // 全局赛道名
            'Circuit de Spa Francorchamps': '斯帕-弗朗科尔尚赛道',
            'Brands Hatch Circuit':'布兰兹哈奇赛道',
            'Nürburgring Nordschleife 24h':'纽博格林北环赛道24小时赛道',
            'Silverstone': '银石赛道',
            'Mount Panorama Circuit': '巴瑟斯特全景山赛道',
            'Autodromo Enzo e Dino Ferrari': '恩佐与迪诺·法拉利赛道（伊莫拉）',
            'Spielberg - Red Bull Ring': '斯皮尔伯格-红牛环赛道',
            'Nürburgring Nordschleife 24h': '纽博格林北环24小时赛道',
        },

        // --- 个人主页 (/users) ---
        '/users': {
            're:User Data \\| your LFM ID: (\\d+)': '用户数据 | 你的 LFM ID: $1',
            'Choose file': '选择文件',
            'Show Profile Page': '查看个人主页',
            'Username': '用户名:',
            'First name:': '名:',
            'Last name:': '姓:',
            '3-Letter Shortname:': '三字母缩写:',
            'Discord ID:': 'Discord ID:',
            'Patreon ID:': 'Patreon ID:',
            'Origin:': '国家/地区:',
            'Twitch Channel:': 'Twitch 频道:',
            'Youtube Channel:': 'YouTube 频道:',
            'Instagram:': 'Instagram:',
            'Twitter:': 'Twitter:',
            'iRacing customer ID:': 'iRacing 客户ID:',
            'PSN ID:': 'PSN ID:',
            'XBOX ID:': 'XBOX ID:',
            'Raceroom ID:': 'Raceroom ID:',
            'Popometer Creator ID:': 'Popometer 创作者ID:',
            'Link Patreon Account': '关联 Patreon 账号',
            'Link Discord Account': '关联 Discord 账号',

            // 编辑个人信息
            'Username': '用户名',
            'First name': '名',
            'Last name': '姓',
            '3-Letter Shortname': '三字母缩写',
            'Discord Id (Name#1234)': 'Discord ID (格式: 用户名#1234)',
            'Twitch Channel (without https://twitch.tv/)': 'Twitch 频道 (不要包含 https://twitch.tv/)',
            'Youtube Channel (without https://youtube.com/)': 'YouTube 频道 (不要包含 https://youtube.com/)',
            'Instagram (without https://instagram.com/)': 'Instagram (不要包含 https://instagram.com/)',
            'Twitter (X) (without https://x.com/)': 'Twitter/X (不要包含 https://x.com/)',
            'iRacing Customer ID': 'iRacing 客户ID',
            'XBOX Username': 'XBOX 用户名',
            'Enter your XBOX Live username and click the button to get your XBOX ID!': '输入您的 XBOX Live 用户名，点击按钮获取 XBOX ID！',
            'XBOX ID (XUID DEC)': 'XBOX ID (XUID十进制)',
            'PSN Username': 'PSN 用户名',
            'Enter your PSN username and click the button to get your PSN ID!': '输入您的 PSN 用户名，点击按钮获取 PSN ID！',
            'PSN ID': 'PSN ID',
            'Raceroom Username': 'Raceroom 用户名',
            'Popometer Creator ID': 'Popometer 创作者ID',
            'Country': '国家/地区',
            'Save': '保存',

            // 会员状态 LFM+/Patreon Membership Status
            'LFM+/Patreon Membership Status': 'LFM+/Patreon 会员状态',
            'No Membership!': '暂无会员！',
            'Be a LFM+ Supporter!': '成为 LFM+ 支持者！',
            'Redeem Code': '兑换代码',
            'Gift a Membership via Patreon!': '通过 Patreon 赠送会员！',

            // 驾照 LFM Driver License Status (ACC only)
            'LFM Driver License Status (ACC only)': 'LFM 驾照状态 (仅限ACC)',
            'License Status:': '驾照状态:',
            'VALID': '有效',
            'License Hot Stints:': '驾照有效 stint：',
            'Date': '日期',
            'Track': '赛道',
            'Laps': '圈数',
            'Average': '平均圈速',
            'Valid Stint': '有效 stint',
            'Valid for Lic.': '驾照有效',

            // LFM赛道许可状态 LFM Track Permit Status (ACC only)
            'LFM Track Permit Status (ACC only)': 'LFM 赛道许可证状态 (仅限ACC)',
            'Track': '赛道',
            'Laps': '圈数',
            'Target': '目标圈速',
            'Status': '状态',
            'NOT VALID': '无效',

            // LFM 驾照直播组件 LFM Driver License Streaming Widgets
            'LFM Driver License Streaming Widgets': 'LFM 驾照直播组件',
            'Get your LFM License for your stream! Copy this link and add a "OBS Browser Source"': '为您的直播获取LFM驾照组件！复制此链接并添加"OBS浏览器源"',
            'Big Card': '大卡片',
            'Small Card': '小卡片',

            // 车队
            'My Team(s)': '我的车队',
            'Create New Team': '创建新车队',
            'Find a Team': '寻找车队',

            // 用户统计
            'User Statistics': '用户统计',
            'Starts': '参赛次数',
            'Wins': '胜利次数',
            'Podium': '领奖台次数',
            'Podium Rate': '领奖台率',
            'Top 5': '前五次数',
            'Top 10': '前十次数',
            'Poles': '杆位次数',
            'DNF': '未完赛次数',

            // 刷新
            'Refresh': '刷新',
        },

        // 赛季 (/seasons) ---
        '/seasons': {
            'Quick Sign Up': '快速报名',
            'Show only Series with upcoming races': '仅显示有即将开始比赛的系列赛',
            '#Save ACC! We need your signature!': '#拯救ACC！我们需要您的签名！',
            'Help to save ACC!': '帮助拯救ACC！',

            // 赛事报名
            'Daily Series': '每日系列赛',
            'Weekly Series': '每周系列赛',
            'Season Special Events': '赛季特别赛事',
            'Next': '下一场',
            'Not eligible to race here!': '暂无资格参赛！',
            'currently racing': '当前比赛',
            'interested': '感兴趣',
            'min.': '分钟',
            'WIN PRIZES!': '赢取奖品！',

            'Syncmesh GT3 Series': 'Syncmesh GT3 系列赛',
            'GO Setups GT3 Sprint': 'GO Setups GT3 冲刺赛',
            'GT4 Series': 'GT4系列赛',
            'BMW M2 - Porsche CUP': '宝马 M2 - 保时捷杯',
            'Caseking Prime Series': 'Caseking Prime 系列赛',
            'Porsche Carrera Cup': '保时捷卡雷拉杯',
            'GT3 + GT4 Multiclass': 'GT3 + GT4 多组别',
            'LFM Duo Cup': 'LFM 双人杯',
            'Nordschleife Sprint Cup': '北环冲刺杯',
            'ACC DRIVE Endurance': 'ACC DRIVE 耐力赛',
            'Temple Of Speed Series': '速度殿堂系列赛',
            'LFM-GTC': 'LFM-GTC 耐力赛',

            '40 min. Races / Pitstop': '40分钟比赛 / 强制进站',
            '20 min. Races': '20分钟比赛',
            '25 min. Races': '25分钟比赛',
            'M2 +PCUP / 25 min.': 'M2 + 保时捷杯 / 25分钟',
            '60/90min / Fixed Car': '60/90分钟 / 固定车型',
            'Porsche Cup / 30 min': '保时捷杯 / 30分钟',
            'GT3 + GT4 Multiclass / 60 min.': 'GT3 + GT4 多组别 / 60分钟',
            'GT3 / 2 Driver Teams / 60 min.': 'GT3 / 双人车队 / 60分钟',
            'GT3+GT4 / 45 min.': 'GT3+GT4 / 45分钟',
            '3 / 4,5 / 6h /8h Races-Single / Teams': '3/4.5/6/8小时比赛-单人/车队',
            'GT3 WE:Monza FR:Spa': 'GT3 周末:蒙扎 周五:斯帕',
            'GT3 Team-Endurance': 'GT3 车队耐力赛',

            // DLC详情
            'DLC/Mod Content in use for this week:': '本周使用的 DLC/模组内容：',
            'Cars:': '车型：',
            'Assetto Corsa Competizione - 2020 GT World Challenge Pack': '神力科莎：竞速 - 2020 GT世界挑战赛包',
            'Assetto Corsa Competizione - Challengers Pack': '神力科莎：竞速 - 挑战者包',
            '2023 GT World Challenge DLC': '2023 GT世界挑战赛 DLC',

            // 赛事小菜单
            'Upcoming Sessions': '即将开始的比赛',
            'Recent Sessions': '最近结束的比赛',
            'Series Standings': '系列赛积分榜',
            'My Sessions': '我的比赛',
            'Schedule': '赛程安排',
            'Prizes': '奖品',

            // 加入练习服务器
            'Join ACC practice servers via ACC Connector': '通过 ACC Connector 加入 ACC 练习服务器',
            'ACC Connector tutorial': 'ACC Connector 教程',
            'P Dry 1': '练习服 干地 1',
            'P Dry 2': '练习服 干地 2',
            'P Dry 1 Next Week': '练习服 干地 1 下周',

            // 比赛详情
            'Session #': '比赛场次 #',
            'Signup ends:': '报名截止：',
            'Min. License Req.': '最低驾照要求',
            'Elo multiplier': 'Elo 系数',
            'Weather': '天气',
            'Average ambient temp.': '平均环境温度',
            'Cloud Level': '云量',
            'Probability of rain': '降雨概率',
            'Weather Variability': '天气可变性',
            'Ingame Times': '游戏内时间',
            'Pitstop': '进站',
            'no pitstop required': '不强制进站',
            'Refueling required,': '需加油，',
            'Refueling time fixed ((\\d+) sec.),': '加油时间固定 ($1 秒)，',
            'Pit window (\\d+) min.': '进站窗口 $1 分钟',
            'Sessions': '环节',
            'Servername': '服务器名称',
            'Serverpassword': '服务器密码',
            'P': '练习',
            'Q': '排位',
            '\bR\b': '正赛',
            '(P)': '练习',
            '(Q)': '排位',
            '(R)': '正赛',
            'Sign Up': '报名',
            'Not enough SR': '安全评分不足',
            'license too low': '驾照等级过低',
            'Interested': '感兴趣'
        },

        // --- 比赛结果/活动页 (/events) ---
        '/events': {
            'Qualifying': '排位赛',
            'Race': '正赛',
            'Position': '排名',
            'Interval': '间距',
        }
    };

    /**
     * 【黑名单】不进行翻译的类名 (防止破坏脚本或人名)
     */
    const blacklistClasses = ['driver-name', 'chat-msg', 'user-id', 'no-translate'];

    // --- 核心逻辑 ---

    let currentDict = {};

    // 更新当前页面适用的字典
    function updateActiveDict() {
        const path = window.location.pathname;
        // 合并全局和当前路径字典
        currentDict = Object.assign({}, i18nData['global']);
        for (let route in i18nData) {
            if (route !== 'global' && path.startsWith(route)) {
                Object.assign(currentDict, i18nData[route]);
            }
        }
    }

    // 翻译逻辑
    function translateNode(node) {
        if (node.nodeType === Node.TEXT_NODE) {
            // 使用 trim() 去除前后空格和换行符
            let text = node.textContent.trim();
            if (!text || text.length < 2) return; // 忽略空字符或单字符

            for (let [key, value] of Object.entries(currentDict)) {
                if (key.startsWith('re:')) {
                    const pattern = key.replace('re:', '');
                    const regex = new RegExp(pattern, 'i');
                    if (regex.test(text)) {
                        node.textContent = text.replace(regex, value);
                        return;
                    }
                } 
                // 【增强匹配】：使用 includes 或者完全匹配
                // 某些赛道名在 HTML 里可能夹杂在其它文字中，或者有不可见字符
                else if (text === key || text.includes(key)) {
                    // 如果是赛道名，建议用 replace 替换，防止把整行文字删掉
                    node.textContent = text.replace(key, value);
                    return;
                }
            }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            // ... 排除黑名单的逻辑保持不变 ...
            if (blacklistClasses.some(cls => node.classList.contains(cls)) || 
                ['INPUT', 'TEXTAREA', 'SCRIPT', 'STYLE'].includes(node.tagName)) {
                return;
            }
            node.childNodes.forEach(translateNode);
        }
    }

    // 性能优化：防抖处理
    let timer = null;
    function debounceTranslate() {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            translateNode(document.body);
        }, 300); // 300ms 批量处理一次
    }

    // 监听路由变化
    let lastPath = window.location.pathname;
    function watchRoute() {
        if (lastPath !== window.location.pathname) {
            lastPath = window.location.pathname;
            updateActiveDict();
            debounceTranslate();
        }
    }

    // 监听 DOM 动态加载
    const observer = new MutationObserver((mutations) => {
        let shouldTranslate = false;
        for (let mutation of mutations) {
            if (mutation.addedNodes.length > 0) {
                shouldTranslate = true;
                break;
            }
        }
        if (shouldTranslate) debounceTranslate();
    });

    // 初始化
    function init() {
        updateActiveDict();
        translateNode(document.body);
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        // 每秒检查一次路由是否变化 (SPA 常用手段)
        setInterval(watchRoute, 1000);
    }

    // 启动
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();