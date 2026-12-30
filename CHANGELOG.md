# 变更记录
- 2026-12-30 京东开屏补丁改成插件 plugins/jd_splash.lpx（本地脚本文件第二次丢失），脚本由 Loon 按插件资源下载；配置里不再放单独的脚本行，拦长连接的本地规则保留
- 2026-12-29 京东开屏补丁：手机上本地脚本文件丢失导致补丁失效（开屏回来了），改为配置直接引用本仓库 scripts/jd_splash.js；脚本改轻量（xview2Config 不再逐项序列化）
- 2026-12-28 请求分析后直连：加 icloud.com、icloud-content.com、apple.com 后缀（appleid.apple.com 并入 apple.com）、speedv6.m.jd.com；Apple 智能规则在自定义·AI 里优先，不受影响
- 2026-12-28 京东开屏：新增 scripts/jd_splash.js 补丁（删 start 的 splash 条目、xview2Config 带预下载素材的弹层），配合配置文件里拒绝 api.m.jd.com 非 HTTPS 长连接的本地规则；已冷启动验证开屏消失
- 2026-12-28 去重：删 meta.ai（可莉 AI 已含）、push.apple.com（Apple Push 已含）、idmsa/account.apple.com（Apple Account 已含）；删 you.com（不用了）
- 2026-12-28 建仓：把配置文件里零散的本地规则按策略拆成 4 个规则集
- 2026-12-28 电信开屏：拦 appgoadsz/appgoadhd、w.189.cn/bigdata 大图；联通 smartad.10010.com
- 2026-12-28 DNS：去掉一直 429 的 doh.pub，只留阿里 DoH
- 2026-12-27 Oracle 注册相关域名直连
