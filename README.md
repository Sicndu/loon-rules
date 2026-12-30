# loon-rules

ya 的 Loon 自定义规则，由 Muse 维护。Loon 以远程规则订阅引用，改这里 → Loon 更新订阅即生效。

| 文件 | Loon 策略 | 内容 |
|---|---|---|
| rules/ai.list | AI代理 | 可莉 AI 未收录的 AI 服务、Apple Intelligence |
| rules/direct.list | DIRECT | Apple ID、Oracle 注册 |
| rules/proxy.list | 默认代理 | 少量需代理的站点 |
| rules/reject.list | REJECT | 电信/联通开屏广告 |

配置文件本地 [Rule] 只保留个人域名相关两条和 FINAL。

## 脚本
- `scripts/jd_splash.js`：京东开屏补丁，删 `start` 里的 splash 条目和 `xview2Config` 里带预下载素材的弹层。以插件形式安装：`https://raw.githubusercontent.com/Sicndu/loon-rules/main/plugins/jd_splash.lpx`（2026-12-30 起；之前单独的本地脚本文件丢过两次），并配合本地规则 `AND,((DOMAIN,api.m.jd.com),(PROTOCOL,TCP)),REJECT` 逼京东走可解密的 HTTPS 接口。京东若异常，先删这条规则。
- 注意：Loon 同一请求只跑一个 http-response 脚本，别在它前面加通配的诊断脚本。

## MITM 主机名（在配置文件 [Mitm] 里，不在规则里）
- `w.189.cn`：电信开屏图拦截需要
- **不要**给 `appgosz.189.cn` 开 MITM：它做了证书固定，开了电信 App 会连不上

## 不放进这里的东西
订阅链接、节点、MITM 证书等敏感内容一律不进仓库。
