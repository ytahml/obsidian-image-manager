export const zh: Record<string, string> = {
    "upload.title": "上传笔记引用的图片",
    "upload.scope": "笔记范围",
    "upload.vault": "全库",
    "upload.folder": "文件夹（含子文件夹）",
    "upload.note": "文章",
    "upload.scopeHelp": "上传范围内 Markdown 笔记引用的受支持本地图片，附件可以存放在范围外。不上传孤立图片或已有远程 URL。",
    "upload.selectTarget": "选择目标",
    "upload.hosting": "目标图床",
    "upload.replace": "替换本地图片引用",
    "upload.replaceHelp": "成功图片在全库 Markdown 中的引用都会更新，包括所选范围之外的笔记。",
    "upload.keepLocal": "本地文件遵循当前模式的“保留本地副本”设置。关闭保留时，仅上传和引用替换成功、再次扫描确认无引用的图片会移入回收站；未开启替换或存在冲突时保留。",
    "upload.scanning": "正在读取本地引用…",
    "upload.summary": "{notes} 篇笔记 · {images} 张去重图片 · {skipped} 项引用/笔记跳过",
    "upload.start": "上传",
    "upload.running": "正在上传并处理引用…",
    "upload.runningHelp": "关闭此窗口不会取消已开始的请求，完成后会分别汇报上传与引用更新结果。",
    "upload.failed": "操作未能完成；部分上传、引用更新或本地回收可能已经完成。",
    "upload.busy": "已有显式上传正在进行，请等待完成。",
    "upload.result": "上传成功 {success} 张，失败 {failed} 张，成功结果未完全采用 {unused} 张。更新 {notes} 篇笔记的 {refs} 处引用（范围外 {outside} 篇）。扫描跳过 {skipped} 项，笔记冲突/读写失败 {conflicts} 项。本地回收 {trashed} 张，保留/跳过 {retained} 张，回收检查/操作失败 {cleanupFailed} 张。",
    "upload.cleanupResult": "本地回收 {trashed} 张，保留/跳过 {retained} 张，回收检查/操作失败 {cleanupFailed} 张。",
    "convert.scopeHelp": "转换所选范围内 Markdown 笔记中的 Wiki 图片引用，不移动或删除图片文件。",
    "convert.start": "转换",
    "convert.running": "正在转换 Wiki 图片引用…",
    "convert.failed": "转换未能完成，发生冲突或失败的笔记已保留原文。",
    "convert.busy": "已有 Wiki 图片转换正在进行，请等待完成。",
    "migrate.title": "迁移公共访问 URL 基础路径",
    "migrate.scopeHelp": "将以旧公共访问 URL 基础路径开头的图片引用改写为新基础路径，保留对象路径、查询参数与片段。",
    "migrate.fromBase": "旧基础路径",
    "migrate.toBase": "新基础路径",
    "migrate.preview": "输入两个基础路径后预览受影响的引用。",
    "migrate.scanning": "正在扫描引用…",
    "migrate.summary": "将迁移 {notes} 篇笔记的 {refs} 处引用",
    "migrate.invalid": "请输入不同且非空的旧、新基础路径。",
    "migrate.selectNote": "请先选择要迁移的笔记。",
    "migrate.start": "迁移",
    "migrate.running": "正在迁移引用…",
    "migrate.runningHelp": "关闭此窗口不会取消迁移，完成后会汇报结果。",
    "migrate.failed": "迁移未能完成，发生冲突或失败的笔记已保留原文。",
    "migrate.busy": "已有基础路径迁移正在进行，请等待完成。",
    "notice.migrateResult": "已迁移 {notes} 篇笔记的 {count} 处引用；笔记冲突/读写失败 {conflicts} 项。",
    "notice.noRefsToMigrate": "未找到可迁移的匹配引用",
    // 设置
    "settings.title": "图片管理设置",
    "settings.language": "语言",
    "settings.languageDesc": "插件显示语言",
    "settings.general": "通用",
    "settings.imagePathTemplate": "图片存储路径模板",
    "settings.imagePathBase": "路径基准",
    "settings.imagePathBaseDesc":
        "路径模板相对于库根目录还是当前文章所在目录解析",
    "settings.imagePathBase.vault": "相对于库根目录",
    "settings.imagePathBase.note": "相对于文章所在目录",
    "settings.imagePathTemplateDesc":
        "用于受管粘贴和显式图片整理的目标路径。变量：{noteName}, {notePath}, {year}, {month}, {day}, {filename}",
    "settings.referenceFormat": "引用格式",
    "settings.referenceFormatDesc": "插入图片引用时的默认格式",
    "settings.referenceFormat.wiki": "Obsidian Wiki: ![[image.png]]",
    "settings.referenceFormat.markdown": "标准 Markdown: ![alt](image.png)",
    "settings.compression": "压缩",
    "settings.autoCompress": "自动压缩",
    "settings.autoCompressDesc": "插入图片时自动压缩",
    "settings.localManagementMode": "新图片粘贴/拖放处理方式",
    "settings.localManagementModeDesc":
        "决定新附件由谁创建，并选择该模式的上传与本地副本偏好；手动整理和上传命令始终可用",
    "settings.localManagementMode.managed": "由 Image Manager 管理",
    "settings.localManagementMode.delegated": "委托给 Obsidian 或其他插件",
    "settings.delegatedCompatibility": "委托模式兼容性",
    "settings.delegatedCompatibilityDesc":
        "仅面向 Markdown 编辑器提供尽力接力。该模式依赖 Obsidian 公开事件和可唯一解析的新增引用，因此不保证兼容 Canvas，也不保证兼容特定第三方插件、版本或配置组合；仍可使用显式上传命令。",
    "settings.delegatedManagedControlDesc":
        "委托模式下此步骤由其他附件管理器负责，因此不可用。",
    "settings.managedPasteReferenceFormat": "受管粘贴引用格式",
    "settings.managedPasteReferenceFormatDesc":
        "仅在 Image Manager 管理粘贴附件时使用",
    "settings.managedPasteReferenceFormat.markdown": "Markdown",
    "settings.managedPasteReferenceFormat.wiki": "Wiki 链接",
    "settings.reorganizeConvertFormat": "整理时转换引用",
    "settings.reorganizeConvertFormatDesc": "整理图片时将引用转换为 Markdown",
    "settings.compressManagedPasteLocal": "压缩受管本地附件",
    "settings.compressManagedPasteLocalDesc":
        "仅压缩 Image Manager 在粘贴或拖放时创建的附件",
    "settings.compressBeforeUpload": "上传前压缩",
    "settings.compressBeforeUploadDesc": "仅压缩上传载荷，不修改本地文件",
    "settings.compressQuality": "压缩质量",
    "settings.compressQualityDesc": "压缩质量 (1-100)",
    "settings.gallery": "画廊",
    "settings.thumbnailSize": "缩略图大小",
    "settings.thumbnailSizeDesc":
        "图片浏览器中缩略图的显示大小（像素），值越大图片越大，值越小一屏显示越多",
    "settings.imageHosting": "图床",
    "settings.addHosting": "添加图床",
    "settings.addHostingDesc": "添加新的图床服务商配置",
    "settings.defaultHosting": "默认图床",
    "settings.defaultHostingDesc": "选择粘贴自动上传和批量上传时使用的默认图床",
    "settings.noHosting": "未配置图床，点击 + 添加。",
    "settings.enableHosting": "启用",
    "settings.disableHosting": "禁用",
    "settings.editHosting": "编辑",
    "settings.deleteHosting": "删除",
    "settings.deleteHostingMsg": '删除图床配置 "{name}"？',
    "settings.uploadPathTemplate": "上传路径模板",
    "settings.uploadPathTemplateDesc":
        "阿里云 OSS、七牛云和 S3 的上传路径模板。变量：{year}, {month}, {day}, {filename}, {hash}, {ext}, {timestamp}, {sourceDir}。",
    "settings.autoReplaceAfterUpload": "上传后自动替换",
    "settings.autoReplaceAfterUploadDesc":
        "使用“上传图片到图床”命令后，将仓库中的该图片引用替换为图床 URL",
    "settings.customReferenceTemplate": "自定义引用模板",
    "settings.customReferenceTemplateDesc":
        "覆盖上传后生成的引用。变量：{fileUrl}（必填）、{fileAlt}、{fileName}、{fileBaseName}、{fileExt}、{fileWidth}、{fileHeight}。未知变量或无法取得所需尺寸时使用默认 Markdown。",
    "settings.customReferenceTemplatePlaceholder":
        '<img src="{fileUrl}" alt="{fileAlt}" style="max-width:100%; height:auto;" />',
    "settings.customReferenceTemplateMissingUrl":
        "模板无效：请添加必填变量 {fileUrl}，运行时将使用默认 Markdown。",
    "settings.customReferenceTemplateUnknownVariables":
        "模板无效：不支持变量 {variables}，运行时将使用默认 Markdown。",

    // 命令
    "command.browseImages": "浏览图片",
    "command.compressImage": "压缩当前图片",
    "command.convertReference": "Wiki 图片转 Markdown",
    "command.uploadToHosting": "上传图片到图床",
    "command.batchUpload": "上传笔记引用的图片",
    "command.findOrphans": "查找孤立图片",
    "command.renameImage": "重命名图片（同步更新引用）",
    "command.reorganizeImages": "整理图片资源",
    "command.migrateUrlPrefix": "迁移公共访问 URL 基础路径",

    // 侧边栏
    "ribbon.tooltip": "图片管理",

    // 提示
    "notice.notImplemented": "尚未实现",
    "notice.unknownError": "未知错误",
    "notice.imageSaveFailed": "图片保存失败：{error}",
    "notice.managedPasteSourceChanged": "来源笔记已切换或关闭，未插入图片引用；已保存的本地图片会保留。",
    "notice.noActiveEditor": "没有活动编辑器，请先打开一个笔记。",
    "notice.imageInserted": "图片已插入",
    "notice.compressSuccess": "图片已压缩，节省 {saved}%",
    "notice.compressNoGain": "图片已经足够小，未做更改",
    "notice.compressFailed": "图片压缩失败",
    "notice.noRefsToConvert": "未找到可转换的图片引用",
    "notice.convertScopeResult": "已在 {notes} 篇笔记中转换 {count} 处引用；跳过 {skipped} 处，笔记冲突/读写失败 {conflicts} 项。",
    "notice.noHostingConfig": "未配置图床，请在设置中添加图床配置。",
    "notice.uploading": "正在上传图片…",
    "notice.uploadSuccess": "上传成功！图片引用已复制到剪贴板。",
    "notice.uploadSuccessWithUrl": "上传成功！图片引用已复制到剪贴板。\n{url}",
    "notice.replaceSuccess": "已替换 {count} 处图片引用。",
    "notice.uploadFailed": "上传失败：{error}",
    "notice.noteUploadDone": "笔记图片上传完成：{success}/{total} 成功。",
    "notice.noteUploadPartial":
        "笔记上传完成：{success}/{total} 成功，{failed} 个失败。首个失败：{file} — {error}",
    "notice.noteUploadFileMissing": "未找到本地图片文件",
    "notice.noteUploadFileAmbiguous":
        "存在多个同名本地图片，无法安全确定引用目标",
    "notice.noteUploadNoImages": "笔记中未找到本地图片引用。",
    "notice.noImagesToUpload": "未找到可上传的图片。",
    "notice.batchUploadStart": "开始批量上传 {count} 张图片…",
    "notice.batchUploadProgress": "上传中：{done}/{total} — {current}",
    "notice.batchUploadDone": "批量上传完成：{success}/{total} 成功。",
    "notice.renameSuccess":
        '已将 "{old}" 重命名为 "{new}"，更新了 {notes} 个笔记。',
    "notice.renameFailed": "重命名失败：{error}",
    "notice.reorganizeDone":
        "已整理 {note} 篇笔记，移动 {moved} 张图片，跳过 {skipped} 张",
    "notice.reorganizeFailed": "整理失败：{error}",
    "notice.reorganizeConcurrent":
        "检测到受影响的笔记或图片发生变化，已中止整理，未保留图片移动。",
    "notice.reorganizeRollbackFailed":
        "整理失败且自动回滚未完整完成，请检查受影响的笔记和图片后再重试。",
    "settings.useMarkdownFormat": "使用 Markdown 标准格式",
    "settings.useMarkdownFormatDesc":
        "开启后，粘贴图片使用标准 Markdown 格式（![alt](image.png)），整理图片时将 Wiki 格式转为 Markdown；关闭后，粘贴图片使用 Obsidian 默认的 Wiki 格式（![[image.png]]）",
    "settings.skipWikiRefsOnReorganize": "跳过 Wiki 引用",
    "settings.skipWikiRefsOnReorganizeDesc":
        "整理图片时，跳过 Wiki 格式引用的图片，不进行移动",
    "settings.hostingDisabledByFormat":
        "图床功能需要开启「使用 Markdown 标准格式」后才能使用。",

    // 图片浏览器
    "modal.imageBrowser.title": "图片浏览器",
    "modal.imageBrowser.searchPlaceholder": "搜索图片…",
    "modal.imageBrowser.sortName": "名称",
    "modal.imageBrowser.sortSize": "大小",
    "modal.imageBrowser.sortModified": "修改时间",
    "modal.imageBrowser.sortCreated": "创建时间",
    "modal.imageBrowser.sortAscending": "升序",
    "modal.imageBrowser.sortDescending": "降序",
    "modal.imageBrowser.showing": "显示 {count} / {total} 张图片",
    "modal.imageBrowser.noImages": "仓库中未找到图片",
    "modal.imageBrowser.insertTooltip":
        "单击选中或取消当前图片，Shift + 单击按区间选中或取消，Ctrl/Cmd + 单击也可切换当前项；双击或点击预览按钮只打开预览，不改变选择。",
    "modal.imageBrowser.orphanScanning": "正在扫描孤立图片…",
    "modal.imageBrowser.localReferenceFilter": "引用状态筛选",
    "modal.imageBrowser.localReferenceAll": "全部引用状态",
    "modal.imageBrowser.localReferenced": "已引用",
    "modal.imageBrowser.localOrphan": "孤立图片",
    "modal.imageBrowser.localUnknown": "无法判断",
    "modal.imageBrowser.localChecking": "正在检查引用",
    "modal.imageBrowser.localSelect": "选择",
    "modal.imageBrowser.selectCurrentResults": "选择当前结果",
    "modal.imageBrowser.clearSelection": "清空选择",
    "modal.imageBrowser.localDeleteSelection": "已选择 {count} 项 · {size}",
    "modal.imageBrowser.localDeleteSelected": "移入回收站",
    "modal.imageBrowser.localDeleteConfirmTitle": "将孤立图片移入回收站",
    "modal.imageBrowser.localDeleteConfirm":
        "将当前仍为孤立状态的 {count} 张图片（{size}）移入 Obsidian 配置的回收站吗？执行前会再次检查每张图片的引用状态。",
    "modal.imageBrowser.localDeletePending": "正在移入回收站…",
    "modal.imageBrowser.localDeleteResult":
        "已将 {deleted} 张图片移入回收站；跳过 {skipped} 张；失败 {failed} 张。",
    "modal.imageBrowser.localScanFailed":
        "无法确定本地引用状态，引用状态筛选和删除已禁用。",
    "modal.imageBrowser.localTab": "本地图片",
    "modal.imageBrowser.remoteTab": "图床图片",
    "modal.imageBrowser.remoteNoConfig":
        "请先在支持远程对象管理的图床配置中启用该功能，才能浏览远程元数据。",
    "modal.imageBrowser.remoteProvider": "图床：",
    "modal.imageBrowser.remoteRange": "范围：{scope}",
    "modal.imageBrowser.remotePrefix": "目录前缀",
    "modal.imageBrowser.remotePrefixManualHint":
        "可手动输入对象目录前缀，也可以使用“选择文件夹”。",
    "modal.imageBrowser.remoteChooseFolder": "选择文件夹",
    "modal.imageBrowser.remoteChooseFolderHint":
        "从图床读取当前层级的虚拟文件夹。",
    "modal.imageBrowser.remotePageSize": "每页数量",
    "modal.imageBrowser.remoteScan": "开始扫描",
    "modal.imageBrowser.remoteScanning": "正在扫描…",
    "modal.imageBrowser.remoteScanLoading":
        "正在读取图床目录并检查 Markdown 引用，请稍候…",
    "modal.imageBrowser.remoteScanPrompt":
        "选择目录范围后点击“开始扫描”，远程图片将以卡片形式显示。",
    "modal.imageBrowser.remoteContinueScan": "继续扫描",
    "modal.imageBrowser.remoteScanProgress":
        "已加载 {count} 个对象，列表请求 {requests} 次。",
    "modal.imageBrowser.remotePreviewCount": "本次会话预览请求：{count}",
    "modal.imageBrowser.remoteResultCount": "显示 {count} / {total} 项",
    "modal.imageBrowser.remoteReferenceFilter": "引用状态筛选",
    "modal.imageBrowser.remoteReferenceAll": "全部引用状态",
    "modal.imageBrowser.remoteThumbnailWaiting": "等待进入可视区域",
    "modal.imageBrowser.remoteThumbnailLoading": "正在加载缩略图…",
    "modal.imageBrowser.remoteThumbnailFailed": "缩略图加载失败",
    "modal.imageBrowser.remoteRefresh": "刷新",
    "modal.imageBrowser.remoteStop": "停止",
    "modal.imageBrowser.remotePrevious": "上一页",
    "modal.imageBrowser.remoteNext": "下一页",
    "modal.imageBrowser.remoteLoadedResultsOnly":
        "搜索和排序作用于当前已扫描结果。",
    "modal.imageBrowser.remoteAction": "操作",
    "modal.imageBrowser.remotePreview": "预览",
    "modal.imageBrowser.remoteNoObjects": "此页没有对象。",
    "modal.imageBrowser.remoteNoMatches": "当前页没有匹配的远程对象。",
    "modal.imageBrowser.remoteUnsupported": "当前图床尚不支持远程对象列举。",
    "modal.imageBrowser.remoteStatus": "引用扫描：{status}",
    "modal.imageBrowser.remoteStatusEmpty": "尚未扫描",
    "modal.imageBrowser.remoteStatusFresh":
        "完成于 {time}；Markdown 文件：{count}",
    "modal.imageBrowser.remoteStatusStale":
        "索引已过期，请重新扫描后再判断引用状态",
    "modal.imageBrowser.remoteConfirmTitle": "扫描整个 Bucket",
    "modal.imageBrowser.remoteConfirmMessage":
        "当前未设置目录前缀，本次将读取当前 Bucket 根范围的一页对象。对象较多时可能增加请求和流量费用；当前仓库未检测到引用，也不代表其他地方没有使用该图片。",
    "modal.imageBrowser.remoteConfirmContinue": "继续扫描",
    "modal.imageBrowser.remoteError": "远程扫描失败：{error}",
    "modal.imageBrowser.remoteErrorWithStatus":
        "远程扫描失败：{error}（HTTP {status}）",
    "modal.imageBrowser.remoteErrorConfiguration":
        "请检查 endpoint、region 和 Bucket 配置。",
    "modal.imageBrowser.remoteErrorAuthentication":
        "认证失败，请检查访问密钥。",
    "modal.imageBrowser.remoteErrorPermission":
        "当前凭据没有列举此范围的权限。",
    "modal.imageBrowser.remoteErrorNotFound": "未找到配置的 Bucket。",
    "modal.imageBrowser.remoteErrorRateLimit":
        "已达到服务商请求频率限制，请稍后重试。",
    "modal.imageBrowser.remoteErrorNetwork": "无法连接到图床服务。",
    "modal.imageBrowser.remoteErrorParsing": "服务商返回了无效的列表响应。",
    "modal.imageBrowser.remoteErrorUnsupported":
        "当前 endpoint 不支持对象列举。",
    "modal.imageBrowser.remoteErrorService": "图床服务暂时不可用，请稍后重试。",
    "modal.imageBrowser.remoteErrorUnknown": "请求未能完成。",
    "modal.remoteFolder.title": "选择图床文件夹",
    "modal.remoteFolder.description":
        "图床文件夹由对象路径模拟。进入目录会发起一次列表请求。",
    "modal.remoteFolder.bucket": "Bucket：{bucket}",
    "modal.remoteFolder.root": "根目录",
    "modal.remoteFolder.loading": "正在读取文件夹…",
    "modal.remoteFolder.empty": "当前目录没有子文件夹，可以直接选择此目录。",
    "modal.remoteFolder.loadMore": "加载更多文件夹",
    "modal.remoteFolder.selectCurrent": "选择当前目录",
    "modal.remoteFolder.retry": "重试",
    "modal.remoteFolder.error":
        "无法读取文件夹，请检查图床配置、区域和列举权限后重试。",
    "modal.remotePreview.title": "远程图片预览",
    "modal.remotePreview.loading": "正在加载预览…",
    "modal.remotePreview.loadFailed": "预览加载失败。",
    "modal.remotePreview.configurationError": "预览配置不完整。",
    "modal.remotePreview.unsupported": "当前服务商不支持预览。",
    "modal.remotePreview.retry": "重试",
    "modal.remotePreview.path": "远程路径：",
    "modal.remotePreview.size": "大小：{size}",
    "modal.remotePreview.modified": "修改时间：{time}",
    "modal.remotePreview.privateAccess": "访问方式：临时签名 URL",
    "modal.remotePreview.publicAccess": "访问方式：公开 URL",
    "modal.remotePreview.publicUrlRequired": "请先配置公共访问 URL 基础路径。",
    "modal.remotePreview.notImage": "该对象不是支持的图片类型。",
    "modal.remotePreview.archived": "归档对象不会自动预览。",
    "modal.remotePreview.disabled": "已禁用对象无法预览。",
    "modal.remotePreview.references":
        "在当前仓库发现 {total} 处引用，来自 {notes} 篇笔记",
    "modal.remotePreview.noReferences": "当前仓库未发现引用（孤立图片）",
    "modal.imageBrowser.remoteInvalidCursor": "服务商返回了无效的分页游标。",
    "modal.imageBrowser.remoteReferenced": "当前仓库已引用",
    "modal.imageBrowser.remotePossible": "当前仓库已引用",
    "modal.imageBrowser.remoteNotReferenced": "孤立图片",
    "modal.imageBrowser.remoteUnmappable": "无法匹配引用",
    "modal.imageBrowser.remoteReferencedHint":
        "在当前仓库的 Markdown 图片、链接、HTML、frontmatter、Wiki 包裹或原始地址中发现了该图片。",
    "modal.imageBrowser.remotePossibleHint":
        "在 Markdown 的链接、HTML、frontmatter 或原始地址中发现了该图片。",
    "modal.imageBrowser.remoteNotReferencedHint":
        "扫描当前仓库的 Markdown 后未发现该图片的引用。",
    "modal.imageBrowser.remoteUnmappableHint":
        "当前配置或引用格式不足以可靠匹配该图片。",
    "modal.imageBrowser.remoteSelect": "选择",
    "modal.imageBrowser.remoteDeleteSelected": "删除所选对象",
    "modal.imageBrowser.remoteDeleteSelection": "已选：{count}；总大小：{size}",
    "modal.imageBrowser.remoteDeleteRefreshRequired":
        "删除安全快照已变化，请重新扫描后再删除。",
    "modal.imageBrowser.remoteDeleteUnsupported": "当前服务商不支持删除。",
    "modal.imageBrowser.remoteDeleteIndexEmpty":
        "请先扫描 Markdown 引用，再选择对象。",
    "modal.imageBrowser.remoteDeleteIndexStale":
        "Markdown 引用已变化，请重新扫描后再删除。",
    "modal.imageBrowser.remoteDeleteReferenced": "该图片已被当前仓库引用。",
    "modal.imageBrowser.remoteDeletePossible": "该图片已在当前仓库中被引用。",
    "modal.imageBrowser.remoteDeleteUnmappable":
        "暂时无法判断该图片是否被当前仓库引用。",
    "modal.imageBrowser.remoteDeleteWrongHosting": "该对象属于其他图床配置。",
    "modal.imageBrowser.remoteDeleteOutsidePrefix":
        "该对象不在当前管理前缀内。",
    "modal.imageBrowser.remoteDeleteNotInScan": "该对象不属于当前扫描结果。",
    "modal.remoteDeleteConfirm.title": "确认远程删除",
    "modal.remoteDeleteConfirm.hosting": "图床：{name}",
    "modal.remoteDeleteConfirm.bucket": "Bucket：{bucket}",
    "modal.remoteDeleteConfirm.prefix": "管理前缀：{prefix}",
    "modal.remoteDeleteConfirm.scannedAt": "Markdown 扫描时间：{time}",
    "modal.remoteDeleteConfirm.selection": "对象：{count}；总大小：{size}",
    "modal.remoteDeleteConfirm.warning":
        "该操作将直接从图床服务商中永久删除所选文件。图片可能仍被当前仓库或其他地方引用。资源空间是否已释放取决于服务商具体删除策略。",
    "modal.remoteDeleteConfirm.acknowledge":
        "我已知晓此操作将从云端彻底删除，无法撤销",
    "modal.remoteDeleteConfirm.input": "输入 {count} 以确认",
    "modal.remoteDeleteConfirm.confirm": "删除对象",
    "modal.remoteDeleteResults.title": "远程删除结果",
    "modal.remoteDeleteResults.progress":
        "已完成 {completed}/{total}；关闭后停止发送尚未调度的请求。",
    "modal.remoteDeleteResults.finished": "已完成 {completed}/{total}。",
    "modal.remoteDeleteResults.retry": "仅重试失败项",
    "modal.remoteDeleteResults.rescan": "重新扫描",
    "modal.remoteDeleteResults.success": "请求成功",
    "modal.remoteDeleteResults.configuration": "配置错误",
    "modal.remoteDeleteResults.authentication": "认证失败",
    "modal.remoteDeleteResults.permission": "权限不足",
    "modal.remoteDeleteResults.notFound": "对象或 Bucket 不存在",
    "modal.remoteDeleteResults.rateLimit": "已限流，可手动重试",
    "modal.remoteDeleteResults.network": "网络失败，可手动重试",
    "modal.remoteDeleteResults.parsing": "服务响应无效",
    "modal.remoteDeleteResults.unsupported": "不支持删除操作",
    "modal.remoteDeleteResults.service": "服务不可用，可手动重试",
    "modal.remoteDeleteResults.unknown": "删除请求失败",
    "modal.remoteDeleteResults.conflict": "删除冲突",
    "modal.remoteDeleteResults.precondition": "删除前置条件失败",
    "modal.remoteDeleteResults.locked": "对象已锁定或处于保留期",
    "modal.remoteDeleteResults.auditFailed":
        "一条删除结果未能写入本地诊断记录。",

    // 图片预览
    "modal.preview.path": "路径：",
    "modal.preview.size": "大小：",
    "modal.preview.references": "引用：",
    "modal.preview.orphan": "无引用（孤立图片）",
    "modal.preview.refCount": "{total} 处引用，来自 {notes} 个笔记",
    "modal.preview.copyRef": "复制引用",
    "modal.preview.insert": "插入编辑器",
    "modal.preview.upload": "上传到图床",
    "modal.preview.rename": "重命名",
    "modal.preview.close": "关闭",
    "notice.refCopied": "引用已复制到剪贴板",

    // 确认对话框
    "modal.confirm.ok": "确认",
    "modal.confirm.cancel": "取消",
    "modal.confirm.processing": "正在处理…",
    "modal.delegatedRisk.title": "确认修改本地附件",
    "modal.delegatedRisk.confirm": "继续",
    "modal.delegatedRisk.rename":
        "外部附件管理器之后可能再次重命名或移动此文件，并修改其引用。",
    "modal.delegatedRisk.reorganize":
        "外部附件策略之后可能再次移动这些文件，使本次整理路径失效。",
    "modal.delegatedRisk.compress":
        "此操作会覆盖本地文件，外部附件关联或内容哈希可能不再匹配。",

    // 孤立图片
    "modal.orphan.title": "孤立图片",
    "modal.orphan.scanning": "正在扫描孤立图片…",
    "modal.orphan.status":
        "找到 {orphan} 个孤立图片（共 {total} 张图片，{referenced} 张被引用）",
    "modal.orphan.noOrphans": "未找到孤立图片，所有图片均被引用。",
    "modal.orphan.noOrphansUnknown":
        "未找到可删除的孤立图片；有 {unknown} 张图片无法确认引用状态，已为安全起见保留。",
    "modal.orphan.selectAll": "全选",
    "modal.orphan.selectNone": "取消全选",
    "modal.orphan.totalSize": "总计：{size}",
    "modal.orphan.deleteSelected": "移入回收站",
    "modal.orphan.noSelection": "未选择任何图片。",
    "modal.orphan.deleteConfirmTitle": "删除孤立图片",
    "modal.orphan.deleteConfirmMsg":
        "将当前仍为孤立状态的 {count} 张图片（{size}）移入 Obsidian 配置的回收站吗？执行前会再次检查引用状态。",
    "modal.orphan.deleted":
        "已移入回收站 {deleted} 张；跳过 {skipped} 张；失败 {failed} 张。",

    // 重命名
    "modal.rename.title": "重命名图片",
    "modal.rename.desc": '重命名 "{name}" 并同步更新所有引用。',
    "modal.rename.confirm": "重命名",

    // 图床配置
    "modal.hosting.addTitle": "添加图床",
    "modal.hosting.editTitle": "编辑图床",
    "modal.hosting.name": "名称",
    "modal.hosting.type": "服务商类型",
    "modal.hosting.sections": "图床配置区域",
    "modal.hosting.tabConnection": "图床配置",
    "modal.hosting.tabRemote": "远程管理",
    "modal.hosting.uploadPath": "上传路径",
    "modal.hosting.uploadPathDesc":
        "留空使用全局模板；{sourceDir} 保留图片所在目录。",
    "modal.hosting.urlPrefix": "公共访问 URL 基础路径",
    "modal.hosting.urlPrefixDesc":
        "图片公开地址的基础路径，可包含 Bucket，如 https://img.example.com/bucket。",
    "modal.hosting.migrateRefs": "迁移历史引用",
    "modal.hosting.providerConfig": "服务商配置",
    "modal.hosting.save": "保存",
    "modal.hosting.region": "区域",
    "modal.hosting.aliyunRegionDesc": "示例：oss-cn-hangzhou",
    "modal.hosting.bucket": "Bucket",
    "modal.hosting.accessKeyId": "Access key ID",
    "modal.hosting.accessKeySecret": "Access key secret",
    "modal.hosting.accessKey": "Access key",
    "modal.hosting.secretKey": "Secret key",
    "modal.hosting.endpoint": "服务端点",
    "modal.hosting.endpointDesc": "示例：https://s3.amazonaws.com",
    "modal.hosting.secretAccessKey": "Secret access key",
    "modal.hosting.forcePathStyle": "强制使用 path-style",
    "modal.hosting.uploadUrl": "上传 URL",
    "modal.hosting.method": "请求方法",
    "modal.hosting.fileFieldName": "文件字段名",
    "modal.hosting.responseJsonPath": "响应 JSON 路径",
    "modal.hosting.headersJson": "请求头（JSON）",
    "modal.hosting.s3RegionDesc":
        "必须与 S3 服务端配置一致；MinIO 通常填写 us-east-1。",
    "modal.hosting.forcePathStyleDesc": "使用 path-style URL（如 MinIO）",
    "modal.hosting.jsonPathDesc": "响应 JSON 中 URL 的路径，如 data.url",
    "modal.hosting.qiniuRegionDesc": "选择存储区域，需与七牛云后台一致",
    "modal.hosting.qiniuRegion.z0": "z0 — 华东（默认）",
    "modal.hosting.qiniuRegion.z1": "z1 — 华北",
    "modal.hosting.qiniuRegion.z2": "z2 — 华南",
    "modal.hosting.qiniuRegion.na0": "na0 — 北美",
    "modal.hosting.qiniuRegion.as0": "as0 — 亚太（新加坡）",
    "modal.hosting.extraBody": "额外表单字段",
    "modal.hosting.extraBodyDesc":
        "添加额外的表单字段（如 token），会随文件一起发送",
    "modal.hosting.extraBodyKey": "字段名",
    "modal.hosting.extraBodyValue": "字段值",
    "modal.hosting.extraBodyAdd": "添加字段",
    "modal.hosting.github.owner": "仓库所有者",
    "modal.hosting.github.repository": "公开仓库",
    "modal.hosting.github.branch": "可写分支",
    "modal.hosting.github.directory": "图片目录",
    "modal.hosting.githubDirectoryDesc": "上传、扫描和删除都限定在仓库的这个目录内。",
    "modal.hosting.githubToken": "GitHub 令牌",
    "modal.hosting.githubTokenDesc": "选择只授权此仓库的细粒度令牌，并授予 Contents 读写权限。",
    "modal.hosting.githubInvalid": "请填写仓库所有者、仓库名、分支和图片目录，并选择令牌。公共 URL 基础路径须有效，也可留空。",
    "modal.hosting.githubPublicBase": "留空时使用 GitHub raw 链接。自定义公共 URL 基础路径须指向图片目录。",
    "modal.hosting.githubRemotePrefix": "可选，填写相对于图片目录的子目录。",
    "modal.remoteDeleteConfirm.githubScope": "仓库 {bucket}",
    "modal.remoteDeleteConfirm.githubWarning": "删除会在所选分支创建提交，旧图片仍可能保留在 Git 历史中。其他知识库和网站可能仍在使用这些图片。",
    "modal.hosting.remoteManagement": "远程对象管理",
    "modal.hosting.remoteS3Only":
        "远程对象管理支持阿里云 OSS、S3 兼容存储、七牛 Kodo 和 GitHub",
    "modal.hosting.remoteManagementEnabled": "启用远程对象浏览器",
    "modal.hosting.remoteManagementEnabledDesc":
        "允许该配置出现在图床图片浏览器中。扫描仍需手动发起；扫描后可视区域图片会自动加载，可能产生对象读取、原图下载流量和服务商费用。",
    "modal.hosting.remotePrefix": "管理目录前缀",
    "modal.hosting.remotePrefixDesc":
        "可选的对象 key 前缀；留空表示当前 Bucket 根范围。",
    "modal.hosting.remotePageSize": "结果每页数量",
    "modal.hosting.remotePageSizeDesc":
        "本地搜索结果每页显示的对象数量（1–1000）；远端扫描会自动分批完成。",
    "modal.hosting.remotePreviewAccess": "预览访问方式",
    "modal.hosting.remotePreviewAccessDesc":
        "明确选择临时签名 URL 或已配置的公开 URL 基础路径。",
    "modal.hosting.remotePreviewPresigned": "私有 Bucket（临时签名）",
    "modal.hosting.remotePreviewPublic": "公开地址（urlPrefix）",
    "modal.hosting.remotePreviewPublicWarning":
        "请配置公共访问 URL 基础路径以启用预览；列表和上传不受影响。",
    "modal.hosting.remoteAliases": "其他引用 URL 基础路径",
    "modal.hosting.remoteAliasesDesc":
        "当前仓库若通过 CDN、旧域名或其他公开域名引用同一批图片，请每行填写一个基础路径，不要使用逗号或分号分隔。路径应指向对象 key 开始前的位置，仅用于识别引用，不用于上传或预览。",
    "modal.hosting.remoteAliasesPlaceholder":
        "https://cdn.example.com/vault-images\nhttps://old.example.com/bucket/vault-images",
    "modal.hosting.remoteAliasesInvalid":
        "第 {lines} 行不是有效的 URL 基础路径；请使用 HTTP/HTTPS，且不要包含账号、查询参数或片段。",

    // 图片命名
    "modal.imageName.title": "图片名称",
    "modal.imageName.placeholder": "输入图片名称（不含扩展名）",
    "settings.imageNaming": "图片命名",
    "settings.imageNamingTemplate": "命名模板",
    "settings.imageNamingTemplateDesc":
        "粘贴/拖放图片时的命名模板。变量：{noteName}, {date}, {time}, {timestamp}, {counter}, {year}, {month}, {day}",
    "settings.promptImageName": "提示输入图片名称",
    "settings.promptImageNameDesc": "粘贴/拖放图片时弹出名称输入框",
    "settings.enableImageBrowser": "启用图片浏览器",
    "settings.enableImageBrowserDesc":
        "在侧边栏和命令面板中显示图片浏览器（修改后需重新加载插件生效）",
    "settings.autoUploadOnPaste": "粘贴时自动上传",
    "settings.autoUploadOnPasteDesc": "粘贴/拖放图片时自动上传到默认图床",
    "settings.autoUploadOnPasteDesc.managed":
        "Image Manager 创建本地附件后自动上传到默认图床；此偏好只用于受管线路",
    "settings.autoUploadOnPasteDesc.delegated":
        "等待 Obsidian 或其他插件创建附件后接力上传到默认图床；此偏好只用于委托线路",
    "settings.keepLocalCopy": "保留本地副本",
    "settings.keepLocalCopyDesc":
        "按当前受管/委托模式保存，同时用于粘贴自动上传、手动单图和范围上传。关闭时，仅上传与替换成功且复扫无引用的图片会移入回收站；桌面端还会清理空附件目录。",
    "settings.keepLocalCopyDesc.mobile":
        "移动端受管自动上传且关闭保留时，若附件目录尚不存在，图片先保存在笔记目录；上传失败时保留图片及本地引用。",
    "notice.autoUploading": "正在上传图片到图床…",
    "notice.autoUploadSuccess": "图片已上传，引用已更新",
    "notice.autoUploadFailed": "自动上传失败：{error}，已保留本地引用",
    "notice.delegatedUploadFailed": "自动上传失败。请使用显式上传命令重试。",
    "notice.delegatedReferenceChanged":
        "上传已完成，但引用已变化。已保留本地文件，远程对象可能未被使用。",
    "notice.delegatedUploadSuccess": "图片已上传，刚粘贴的引用已替换。",
    "notice.delegatedUploadTimedOut": "自动上传超时。已保留本地文件和引用。",
    "notice.delegatedUploadSummary":
        "图床接力：成功 {success} 项，取消 {cancelled} 项，失败 {failed} 项。{reason}",
};
