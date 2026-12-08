export const en: Record<string, string> = {
    "upload.title": "Upload referenced images",
    "upload.scope": "Note scope",
    "upload.vault": "Entire vault",
    "upload.folder": "Folder (including subfolders)",
    "upload.note": "Article",
    "upload.scopeHelp": "Upload supported local images referenced by Markdown notes in this scope, even when attachments are stored elsewhere. Unreferenced files and remote URLs are excluded.",
    "upload.selectTarget": "Choose target",
    "upload.hosting": "Image hosting",
    "upload.replace": "Replace local image references",
    "upload.replaceHelp": "Also update references to these successfully uploaded images in ALL Markdown notes outside the selected scope.",
    "upload.keepLocal": "Local files follow Keep local copy for the current mode. When off, only successfully uploaded and replaced images with no remaining references after rescanning are trashed. Files are kept when replacement is off or conflicts occur.",
    "upload.scanning": "Reading local references…",
    "upload.summary": "{notes} notes · {images} unique images · {skipped} references/notes skipped",
    "upload.start": "Upload",
    "upload.running": "Uploading and updating references…",
    "upload.runningHelp": "Closing this window does not cancel requests. A completion notice will report uploads and reference updates separately.",
    "upload.failed": "Could not complete the operation. Some uploads, reference updates, or local trash operations may already have completed.",
    "upload.busy": "An explicit upload is already running. Please wait for it to finish.",
    "upload.result": "Uploads: {success} succeeded, {failed} failed, {unused} successful results not fully adopted. References: {refs} updated across {notes} notes ({outside} outside scope). Skipped during scanning: {skipped}; note conflicts/read/write failures: {conflicts}. Local files: {trashed} trashed, {retained} retained/skipped, {cleanupFailed} cleanup checks/operations failed.",
    "upload.cleanupResult": "Local files: {trashed} trashed, {retained} retained/skipped, {cleanupFailed} cleanup checks/operations failed.",
    "convert.scopeHelp": "Convert Wiki image references in Markdown notes within the selected scope. Images are not moved or deleted.",
    "convert.start": "Convert",
    "convert.running": "Converting Wiki image references…",
    "convert.failed": "Could not complete the conversion. Conflicting or failed notes were left unchanged.",
    "convert.busy": "A Wiki image conversion is already running. Please wait for it to finish.",
    "migrate.title": "Migrate public access URL base",
    "migrate.scopeHelp": "Rewrite image references that start with the old public access URL base to the new base, preserving the object path, query, and fragment.",
    "migrate.fromBase": "Old base URL",
    "migrate.toBase": "New base URL",
    "migrate.preview": "Enter both base URLs to preview affected references.",
    "migrate.scanning": "Scanning references…",
    "migrate.summary": "{notes} notes · {refs} references will be migrated",
    "migrate.invalid": "Enter different, non-empty old and new base URLs.",
    "migrate.selectNote": "Select a note to migrate.",
    "migrate.start": "Migrate",
    "migrate.running": "Migrating references…",
    "migrate.runningHelp": "Closing this window does not cancel the migration. A completion notice will report the result.",
    "migrate.failed": "Could not complete the migration. Conflicting or failed notes were left unchanged.",
    "migrate.busy": "A URL base migration is already running. Please wait for it to finish.",
    "notice.migrateResult": "Migrated {count} reference(s) across {notes} note(s). Note conflicts/read/write failures: {conflicts}.",
    "notice.noRefsToMigrate": "No matching references found to migrate",
    // Settings
    "settings.title": "Markdown Image Manager Settings",
    "settings.language": "Language",
    "settings.languageDesc": "Display language for the plugin",
    "settings.general": "General",
    "settings.imagePathTemplate": "Image path template",
    "settings.imagePathBase": "Path base",
    "settings.imagePathBaseDesc":
        "Resolve the path template relative to the vault root or the current note's location",
    "settings.imagePathBase.vault": "Relative to vault root",
    "settings.imagePathBase.note": "Relative to current note",
    "settings.imagePathTemplateDesc":
        "Target path for managed paste and explicit reorganization. Variables: {noteName}, {notePath}, {year}, {month}, {day}, {filename}",
    "settings.referenceFormat": "Reference format",
    "settings.referenceFormatDesc":
        "Default format for inserting image references",
    "settings.referenceFormat.wiki": "Obsidian Wiki: ![[image.png]]",
    "settings.referenceFormat.markdown": "Standard Markdown: ![alt](image.png)",
    "settings.compression": "Compression",
    "settings.autoCompress": "Auto compress",
    "settings.autoCompressDesc": "Automatically compress images when inserting",
    "settings.localManagementMode": "New image paste/drop handling",
    "settings.localManagementModeDesc":
        "Controls who creates new attachments and selects that mode's upload and local-copy preferences; manual reorganization and upload commands remain available",
    "settings.localManagementMode.managed": "Managed by Image Manager",
    "settings.localManagementMode.delegated":
        "Delegated to Obsidian or another plugin",
    "settings.delegatedCompatibility": "Delegated mode compatibility",
    "settings.delegatedCompatibilityDesc":
        "Best-effort handoff for Markdown editors only. It relies on public Obsidian events and a uniquely resolvable new reference, so Canvas and specific third-party plugin, version, or configuration combinations are not guaranteed. Explicit upload commands remain available.",
    "settings.delegatedManagedControlDesc":
        "Unavailable in delegated mode because another attachment manager owns this step.",
    "settings.managedPasteReferenceFormat": "Managed paste reference format",
    "settings.managedPasteReferenceFormatDesc":
        "Used only when Image Manager manages pasted attachments",
    "settings.managedPasteReferenceFormat.markdown": "Markdown",
    "settings.managedPasteReferenceFormat.wiki": "Wiki link",
    "settings.reorganizeConvertFormat": "Convert references when reorganizing",
    "settings.reorganizeConvertFormatDesc":
        "Convert reorganized references to Markdown",
    "settings.compressManagedPasteLocal": "Compress managed local attachments",
    "settings.compressManagedPasteLocalDesc":
        "Compress only attachments created by Image Manager during paste or drop",
    "settings.compressBeforeUpload": "Compress before upload",
    "settings.compressBeforeUploadDesc":
        "Compress the upload payload without changing the local file",
    "settings.compressQuality": "Compress quality",
    "settings.compressQualityDesc": "Compression quality (1-100)",
    "settings.gallery": "Gallery",
    "settings.thumbnailSize": "Thumbnail size",
    "settings.thumbnailSizeDesc":
        "Thumbnail size in the Image Browser grid (pixels)",
    "settings.imageHosting": "Image Hosting",
    "settings.addHosting": "Add image hosting",
    "settings.addHostingDesc": "Add a new image hosting provider configuration",
    "settings.defaultHosting": "Default hosting",
    "settings.defaultHostingDesc":
        "Select the default hosting provider for auto-upload on paste and batch upload",
    "settings.noHosting":
        "No hosting providers configured. Click + to add one.",
    "settings.enableHosting": "Enable",
    "settings.disableHosting": "Disable",
    "settings.editHosting": "Edit",
    "settings.deleteHosting": "Delete",
    "settings.deleteHostingMsg": 'Delete hosting provider "{name}"?',
    "settings.uploadPathTemplate": "Upload path template",
    "settings.uploadPathTemplateDesc":
        "Upload path template for Aliyun OSS, Qiniu, and S3. Variables: {year}, {month}, {day}, {filename}, {hash}, {ext}, {timestamp}, {sourceDir}.",
    "settings.autoReplaceAfterUpload": "Auto replace after upload",
    "settings.autoReplaceAfterUploadDesc":
        "After using Upload image to hosting, replace this image's local references across the vault",
    "settings.customReferenceTemplate": "Custom reference template",
    "settings.customReferenceTemplateDesc":
        "Override references generated after upload. Variables: {fileUrl} (required), {fileAlt}, {fileName}, {fileBaseName}, {fileExt}, {fileWidth}, {fileHeight}. Unknown variables or unavailable requested dimensions use default Markdown.",
    "settings.customReferenceTemplatePlaceholder":
        '<img src="{fileUrl}" alt="{fileAlt}" style="max-width:100%; height:auto;" />',
    "settings.customReferenceTemplateMissingUrl":
        "Invalid template: add the required {fileUrl} variable. Default Markdown will be used.",
    "settings.customReferenceTemplateUnknownVariables":
        "Invalid template: unsupported variables {variables}. Default Markdown will be used.",

    // Commands
    "command.browseImages": "Browse images",
    "command.compressImage": "Compress current image",
    "command.convertReference": "Convert Wiki images to Markdown",
    "command.uploadToHosting": "Upload image to hosting",
    "command.batchUpload": "Upload referenced images",
    "command.findOrphans": "Find orphan images",
    "command.renameImage": "Rename image (update references)",
    "command.reorganizeImages": "Reorganize images",
    "command.migrateUrlPrefix": "Migrate public access URL base",

    // Ribbon
    "ribbon.tooltip": "Markdown Image Manager",

    // Notices
    "notice.notImplemented": "Not yet implemented",
    "notice.unknownError": "Unknown error",
    "notice.imageSaveFailed": "Image save failed: {error}",
    "notice.managedPasteSourceChanged": "The source note changed or closed. No image reference was inserted; any saved local image is kept.",
    "notice.noActiveEditor": "No active editor. Please open a note first.",
    "notice.imageInserted": "Image inserted",
    "notice.compressSuccess": "Image compressed, saved {saved}%",
    "notice.compressNoGain":
        "Image is already well-compressed, no changes made",
    "notice.compressFailed": "Image compression failed",
    "notice.noRefsToConvert": "No image references found to convert",
    "notice.convertScopeResult": "Converted {count} reference(s) across {notes} note(s). Skipped {skipped}; note conflicts/read/write failures: {conflicts}.",
    "notice.noHostingConfig":
        "No image hosting configured. Please add one in settings.",
    "notice.uploading": "Uploading image...",
    "notice.uploadSuccess": "Upload successful! Reference copied to clipboard.",
    "notice.uploadSuccessWithUrl":
        "Upload successful! Reference copied to clipboard.\n{url}",
    "notice.replaceSuccess": "Replaced {count} reference(s) across vault.",
    "notice.uploadFailed": "Upload failed: {error}",
    "notice.noteUploadDone":
        "Note images upload complete: {success}/{total} succeeded.",
    "notice.noteUploadPartial":
        "Note upload finished: {success}/{total} succeeded; {failed} failed. First failure: {file} — {error}",
    "notice.noteUploadFileMissing": "Local image file was not found",
    "notice.noteUploadFileAmbiguous":
        "Multiple local images have this name, so the reference target cannot be determined safely",
    "notice.noteUploadNoImages":
        "No local image references found in this note.",
    "notice.noImagesToUpload": "No images found to upload.",
    "notice.batchUploadStart": "Starting batch upload of {count} images...",
    "notice.batchUploadProgress": "Uploading: {done}/{total} — {current}",
    "notice.batchUploadDone":
        "Batch upload complete: {success}/{total} succeeded.",
    "notice.renameSuccess":
        'Renamed "{old}" to "{new}", updated {notes} note(s).',
    "notice.renameFailed": "Rename failed: {error}",
    "notice.reorganizeDone":
        "Reorganized {note} note(s), moved {moved} image(s), skipped {skipped}",
    "notice.reorganizeFailed": "Reorganize failed: {error}",
    "notice.reorganizeConcurrent":
        "Reorganization stopped because an affected note or image changed. No image move was kept.",
    "notice.reorganizeRollbackFailed":
        "Reorganization failed and automatic rollback was incomplete. Review the affected notes and images before retrying.",
    "settings.useMarkdownFormat": "Use Markdown standard format",
    "settings.useMarkdownFormatDesc":
        "When enabled, pasted images use standard Markdown format (![alt](image.png)) and reorganizing converts Wiki to Markdown. When disabled, pasted images use Obsidian default Wiki format (![[image.png]])",
    "settings.skipWikiRefsOnReorganize": "Skip Wiki references",
    "settings.skipWikiRefsOnReorganizeDesc":
        "When reorganizing images, skip Wiki format references and do not move them",
    "settings.hostingDisabledByFormat":
        'Image hosting requires "Use Markdown standard format" to be enabled.',

    // Image Browser Modal
    "modal.imageBrowser.title": "Image Browser",
    "modal.imageBrowser.searchPlaceholder": "Search images...",
    "modal.imageBrowser.sortName": "Name",
    "modal.imageBrowser.sortSize": "Size",
    "modal.imageBrowser.sortModified": "Modified",
    "modal.imageBrowser.sortCreated": "Created",
    "modal.imageBrowser.sortAscending": "Ascending",
    "modal.imageBrowser.sortDescending": "Descending",
    "modal.imageBrowser.showing": "Showing {count} of {total} images",
    "modal.imageBrowser.noImages": "No images found in vault",
    "modal.imageBrowser.insertTooltip":
        "Click to select or deselect an eligible image; Shift-click selects or deselects a range; Ctrl/Cmd-click also toggles only the current image. Double-click or use Preview to open without changing the selection.",
    "modal.imageBrowser.orphanScanning": "Scanning for orphan images...",
    "modal.imageBrowser.localReferenceFilter": "Reference status filter",
    "modal.imageBrowser.localReferenceAll": "All reference states",
    "modal.imageBrowser.localReferenced": "Referenced",
    "modal.imageBrowser.localOrphan": "Orphan image",
    "modal.imageBrowser.localUnknown": "Unable to determine",
    "modal.imageBrowser.localChecking": "Checking references",
    "modal.imageBrowser.localSelect": "Select",
    "modal.imageBrowser.selectCurrentResults": "Select current results",
    "modal.imageBrowser.clearSelection": "Clear selection",
    "modal.imageBrowser.localDeleteSelection": "{count} selected · {size}",
    "modal.imageBrowser.localDeleteSelected": "Move selected to trash",
    "modal.imageBrowser.localDeleteConfirmTitle": "Move orphan images to trash",
    "modal.imageBrowser.localDeleteConfirm":
        "Move {count} currently orphaned image(s) ({size}) to the trash configured in Obsidian? References will be checked again before each file is accepted for deletion.",
    "modal.imageBrowser.localDeletePending": "Moving to trash...",
    "modal.imageBrowser.localDeleteResult":
        "Moved {deleted} image(s) to trash; skipped {skipped}; failed {failed}.",
    "modal.imageBrowser.localScanFailed":
        "Could not determine local reference status. Reference status filtering and deletion are disabled.",
    "modal.imageBrowser.localTab": "Local images",
    "modal.imageBrowser.remoteTab": "Hosting images",
    "modal.imageBrowser.remoteNoConfig":
        "Enable remote object management for a supported hosting configuration to browse remote metadata.",
    "modal.imageBrowser.remoteProvider": "Hosting:",
    "modal.imageBrowser.remoteRange": "Scope: {scope}",
    "modal.imageBrowser.remotePrefix": "Prefix",
    "modal.imageBrowser.remotePrefixManualHint":
        "Enter an object prefix manually or use Choose folder.",
    "modal.imageBrowser.remoteChooseFolder": "Choose folder",
    "modal.imageBrowser.remoteChooseFolderHint":
        "Read virtual folders at the current level from the hosting provider.",
    "modal.imageBrowser.remotePageSize": "Per page",
    "modal.imageBrowser.remoteScan": "Start scan",
    "modal.imageBrowser.remoteScanning": "Scanning...",
    "modal.imageBrowser.remoteScanLoading":
        "Reading the hosting directory and checking Markdown references. Please wait...",
    "modal.imageBrowser.remoteScanPrompt":
        "Choose a directory scope and select Start scan to display remote image cards.",
    "modal.imageBrowser.remoteContinueScan": "Continue scan",
    "modal.imageBrowser.remoteScanProgress":
        "Loaded {count} objects in {requests} list requests.",
    "modal.imageBrowser.remotePreviewCount":
        "Preview requests this session: {count}",
    "modal.imageBrowser.remoteResultCount": "Showing {count} of {total}",
    "modal.imageBrowser.remoteReferenceFilter": "Reference status filter",
    "modal.imageBrowser.remoteReferenceAll": "All reference states",
    "modal.imageBrowser.remoteThumbnailWaiting":
        "Waiting to enter the viewport",
    "modal.imageBrowser.remoteThumbnailLoading": "Loading thumbnail...",
    "modal.imageBrowser.remoteThumbnailFailed": "Thumbnail failed to load",
    "modal.imageBrowser.remoteRefresh": "Refresh",
    "modal.imageBrowser.remoteStop": "Stop",
    "modal.imageBrowser.remotePrevious": "Previous page",
    "modal.imageBrowser.remoteNext": "Next page",
    "modal.imageBrowser.remoteLoadedResultsOnly":
        "Search and sorting apply to all currently scanned results.",
    "modal.imageBrowser.remoteAction": "Action",
    "modal.imageBrowser.remotePreview": "Preview",
    "modal.imageBrowser.remoteNoObjects": "No objects found in this page.",
    "modal.imageBrowser.remoteNoMatches":
        "No matching remote objects were found on this page.",
    "modal.imageBrowser.remoteUnsupported":
        "This hosting provider does not support remote object listing yet.",
    "modal.imageBrowser.remoteStatus": "Reference scan: {status}",
    "modal.imageBrowser.remoteStatusEmpty": "not scanned",
    "modal.imageBrowser.remoteStatusFresh":
        "completed at {time}; Markdown files: {count}",
    "modal.imageBrowser.remoteStatusStale":
        "outdated; scan again before interpreting reference status",
    "modal.imageBrowser.remoteConfirmTitle": "Scan the entire bucket",
    "modal.imageBrowser.remoteConfirmMessage":
        "No directory prefix is configured. This will read one page from the current bucket root. A large bucket can increase request and traffic costs, and no reference found in this vault does not mean an object is safe to delete.",
    "modal.imageBrowser.remoteConfirmContinue": "Continue scanning",
    "modal.imageBrowser.remoteError": "Remote scan failed: {error}",
    "modal.imageBrowser.remoteErrorWithStatus":
        "Remote scan failed: {error} (HTTP {status})",
    "modal.imageBrowser.remoteErrorConfiguration":
        "Check the endpoint, region, and bucket settings.",
    "modal.imageBrowser.remoteErrorAuthentication":
        "Authentication failed. Check the access key credentials.",
    "modal.imageBrowser.remoteErrorPermission":
        "The credentials do not have permission to list this scope.",
    "modal.imageBrowser.remoteErrorNotFound":
        "The configured bucket was not found.",
    "modal.imageBrowser.remoteErrorRateLimit":
        "The provider rate limit was reached. Try again later.",
    "modal.imageBrowser.remoteErrorNetwork":
        "The provider could not be reached.",
    "modal.imageBrowser.remoteErrorParsing":
        "The provider returned an invalid list response.",
    "modal.imageBrowser.remoteErrorUnsupported":
        "This endpoint does not support object listing.",
    "modal.imageBrowser.remoteErrorService":
        "The provider service is unavailable. Try again later.",
    "modal.imageBrowser.remoteErrorUnknown":
        "The request could not be completed.",
    "modal.remoteFolder.title": "Choose hosting folder",
    "modal.remoteFolder.description":
        "Hosting folders are simulated by object paths. Opening a folder sends one list request.",
    "modal.remoteFolder.bucket": "Bucket: {bucket}",
    "modal.remoteFolder.root": "Root",
    "modal.remoteFolder.loading": "Loading folders...",
    "modal.remoteFolder.empty":
        "This folder has no subfolders. You can select the current folder.",
    "modal.remoteFolder.loadMore": "Load more folders",
    "modal.remoteFolder.selectCurrent": "Select current folder",
    "modal.remoteFolder.retry": "Retry",
    "modal.remoteFolder.error":
        "Folders could not be loaded. Check the hosting configuration, region, and list permission, then retry.",
    "modal.remotePreview.title": "Remote image preview",
    "modal.remotePreview.loading": "Loading preview...",
    "modal.remotePreview.loadFailed": "The preview could not be loaded.",
    "modal.remotePreview.configurationError":
        "Preview configuration is incomplete.",
    "modal.remotePreview.unsupported":
        "This provider does not support preview.",
    "modal.remotePreview.retry": "Retry",
    "modal.remotePreview.path": "Remote path: ",
    "modal.remotePreview.size": "Size: {size}",
    "modal.remotePreview.modified": "Modified: {time}",
    "modal.remotePreview.privateAccess": "Access: temporary signed URL",
    "modal.remotePreview.publicAccess": "Access: public URL",
    "modal.remotePreview.publicUrlRequired":
        "Configure a public access URL base before previewing.",
    "modal.remotePreview.notImage":
        "This object is not a supported image type.",
    "modal.remotePreview.archived":
        "Archived objects are not previewed automatically.",
    "modal.remotePreview.disabled": "Disabled objects cannot be previewed.",
    "modal.remotePreview.references":
        "Found {total} reference(s) in {notes} note(s) in this vault",
    "modal.remotePreview.noReferences":
        "No reference found in this vault (orphan image)",
    "modal.imageBrowser.remoteInvalidCursor":
        "The provider returned an invalid pagination cursor.",
    "modal.imageBrowser.remoteReferenced": "Referenced in this vault",
    "modal.imageBrowser.remotePossible": "Referenced in this vault",
    "modal.imageBrowser.remoteNotReferenced": "Orphan image",
    "modal.imageBrowser.remoteUnmappable": "Cannot match references",
    "modal.imageBrowser.remoteReferencedHint":
        "Found this image in a Markdown image, link, HTML, frontmatter, Wiki wrapper, or raw URL in this vault.",
    "modal.imageBrowser.remotePossibleHint":
        "Found this image in a Markdown link, HTML, frontmatter, or raw URL.",
    "modal.imageBrowser.remoteNotReferencedHint":
        "No reference to this image was found after scanning Markdown in the current vault.",
    "modal.imageBrowser.remoteUnmappableHint":
        "The current configuration or reference format cannot reliably map this image.",
    "modal.imageBrowser.remoteSelect": "Select",
    "modal.imageBrowser.remoteDeleteSelected": "Delete selected objects",
    "modal.imageBrowser.remoteDeleteSelection":
        "Selected: {count}; total size: {size}",
    "modal.imageBrowser.remoteDeleteRefreshRequired":
        "The delete safety snapshot changed. Scan again before deleting.",
    "modal.imageBrowser.remoteDeleteUnsupported":
        "This provider does not support deletion.",
    "modal.imageBrowser.remoteDeleteIndexEmpty":
        "Scan Markdown references before selecting objects.",
    "modal.imageBrowser.remoteDeleteIndexStale":
        "Markdown references changed. Scan again before deleting.",
    "modal.imageBrowser.remoteDeleteReferenced":
        "This object is referenced in the current vault.",
    "modal.imageBrowser.remoteDeletePossible":
        "This image is referenced in the current vault.",
    "modal.imageBrowser.remoteDeleteUnmappable":
        "This object cannot be matched to vault references safely.",
    "modal.imageBrowser.remoteDeleteWrongHosting":
        "This object belongs to another hosting configuration.",
    "modal.imageBrowser.remoteDeleteOutsidePrefix":
        "This object is outside the current management prefix.",
    "modal.imageBrowser.remoteDeleteNotInScan":
        "This object is not part of the current scan.",
    "modal.remoteDeleteConfirm.title": "Confirm remote deletion",
    "modal.remoteDeleteConfirm.hosting": "Hosting: {name}",
    "modal.remoteDeleteConfirm.bucket": "Bucket: {bucket}",
    "modal.remoteDeleteConfirm.prefix": "Management prefix: {prefix}",
    "modal.remoteDeleteConfirm.scannedAt": "Markdown scan: {time}",
    "modal.remoteDeleteConfirm.selection":
        "Objects: {count}; total size: {size}",
    "modal.remoteDeleteConfirm.warning":
        "This permanently deletes the selected files from the image hosting provider. The images may still be referenced in this vault or elsewhere. Whether storage space is released depends on the provider's deletion policy.",
    "modal.remoteDeleteConfirm.acknowledge":
        "I understand that this deletes the cloud files and cannot be undone",
    "modal.remoteDeleteConfirm.input": "Type {count} to confirm",
    "modal.remoteDeleteConfirm.confirm": "Delete objects",
    "modal.remoteDeleteResults.title": "Remote delete results",
    "modal.remoteDeleteResults.progress":
        "Completed {completed} of {total}. Closing stops unsent requests.",
    "modal.remoteDeleteResults.finished": "Completed {completed} of {total}.",
    "modal.remoteDeleteResults.retry": "Retry failed objects",
    "modal.remoteDeleteResults.rescan": "Scan again",
    "modal.remoteDeleteResults.success": "Request successful",
    "modal.remoteDeleteResults.configuration": "Configuration error",
    "modal.remoteDeleteResults.authentication": "Authentication failed",
    "modal.remoteDeleteResults.permission": "Permission denied",
    "modal.remoteDeleteResults.notFound": "Object or bucket not found",
    "modal.remoteDeleteResults.rateLimit":
        "Rate limited; manual retry available",
    "modal.remoteDeleteResults.network":
        "Network failure; manual retry available",
    "modal.remoteDeleteResults.parsing": "Invalid service response",
    "modal.remoteDeleteResults.unsupported": "Delete operation unsupported",
    "modal.remoteDeleteResults.service":
        "Service unavailable; manual retry available",
    "modal.remoteDeleteResults.unknown": "Delete request failed",
    "modal.remoteDeleteResults.conflict": "Delete conflict",
    "modal.remoteDeleteResults.precondition": "Delete precondition failed",
    "modal.remoteDeleteResults.locked": "Object is locked or retained",
    "modal.remoteDeleteResults.auditFailed":
        "A delete result could not be saved to the local diagnostic record.",

    // Image Preview Modal
    "modal.preview.path": "Path: ",
    "modal.preview.size": "Size: ",
    "modal.preview.references": "References: ",
    "modal.preview.orphan": "No references (orphan)",
    "modal.preview.refCount": "{total} reference(s) in {notes} note(s)",
    "modal.preview.copyRef": "Copy Reference",
    "modal.preview.insert": "Insert into Editor",
    "modal.preview.upload": "Upload to Hosting",
    "modal.preview.rename": "Rename",
    "modal.preview.close": "Close",
    "notice.refCopied": "Reference copied to clipboard",

    // Confirm Dialog
    "modal.confirm.ok": "Confirm",
    "modal.confirm.cancel": "Cancel",
    "modal.confirm.processing": "Processing...",
    "modal.delegatedRisk.title": "Confirm local attachment change",
    "modal.delegatedRisk.confirm": "Continue",
    "modal.delegatedRisk.rename":
        "An external attachment manager may rename or move this file again and change its links.",
    "modal.delegatedRisk.reorganize":
        "An external attachment policy may move these files again and undo the resulting paths.",
    "modal.delegatedRisk.compress":
        "This overwrites the local file. External attachment associations or content hashes may no longer match.",

    // Orphan Images Modal
    "modal.orphan.title": "Orphan Images",
    "modal.orphan.scanning": "Scanning for orphan images...",
    "modal.orphan.status":
        "Found {orphan} orphan(s) out of {total} images ({referenced} referenced)",
    "modal.orphan.noOrphans":
        "No orphan images found. All images are referenced.",
    "modal.orphan.noOrphansUnknown":
        "No deletable orphan images found. {unknown} image(s) could not be verified and were kept for safety.",
    "modal.orphan.selectAll": "Select All",
    "modal.orphan.selectNone": "Select None",
    "modal.orphan.totalSize": "Total: {size}",
    "modal.orphan.deleteSelected": "Move selected to trash",
    "modal.orphan.noSelection": "No images selected.",
    "modal.orphan.deleteConfirmTitle": "Delete Orphan Images",
    "modal.orphan.deleteConfirmMsg":
        "Move {count} currently orphaned image(s) ({size}) to the trash configured in Obsidian? References will be checked again before deletion.",
    "modal.orphan.deleted":
        "Moved {deleted} image(s) to trash; skipped {skipped}; failed {failed}.",

    // Rename Modal
    "modal.rename.title": "Rename Image",
    "modal.rename.desc":
        'Rename "{name}" and update all references across your vault.',
    "modal.rename.confirm": "Rename",

    // Hosting Config Modal
    "modal.hosting.addTitle": "Add Image Hosting",
    "modal.hosting.editTitle": "Edit Image Hosting",
    "modal.hosting.name": "Name",
    "modal.hosting.type": "Provider Type",
    "modal.hosting.sections": "Image hosting configuration sections",
    "modal.hosting.tabConnection": "Hosting configuration",
    "modal.hosting.tabRemote": "Remote management",
    "modal.hosting.uploadPath": "Upload Path",
    "modal.hosting.uploadPathDesc":
        "Leave empty for the global template. {sourceDir} preserves the image folder path.",
    "modal.hosting.urlPrefix": "Public access URL base",
    "modal.hosting.urlPrefixDesc":
        "Base for public image URLs. It may include a bucket, such as https://img.example.com/bucket.",
    "modal.hosting.migrateRefs": "Migrate old references",
    "modal.hosting.providerConfig": "Provider Configuration",
    "modal.hosting.save": "Save",
    "modal.hosting.region": "Region",
    "modal.hosting.aliyunRegionDesc": "Example: oss-cn-hangzhou",
    "modal.hosting.bucket": "Bucket",
    "modal.hosting.accessKeyId": "Access key ID",
    "modal.hosting.accessKeySecret": "Access key secret",
    "modal.hosting.accessKey": "Access key",
    "modal.hosting.secretKey": "Secret key",
    "modal.hosting.endpoint": "Endpoint",
    "modal.hosting.endpointDesc": "Example: https://s3.amazonaws.com",
    "modal.hosting.secretAccessKey": "Secret access key",
    "modal.hosting.forcePathStyle": "Force path style",
    "modal.hosting.uploadUrl": "Upload URL",
    "modal.hosting.method": "Method",
    "modal.hosting.fileFieldName": "File field name",
    "modal.hosting.responseJsonPath": "Response JSON path",
    "modal.hosting.headersJson": "Headers (JSON)",
    "modal.hosting.s3RegionDesc":
        "Must match the S3 server configuration. MinIO typically uses us-east-1.",
    "modal.hosting.forcePathStyleDesc": "Use path-style URLs (e.g. for MinIO)",
    "modal.hosting.jsonPathDesc":
        "Dot-separated path to URL in response JSON, e.g. data.url",
    "modal.hosting.qiniuRegionDesc":
        "Select storage region, must match your Qiniu dashboard setting",
    "modal.hosting.qiniuRegion.z0": "z0 — East China (default)",
    "modal.hosting.qiniuRegion.z1": "z1 — North China",
    "modal.hosting.qiniuRegion.z2": "z2 — South China",
    "modal.hosting.qiniuRegion.na0": "na0 — North America",
    "modal.hosting.qiniuRegion.as0": "as0 — Asia Pacific (Singapore)",
    "modal.hosting.extraBody": "Extra Form Fields",
    "modal.hosting.extraBodyDesc":
        "Add extra form fields (e.g. token) that will be sent with the file upload",
    "modal.hosting.extraBodyKey": "Field name",
    "modal.hosting.extraBodyValue": "Field value",
    "modal.hosting.extraBodyAdd": "Add field",
    "modal.hosting.github.owner": "Repository owner",
    "modal.hosting.github.repository": "Public repository",
    "modal.hosting.github.branch": "Writable branch",
    "modal.hosting.github.directory": "Image directory",
    "modal.hosting.githubDirectoryDesc": "Uploads, scans, and deletions stay inside this repository directory.",
    "modal.hosting.githubToken": "GitHub token",
    "modal.hosting.githubTokenDesc": "Select a fine-grained token for this repository with Contents read and write access.",
    "modal.hosting.githubInvalid": "Enter a repository owner, repository name, branch, image directory, and token. Use a valid public URL base or leave it blank.",
    "modal.hosting.githubPublicBase": "Leave blank to use GitHub raw URLs. A custom URL base must point to the image directory.",
    "modal.hosting.githubRemotePrefix": "Optional subdirectory within the configured image directory.",
    "modal.remoteDeleteConfirm.githubScope": "Repository {bucket}",
    "modal.remoteDeleteConfirm.githubWarning": "Deletion creates commits on the selected branch. Older copies can remain in Git history. Other vaults and websites may still use these images.",
    "modal.hosting.remoteManagement": "Remote object management",
    "modal.hosting.remoteS3Only":
        "Remote object management supports Aliyun OSS, S3-compatible storage, Qiniu Kodo, and GitHub",
    "modal.hosting.remoteManagementEnabled": "Enable remote object browser",
    "modal.hosting.remoteManagementEnabledDesc":
        "Allow this configuration to appear in the Hosting images browser. Scanning remains manual. Visible images load automatically afterward and may incur object-read, original-file transfer, and provider charges.",
    "modal.hosting.remotePrefix": "Management prefix",
    "modal.hosting.remotePrefixDesc":
        "Optional object-key prefix. Leave empty to use the current bucket root.",
    "modal.hosting.remotePageSize": "Results per page",
    "modal.hosting.remotePageSizeDesc":
        "Objects shown per local search-result page (1–1000). Remote scanning runs automatically in batches.",
    "modal.hosting.remotePreviewAccess": "Preview access",
    "modal.hosting.remotePreviewAccessDesc":
        "Choose explicitly between a temporary signed URL and the configured public URL base.",
    "modal.hosting.remotePreviewPresigned":
        "Private bucket (temporary signature)",
    "modal.hosting.remotePreviewPublic": "Public address (urlPrefix)",
    "modal.hosting.remotePreviewPublicWarning":
        "Configure a public access URL base to enable preview. Listing and upload remain available.",
    "modal.hosting.remoteAliases": "Other reference URL bases",
    "modal.hosting.remoteAliasesDesc":
        "Add one base per line when this vault references the same images through a CDN, old domain, or another public domain. Do not separate bases with commas or semicolons. Each base must end where the object key begins. Used only to detect references, not for uploads or previews.",
    "modal.hosting.remoteAliasesPlaceholder":
        "https://cdn.example.com/vault-images\nhttps://old.example.com/bucket/vault-images",
    "modal.hosting.remoteAliasesInvalid":
        "Lines {lines} are not valid URL bases. Use HTTP/HTTPS without credentials, query parameters, or fragments.",

    // Image Name Prompt Modal
    "modal.imageName.title": "Image Name",
    "modal.imageName.placeholder": "Enter image name (without extension)",

    // Naming Settings
    "settings.imageNaming": "Image Naming",
    "settings.imageNamingTemplate": "Naming template",
    "settings.imageNamingTemplateDesc":
        "Template for pasted/dropped image names. Variables: {noteName}, {date}, {time}, {timestamp}, {counter}, {year}, {month}, {day}",
    "settings.promptImageName": "Prompt for image name",
    "settings.promptImageNameDesc":
        "Show a name input dialog when pasting/dropping images",
    "settings.enableImageBrowser": "Enable image browser",
    "settings.enableImageBrowserDesc":
        "Show image browser in the ribbon and command palette (reload plugin to apply ribbon change)",
    "settings.autoUploadOnPaste": "Auto upload on paste",
    "settings.autoUploadOnPasteDesc":
        "Automatically upload images to hosting when pasting/dropping",
    "settings.autoUploadOnPasteDesc.managed":
        "Upload after Image Manager creates the local attachment; this preference applies only to managed mode",
    "settings.autoUploadOnPasteDesc.delegated":
        "Wait for Obsidian or another plugin to create the attachment, then hand it off for upload; this preference applies only to delegated mode",
    "settings.keepLocalCopy": "Keep local copy",
    "settings.keepLocalCopyDesc":
        "Saved per managed/delegated mode and shared by paste auto-upload, single-image upload, and scoped upload. When off, only successfully uploaded and replaced images with no references after rescanning are trashed. On desktop, empty attachment folders are also removed.",
    "settings.keepLocalCopyDesc.mobile":
        "On mobile, managed auto-upload with local copies off saves images beside the note when the attachment folder does not exist. Failed uploads keep the image and local reference.",
    "notice.autoUploading": "Uploading image to hosting...",
    "notice.autoUploadSuccess": "Image uploaded, reference updated",
    "notice.autoUploadFailed":
        "Auto upload failed: {error}, local reference kept",
    "notice.delegatedUploadFailed":
        "Automatic upload failed. Use an explicit upload command to retry.",
    "notice.delegatedReferenceChanged":
        "Upload completed, but the reference changed. The local file was kept and the remote object may be unused.",
    "notice.delegatedUploadSuccess":
        "Image uploaded and the pasted reference was replaced.",
    "notice.delegatedUploadTimedOut":
        "Automatic upload timed out. The local file and reference were kept.",
    "notice.delegatedUploadSummary":
        "Hosting handoff: {success} succeeded, {cancelled} cancelled, {failed} failed. {reason}",
};
