# Obsidian Markdown Image Manager

[![Downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json&query=%24%5B%22md-image-manager%22%5D.downloads&label=downloads&color=blue)](https://obsidian.md/plugins?id=md-image-manager)
[![Version](https://img.shields.io/github/v/release/ytahml/obsidian-image-manager)](https://github.com/ytahml/obsidian-image-manager/releases)

[English](README.md) | 中文

Obsidian 图片管理插件 — 覆盖图片从粘贴/拖放开始，到命名、压缩、图床上传、引用更新、浏览、整理与受保护清理的完整流程。

> **说明**：本插件同时支持标准 Markdown 格式（`![alt](image.png)`）和 Obsidian Wiki 格式（`![[image.png]]`）的图片引用。
>
> 「受管粘贴引用格式」和「整理时转换引用」独立于图床功能；上传结果使用标准 Markdown 或有效的自定义引用模板。

---

## 反馈与支持

发现问题或有功能建议？请优先[提交 GitHub Issue](https://github.com/ytahml/obsidian-image-manager/issues)，方便持续跟踪和讨论。

为了更快定位问题，请尽量提供：

- Obsidian 版本和插件版本
- 可复现步骤，以及预期行为和实际行为
- 相关错误信息、日志或截图；提交前请移除笔记库中的敏感信息

如需私下沟通，可发送邮件至 **<orchidsword@163.com>**。如果插件对你有帮助，也欢迎为 [GitHub 项目点亮 ⭐](https://github.com/ytahml/obsidian-image-manager)。

---

## 协作贡献

欢迎参与贡献。贡献流程请查看 [CONTRIBUTING.md](CONTRIBUTING.md)。

---

Wiki 格式不利于统一管理图片路径和引用，因此更推荐使用标准 Markdown 图片引用格式：

![zh-使用wiki格式的弊端.png](images/zh-使用wiki格式的弊端.png)

## 功能概览

| 功能 | 状态 |
| ------------------------------ | ------ |
| 图片浏览器（本地图片与图床图片） | ✅ 已实现 |
| 本地引用状态筛选与安全孤立图片清理 | ✅ 已实现 |
| 图片压缩（Canvas API） | ✅ 已实现 |
| Wiki → Markdown 引用格式转换 | ✅ 已实现 |
| Markdown → Wiki 引用格式转换 | ❌ 暂不支持 |
| 图床上传（阿里云 OSS / 七牛云 / S3 / GitHub / 自定义） | ✅ 已实现 |
| 阿里云 OSS / S3 / 七牛 / GitHub 卡片浏览、可视区域缩略图与预览 | ✅ 已实现 |
| 自定义上传引用模板 | ✅ 已实现 |
| 粘贴自动上传图床 | ✅ 已实现 |
| 图片生命周期管理（Managed / Delegated） | ✅ 已实现 |
| 按笔记范围上传引用图片（全库 / 文件夹 / 文章） | ✅ 已实现 |
| 孤立图片检测与清理 | ✅ 已实现 |
| 图片重命名（同步更新所有引用） | ✅ 已实现 |
| 图片资源整理（按模板路径归档） | ✅ 已实现 |
| 粘贴/拖放图片自动处理 | ✅ 已实现 |
| 右键菜单集成 | ✅ 已实现 |
| 中英文国际化 | ✅ 已实现 |
| 公共访问 URL 基础路径迁移（存储桶与对象 key 不变；仅改写引用 URL） | ✅ 已实现（2.0.7） |
| 跨图床对象迁移（在图床服务或存储桶之间复制/搬运图片） | ❌ 未实现 |
| 图床引用替换为本地引用 | ❌ 未实现 |

---

## 图片生命周期管理

图片管理不只是上传文件。插件会协调图片的本地创建、引用插入、可选图床上传与精确引用替换、后续重命名或整理，以及受保护的孤立图片清理。

- **Managed 模式**为默认模式：插件负责创建本地附件，应用命名、路径和可选的本地压缩设置，再插入初始引用。
- **Delegated 模式**将这部分本地管理权交给 Obsidian 或外部附件管理者。本插件只观察公开 Vault 事件和当前可解析的引用，并以尽力协调（best-effort）的方式接力可选的自动图床上传；不会接入附件管理者的私有生命周期。
- 每次 delegated 粘贴或拖放都必须唯一匹配“附件—本次新增引用”。上传重试、替换和本地清理前都会重新验证；状态歧义或已失效时，保留本地文件和引用。这些检查无法证明外部附件管理者已经处理完成，因此上传开始后仍可能发生后续重命名、移动或引用改写。
- 关闭**保留本地副本**后，只有图片不再受近期生命周期变更保护，且 fresh 扫描仍确认没有本地引用时，才会通过 Obsidian 回收站清理。扫描会保守识别 Markdown/Wiki 链接（包含表格转义的 Wiki 尺寸语法）、HTML、frontmatter、Canvas 与 Excalidraw 资源；存在歧义的引用会保留图片且不能选择清理。本机制只保护当前 Vault，不能证明图片在 Vault 外未被使用。

```mermaid
flowchart LR
    A["粘贴或拖放图片"] --> B{"本地处理方式"}
    B -->|Managed| C["创建附件\n并插入引用"]
    B -->|Delegated| D["观察附件与引用\n尽力协调接力"]
    C --> E["可选上传\n并精确替换引用"]
    D --> E
    E --> F["继续本地管理\n或受保护地移入回收站"]
```

---

## 技术栈

| 项目 | 技术 |
| ------ | ------ |
| 语言 | TypeScript 5.8（strict 模式） |
| 运行时 | Obsidian Plugin API |
| 打包 | esbuild → CommonJS `main.js` |
| 加密 | Web Crypto API（`crypto.subtle`） |
| HTTP | Obsidian `requestUrl` |
| 国际化 | 自研 i18n（中/英） |
| Lint | ESLint + typescript-eslint + obsidianmd 插件 |
| CI | GitHub Actions（Node 22.x） |

**零打包运行时依赖** — npm 包仅用于开发、类型检查、测试和构建。

---

## 安装

1. 在 Obsidian 中打开 **设置 → 第三方插件**，搜索并安装 "Markdown Image Manager"
2. 或下载 Release 安装包，解压到 `.obsidian/plugins/md-image-manager/`
3. 如有需要，重新加载 Obsidian，然后在 **设置 → 第三方插件** 中启用插件

---

## 开发

```bash
# 安装依赖
npm install

# 开发模式（watch）
npm run dev

# 生产构建
npm run build

# 代码检查
npm run lint

# 自动化测试
npm test

# 版本更新（按实际 SemVer 级别选择）
npm version patch
# npm version minor
# npm version major
```

构建产物：`main.js`、`manifest.json`、`styles.css`

---

## 项目结构

```text
src/
├── main.ts                 # 插件入口、命令注册、事件处理、核心编排
├── settings.ts             # 设置面板 UI
├── types.ts                # TypeScript 类型定义与默认值
├── constants.ts            # 正则表达式、MIME 类型映射
├── i18n/
│   ├── index.ts            # 国际化系统（locale 切换、变量插值）
│   ├── en.ts               # 英文翻译（300+ 条）
│   └── zh.ts               # 中文翻译（300+ 条）
├── modals/
│   ├── image-browser.ts    # 本地/图床图片浏览器外壳
│   ├── remote-image-browser.ts # 远程扫描编排与安全门禁
│   ├── remote-image-grid.ts # 渐进卡片网格与可视区域缩略图
│   ├── remote-image-preview.ts # 远程大图预览与引用位置
│   ├── remote-folder-picker.ts # Provider 虚拟文件夹选择
│   ├── remote-delete-confirm.ts # 远程删除安全确认
│   ├── remote-delete-results.ts # 逐对象删除结果
│   ├── image-preview-modal.ts  # 图片预览（元数据、引用列表、上传操作）
│   ├── orphan-images.ts    # 孤立图片检测与批量删除
│   ├── hosting-config.ts   # 图床配置表单（4 种服务商）
│   ├── confirm-dialog.ts   # 通用确认对话框
│   ├── rename-image.ts     # 图片重命名对话框
│   └── image-name-prompt.ts # 粘贴时图片命名提示
├── uploaders/
│   ├── uploader-base.ts    # 上传器抽象基类
│   ├── uploader-factory.ts # 上传器工厂（按类型实例化）
│   ├── upload-service.ts   # 单图、笔记、批量与粘贴上传统一编排
│   ├── aliyun-oss.ts       # 阿里云 OSS（OSS V4 签名）
│   ├── qiniu.ts            # 七牛云（Token 认证、区域端点）
│   ├── s3-compatible.ts    # S3 兼容存储（AWS SigV4）
│   ├── public-url.ts       # 公共访问 URL 基础路径规范化与拼接
│   ├── custom-uploader.ts  # 自定义 HTTP 端点
│   └── upload-queue.ts     # 并发上传队列（3 并发、3 次重试、进度回调）
├── remote/                 # Provider 公共会话、安全策略与原生 Provider
├── oss/
│   └── sigv4.ts            # OSS 上传、列举、预览和删除共享签名
├── qiniu/
│   └── auth.ts             # 上传、管理与私有预览认证
├── s3/
│   └── sigv4.ts            # S3 上传、列举、预览和删除共享签名
└── utils/
    ├── ref-converter.ts    # 引用格式解析与转换
    ├── reference-template.ts # 上传引用模板校验与渲染
    ├── image-scanner.ts    # 图片扫描、筛选、排序
    ├── local-orphan-management.ts # 本地孤立状态 fresh 校验与回收站操作
    ├── path-utils.ts       # 路径工具、文件大小格式化、模板变量
    ├── public-url.ts       # Markdown URL 的 Unicode 可读化
    ├── orphan-finder.ts    # 孤立图片检测、反向引用查询
    ├── image-optimizer.ts  # Canvas 压缩、格式转换
    ├── batch-rename.ts     # 批量重命名（全库引用同步更新）
    └── image-reorganizer.ts # 图片归档整理（路径模板、引用更新）
```

---

## 设置说明

### 通用

- **语言** — 插件显示语言（中文 / English）
- **图片存储路径模板** — 粘贴图片的存储路径，支持变量：
  - `{noteName}` — 当前笔记名
  - `{notePath}` — 当前笔记路径
  - `{year}`, `{month}`, `{day}` — 日期
  - `{filename}` — 图片文件名
- **路径基准** — 路径模板相对于「库根目录」还是「当前文章所在目录」解析
- **受管粘贴引用格式** — 选择 Image Manager 在粘贴或拖放时管理的附件插入为标准 Markdown（`![alt](path)`）还是 Wiki 引用（`![[path]]`）
- **整理时转换引用** — 整理图片时将引用转换为标准 Markdown；关闭时保留原始引用格式
- **跳过 Wiki 引用** — 整理图片时不处理 Wiki 格式引用
- **图床** — 上传与生成的引用不受上述两个格式设置影响，使用标准 Markdown 或有效的自定义引用模板

![设置说明-通用模块-zh.png](images/设置说明-通用模块-zh.png)

**设置组合行为：**

| 受管粘贴格式 | 整理时转换引用 | 跳过 Wiki 引用 | 粘贴格式 | 整理行为 |
| --- | --- | --- | --- | --- |
| Markdown | ✅ 开启 | ✅ 开启 | `![alt](path)` | 跳过 Wiki 引用；整理 Markdown 图片 |
| Markdown | ✅ 开启 | ❌ 关闭 | `![alt](path)` | 将 Wiki 引用转换为 Markdown 并整理（单向） |
| Markdown | ❌ 关闭 | ✅ 开启 | `![alt](path)` | 跳过 Wiki 引用；保留整理后 Markdown 图片的引用格式 |
| Markdown | ❌ 关闭 | ❌ 关闭 | `![alt](path)` | 整理全部支持的引用并保留各自原始格式 |
| Wiki | ✅ 开启 | ✅ 开启 | `![[path]]` | 跳过 Wiki 引用；整理 Markdown 图片 |
| Wiki | ✅ 开启 | ❌ 关闭 | `![[path]]` | 将 Wiki 引用转换为 Markdown 并整理（单向） |
| Wiki | ❌ 关闭 | ✅ 开启 | `![[path]]` | 跳过 Wiki 引用；保留整理后 Markdown 图片的引用格式 |
| Wiki | ❌ 关闭 | ❌ 关闭 | `![[path]]` | 整理全部支持的引用并保留各自原始格式 |

> **注意**：Wiki → Markdown 转换为单向操作，转换后无法自动恢复为 Wiki 格式。

### 图片命名

- **命名模板** — 支持变量：`{noteName}`、`{date}`、`{time}`、`{timestamp}`、`{counter}`、`{year}`、`{month}`、`{day}`
- **提示输入图片名称** — 粘贴时弹出名称输入框

![设置-图片名称-zh.png](images/设置-图片名称-zh.png)

勾选`提示输入图片名称`后，可以自定义图片名称：

![设置-图片名称-自定义图片名称-zh.png](images/设置-图片名称-自定义图片名称-zh.png)

### 压缩

- **自动压缩** — 粘贴图片时自动压缩
- **压缩质量** — 1-100，值越小压缩越狠

![设置-图片压缩-zh.png](images/设置-图片压缩-zh.png)

### 画廊

- **缩略图大小** — 80-400 像素
- **启用图片浏览器** — 侧边栏和命令面板中显示（修改后需重新加载插件）
- **引用状态筛选** — 本地引用扫描完成后，可筛选全部、已引用或孤立图片

### 图床

> **注意**：图床能力不再受 managed 粘贴引用格式限制；上传结果会使用标准 Markdown 或有效的自定义引用模板。

- **添加图床** — 支持阿里云 OSS、七牛云、S3 兼容存储、GitHub 公开仓库和自定义 HTTP 端点
- **上传路径模板** — 支持 `{year}`、`{month}`、`{day}`、`{filename}`、`{ext}`、`{hash}`、`{timestamp}`、`{sourceDir}`
- **公共访问 URL 基础路径** — 用于访问上传对象，可包含 bucket 或目录；七牛云必须配置
- **自定义引用模板** — 可选的上传后引用模板；必须包含 `{fileUrl}`，并可使用文件信息或固有尺寸
- **上传后自动替换** — 控制单图上传后的引用替换，同时作为范围上传对话框中替换选项的初始值
- **远程对象管理** — 支持阿里云 OSS、七牛 Kodo、S3 兼容存储与 GitHub 公开仓库；扫描仍需用户明确发起
- **管理前缀** — 将远程扫描限制在 Bucket 前缀；空值表示当前 Bucket 根，并在扫描前确认
- **其他引用 URL 基础路径** — 每行一个 HTTP(S) 基础路径，用于识别 CDN、旧域名或其他公开 URL

![设置-图床-zh.png](images/设置-图床-zh.png)

![图床配置-远程对象管理-zh.png](images/图床配置-远程对象管理-zh.png)

#### 远程管理安全说明

阿里云 OSS、S3 兼容存储、七牛 Kodo 与 GitHub 的远程浏览只有在明确点击扫描后才列举对象；耗时扫描会显示加载状态。扫描结果以图片卡片显示，进入可视区域的缩略图会自动加载，因此可能产生对象读取、原图下载流量和服务商费用。引用检查覆盖 Markdown 图片、普通链接、HTML、frontmatter、Wiki 包裹和原始 URL；只要地址能可靠映射到远程文件，就视为已引用。双击图片或点击预览按钮可以查看引用笔记及行号并直接跳转。完全未发现引用的对象显示为“孤立图片”并允许选择删除；这不能证明网站、其他仓库或其他应用没有使用该对象。

远程对象管理支持阿里云 OSS、S3 兼容存储、七牛 Kodo 与 GitHub 公开仓库。“其他引用 URL 基础路径”应每行填写一个 HTTP(S) 基础路径，每个路径需截止到对象 key 开始前的位置；不要使用逗号或分号分隔。OSS 的 ListObjectsV2 会产生 API 请求费用；私有预览使用 300 秒 V4 临时签名 URL，公开预览使用配置的公共访问 URL 基础路径。按需授予 `oss:ListObjects`、私有预览所需的 `oss:GetObject` 和删除所需的 `oss:DeleteObject`；Archive、Cold Archive 与 Deep Cold Archive 对象不会被自动预览。七牛的公开预览和私有下载 token 预览都需要公共访问 URL 基础路径；上传、管理和私有下载应按七牛权限策略使用各自最小权限凭据。

每批最多选择 20 个符合资格的对象。删除前需要输入所选数量，并勾选已知晓云端删除无法撤销；请求最多 2 个并发，不会自动重试。成功结果统一显示“请求成功”，资源空间是否释放取决于服务商的删除与版本管理策略。建议使用专用 Bucket 或目录前缀、授予最小权限，并通过重新扫描当前配置范围验证结果。插件最多保留 200 条已完成删除请求的脱敏本地诊断记录；它们不参与远程存在、引用状态或删除资格判断，也不包含临时预览 URL 和凭据。

### 上传笔记引用的图片

从命令面板选择 **上传笔记引用的图片**，或右键文章/文件夹选择同一上传入口。命令默认全库，右键会预选被点击的文章或递归文件夹范围：

1. 选择全库 Markdown 笔记、文件夹（含子文件夹），或指定文章。
2. 选择图床与是否替换本地引用，确认去重图片数和扫描跳过数后再执行。
3. 开启替换后，**全库中引用同一成功图片的 Markdown 笔记都会更新，包括范围外笔记**。本地文件遵循当前 Managed/Delegated 模式的**保留本地副本**设置。关闭时，仅上传与引用替换成功、再次扫描确认无引用的图片会移入 Obsidian 回收站；未开启替换、存在冲突或安全检查失败时保留。

范围决定扫描哪些笔记，不限制附件目录；范围外的附件也会上传，不上传孤立图片或已有远程 URL。这取代了旧版“上传库内全部图片文件”的行为；孤立图片仍可使用单图上传。支持 Markdown 图片和 Wiki 嵌入，不包含 Canvas、HTML 或 frontmatter 的引用改写。

结果区分上传成功/失败、引用更新、冲突/读写失败，以及本地回收/保留或跳过/回收检查或操作失败。上传期间的新编辑受到保护；上传成功不代表全部引用更新成功。关闭进度窗口不会取消已开始的请求。

仅注册已有实现的命令；按范围拆分的上传和 Wiki 转 Markdown 重复入口已分别收束为一个命令。若曾为 `upload-note-images`、`convert-reference-format-vault` 或 `convert-to-md` 绑定快捷键，请重新绑定到“上传笔记引用的图片”或“Wiki 图片转 Markdown”。

### 自动上传

- **本地图片管理模式** — 选择 **Managed**（本插件接管本地粘贴/拖放）或 **Delegated**（交由 Obsidian 或外部附件管理者处理）
- **粘贴时自动上传** — 粘贴/拖放时自动上传到默认图床
- **保留本地副本** — 按 Managed/Delegated 模式独立保存，共用于粘贴自动上传、手动单图和范围上传。粘贴自动上传关闭时也可编辑。手动上传只回收符合资格的图片，不清理空目录。

在 **Delegated** 模式下，自动上传会等待“新附件—本次新增引用”能唯一匹配后再执行；它只替换该精确引用。上传期间事务变得歧义或发生相关变更时，会保留本地文件。这是基于 Obsidian 公开事件的尽力协调，不保证外部附件管理者已经完成全部后续处理。

---

## 使用方法

### 图片浏览器

图片浏览器可以管理本地图片，以及已启用远程管理的图床对象。

- 点击左侧栏图片图标打开
- 在 **本地图片** 与 **图床图片** 间切换
- 本地图片支持搜索、排序、引用状态筛选、安全选择孤立图片和预览
- 图床图片支持显式扫描/继续/刷新、虚拟文件夹、搜索、排序、引用状态筛选、可视区域缩略图、预览和受保护的孤立图片删除
- 单击符合条件的卡片选中，再次独立单击取消当前项，不清除其他选择；Ctrl/Cmd + 单击同样切换当前项选中/取消
- Shift + 单击卡片或复选框，按锚点到当前项的区间选中/取消；可选范围仍仅限符合删除条件的孤立图片，复选框仍支持逐项切换。搜索结果更新时清除区间选择锚点，但保留已有选择
- 双击卡片或点击预览按钮只打开预览，保持双击前的选择和区间锚点；按钮也支持触屏与键盘；本地图片还可复制引用、插入编辑器、上传图床或跳转到引用笔记

![图片浏览器-zh.png](images/图片浏览器-zh.png)

双击图片或点击预览按钮可以看到图片的详细信息：

![图片浏览器-查看图片-zh.png](images/图片浏览器-查看图片-zh.png)

### 粘贴/拖放图片

1. 在 **Managed** 模式下，粘贴或拖放图片后，插件按配置路径保存并插入引用。
2. 在 **Delegated** 模式下，Obsidian 或外部附件管理者负责上述本地步骤。
3. 如开启「粘贴时自动上传」，插件会在验证附件和新增引用后上传，并只替换该精确引用。

### 上传到图床

- **单张上传**：命令面板 → **上传图片到图床**
- **引用图片上传**：命令面板 → **上传笔记引用的图片**（默认全库），或右键 Markdown 文章/文件夹，以对应范围预选打开同一弹窗
- 单张图片上传成功后自动复制生成的引用到剪贴板

### 引用格式转换（Wiki → Markdown）

- 命令面板 → **Wiki 图片转 Markdown**，可选择全库（默认）、递归文件夹或指定文章
- 右键 Markdown 文章/文件夹 → **Wiki 图片转 Markdown**，直接转换被点击的范围
- 打开的文章使用实时编辑内容；存在编辑分歧或并发变化时保留原文并汇报

> **注意**：仅支持 Wiki 图片引用单向转换为 Markdown；不会移动或删除图片。

### 迁移公共访问 URL 基础路径

当存储桶的公开域名发生变化、但对象 key 不变时，可从命令面板使用 **迁移公共访问 URL 基础路径**，把历史引用从旧基础路径批量改写为新基础路径：

- 输入旧、新基础路径，并选择全库（默认）、递归文件夹或指定文章
- 编辑已有图床时，**公共访问 URL 基础路径**字段旁的 **迁移历史引用** 按钮会打开本弹窗并预填旧、新基础路径
- 确认前会预览将影响的笔记数与引用条数
- 仅改写旧基础路径下的引用，保留其后的对象路径、查询参数与片段
- 打开的文章使用实时编辑内容；存在编辑分歧或并发变化时保留原文并汇报

### 孤立图片检测

- 命令面板 → "查找孤立图片"
- 专用孤立图片窗口支持全选/取消全选和批量清理
- 本地图片浏览器也可按全部/已引用/孤立筛选，并在移入 Obsidian 配置的回收站前重新校验所选图片

### 图片重命名

- 图片浏览器预览 → "重命名" 按钮，或命令面板 → "重命名图片"，或在文件资源管理器中右键文件 → 重命名
- 自动同步更新所有 markdown 引用，保留目录路径

### 图片资源整理

- **当前笔记**：命令面板 → "整理图片资源"
- **文件夹**：右键文件夹 → "整理图片资源"

### 右键菜单

- **Markdown 文件**：上传笔记引用的图片（预选该文章）、整理图片资源、直接将 Wiki 图片转 Markdown
- **文件夹**：上传笔记引用的图片（预选递归文件夹）、整理图片资源、直接将 Wiki 图片转 Markdown

![插件-右键菜单栏-zh.png](images/插件-右键菜单栏-zh.png)

---

## 支持的图床

| 服务商 | 状态 | 说明 |
| -------- | ------ | ------ |
| 阿里云 OSS | ✅ 已支持 | OSS V4 上传、ListObjectsV2、目录、公开/私有预览与安全删除 |
| 七牛云 | ✅ 已支持 | Token 上传、远程列举/目录、公开/私有预览与安全删除；必须配置公共访问 URL 基础路径 |
| S3 兼容存储 | ✅ 已支持 | AWS SigV4 上传与远程管理，支持 MinIO、Cloudflare R2 等 |
| GitHub 公开仓库 | ✅ 已支持 | 专用仓库目录中的图片上传与远程管理 |
| 自定义 | ✅ 已支持 | 自定义 URL、Method、Headers、字段映射；仅上传 |

### GitHub 图床

选择 **GitHub**，填写所有者、公开仓库、已存在的可写分支和图片目录。选择仅授权目标仓库的细粒度令牌，并授予 Contents 读写权限。令牌保存在 Obsidian SecretStorage 中。公共访问 URL 留空时使用 GitHub raw 链接。自定义公共访问 URL 必须指向配置的图片目录。

启用远程管理后，可在图片目录内选择子目录、手动扫描、预览、检查引用和删除。同路径图片内容不同时，上传会保留原图。删除会在所选分支创建提交，旧图片仍可能保留在 Git 历史中。

### 阿里云图床示例

> 阿里云作为图床参考文章：[一杯奶茶钱，PicGo + 阿里云 OSS 搭建永久稳定的个人图床](https://www.cnblogs.com/developer-laoliu/articles/19472788)

![阿里云图床配置示例-zh.png](images/阿里云图床配置示例-zh.png)

### 七牛云图床示例

> 七牛云作为图床参考文章：[# 如何用七牛云做图床（免费羊毛怎么薅）](https://zhuanlan.zhihu.com/p/612764057)、[VUE使用七牛上传](https://clearives.github.io/page/2017-06-06-qiniu-upload/#token-%E7%9A%84%E8%8E%B7%E5%8F%96)

![七牛云图床配置示例-zh.png](images/七牛云图床配置示例-zh.png)

### S3 图床示例

> S3 图床参考文章：[从零开始搭建你的免费图床系统 （Cloudflare R2 + WebP Cloud + PicGo）](https://sspai.com/post/90170)

![s3-图床配置示例-zh.png](images/s3-图床配置示例-zh.png)

### 自定义图床示例

> 自定义图床使用开源项目：[EasyImage2.0 简单图床](https://github.com/icret/EasyImages2.0)
>
> 自定义图床部署参考文章：[利用Docker快速搭建EasyImage2.0 简单图床](https://cikeblog.com/quickly-set-up-easyimage2-0-simple-image-bed-using-docker.html "利用Docker快速搭建EasyImage2.0 简单图床")

![自定义图床示例-zh.png](images/自定义图床示例-zh.png)

注意响应获取 json 格式是去掉括号的路径，如上述配置对应的响应内容如下所示：

```json
{

"result": "success",

"code": 200,

"url": "http://localhost:8989/i/2026/05/30/md8j6v-0.jpg",

"id": 0,

}
```

---

## 变量参考

### 图片命名模板

| 变量 | 说明 | 示例 |
| ------ | ------ | ------ |
| `{noteName}` | 当前笔记名（不含扩展名） | `my-note` |
| `{date}` | 当前日期 | `2026-05-30` |
| `{time}` | 当前时间 | `143025` |
| `{timestamp}` | Unix 时间戳（毫秒） | `1748155225123` |
| `{counter}` | 递增计数器 | `1` |
| `{year}` / `{month}` / `{day}` | 日期分量 | `2026` / `05` / `30` |

### 图片路径模板

| 变量 | 说明 |
| ------ | ------ |
| `{noteName}` | 当前笔记名（不含扩展名） |
| `{notePath}` | 当前笔记所在目录路径 |
| `{year}` / `{month}` / `{day}` | 日期 |
| `{filename}` | 图片文件名 |
| `{timestamp}` | Unix 时间戳 |

### 上传路径模板

| 变量 | 说明 |
| ------ | ------ |
| `{year}` / `{month}` / `{day}` | 日期 |
| `{filename}` | 文件名（不含扩展名） |
| `{ext}` | 扩展名 |
| `{hash}` | 文件内容 SHA-256 哈希（前 16 位） |
| `{timestamp}` | Unix 时间戳 |
| `{sourceDir}` | 源图片相对于 Vault 根目录的父目录 |

图床专属上传路径优先于全局模板。阿里云 OSS、七牛云和 S3 使用这些模板；自定义 HTTP 图床仍以响应 JSON 路径提取出的 URL 为准。

模板表示完整对象路径，例如 `images/{year}/{hash}.{ext}`，不会自动追加文件名。旧版 OSS 配置若仅填写目录（如 `images`），请改为 `images/{filename}.{ext}`。固定路径会让多次上传指向同一个对象，可能覆盖已有内容；已有对象和笔记引用不会自动迁移。

### 自定义引用模板

| 变量 | 说明 |
| ------ | ------ |
| `{fileUrl}` | 上传后的文件 URL（必填） |
| `{fileAlt}` | Alt 文本 |
| `{fileName}` | 完整文件名 |
| `{fileBaseName}` | 不含扩展名的文件名 |
| `{fileExt}` | 扩展名 |
| `{fileWidth}` / `{fileHeight}` | 图片固有尺寸 |

存在未知变量、缺少 `{fileUrl}` 或无法读取模板要求的尺寸时，上传引用会回退为标准 Markdown。

---

## 已知限制

- 暂不支持 Markdown → Wiki 格式转换（仅支持 Wiki → Markdown 单向转换）
- 图床上传结果使用标准 Markdown 或有效的自定义引用模板；暂不生成 Wiki 风格的图床引用
- 远程引用索引扫描当前笔记库中的 Markdown 文件
- 自定义 HTTP 图床没有通用的远程列举、预览或删除协议，因此仅支持上传
- 剪贴板写入使用浏览器 `navigator.clipboard` API；移动端行为仍取决于宿主平台与权限
- 尚未实现跨图床对象迁移（在图床服务或存储桶之间复制/搬运图片）；公共访问 URL 基础路径迁移仅改写所选 Markdown 笔记中的引用 URL，不搬运云端对象。

---

## 许可证

Zero-Clause BSD（`0BSD`）
