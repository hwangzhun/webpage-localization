// ==UserScript==
// @name         Tailscale 控制台深度汉化 (完美版)
// @namespace    http://tampermonkey.net/
// @version      1.3
// @description  针对 Tailscale Admin 页面进行高精度中文化，支持动态数字匹配与 React 异步加载
// @author       Gemini
// @match        https://login.tailscale.com/admin*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    "use strict";

    /**
     * 1. 静态词典：用于精确匹配固定的英文单词和句子
     */
    const dict = {
        // --- 导航栏 ---
        "Machines": "机器",
        "Apps": "应用",
        "Services": "服务",
        "Users": "用户",
        "Access controls": "访问控制 (ACL)",
        "Logs": "日志",
        "DNS": "域名服务",
        "Settings": "设置",
        "Resource hub": "资源中心",

        // --- 计划与定价 ---
        "Personal Plus": "个人增强版",
        "Per month": "每月",
        "Choose Personal Plus": "选择个人增强版",
        "Starter": "入门版",
        "Per month, per active user": "每月 / 每活跃用户",
        "Choose Starter": "选择入门版",
        "Free": "免费版",
        "Compare all plans": "对比所有方案",

        // --- 按钮与操作 ---
        "Add device": "添加设备",
        "Filters": "筛选",
        "Dismiss": "忽略",
        "Learn more": "了解更多",
        "Export devices data": "导出设备数据",

        // --- 添加设备面板 ---
        "Linux server": "Linux 服务器",
        "Use this for services running on VMs, containers, and functions": "用于在虚拟机、容器和函数上运行的服务",
        "Client device": "客户端设备",
        "Use this for user-owned client devices like macOS, Windows, Linux, iOS, and Android": "用于个人设备，如 macOS, Windows, Linux, iOS 和 Android",

        // --- 表格头部 ---
        "Machine": "机器名称",
        "Addresses": "IP 地址",
        "Version": "版本",
        "Last Seen": "状态/最后在线",

        // --- 状态与提示 ---
        "Connected": "已连接",
        "Manage the devices connected to your tailnet.": "管理连接到您虚拟网 (Tailnet) 的设备。",
        "Search by name, owner, tag, version...": "搜索名称、所有者、标签、版本...",
        "Your web browser is unsupported.": "您的浏览器版本过低。",

        // 将设备添加到您的网络
        "Add devices to your network": "将设备添加到您的网络",
        "Tailscale works best when it’s installed on multiple devices. Explore what you can do with Tailscale in these environments.": "Tailscale 在多个设备上安装时效果最佳。探索在这些环境中您可以使用 Tailscale 做什么。",
        "Operating systems": "操作系统",
        "See more": "查看更多",
        "Cloud providers": "云提供商",
        "Add AWS VM": "添加 AWS 虚拟机",

        // 应用
        "Route traffic to third-party SaaS apps through connectors on your tailnet. ": "通过尾网中的连接器将流量路由到第三方 SaaS 应用。",
        "Add an app": "添加应用",
        "Apps let you control access to your third-party SaaS applications, without requiring any end user configuration.": "应用让您能够控制对第三方 SaaS 应用的访问，无需任何最终用户配置。",
        "Add app": "添加应用",

        // 服务
        "Services advertised and discovered within your network.": "在您的网络中通告和发现的服务。",
        "Learn more about Services": "了解有关服务的更多信息",
        "Advertised": "已通告",
        "Discovered": "已发现",
        "Define your first Service": "定义您的第一个服务",
        "Share Services in your tailnet by advertising Services from your devices.": "通过从您的设备通告服务，在您的 tailnet 中共享服务。",
        "1. Define a Service": "1. 定义服务",
        "Name, describe, and give identity to the process or data the Service will provide.": "为服务将提供的进程或数据命名、描述并赋予标识。",
        "2. Advertise and serve": "2. 通告并服务",
        "From the host, advertise the Service ports from which it will serve.": "从主机通告服务将使用的端口。",
        "3. Approve": "3. 批准",
        "Review proper configuration and approve each Service’s hosts, manually or automatically.": "审查正确的配置，并手动或自动批准每个服务的主机。",
        "Define Service": "定义服务",
        "Enable endpoint collection to start": "启用端点收集以开始",
        "Enabling endpoint collection allows Tailscale to monitor endpoints on your network, and list them here in the admin panel.": "启用端点收集后，Tailscale 可以监控您网络上的端点，并在管理面板中列出它们。",
        "Enable endpoint collection": "启用端点收集",
        "No reported endpoints": "暂无已上报的端点",
        "If your network just turned on endpoint collection, machines may take some time to start sending their endpoints.": "如果您的网络刚刚开启端点收集，机器可能需要一些时间才能开始发送其端点。",

        // 用户
        "Manage the users in your network and their permissions.": "管理您网络中的用户及其权限。",
        "Invite users": "邀请用户",
        "You can invite users by generating an invite link to share with them.": "您可以通过生成邀请链接来邀请用户，并与他们分享。",
        "Invite external users": "邀请外部用户",
        "User management": "用户管理",
        "Approval is required": "需要审批",
        "Invited users can only join after being approved by an admin.": "受邀用户需经管理员批准后方可加入。",
        "Edit in Settings": "在设置中编辑",
        "Status": "状态",
        "Role": "角色",
        "Export users data": "导出用户数据",
        "1 user": "1 个用户",
        "User": "用户",
        "Role": "角色",
        "Joined": "加入时间",
        "Last seen": "上次在线",
        "Users action menu": "用户操作菜单",
        "Owner": "所有者",

        // 访问控制
        "Visual editor": "可视化编辑器",
        "JSON editor": "JSON 编辑器",
        "Give feedback": "提供反馈",
        "Control who and which devices are allowed to connect in your network. If you need more advanced or customized control, or if you prefer to write in JSON directly, switch to the original JSON editor.": "控制谁以及哪些设备可以连接到您的网络。如果您需要更高级或自定义的控制，或者您更倾向于直接编写 JSON，请切换到原始 JSON 编辑器。",
        "General access rules": "常规访问规则",
        "Tailscale SSH": "Tailscale SSH",
        "Tests": "测试",
        "Groups": "用户组",
        "Tags": "标签",
        "IP sets": "IP 集",
        "Hosts": "主机",
        "Node attributes": "节点属性",
        "Device posture": "设备状态",
        "Auto approvers": "自动审批人",
        "Search by user, group, device, tag, port, IP address...etc.": "按用户、组、设备、标签、端口、IP地址等搜索...",
        "Add rule": "添加规则",
        "Sources": "源",
        "can access destinations": "可以访问目标",
        "on port and protocol": "在端口和协议上",
        "Comment": "备注",
        "General access rules action menu": "常规访问规则操作菜单",
        "All users and devices": "所有用户和设备",
        "All ports and protocols": "所有端口和协议",
        "Source": "源",
        "Destination": "目标",
        "Port and protocol": "端口和协议",
        "Note": "说明",
        "Allow all connections.": "允许所有连接。",
        "Comment this section out if you want to define specific restrictions.": "如果要定义特定限制，请注释掉此部分。",
        "General tests": "常规测试",
        "Create validation tests that access control changes must pass before saving.": "创建验证测试，访问控制更改在保存前必须通过这些测试。",
        "Add test": "添加测试",
        "with posture attribute": "具有状态属性",
        "is accepted on": "被允许访问",
        "but denied on": "被拒绝访问",
        "with protocol": "使用协议",
        "Tests action menu": "测试操作菜单",
        "You have not yet defined any tests.": "您尚未定义任何测试。",
        "SSH tests": "SSH 测试",
        "Write validation tests that Tailscale SSH policy changes must pass before saving.": "编写验证测试，Tailscale SSH 策略更改在保存前必须通过这些测试。",
        "Add SSH test": "添加 SSH 测试",
        "can access destination": "可以访问目标",
        "is accepted for": "被允许进行",
        "but checked for": "但被检查",
        "and denied on": "并被拒绝访问",
        "SSH tests action menu": "SSH 测试操作菜单",
        "User-defined groups": "用户定义的组",
        "Create and manage user groups to use in access control policies.": "创建和管理用于访问控制策略的用户组。",
        "Create group": "创建组",
        "Group name": "组名",
        "Group size": "组大小",
        "Members": "成员",
        "User-defined groups action menu": "用户定义组操作菜单",
        "You have not yet defined any groups.": "您尚未定义任何组。",
        "Autogroups": "自动组",
        "Tailscale has built-in, dynamically generated groups, called Autogroups, that you can use in your access policies. Autogroups for users are shown below, but you can see the full list of autogroups in our docs.": "Tailscale 有内置的、动态生成的组，称为自动组，您可以在访问策略中使用它们。下面显示了用户的自动组，您可以在我们的文档中查看完整的自动组列表。",
        "see the full list": "查看完整列表",
        "autogroup:member": "自动组:成员",
        "autogroup:owner": "自动组:所有者",
        "autogroup:admin": "自动组:管理员",
        "autogroup:it-admin": "自动组:IT管理员",
        "autogroup:network-admin": "自动组:网络管理员",
        "autogroup:billing-admin": "自动组:计费管理员",
        "autogroup:device-admin": "自动组:设备管理员",
        "autogroup:auditor": "自动组:审计员",
        "Autogroups action menu": "自动组操作菜单",
        "Organize non-user devices like servers into functional groups to use in access control policies.": "将服务器等非用户设备组织成功能组，以在访问控制策略中使用。",
        "Search by name or tag owner.": "按名称或标签所有者搜索。",
        "Create tag": "创建标签",
        "Tag name": "标签名",
        "Tag owner": "标签所有者",
        "Tags action menu": "标签操作菜单",
        "You have not yet defined any tags.": "您尚未定义任何标签。",
        "Create collections of IP addresses, hosts, and subnets to use in access control policies.": "创建 IP 地址、主机和子网的集合，以在访问控制策略中使用。",
        "Search by name, CIDR, IP address, host, or IP set.": "按名称、CIDR、IP 地址、主机或 IP 集搜索。",
        "Create IP set": "创建 IP 集",
        "Name": "名称",
        "Targets": "目标",
        "IP sets action menu": "IP 集操作菜单",
        "You have not yet defined any IP sets.": "您尚未定义任何 IP 集。",
        "Search by name, CIDR, IP address, host, or IP set.": "按名称、CIDR、IP 地址、主机或 IP 集搜索。",
        "Create friendly names for IP addresses and CIDR ranges.": "为 IP 地址和 CIDR 范围创建友好名称。",
        "Search by name or IP address.": "按名称或 IP 地址搜索。",
        "Create host": "创建主机",
        "IP address": "IP 地址",
        "Hosts action menu": "主机操作菜单",
        "You have not yet defined any hosts.": "您尚未定义任何主机。",
        "Apply settings and attributes to sets of devices.": "将设置和属性应用于设备集。",
        "Search by target, attribute, capability, and keyword.": "按目标、属性、能力和关键字搜索。",
        "Add node attribute": "添加节点属性",
        "Attributes": "属性",
        "Node attributes action menu": "节点属性操作菜单",
        "You have not added any node attributes.": "您尚未添加任何节点属性。",
        "Define device posture requirements to use in access control policies.": "定义在访问控制策略中使用的设备状态要求。",
        "Search by device posture or posture attributes.": "按设备状态或状态属性搜索。",
        "Add device posture": "添加设备状态",
        "Device attributes": "设备属性",
        "Postures action menu": "设备状态操作菜单",
        "You have not yet defined any device postures.": "您尚未定义任何设备状态。",
        "Routes": "路由",
        "Automatically approve route advertisements from users, groups and tags.": "自动批准来自用户、组和标签的路由通告。",
        "Add route": "添加路由",
        "Route": "路由",
        "is auto-approved for": "自动批准给",
        "Route auto approvers action menu": "路由自动审批人操作菜单",
        "No auto approvers for routes found.": "未找到路由的自动审批人。",
        "Automatically approve devices joining services.": "自动批准设备加入服务。",
        "Service": "服务",
        "can automatically accept devices": "可以自动接受设备",
        "Services auto approvers action menu": "服务自动审批人操作菜单",
        "No auto approvers for services found.": "未找到服务的自动审批人。",
        "Exit nodes": "出口节点",
        "Automatically approve users, groups, and tags as exit nodes.": "自动批准用户、组和标签作为出口节点。",
        "Add exit node": "添加出口节点",
        "Devices": "设备",
        "Exit node auto approvers action menu": "出口节点自动审批人操作菜单",
        "You have not added any exit nodes.": "您尚未添加任何出口节点。",

        // 日志
        "Configure and explore logs and events within your tailnet.": "配置和探索您 tailnet 中的日志和事件。",
        "Configuration logs": "配置日志",
        "Network flow logs": "网络流日志",
        "Inspect logs of changes made to your tailnet’s configuration settings during the last 90 days.": "查看过去 90 天内对您的 tailnet 配置设置所做更改的日志。",
        "Not streaming": "未在流式传输",
        "Start streaming…": "开始流式传输…",
        "Timeframe: ": "时间范围：",
        "Action": "操作",
        "Actor": "执行者",
        "Target": "目标",
        "Timestamp (Local Time)": "时间戳 (本地时间)",
        "Export logs": "导出日志",

        // 域名服务
        "Manage DNS and nameservers of your network.": "管理您网络的 DNS 和名称服务器。",
        "Tailnet DNS name": "Tailnet DNS 名称",
        "This unique name is used when registering DNS entries, sharing your device to other tailnets, and issuing TLS certificates.": "此唯一名称用于注册 DNS 条目、将您的设备共享到其他 tailnet 以及颁发 TLS 证书。",
        "Rename tailnet...": "重命名 tailnet...",
        "Control device and user access to your third-party applications, without requiring any end user configuration.": "控制设备和用户对您第三方应用的访问，无需任何最终用户配置。",
        "Manage in Apps": "在应用中管理",
        "Nameservers": "名称服务器",
        "Set the nameservers used by devices on your network to resolve DNS queries.": "设置您网络上设备用于解析 DNS 查询的名称服务器。",
        "MagicDNS": "MagicDNS",
        "Global nameservers": "全局名称服务器",
        "Override DNS servers": "覆盖 DNS 服务器",
        "Local DNS settings": "本地 DNS 设置",
        "Add nameserver": "添加名称服务器",
        "Search Domains": "搜索域",
        "Set custom DNS search domains. With MagicDNS enabled, your tailnet domain is always the first search domain.": "设置自定义 DNS 搜索域。启用 MagicDNS 后，您的 tailnet 域始终是第一个搜索域。",
        "Add search domain...": "添加搜索域...",
        "HTTPS Certificates": "HTTPS 证书",
        "Allow users to provision HTTPS certificates for their devices.": "允许用户为其设备配置 HTTPS 证书。",
        "Enable HTTPS...": "启用 HTTPS...",
        "Disable MagicDNS…": "禁用 MagicDNS…",
        "Enable HTTPS...": "启用 HTTPS...",

        // 设置
        "Tailnet Settings": "Tailnet 设置",
        "General": "常规",
        "Device management": "设备管理",
        "Policy file management": "策略文件管理",
        "Trust credentials": "信任凭证",
        "Webhooks": "Webhooks",
        "Contact preferences": "联系偏好",
        "Billing": "计费",
        "Personal Settings": "个人设置",
        "Keys": "密钥",
        "Manage your tailnet account settings.": "管理您的 tailnet 账户设置。",
        "Unique IDs": "唯一 ID",
        "Tailnet ID": "Tailnet ID",
        "A unique ID to identify this tailnet in API calls.": "用于在 API 调用中标识此 tailnet 的唯一 ID。",
        "Display": "显示",
        "Set a display name to easily recognize this tailnet.": "设置一个显示名称，以便轻松识别此 tailnet。",
        "HTTPS": "HTTPS",
        "Manage": "管理",
        "Feature previews": "功能预览",
        "Get early access to features. Feature previews are available for testing, but still in development. Please share feedback on how we could make them work better.": "抢先体验新功能。功能预览版可供测试，但仍在开发中。请分享您的反馈，帮助我们改进。",
        "share feedback": "分享反馈",
        "Mullvad VPN": "Mullvad VPN",
        "Beta": "Beta",
        "Paid add-on": "付费附加组件",
        "Allow users on your network to use Mullvad VPN endpoints as exit-nodes.": "允许您网络上的用户使用 Mullvad VPN 端点作为出口节点。",
        "Configure": "配置",
        "Send Files": "发送文件",
        "Alpha": "Alpha",
        "Allow users on your network to send files between their own devices using Taildrop, Tailscale’s built-in file sharing feature.": "允许您网络上的用户使用 Taildrop（Tailscale 内置的文件共享功能）在其自己的设备之间发送文件。",
        "Services Collection": "服务收集",
        "Collect and display information about services running on your network in the admin panel.": "在管理面板中收集并显示您网络上运行的服务信息。",
        "Redesigned MacOS Client UI": "重新设计的 macOS 客户端界面",
        "Enable the redesigned macOS client with a dedicated windowed interface. Find devices and exit nodes faster with search, get clearer connectivity error messages, and easily access features like Taildrop and ping. Requires Tailscale v1.88 or later.": "启用带有专用窗口界面的重新设计版 macOS 客户端。通过搜索更快地找到设备和出口节点，获取更清晰的连接错误消息，并轻松访问 Taildrop 和 ping 等功能。需要 Tailscale v1.88 或更高版本。",
        "Funnel": "Funnel",
        "Allow users on your network to route traffic from the wider internet to their Tailscale nodes.": "允许您网络上的用户将来自更广泛互联网的流量路由到他们的 Tailscale 节点。",
        "Tailnet Lock": "Tailnet 锁",
        "Verify node keys distributed by the coordination server before trusting them.": "在信任协调服务器分发的节点密钥之前对其进行验证。",
        "Delete tailnet": "删除 tailnet",
        "Permanently delete this tailnet. This action cannot be undone.": "永久删除此 tailnet。此操作无法撤销。",
        "Delete tailnet…": "删除 tailnet…",
        "User management": "用户管理",
        "Manage your tailnet user settings.": "管理您的 tailnet 用户设置。",
        "Identity Provider": "身份提供商",
        "How users log in to your tailnet. Contact support to change this.": "用户如何登录您的 tailnet。如需更改，请联系支持。",
        "Contact support": "联系支持",
        "User Approval": "用户审批",
        "Require new users to be approved by admins before they can access the network.": "新用户在访问网络前需要得到管理员的批准。",
        "Manually approve new users": "手动批准新用户",
        "Admin Console Session Timeout": "管理控制台会话超时",
        "Users with access to the Admin console will be logged out after this time period of inactivity.": "有权访问管理控制台的用户在闲置此时间段后将被注销。",
        "Edit": "编辑",
        "Device management": "设备管理",
        "Manage your tailnet device settings.": "管理您的 tailnet 设备设置。",
        "Device Approval": "设备审批",
        "Require new devices to be approved by admins before they can access the network.": "新设备在访问网络前需要得到管理员的批准。",
        "Manually approve new devices": "手动批准新设备",
        "Tailnet Lock": "Tailnet 锁",
        "Manually verify every new device added to your network without trusting Tailscale’s coordination server.": "手动验证添加到您网络的每台新设备，而无需信任 Tailscale 的协调服务器。",
        "Enable tailnet lock…": "启用 tailnet 锁…",
        "Key Expiry": "密钥过期",
        "Set the number of days a device can stay logged in to Tailscale before it needs to re-authenticate with Google.": "设置设备在需要与 Google 重新认证之前可以保持登录 Tailscale 状态的天数。",
        "days": "天",
        "Must be between 1 and 180 days.": "必须在 1 到 180 天之间。",
        "Save": "保存",
        "Reset": "重置",
        "Auto-update Tailscale": "自动更新 Tailscale",
        "Default new devices on your network to automatically update to the latest Tailscale version. Existing devices are unaffected, but can opt-in from their settings or via MDM.": "默认将您网络上的新设备设置为自动更新到最新的 Tailscale 版本。现有设备不受影响，但可以通过其设置或 MDM 选择加入。",
        "Auto-update new devices": "自动更新新设备",
        "Policy file management": "策略文件管理",
        "Manage how your policy file is maintained.": "管理您的策略文件的维护方式。",
        "Lock editor": "锁定编辑器",
        "Prevent users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.": "防止用户在管理控制台中编辑策略，以避免与 GitOps 或 Terraform 等外部管理工作流程发生冲突。",
        "Prevent edits in the admin console": "禁止在管理控制台中编辑",
        "External reference": "外部引用",
        "Link to your external tailnet policy definition or management solution.": "链接到您的外部 tailnet 策略定义或管理解决方案。",
        "Trust credentials": "信任凭证",
        "Provide fine grained access to the Tailscale API using OAuth or OIDC tokens.": "使用 OAuth 或 OIDC 令牌提供对 Tailscale API 的细粒度访问。",
        "Search by issuer, description, id...": "按颁发者、描述、ID 搜索...",
        "Credential": "创建凭证",
        "Client ID": "客户端 ID",
        "Type": "类型",
        "Updated": "更新于",
        "Scopes": "作用域",
        "Trust credentials action menu": "信任凭证操作菜单",
        "You do not have any trust credentials": "您没有任何信任凭证",
        "Webhooks": "Webhooks",
        "Get notified of changes and misconfigurations in your tailnet.": "获取有关您 tailnet 中更改和错误配置的通知。",
        "Endpoints": "端点",
        "View and manage endpoints.": "查看和管理端点。",
        "Add endpoint...": "添加端点...",
        "You don’t have any endpoints yet": "您还没有任何端点",
        "Contact preferences": "联系偏好",
        "Define points of contact for different kinds of transactional emails. We will only use these to send essential communications related to the functioning of your tailnet, not marketing-related content. As such, you can’t opt out, and all emails must be verified.": "为不同类型的事务性电子邮件定义联系人。我们仅会使用这些邮箱发送与您 tailnet 运行相关的基本通信，而非营销内容。因此，您无法选择退出，且所有邮箱都必须经过验证。",
        "Account changes": "账户变更",
        "Receive communications about important changes to your tailnet.": "接收关于您 tailnet 重要变更的通信。",
        "Configuration issues": "配置问题",
        "Receive communications about misconfigurations in your tailnet.": "接收关于您 tailnet 错误配置的通信。",
        "Security issues": "安全问题",
        "Receive communications about security issues affecting your tailnet.": "接收关于影响您 tailnet 的安全问题的通信。",
        "Billing email": "账单邮箱",
        "Receive communications about billing matters.": "接收关于账单事宜的通信。",
        "Manage in Billing": "在计费中管理",
        "Billing": "计费",
        "View and manage your billing plan.": "查看和管理您的计费方案。",
        "Your plan": "您的方案",
        "Manage add-ons": "管理附加组件",
        "Upgrade plan": "升级方案",
        "Personal plan": "个人方案",
        "Free, up to 3 users": "免费，最多 3 个用户",
        "Bring Tailscale to work": "将 Tailscale 引入工作场所",
        "Get a free year of Personal Plus when you introduce Tailscale to your workplace": "当您将 Tailscale 引入您的工作场所时，可免费获得一年的 Personal Plus 方案",
        "Cloud Marketplaces": "云市场",
        "Did you know you can get started with Tailscale through your preferred cloud marketplace — making it easy to consolidate billing and speed up deployment?": "您知道吗，您可以通过您偏好的云市场开始使用 Tailscale — 这可以轻松整合账单并加快部署？",
        "AWS": "AWS",
        "Simplify procurement by purchasing Tailscale through AWS Marketplace. Enjoy flexible terms, consolidated billing, and utilize your existing AWS spend commitments and credits. Benefit from seamless AWS integration, automated deployment, and centralized vendor management.": "通过 AWS Marketplace 购买 Tailscale 以简化采购流程。享受灵活的条款、合并账单，并利用您现有的 AWS 消费承诺和积分。受益于无缝的 AWS 集成、自动化部署和集中的供应商管理。",
        "Request Private offer": "请求私有报价",
        "Buy with AWS": "通过 AWS 购买",
        "Azure": "Azure",
        "Seamlessly deploy and manage Tailscale in your Azure infrastructure while consolidating billing and streamlining vendor management.": "在您的 Azure 基础设施中无缝部署和管理 Tailscale，同时整合账单并简化供应商管理。",
        "Buy with Azure": "通过 Azure 购买",
        "Usage": "使用量",
        "of": " / ",
        "Keys": "密钥",
        "View and manage your Auth keys and API access tokens.": "查看和管理您的认证密钥和 API 访问令牌。",
        "Your private device keys are not included here: they are always private, stay on your device, and are never shared with Tailscale.": "您的私有设备密钥不在此处：它们始终是私有的，保留在您的设备上，绝不会与 Tailscale 共享。",
        "Auth keys": "认证密钥",
        "Authenticate devices without an interactive login.": "无需交互式登录即可认证设备。",
        "Generate auth key…": "生成认证密钥…",
        "You don’t have any auth keys yet": "您还没有任何认证密钥",
        "API access tokens": "API 访问令牌",
        "Access tokens give access to the Tailscale API.": "访问令牌提供对 Tailscale API 的访问权限。",
        "Generate access token…": "生成访问令牌…",
        "You don’t have any access tokens yet": "您还没有任何访问令牌",

        // 头像菜单
        "Appearance": "外观",
        "Log out": "退出登录",
        "Use system setting": "使用系统设置",
        "Light": "浅色",
        "Dark": "深色",


        // --- 营销文案 ---
        "Make the most of your experience": "充分利用您的使用体验",
        "We hope you are enjoying Tailscale.": "希望您喜欢使用 Tailscale。",
        "Choose a plan to unlock more possibilities.": "选择一个方案来解锁更多可能性。"
    };

    /**
     * 2. 正则规则：用于处理带数字或动态变化的文本
     * $1 会自动代入匹配到的数字
     */
    const regexRules = [
        { pattern: /^(\d+)\s+machines?$/, replace: "$1 台设备" },
        { pattern: /^(\d+)\s+user$/, replace: "$1 个用户" },
        { pattern: /^(\d+)\s+addresses$/, replace: "$1 个地址" },
        { pattern: /^(\d+)\s+users?$/, replace: "$1 个用户" },
        { pattern: /^(\d+)\s+minutes?\s+ago$/, replace: "$1 分钟前" },
        { pattern: /^(\d+)\s+hours?\s+ago$/, replace: "$1 小时前" },
        { pattern: /^(\d+)\s+days?\s+ago$/, replace: "$1 天前" }
    ];

    /**
     * 核心翻译函数
     */
    function translate(node) {
        // --- A. 处理属性 (data-content 是导航栏悬停特效的关键) ---
        if (node.nodeType === Node.ELEMENT_NODE) {
            // 翻译导航栏 data-content
            let content = node.getAttribute("data-content");
            if (content && dict[content]) {
                node.setAttribute("data-content", dict[content]);
            }
            // 翻译输入框占位符
            if (node.tagName === "INPUT" && node.placeholder && dict[node.placeholder]) {
                node.placeholder = dict[node.placeholder];
            }
        }

        // --- B. 处理纯文本节点 ---
        if (node.nodeType === Node.TEXT_NODE) {
            const trimmedText = node.nodeValue.trim();
            if (!trimmedText) return;

            // 1. 尝试固定词典匹配
            if (dict[trimmedText]) {
                node.nodeValue = node.nodeValue.replace(trimmedText, dict[trimmedText]);
            }
            // 2. 尝试正则表达式匹配 (如数字+单词组合)
            else {
                for (let rule of regexRules) {
                    if (rule.pattern.test(trimmedText)) {
                        node.nodeValue = trimmedText.replace(rule.pattern, rule.replace);
                        break; 
                    }
                }
            }
        } else {
            // 递归处理所有子节点
            for (let child of node.childNodes) {
                translate(child);
            }
        }
    }

    /**
     * 3. 监听器：处理 React 动态渲染
     * 当页面内容发生变化时，自动触发翻译逻辑
     */
    const observer = new MutationObserver((mutations) => {
        for (let mutation of mutations) {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
                    translate(node);
                }
            });
        }
    });

    // 开始监听整个文档
    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    // 初始页面加载执行
    if (document.readyState === "loading") {
        window.addEventListener("DOMContentLoaded", () => translate(document.body));
    } else {
        translate(document.body);
    }

})();