# Changelog

## 2.0.10

### 🇺🇸 English

#### New features

- Use a public GitHub repository for single-image, batch, and automatic paste uploads. Public image links use GitHub raw URLs by default and support custom public URLs and reference migration. Obsidian SecretStorage holds the GitHub token. [PR #73](https://github.com/ytahml/obsidian-image-manager/pull/73)
- Browse folders, scan images, preview results, check current-vault references, and delete eligible images within the configured repository directory. Identical uploads reuse the existing file. Different contents at the same path report a conflict. Deleting an image creates a Git commit, and older copies may remain in history.

Requires Obsidian 1.13.0 or later.

### 🇨🇳 中文

#### 新功能

- 支持使用 GitHub 公开仓库作为图床，可单图上传、批量上传和粘贴自动上传。默认使用 GitHub raw 链接，支持自定义公开地址和历史引用迁移。令牌由 Obsidian SecretStorage 保存。 [PR #73](https://github.com/ytahml/obsidian-image-manager/pull/73)
- 可在配置的仓库目录里浏览子目录、扫描和预览图片、检查当前库引用，并删除符合条件的图片。同路径内容相同则复用，内容不同则报冲突。删除会生成 Git 提交，旧图片仍可能保留在 Git 历史中。

最低 Obsidian 版本为 1.13.0。

---

## 2.0.9

### 🇺🇸 English

#### Fixes

- Preserve literal dollar signs and template-like text in image names, note paths, and upload paths; inserted values are no longer expanded again ([PR #63](https://github.com/ytahml/obsidian-image-manager/pull/63)).
- Improve remote reference protection for Qiniu public domains without a URL scheme, Markdown image titles and parentheses, and unsaved editor content. Changes during or after scanning invalidate deletion eligibility; failed rescans cannot reuse an older result ([PR #64](https://github.com/ytahml/obsidian-image-manager/pull/64), [PR #67](https://github.com/ytahml/obsidian-image-manager/pull/67), [PR #69](https://github.com/ytahml/obsidian-image-manager/pull/69)).
- Protect upload replacement and rename write-back from concurrent note edits. Rename only references resolving to the exact image; restore earlier reference writes if a later note or the file rename fails, without overwriting subsequent user edits. Stop pending paste effects when the source editor closes or switches notes ([PR #67](https://github.com/ytahml/obsidian-image-manager/pull/67), [PR #69](https://github.com/ytahml/obsidian-image-manager/pull/69)).
- Keep compressed image bytes, filename extensions, and upload content types consistent. In-place compression preserves the original format and retains the original bytes when the encoder cannot produce it ([PR #69](https://github.com/ytahml/obsidian-image-manager/pull/69)).
- Clean up empty attachment directories after successful upload, reference replacement, and local-file recycling on desktop, including managed paste, delegated handoff, and manual uploads. Hidden files and concurrent writes prevent deletion; only managed paste also cleans ancestor directories created by that paste operation ([PR #71](https://github.com/ytahml/obsidian-image-manager/pull/71), [Issue #70](https://github.com/ytahml/obsidian-image-manager/issues/70)).

#### Compatibility and maintenance

- On mobile, managed auto-upload with **Keep local copy** off stages images beside the note if the configured attachment directory does not exist. Failed uploads retain the local image and reference. Upload templates using `{sourceDir}` use this actual local directory, including on manual retry.
- Updated development dependency security patches and made Node type loading explicit for the official review toolchain. No runtime dependencies were added ([PR #65](https://github.com/ytahml/obsidian-image-manager/pull/65)).
- Requires Obsidian 1.13.0 or later (unchanged).

### 🇨🇳 中文

#### 修复

- 保留图片名、笔记路径和上传路径中的美元符号及类似模板变量的字面文本，不再对已插入的变量值二次展开（[PR #63](https://github.com/ytahml/obsidian-image-manager/pull/63)）。
- 完善远程引用保护，覆盖未填写协议的七牛公共域名、带标题或括号的 Markdown 图片 URL，以及编辑器中尚未保存的内容。扫描期间或之后的变化会撤销删除资格，重扫失败也不会沿用旧结果（[PR #64](https://github.com/ytahml/obsidian-image-manager/pull/64)、[PR #67](https://github.com/ytahml/obsidian-image-manager/pull/67)、[PR #69](https://github.com/ytahml/obsidian-image-manager/pull/69)）。
- 上传替换和重命名写回会重验笔记内容，避免覆盖并发编辑；重命名只修改确实指向目标图片的引用。后续笔记处理或文件重命名失败时，会受保护地恢复已改写的引用，不覆盖用户后续编辑。来源编辑器关闭或切换笔记后，停止尚未完成的粘贴操作（[PR #67](https://github.com/ytahml/obsidian-image-manager/pull/67)、[PR #69](https://github.com/ytahml/obsidian-image-manager/pull/69)）。
- 修复压缩后图片字节、文件扩展名与上传 Content-Type 不一致的问题；原地压缩保持原格式，编码器不支持时保留原始字节（[PR #69](https://github.com/ytahml/obsidian-image-manager/pull/69)）。
- 桌面端在上传、引用替换及本地图片回收成功后清理空附件目录，覆盖受管粘贴、委托接力和手动上传。隐藏文件及并发新增文件会阻止删除；只有受管粘贴会继续清理本次粘贴新建的祖先目录（[PR #71](https://github.com/ytahml/obsidian-image-manager/pull/71)、[Issue #70](https://github.com/ytahml/obsidian-image-manager/issues/70)）。

#### 兼容说明与维护

- 移动端受管自动上传且关闭**保留本地副本**时，若配置的附件目录不存在，图片先保存到笔记目录；上传失败时保留本地图片及引用。上传模板中的 `{sourceDir}` 使用实际保存目录，手动重试也遵循此规则。
- 更新开发依赖安全补丁，并显式加载 Node 类型以兼容官方审查工具链；未新增运行时依赖（[PR #65](https://github.com/ytahml/obsidian-image-manager/pull/65)）。
- 最低 Obsidian 版本仍为 1.13.0。

---

## 2.0.8

### 🇺🇸 English

#### Fixes

- Fixed Aliyun OSS appending an extra `/{filename}.{ext}` when an upload path template uses `{hash}`, `{timestamp}`, or a fixed filename. OSS, Qiniu, and S3 now share the same complete-object-path template behavior ([PR #62](https://github.com/ytahml/obsidian-image-manager/pull/62), [Issue #61](https://github.com/ytahml/obsidian-image-manager/issues/61)).
- Added cross-provider regression coverage for provider/global/default templates, special characters, and Custom HTTP response URLs.

#### Compatibility

- If an older OSS upload path contains only a directory such as `images`, change it to `images/{filename}.{ext}`. Filenames are no longer appended automatically; repeated uploads to a fixed key may overwrite existing content. Existing objects and note references are not migrated.

Thanks to [@TWhave](https://github.com/TWhave) for reporting the issue. Requires Obsidian 1.13.0 or later (unchanged).

### 🇨🇳 中文

#### 修复

- 修复阿里云 OSS 在上传路径模板使用 `{hash}`、`{timestamp}` 或固定文件名时，额外追加 `/{filename}.{ext}` 的问题。OSS、七牛和 S3 现在统一按完整对象路径解析模板（[PR #62](https://github.com/ytahml/obsidian-image-manager/pull/62)、[Issue #61](https://github.com/ytahml/obsidian-image-manager/issues/61)）。
- 补充跨图床回归测试，覆盖图床级、全局和默认模板、特殊字符及 Custom HTTP 响应 URL。

#### 兼容说明

- 旧版 OSS 上传路径若仅填写目录（如 `images`），请改为 `images/{filename}.{ext}`。不再自动追加文件名；多次上传到固定 key 可能覆盖已有内容。已有对象和笔记引用不会自动迁移。

感谢 [@TWhave](https://github.com/TWhave) 的反馈。最低 Obsidian 版本仍为 1.13.0。

---

## 2.0.7

### 🇺🇸 English

#### New features

- Migrate historical image and link URLs when the public base URL changes, with vault, folder, or single-note scope, a preview, and conflict-protected writes ([PR #59](https://github.com/ytahml/obsidian-image-manager/pull/59), [Issue #58](https://github.com/ytahml/obsidian-image-manager/issues/58)). Available from the command palette and the hosting configuration dialog.
- Preserve object paths, query strings, fragments, Markdown titles, angle-wrapped URLs (including parentheses), and HTML image attributes. Adjacent links and images are migrated independently.
- Invalidate outdated previews immediately when inputs change and keep migration available after switching scope during preview debounce.

Thanks to [@wlunan](https://github.com/wlunan) for the contribution and follow-up improvements. Requires Obsidian 1.13.0 or later (unchanged).

### 🇨🇳 中文

#### 新功能

- 更换公共访问基础路径后，可批量迁移历史图片和链接 URL，支持全库、文件夹或单篇文章范围，提供影响预览与冲突保护写回（[PR #59](https://github.com/ytahml/obsidian-image-manager/pull/59)、[Issue #58](https://github.com/ytahml/obsidian-image-manager/issues/58)）。可从命令面板或图床配置弹窗进入。
- 保留对象路径、查询参数、片段、Markdown 标题、尖括号包裹的 URL（含括号）及 HTML 图片属性；相邻链接和图片分别迁移。
- 输入变化后立即作废旧预览，避免执行旧计划；修复防抖期间切换范围可能导致迁移按钮持续禁用的问题。

感谢 [@wlunan](https://github.com/wlunan) 的贡献与后续完善。最低 Obsidian 版本仍为 1.13.0。

---

## 2.0.6

### 🇺🇸 English

#### New features

- Upload local images referenced by Markdown notes in the whole vault, a recursive folder, or a single note, with optional replacement of successful uploads across all Markdown notes ([PR #56](https://github.com/ytahml/obsidian-image-manager/pull/56), [Issue #55](https://github.com/ytahml/obsidian-image-manager/issues/55)). Shared images are uploaded once; local files follow the current Managed/Delegated mode's **Keep local copy** setting.
- Upload and Wiki-to-Markdown conversion each have one scope command, defaulting to the whole vault. Note/folder context menus target the clicked item; upload opens a preselected dialog and conversion runs directly.

#### Fixes and compatibility

- Protect reference updates with source-version checks, live editor content, and snapshot-checked writes; report upload results separately from reference conflicts and failures.
- Manual single-image and scoped uploads now share the current mode's **Keep local copy** setting with paste auto-upload. When retention is off, only successfully uploaded and replaced images that pass fresh unreferenced-file checks are moved to the Obsidian trash; conflicts, remaining references, and changed sources are retained. Cleanup results are reported separately, and the setting remains editable when paste auto-upload is off.
- Fixed root-folder reorganization and asynchronous dialog completion handling.
- Removed duplicate command IDs `upload-note-images`, `convert-reference-format-vault`, and `convert-to-md`. Rebind existing shortcuts to `batch-upload` or `convert-reference-format`.
- Requires Obsidian 1.13.0 or later (unchanged).

### 🇨🇳 中文

#### 新功能

- 支持按全库、递归文件夹或单篇文章上传 Markdown 笔记引用的本地图片，并可选择将成功图片在全库 Markdown 中的引用替换为图床 URL（[PR #56](https://github.com/ytahml/obsidian-image-manager/pull/56)、[Issue #55](https://github.com/ytahml/obsidian-image-manager/issues/55)）。共享图片只上传一次，本地文件遵循当前 Managed/Delegated 模式的**保留本地副本**设置。
- 上传与 Wiki 图片转 Markdown 各保留一个范围命令，默认全库。文章/文件夹右键针对被点击目标：上传打开预选范围弹窗，转换直接执行。

#### 修复与兼容性

- 使用源版本校验、实时编辑器内容和受快照保护的写回，避免覆盖并发修改；分别报告上传结果、引用冲突与读写失败。
- 手动单图和范围上传与粘贴自动上传共用当前模式的**保留本地副本**设置。关闭保留时，只有成功上传并替换引用、且最新检查确认无引用的图片会移入 Obsidian 回收站；存在冲突、剩余引用或源文件变化时保留。回收结果独立汇报，粘贴自动上传关闭时也可编辑该设置。
- 修复根目录图片整理和弹窗异步完成处理。
- 移除重复命令 ID `upload-note-images`、`convert-reference-format-vault` 和 `convert-to-md`；已有快捷键需重新绑定到 `batch-upload` 或 `convert-reference-format`。
- 最低 Obsidian 版本仍为 1.13.0。

---

## 2.0.5

### 🇺🇸 English

#### Fixes

- Fixed same-name local image reorganization by resolving references from each source note and matching the exact Vault file identity; remote, missing, and ambiguous references now fail closed ([PR #54](https://github.com/ytahml/obsidian-image-manager/pull/54), [Issue #53](https://github.com/ytahml/obsidian-image-manager/issues/53)).
- Reorganization now plans the complete note/folder batch, recalculates destinations after directory creation, validates every scanned note immediately before the first move, and performs protected rollback after execution failures.
- Upload replacement now updates only references that resolve to the uploaded file, while folder results correctly count moved, skipped, and format-only note changes.

### 🇨🇳 中文

#### 修复

- 按来源笔记解析引用并匹配准确的 Vault 文件身份，修复同名本地图片整理错误；远程、缺失和歧义引用现在都会安全跳过（[PR #54](https://github.com/ytahml/obsidian-image-manager/pull/54)、[Issue #53](https://github.com/ytahml/obsidian-image-manager/issues/53)）。
- 整理流程现在为整篇笔记或文件夹建立统一批次计划，在创建目录后重算目标，并在首次移动前校验所有扫描笔记；执行失败后进行受保护回滚。
- 上传替换只更新明确解析到本次上传文件的引用，文件夹结果也会正确统计图片移动、跳过和纯格式转换的笔记。

---

## 2.0.4

### 🇺🇸 English

#### Fixes

- Fixed local image reference detection across Markdown images and links, Wiki embeds and links, HTML `src`/`href`/`srcset`, frontmatter, Canvas, and Excalidraw content so referenced images are no longer shown or deleted as orphans ([PR #52](https://github.com/ytahml/obsidian-image-manager/pull/52), [Issue #51](https://github.com/ytahml/obsidian-image-manager/issues/51)).
- Ambiguous same-name paths, malformed Canvas files, unsaved editor content, and in-flight attachment changes now remain in an unknown state without deletion eligibility.
- Local deletion confirmation and execution now share the same fresh reference scan and revalidate every image immediately before moving it to the Obsidian trash.

### 🇨🇳 中文

#### 修复

- 完善 Markdown 图片与链接、Wiki 嵌入与链接、HTML `src`/`href`/`srcset`、frontmatter、Canvas 及 Excalidraw 内容中的本地图片引用识别，避免已引用图片被显示为孤立图片或被错误回收（[PR #52](https://github.com/ytahml/obsidian-image-manager/pull/52)、[Issue #51](https://github.com/ytahml/obsidian-image-manager/issues/51)）。
- 同名路径歧义、损坏的 Canvas、未保存编辑器内容及正在处理的附件变更统一保持为无法判定状态，不获得删除资格。
- 本地删除确认与执行共享同一套最新引用扫描，并在每张图片移入 Obsidian 回收站前再次验证。

---

## 2.0.3

### 🇺🇸 English

#### Improvements

- Updated the local and remote image browsers so a single click selects an image and a double click opens its preview, while preserving Ctrl/Cmd multi-selection and Shift range selection ([PR #50](https://github.com/ytahml/obsidian-image-manager/pull/50)).
- Kept keyboard preview, filtered-result selection anchors, and deletion eligibility consistent with the revised pointer interactions.

### 🇨🇳 中文

#### 改进

- 调整本地与远程图片浏览器交互：单击选择图片、双击打开预览，同时保留 Ctrl/Cmd 多选与 Shift 区间选择（[PR #50](https://github.com/ytahml/obsidian-image-manager/pull/50)）。
- 让键盘预览、筛选结果选择锚点与删除资格在新指针交互下保持一致。

---

## 2.0.2

### 🇺🇸 English

#### New features

- Added **Select current results** and **Clear selection** actions to the local and remote image browsers, including Shift-click range selection across the complete filtered and sorted result set ([PR #46](https://github.com/ytahml/obsidian-image-manager/pull/46)).

#### Improvements

- Removed the 20-object remote deletion selection limit while retaining per-object eligibility checks, exact-count confirmation, a maximum of two concurrent requests, and no automatic retries.
- Closing a confirmation dialog with Cancel, Escape, or the close button now reports cancellation exactly once and restores local deletion controls.

### 🇨🇳 中文

#### 新功能

- 本地与远程图片浏览器新增“选择当前结果”和“清空选择”，并支持按完整筛选、排序结果进行 Shift 区间选择（[PR #46](https://github.com/ytahml/obsidian-image-manager/pull/46)）。

#### 改进

- 取消远程删除的 20 项选择上限，同时保留逐对象资格校验、精确数量确认、最多两个并发请求和不自动重试等安全边界。
- 通过取消按钮、Escape 或关闭按钮退出确认弹窗时，取消回调只触发一次，并正确恢复本地删除控件状态。

---

## 2.0.1

### 🇺🇸 English

#### New features

- Added ascending/descending toggles for every local and remote image-browser sort field, with separate remembered preferences for local and remote views ([PR #44](https://github.com/ytahml/obsidian-image-manager/pull/44))

#### Improvements

- Remote sort preferences are shared across hostings; objects without a modified time remain last, and equal primary values use a stable object-key order.

### 🇨🇳 中文

#### 新功能

- 本地与远程图片浏览器的全部排序字段新增升序/降序切换，并分别记忆各自的排序偏好（[PR #44](https://github.com/ytahml/obsidian-image-manager/pull/44)）

#### 改进

- 远程排序偏好在不同图床之间共享；缺失修改时间的对象始终排在最后，主排序值相同时按对象 key 稳定排序。

---

## 2.0.0

### 🇺🇸 English

#### Breaking changes

- Requires Obsidian 1.13.0 or later. The settings screen now uses Obsidian's declarative settings API.
- Local image handling is now explicitly split into **managed** and **delegated** modes. Existing automatic-upload and local-copy preferences are migrated safely into both modes; review the selected mode after upgrading.

#### New features

- Added separate managed and delegated paste/drop pipelines, so the plugin's local file lifecycle is isolated from Obsidian or an external attachment manager's lifecycle ([PR #40](https://github.com/ytahml/obsidian-image-manager/pull/40))
- Added a dedicated explicit-upload workflow and reusable upload-reference manager for direct, note, and vault upload commands

#### Improvements

- Clarified mode-specific settings and help text. Delegated mode hides managed-only local paste controls while preserving their values for a later switch back.
- Strengthened delegated handoff validation and lifecycle protection around attachment creation, rename, move, reference replacement, and optional local cleanup.
- Updated the English and Chinese documentation with the new ownership model and its compatibility boundaries.

### 🇨🇳 中文

#### 破坏性变更

- 需要 Obsidian 1.13.0 或更高版本；设置页已迁移至 Obsidian 的声明式设置 API。
- 本地图片处理现在明确分为 **托管（managed）** 和 **委托（delegated）** 两种模式。原有的自动上传与保留本地副本偏好会安全迁移到两种模式；升级后请检查当前选中的模式。

#### 新功能

- 新增独立的 managed/delegated 粘贴与拖放管线，将本插件的本地文件生命周期与 Obsidian 或外部附件管理器的生命周期隔离（[PR #40](https://github.com/ytahml/obsidian-image-manager/pull/40)）
- 新增专用的显式上传工作流与可复用上传引用管理器，服务单图、笔记和全库上传命令

#### 改进

- 明确各模式对应的设置和说明：delegated 模式隐藏仅适用于 managed 的本地粘贴控件，但保留其值以便日后切换回来。
- 加强委托接力在附件创建、重命名、移动、引用替换及可选本地清理过程中的事务校验和生命周期保护。
- 更新中英文文档，说明新的管理权模型及其兼容性边界。

---

## 1.1.2

### 🇺🇸 English

#### New features

- Added an opt-in **delegated** local image-management mode. Obsidian or a compatible attachment-management plugin can own local image creation, naming, moving, and initial reference updates, while this plugin continues the optional automatic image-hosting handoff ([PR #38](https://github.com/ytahml/obsidian-image-manager/pull/38))
- Added transaction-based paste and drag-and-drop handoff that uniquely matches new attachments with their newly inserted references before uploading and replacing only that exact reference
- Added per-note serial writes and bounded upload concurrency so concurrent paste transactions do not race when they update references or evaluate local cleanup

#### Improvements

- Separated managed local-paste compression from upload-payload compression; delegated mode never modifies the attachment manager's local file
- Hardened automatic local cleanup with attachment identity checks, change-protection windows, fresh reference scans before confirmation and execution, and Obsidian's trash
- Coalesced external rename repairs into non-overlapping batches and deferred them while delegated attachments are still indeterminate
- Clarified local-management ownership, automatic-upload behavior, compatible Attachment Management setup, and lifecycle safety boundaries in the README

#### Fixes

- Fixed delegated path resolution for encoded local references and prevented stale upload results from replacing references or deleting local files
- Fixed official TypeScript ESLint warnings in the external rename-repair coordinator by handling repair failures through an explicitly typed async path

### 🇨🇳 中文

#### 新功能

- 新增可选的 **委托（delegated）** 本地图片管理模式：Obsidian 或兼容的附件管理插件负责本地图片创建、命名、移动和初始引用更新，本插件继续承担可选的自动图床接力（[PR #38](https://github.com/ytahml/obsidian-image-manager/pull/38)）
- 新增基于事务的粘贴/拖放接力：只有在新附件与本次新增引用能唯一对应时，才上传并替换该精确引用
- 同一来源笔记的引用写回和本地清理改为串行执行，并限制并发上传，避免多次粘贴事务彼此竞争

#### 改进

- 拆分 managed 本地粘贴压缩与上传载荷压缩；委托模式绝不修改附件管理者创建的本地文件
- 自动本地清理新增附件身份校验、变更保护期、确认前与执行前的 fresh 引用扫描，并统一通过 Obsidian 回收站处理
- 外部重命名修复改为不重叠的批处理；委托附件仍处于状态未定时延后修复
- README 补充本地管理权、自动上传、Attachment Management 兼容配置和生命周期安全边界说明

#### 修复

- 修复编码本地引用在委托模式下的路径解析，并阻止已失效的上传结果替换引用或删除本地文件
- 外部重命名修复协调器改为显式类型安全的异步错误处理，修复 Obsidian 官方检查报告的 TypeScript ESLint 告警

---

## 1.1.1

### 🇺🇸 English

#### New features

- Added native Qiniu Kodo remote object management with folder browsing, public/private previews, reference detection, and guarded deletion ([PR #32](https://github.com/ytahml/obsidian-image-manager/pull/32))
- Added native Aliyun OSS remote object management with ListObjectsV2, folder browsing, public/private previews, storage-class handling, and guarded deletion ([PR #33](https://github.com/ytahml/obsidian-image-manager/pull/33))
- Added local reference-status filtering, guarded orphan cleanup through Obsidian's trash, expanded reference locations, and clearer remote object paths in the image browser ([PR #35](https://github.com/ytahml/obsidian-image-manager/pull/35))
- Added custom upload reference templates with filename, alt text, extension, and intrinsic-dimension variables plus safe Markdown fallback

#### Improvements

- Unified direct, note, vault batch, and paste uploads through one upload service with structured results, retry tracking, and stable object keys for native providers
- Improved note-image uploads to read unsaved active-editor content, resolve encoded and non-ASCII local paths through Obsidian link semantics, and report safe failure summaries
- Updated the English and Chinese README files with current local/remote browser behavior, provider capabilities, remote-management safety guidance, and new screenshots
- Consolidated the project knowledge base into one canonical skill and five current-fact references, and reorganized adjacent tests while preserving high-risk provider and deletion coverage

#### Fixes

- Fixed Qiniu management request signatures by preserving the required trailing newlines
- Fixed Obsidian official-review warnings and retained compatibility with the project's ES2017 TypeScript target
- Removed an unused internal remote-result pagination helper after the browser moved to complete-result filtering and progressive card rendering


### 🇨🇳 中文

#### 新功能

- 新增七牛 Kodo 原生远程对象管理，支持目录浏览、公开/私有预览、引用检测和受安全门禁保护的删除（[PR #32](https://github.com/ytahml/obsidian-image-manager/pull/32)）
- 新增阿里云 OSS 原生远程对象管理，支持 ListObjectsV2、目录浏览、公开/私有预览、存储类型处理和受安全门禁保护的删除（[PR #33](https://github.com/ytahml/obsidian-image-manager/pull/33)）
- 图片浏览器新增本地引用状态筛选、通过 Obsidian 回收站执行的孤立图片安全清理、展开的引用位置，以及更清晰的远程对象路径（[PR #35](https://github.com/ytahml/obsidian-image-manager/pull/35)）
- 新增上传后自定义引用模板，支持文件名、替代文本、扩展名和图片固有尺寸变量，并在模板无效时安全回退到标准 Markdown

#### 改进

- 使用统一上传服务编排单图、笔记、全库批量和粘贴上传，提供结构化结果、重试次数和原生 Provider 稳定对象 key
- 笔记图片上传改为读取活动编辑器中尚未保存的内容，通过 Obsidian 链接语义解析编码及非 ASCII 本地路径，并提供安全的失败摘要
- 更新中英文 README，补充当前本地/远程图片浏览器行为、Provider 能力、远程管理安全说明和新截图
- 将项目知识库整理为一个 canonical skill 与五份当前事实 reference，并在保留高风险 Provider 和删除覆盖的前提下重组相邻测试

#### 修复

- 修复七牛管理请求签名未保留协议所需尾部换行的问题
- 修复 Obsidian 官方审查警告，并保持与项目 ES2017 TypeScript 目标的兼容
- 图片浏览器改用完整结果筛选与渐进卡片渲染后，移除未使用的内部远程结果分页 helper

---

## 1.1.0

### 🇺🇸 English

#### New features

- Added remote image browser with responsive card grid, viewport-based thumbnail loading, search, sort, and reference-status filters ([PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27))
- Added S3-compatible remote object listing with paged `ListObjectsV2` and virtual folder picker ([PR #24](https://github.com/ytahml/obsidian-image-manager/pull/24))
- Added remote management settings with per-provider enable toggle and S3-only production gating ([PR #22](https://github.com/ytahml/obsidian-image-manager/pull/22))
- Added safe remote deletion with Markdown reference gating, exact-count confirmation, 20-item/2-concurrency scheduling, and a 200-entry redacted local audit trail ([PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27))
- Added remote image preview with public-URL and pre-signed-URL support, including Cloudflare R2 and MinIO ([PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27))
- Added hosting config enable/disable toggle in the settings panel ([PR #29](https://github.com/ytahml/obsidian-image-manager/pull/29))

#### Improvements

- Expanded Markdown reference detection to cover `![]()`, `![[]]`, `<img>`, and Obsidian annotation syntax for remote existence checks ([PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27))
- Remote browser scans are explicit (no auto-refresh); thumbnails load with 4-concurrency and cards append in batches of 60 ([PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27))
- Remote management configuration and browser only expose providers with production `list` capability; unsupported providers show a concise notice ([PR #29](https://github.com/ytahml/obsidian-image-manager/pull/29))
- Added remote scan and search pagination fixes ([PR #25](https://github.com/ytahml/obsidian-image-manager/pull/25))
- Updated documentation, design specs, and canonical skill for remote management ([PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27))


### 🇨🇳 中文

#### 新功能

- 新增远程图片浏览器，支持响应式卡片视图、可视区域懒加载缩略图、搜索、排序和引用状态筛选（[PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27)）
- 新增 S3 兼容远程对象列举，支持分页 `ListObjectsV2` 和虚拟目录选择器（[PR #24](https://github.com/ytahml/obsidian-image-manager/pull/24)）
- 新增远程管理设置，支持按图床启用开关，并限制仅 S3 兼容存储可使用生产列举能力（[PR #22](https://github.com/ytahml/obsidian-image-manager/pull/22)）
- 新增安全远程删除，包含 Markdown 引用门禁、精确数量确认、20 条/2 并发调度和 200 条脱敏本地审计记录（[PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27)）
- 新增远程图片预览，支持公开 URL 和预签名 URL，兼容 Cloudflare R2 和 MinIO（[PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27)）
- 图床配置面板新增启用/禁用开关（[PR #29](https://github.com/ytahml/obsidian-image-manager/pull/29)）

#### 改进

- 扩展 Markdown 引用识别，覆盖 `![]()`、`![[]]`、`<img>` 和 Obsidian 标注语法，用于远程存在性检查（[PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27)）
- 远程浏览器扫描为显式触发（不自动刷新）；缩略图 4 并发加载，卡片按 60 条批量追加（[PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27)）
- 远程管理配置和浏览器仅展示具备生产 `list` 能力的图床；不支持的图床显示简洁提示（[PR #29](https://github.com/ytahml/obsidian-image-manager/pull/29)）
- 修复远程扫描与搜索分页问题（[PR #25](https://github.com/ytahml/obsidian-image-manager/pull/25)）
- 更新远程管理相关文档、设计规范和 canonical skill（[PR #27](https://github.com/ytahml/obsidian-image-manager/pull/27)）

---

## 1.0.9

### 🇺🇸 English

#### New features

- Added `{noteName}` for image filename templates
- Added `{sourceDir}` for preserving the source image's Vault-relative directory in upload path templates ([PR #9](https://github.com/ytahml/obsidian-image-manager/pull/9))
- Added Aliyun OSS Signature V4 support with HMAC-SHA256 signing ([PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15))

#### Improvements

- Unified upload path template resolution for Aliyun OSS, Qiniu, and S3: provider template, then global template, then the default template ([PR #9](https://github.com/ytahml/obsidian-image-manager/pull/9))
- Expanded the public access URL base to support scheme normalization and bucket or directory prefixes; Qiniu now requires this setting ([PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15))
- Improved public image URL generation for Unicode paths, reserved characters, and nested directory prefixes ([PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15))
- Hid upload path and public URL settings that do not apply to custom HTTP uploaders ([PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15))
- Automatically remove the exact direct attachment folder after auto-upload when local copies are disabled and the folder is empty
- Added Vitest coverage for reference conversion, upload paths, hosting providers, image naming, and cleanup, and integrated tests into CI

#### Fixes

- Fixed S3-compatible and MinIO path-style URL construction and SigV4 canonical path encoding ([PR #7](https://github.com/ytahml/obsidian-image-manager/pull/7))
- Fixed Aliyun OSS request path encoding so uploaded object paths match their signatures ([PR #11](https://github.com/ytahml/obsidian-image-manager/pull/11))
- Fixed Qiniu upload tokens and public URLs for Unicode and special-character object paths ([PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15))
- Fixed local Markdown image paths containing spaces, reserved characters, or invalid percent escapes across paste, preview, conversion, reorganization, and batch rename flows ([PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15))
- Prevented upload replacement from rewriting remote image URLs or updating the current note twice after automatic uploads


### 🇨🇳 中文

#### 新功能

- 图片文件名模板新增 `{noteName}` 变量
- 上传路径模板新增 `{sourceDir}` 变量，用于保留源图片在 Vault 中的相对目录（[PR #9](https://github.com/ytahml/obsidian-image-manager/pull/9)）
- 阿里云 OSS 新增基于 HMAC-SHA256 的 V4 签名支持（[PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15)）

#### 改进

- 统一阿里云 OSS、七牛云和 S3 的上传路径模板解析优先级：图床专属模板、全局模板、默认模板（[PR #9](https://github.com/ytahml/obsidian-image-manager/pull/9)）
- 扩展公共访问 URL 基础路径，支持自动补全协议及保留 bucket 或目录前缀；七牛云现在必须配置此项（[PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15)）
- 改进公共图片 URL 生成，正确处理 Unicode 路径、保留字符和多级目录前缀（[PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15)）
- 自定义 HTTP 图床不再显示不适用的上传路径和公共 URL 设置（[PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15)）
- 关闭保留本地副本时，自动上传完成后安全清理对应的空直属附件目录
- 新增引用转换、上传路径、图床、图片命名和目录清理的 Vitest 测试，并将测试接入 CI

#### 修复

- 修复 S3 兼容存储和 MinIO 的路径样式 URL 构建及 SigV4 规范路径编码（[PR #7](https://github.com/ytahml/obsidian-image-manager/pull/7)）
- 修复阿里云 OSS 请求路径编码，确保上传对象路径与签名一致（[PR #11](https://github.com/ytahml/obsidian-image-manager/pull/11)）
- 修复七牛云上传令牌和公共 URL 无法正确处理 Unicode 及特殊字符对象路径的问题（[PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15)）
- 修复粘贴、预览、引用转换、图片整理和批量重命名流程中，本地 Markdown 图片路径的空格、保留字符及无效百分号编码问题（[PR #15](https://github.com/ytahml/obsidian-image-manager/pull/15)）
- 修复上传替换错误改写远程图片 URL，以及自动上传后重复更新当前笔记的问题

---

## 1.0.8

### 🇺🇸 English

#### Fixes

- Fixed reorganize command using vault absolute paths instead of relative paths when `imagePathBase` is set to "note"
- Fixed conflict with Obsidian's "Always update internal links" setting: moving images no longer converts relative paths to invalid absolute paths
- Fixed `fixBrokenImageRefs` using old path instead of new path when restoring directory references after file moves

#### Improvements

- `RefConverter.computeRelativePath` is now public for reuse
- `BatchRename` constructor now accepts settings to support relative path computation
- Added `isReorganizing` flag to prevent `fixBrokenImageRefs` from interfering during reorganize operations


### 🇨🇳 中文

#### 修复

- 修复整理图片命令在 `imagePathBase` 为 "note" 时使用 vault 绝对路径而非相对路径的问题
- 修复与 Obsidian "始终更新内部链接" 设置的冲突：移动图片不再将相对路径转为无效的绝对路径
- 修复 `fixBrokenImageRefs` 在文件移动后使用旧路径而非新路径恢复目录引用

#### 改进

- `RefConverter.computeRelativePath` 改为 public 以便复用
- `BatchRename` 构造函数接收 settings 以支持相对路径计算
- 添加 `isReorganizing` 标志，防止整理操作期间 `fixBrokenImageRefs` 干扰

---

## 1.0.7

### 🇺🇸 English

#### Fixes

- Fixed image preview reference count: now counts all references instead of unique notes. Previously, an image referenced 5 times in one note showed "1 note(s)"; now correctly shows "5 reference(s) in 1 note(s)"
- Expandable details in image preview: click ▸ to view all reference line numbers per note, click a line number to jump to that position

#### Improvements

- Refactored `settings.ts`: split monolithic `display()` into 6 independent methods (`renderLanguage`, `renderGeneral`, `renderImageNaming`, `renderCompression`, `renderGallery`, `renderImageHosting`)
- Added `refresh()` wrapper to consolidate all `display()` calls, reducing deprecated API warnings from 5 to 1
- Optimized version release workflow: `npm version` now automatically runs build check, updates versions.json (newest first), stages all files, commits, tags, and pushes
- Bumped `minAppVersion` from 1.7.0 to 1.12.0


### 🇨🇳 中文

#### 修复

- 修复图片预览引用计数：现在统计所有引用而非仅笔记数。之前同一篇笔记引用 5 次显示"1 note(s)"，现在正确显示"5 reference(s) in 1 note(s)"
- 图片预览支持展开详情：点击 ▸ 查看每篇笔记的所有引用行号，点击行号可跳转到对应位置

#### 改进

- `settings.ts` 模块化拆分：将单体 `display()` 拆分为 6 个独立方法（`renderLanguage`、`renderGeneral`、`renderImageNaming`、`renderCompression`、`renderGallery`、`renderImageHosting`）
- 新增 `refresh()` 方法封装所有 `display()` 调用，deprecated 警告从 5 处降至 1 处
- 优化版本发布流程：`npm version` 自动执行构建检查、更新 versions.json（新版本置顶）、暂存文件、提交、打 tag、推送
- `minAppVersion` 从 1.7.0 提升至 1.12.0

---

## 1.0.6

### 🇺🇸 English

#### Fixes

- Fixed plugin review errors: API compatibility, sentence-case violations, event handler guards, popout window compatibility
- Bumped `minAppVersion` from 1.4.0 to 1.7.0 (`trashFile` API requires 1.6.6+)

#### Improvements

- Upgraded `eslint-plugin-obsidianmd` to 0.3.0 with full Obsidian official rule set (33 rules)
- Added `window.setTimeout`/`window.clearTimeout` for popout window compatibility
- Added `activeDocument` instead of `document` for popout window compatibility
- Added `evt.defaultPrevented` check and `evt.preventDefault()` in editor-paste/editor-drop handlers
- Moved Qiniu region names to i18n system
- Pinned TypeScript to 5.8.x, CI to Node 22.x only
- Cleaned up project dependencies


### 🇨🇳 中文

#### 修复

- 修复插件审核报错：API 兼容性、sentence-case 违规、事件处理器守卫、popout 窗口兼容性
- `minAppVersion` 从 1.4.0 提升至 1.7.0（`trashFile` API 需要 1.6.6+）

#### 改进

- 升级 `eslint-plugin-obsidianmd` 至 0.3.0，启用完整 Obsidian 官方规则集（33 条规则）
- `setTimeout`/`clearTimeout` 改用 `window.*` 版本，兼容 popout 窗口
- `document` 改用 `activeDocument`，兼容 popout 窗口
- `editor-paste`/`editor-drop` 处理器添加 `evt.defaultPrevented` 检查和 `evt.preventDefault()` 调用
- 七牛云区域名称移入 i18n 系统
- 锁定 TypeScript 5.8.x，CI 仅保留 Node 22.x
- 整理项目依赖版本

---

## 1.0.5

### 🇺🇸 English

#### New features

- Added rename button in image browser preview

#### Improvements

- Rename dialog now shows only the filename stem and preserves the extension automatically
- Default settings adjusted: auto-replace after upload and keep local copy are now off by default

#### Fixes

- Fixed rename losing directory path in image references


### 🇨🇳 中文

#### 新功能

- 图片浏览器预览新增重命名按钮

#### 改进

- 重命名弹窗输入框只显示文件名主干，自动保留扩展名
- 调整默认设置：上传后自动替换和保留本地副本默认关闭

#### 修复

- 修复图片重命名引用丢失目录路径问题

---

## 1.0.4

### 🇺🇸 English

#### Improvements

- Added GitHub artifact attestation for release assets (`main.js`, `styles.css`)


### 🇨🇳 中文

#### 改进

- 为发布产物（`main.js`、`styles.css`）添加 GitHub artifact attestation 验证

---

## 1.0.3

### 🇺🇸 English

#### Fixes

- Removed "Obsidian" from plugin description to comply with community guidelines


### 🇨🇳 中文

#### 修复

- 移除插件描述中的 "Obsidian" 以符合社区规范

---

## 1.0.2

### 🇺🇸 English

#### Fixes

- Renamed plugin ID to `md-image-manager` to comply with Obsidian community plugin guidelines


### 🇨🇳 中文

#### 修复

- 将插件 ID 更改为 `md-image-manager`，以符合 Obsidian 社区插件规范

---

## 1.0.1

### 🇺🇸 English

#### Fixes
- Fixed Chinese IME Enter key triggering form submission


### 🇨🇳 中文

#### 修复
- 修复中文输入法回车键触发表单提交的问题

---

## 1.0.0

### 🇺🇸 English

Initial release - A powerful image management plugin for Obsidian.

- Browse and manage images in your vault
- Optimize images (compress, resize)
- Upload to image hosting services (custom API, S3)
- Convert Wiki image references to standard Markdown format

### 🇨🇳 中文

首个版本 - 一款强大的 Obsidian 图片管理插件。

- 浏览和管理库中的图片
- 优化图片（压缩、调整大小）
- 上传到图床服务（自定义 API、S3）
- 将 Wiki 图片引用转换为标准 Markdown 格式
