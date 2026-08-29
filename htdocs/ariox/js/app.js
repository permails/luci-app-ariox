/*
 * Copyright (C) 2026 permails <logo@permails.com>
 *
 * This is free software, licensed under the MIT License.
 */

/**
 * Ariox - Modern Download Manager & File System Controller
 * Full i18n, Mobile Drawer & English [ARIOX-WEB] Audit Logging
 */

(function () {
  'use strict';

  // --- i18n Translations Dictionary ---
  var I18N = {
    'zh-CN': {
      langLabel: 'EN',
      loginTitle: 'Ariox 控制台认证',
      username: '用户名',
      password: '访问密码',
      loginHint: '请输入登录用户名与密码',
      btnLogin: '登录控制台',
      loginVerifying: '正在验证...',
      loginFailed: '登录失败: 用户名或密码不正确，请重新输入。',
      navTasks: '下载任务',
      filterAll: '全部任务',
      filterActive: '正在下载',
      filterWaiting: '排队等待',
      filterStopped: '已完成 / 停止',
      navFiles: '下载文件',
      navSystem: '系统设置',
      navSettings: '全局设置',
      tabEngine: '基础引擎',
      tabSpeed: '速度限制',
      tabBT: 'BitTorrent',
      tabNetwork: '网络设置',
      tabLogs: '运行日志',
      newTask: '新建任务',
      filesTitle: '下载文件',
      filesSubtitle: '查看并管理已下载的文件与目录',
      btnUp: '返回上级',
      btnNewFolder: '新建文件夹',
      btnRefresh: '刷新',
      colName: '名称',
      colSize: '大小',
      colTime: '修改时间',
      colActions: '操作',
      emptyTasksTitle: '暂无下载任务',
      emptyTasksDesc: '点击上方「新建任务」添加 HTTP/HTTPS/磁力链接 或 上传 BT 种子文件。',
      emptyFilesTitle: '当前目录暂无文件',
      emptyFilesDesc: '任务下载完成后产生的文件将集中保存在此目录中。',
      secEngine: '基础引擎配置',
      lblDir: '默认下载目录',
      hintDir: '下载文件的默认存储路径，建议挂载至 U盘/硬盘。',
      lblMaxConcurrent: '最大并发下载数',
      hintMaxConcurrent: '同时运行的最大任务数上限 (默认 5)',
      lblMaxConn: '单服务器最大连接数',
      hintMaxConn: '对同一服务器建立的并发连接数 (推荐 4-16)',
      lblSplit: '单任务文件分片数',
      hintSplit: '分片数越大下载越快，但占用更多路由器连接资源',
      lblDiskCache: '磁盘写入缓存',
      hintDiskCache: '内存缓存大小，如 16M (16777216) 或 32M',
      lblFileAlloc: '文件预分配策略',
      lblMaxTries: '最大重试次数',
      hintMaxTries: '连接超时或出错时的自动重试次数 (0 为无限重试)',
      secSpeed: '全局带宽与速度限制',
      lblMaxDlSpeed: '全局下载限速',
      hintMaxDlSpeed: '字节/秒 (例: 1M=1048576, 500K=512000, 0 为不限速)',
      lblMaxUlSpeed: '全局上传限速',
      hintMaxUlSpeed: '字节/秒 (例: 500K=512000, 0 为不限速)',
      secBT: 'BitTorrent 协议与做种设置',
      lblDht: 'DHT 分布式网络',
      lblPex: 'PEX 节点交换',
      lblLpd: 'LPD 局域网节点发现',
      lblBtPort: 'BT 监听端口范围',
      hintBtPort: 'TCP 监听端口，如 6881-6999',
      lblBtMaxPeers: '单种子最大 Peer 连接数',
      lblBtCrypto: '强制加密传输',
      lblSeedRatio: '自动做种分享比率',
      hintSeedRatio: '达到指定分享率后自动停止做种 (例: 1.0)',
      lblSeedTime: '做种持续时间 (分钟)',
      hintSeedTime: '留空表示无时间限制',
      lblTracker: '自定义 BT Tracker 服务器列表 (每行一条 URL)',
      secNetwork: '网络协议与代理设置',
      lblProxy: '全局 HTTP/SOCKS5 代理',
      lblTimeout: '连接超时时间 (秒)',
      lblIpv6: '禁用 IPv6',
      secLogs: 'Ariox 运行与引擎日志',
      chkInvert: '排除搜索词',
      chkAutoScroll: '自动滚动',
      chkAutoRefresh: '自动刷新 (1.5s)',
      lblRows: '行数:',
      btnCopy: '复制',
      btnClear: '清空',
      btnBottom: '底部',
      btnTop: '返回顶部',
      btnReset: '重置参数',
      btnSave: '保存 & 应用',
      renameTitle: '重命名文件',
      lblOldName: '原文件名',
      lblNewName: '新文件名',
      btnCancel: '取消',
      btnConfirm: '确认修改',
      mkdirTitle: '新建文件夹',
      lblFolderName: '文件夹名称',
      btnCreate: '创建',
      newTaskTitle: '新建下载任务',
      lblDownloadUrls: '下载链接 (每行一条 HTTP / HTTPS / 磁力链接 Magnet / FTP)',
      lblTorrentUpload: '或上传 .torrent / .metalink 文件',
      dropzoneHint: '点击选择 或 拖拽种子文件至此',
      lblCustomDir: '自定义保存路径 (可选, 留空使用全局默认目录)',
      btnStartDownload: '开始下载',
      taskDetailTitle: '任务详情',
      taskDone: '已完成',
      taskPaused: '已暂停',
      taskWaiting: '排队中',
      taskError: '失败',
      savedSuccess: '✓ 已保存并应用'
    },
    'en': {
      langLabel: '中文',
      loginTitle: 'Ariox Console Authentication',
      username: 'Username',
      password: 'Password',
      loginHint: 'Please enter your login username and password',
      btnLogin: 'Log In',
      loginVerifying: 'Verifying...',
      loginFailed: 'Login failed: Invalid username or password.',
      navTasks: 'Tasks',
      filterAll: 'All Tasks',
      filterActive: 'Downloading',
      filterWaiting: 'Waiting',
      filterStopped: 'Completed / Stopped',
      navFiles: 'Download Files',
      navSystem: 'System',
      navSettings: 'Global Settings',
      tabEngine: 'Engine',
      tabSpeed: 'Bandwidth',
      tabBT: 'BitTorrent',
      tabNetwork: 'Network',
      tabLogs: 'Engine Logs',
      newTask: 'New Task',
      filesTitle: 'Download Files',
      filesSubtitle: 'Browse and manage downloaded files and directories',
      btnUp: 'Up',
      btnNewFolder: 'New Folder',
      btnRefresh: 'Refresh',
      colName: 'Name',
      colSize: 'Size',
      colTime: 'Modified',
      colActions: 'Actions',
      emptyTasksTitle: 'No Download Tasks',
      emptyTasksDesc: 'Click "New Task" above to add download URLs or upload torrent files.',
      emptyFilesTitle: 'Directory is Empty',
      emptyFilesDesc: 'Downloaded files will be stored in this directory.',
      secEngine: 'Engine Configuration',
      lblDir: 'Default Download Directory',
      hintDir: 'Target directory where files will be stored.',
      lblMaxConcurrent: 'Max Concurrent Downloads',
      hintMaxConcurrent: 'Max active download tasks limit (Default: 5)',
      lblMaxConn: 'Max Connections Per Server',
      hintMaxConn: 'Max connections for a single server (4-16 recommended)',
      lblSplit: 'Task File Split',
      hintSplit: 'Number of pieces per download task',
      lblDiskCache: 'Disk Cache Buffer',
      hintDiskCache: 'Memory cache size, e.g. 16M or 32M',
      lblFileAlloc: 'File Allocation Method',
      lblMaxTries: 'Max Retries',
      hintMaxTries: 'Number of retries upon connection failure (0 for infinite)',
      secSpeed: 'Global Bandwidth & Speed Limits',
      lblMaxDlSpeed: 'Max Overall Download Limit',
      hintMaxDlSpeed: 'Bytes/sec (0 for unlimited)',
      lblMaxUlSpeed: 'Max Overall Upload Limit',
      hintMaxUlSpeed: 'Bytes/sec (0 for unlimited)',
      secBT: 'BitTorrent & Seeding Settings',
      lblDht: 'DHT Distributed Network',
      lblPex: 'Peer Exchange (PEX)',
      lblLpd: 'Local Peer Discovery (LPD)',
      lblBtPort: 'BT Listen Port Range',
      hintBtPort: 'TCP port range, e.g. 6881-6999',
      lblBtMaxPeers: 'Max Peers Per Torrent',
      lblBtCrypto: 'Require Encryption',
      lblSeedRatio: 'Auto Seeding Ratio',
      hintSeedRatio: 'Stop seeding after reaching this ratio (e.g. 1.0)',
      lblSeedTime: 'Seeding Time Limit (Minutes)',
      hintSeedTime: 'Leave empty for unlimited',
      lblTracker: 'Custom BT Trackers (One URL per line)',
      secNetwork: 'Network & Proxy Settings',
      lblProxy: 'Global HTTP/SOCKS5 Proxy',
      lblTimeout: 'Connection Timeout (Seconds)',
      lblIpv6: 'Disable IPv6',
      secLogs: 'Ariox Engine Logs',
      chkInvert: 'Invert Search',
      chkAutoScroll: 'Auto Scroll',
      chkAutoRefresh: 'Auto Refresh (1.5s)',
      lblRows: 'Lines:',
      btnCopy: 'Copy',
      btnClear: 'Clear',
      btnBottom: 'Bottom',
      btnTop: 'Top',
      btnReset: 'Reset',
      btnSave: 'Save & Apply',
      renameTitle: 'Rename File',
      lblOldName: 'Original Name',
      lblNewName: 'New Name',
      btnCancel: 'Cancel',
      btnConfirm: 'Save Changes',
      mkdirTitle: 'Create Folder',
      lblFolderName: 'Folder Name',
      btnCreate: 'Create',
      newTaskTitle: 'New Download Task',
      lblDownloadUrls: 'Download URLs (HTTP / HTTPS / Magnet / FTP)',
      lblTorrentUpload: 'Or upload .torrent / .metalink files',
      dropzoneHint: 'Click to select or drag and drop torrent files here',
      lblCustomDir: 'Custom Path (Optional, leave blank for default)',
      btnStartDownload: 'Start Download',
      taskDetailTitle: 'Task Details',
      taskDone: 'Completed',
      taskPaused: 'Paused',
      taskWaiting: 'Waiting',
      taskError: 'Error',
      savedSuccess: '✓ Saved & Applied'
    }
  };

  // Determine initial language (OpenWrt LuCI Priority & Sync)
  var urlParams = new URLSearchParams(window.location.search);
  var urlLang = urlParams.get('lang');
  var storedLang = localStorage.getItem('ariox_lang');
  var browserLang = (navigator.language || '').toLowerCase().indexOf('zh') !== -1 ? 'zh-CN' : 'en';

  var currentLang = 'zh-CN';
  if (urlLang) {
    currentLang = (urlLang.indexOf('zh') !== -1) ? 'zh-CN' : 'en';
    localStorage.setItem('ariox_lang', currentLang);
  } else if (storedLang) {
    currentLang = storedLang;
  } else {
    currentLang = browserLang;
  }

  var TAB_TITLES = {
    'zh-CN': {
      'engine': '全局设置 - 基础引擎',
      'speed': '全局设置 - 速度限制',
      'bittorrent': '全局设置 - BitTorrent',
      'network': '全局设置 - 网络设置',
      'logs': '全局设置 - 运行日志'
    },
    'en': {
      'engine': 'Global Settings - Engine',
      'speed': 'Global Settings - Bandwidth Limits',
      'bittorrent': 'Global Settings - BitTorrent',
      'network': 'Global Settings - Network',
      'logs': 'Global Settings - Logs'
    }
  };

  // --- Configuration Mapping ---
  var SETTINGS_MAP = {
    'dir': 'set-dir',
    'max-concurrent-downloads': 'set-max-concurrent',
    'max-connection-per-server': 'set-max-conn',
    'split': 'set-split',
    'disk-cache': 'set-disk-cache',
    'file-allocation': 'set-file-alloc',
    'max-tries': 'set-max-tries',
    'max-overall-download-limit': 'set-max-dl-speed',
    'max-overall-upload-limit': 'set-max-ul-speed',
    'enable-dht': 'set-enable-dht',
    'enable-peer-exchange': 'set-enable-pex',
    'bt-enable-lpd': 'set-bt-enable-lpd',
    'listen-port': 'set-listen-port',
    'bt-max-peers': 'set-bt-max-peers',
    'bt-require-crypto': 'set-bt-force-encryption',
    'seed-ratio': 'set-seed-ratio',
    'seed-time': 'set-seed-time',
    'bt-tracker': 'set-bt-tracker',
    'user-agent': 'set-user-agent',
    'all-proxy': 'set-all-proxy',
    'connect-timeout': 'set-connect-timeout',
    'disable-ipv6': 'set-disable-ipv6'
  };

  // --- State ---
  var state = {
    token: localStorage.getItem('ariox_token') || '',
    filter: 'all',
    search: '',
    tasks: [],
    previousTaskStatus: {},
    cachedOptions: {},
    selectedFiles: [],
    pollTimer: null,
    currentView: 'tasks',
    activeTab: 'engine',
    rawLogLines: [],
    currentFilePath: '/tmp/aria2/download',
    baseDownloadDir: '/tmp/aria2/download',
    fileList: [],
    pendingRenamePath: ''
  };

  // Check URL params for token (LuCI SSO Auto-Login)
  var urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('token')) {
    state.token = urlParams.get('token');
    localStorage.setItem('ariox_token', state.token);
    var cleanUrl = window.location.pathname + (window.location.hash || '');
    window.history.replaceState({}, document.title, cleanUrl);
  }

  // --- Standardized English [ARIOX-WEB] Log Sync Helper ---
  function writeBackendLog(msg) {
    var query = 'action=write&msg=' + encodeURIComponent(msg);
    fetch('/cgi-bin/ariox-log?' + query).catch(function () {});
  }

  // --- DOM Elements ---
  var el = {
    btnMobileMenu: document.getElementById('btn-mobile-menu'),
    sidebarBackdrop: document.getElementById('sidebar-backdrop'),
    appSidebar: document.getElementById('app-sidebar'),
    btnLangToggle: document.getElementById('btn-lang-toggle'),
    langLabel: document.getElementById('lang-label'),
    loginScreen: document.getElementById('login-screen'),
    loginUser: document.getElementById('login-user'),
    loginToken: document.getElementById('login-token'),
    btnLogin: document.getElementById('btn-login'),
    btnTogglePwd: document.getElementById('btn-toggle-pwd'),
    loginError: document.getElementById('login-error'),
    appContainer: document.getElementById('app-container'),
    headerStats: document.getElementById('header-stats'),
    headerActions: document.getElementById('header-actions'),
    globalDownSpeed: document.getElementById('global-down-speed'),
    globalUpSpeed: document.getElementById('global-up-speed'),
    btnNewTask: document.getElementById('btn-new-task'),
    btnResumeAll: document.getElementById('btn-resume-all'),
    btnPauseAll: document.getElementById('btn-pause-all'),
    btnPurge: document.getElementById('btn-purge'),
    navLogout: document.getElementById('nav-logout'),
    brandLink: document.getElementById('brand-link'),
    searchInput: document.getElementById('search-input'),
    taskFilterHint: document.getElementById('task-filter-hint'),
    taskList: document.getElementById('task-list'),
    emptyState: document.getElementById('empty-state'),
    badgeAll: document.getElementById('badge-all'),
    badgeActive: document.getElementById('badge-active'),
    badgeWaiting: document.getElementById('badge-waiting'),
    badgeStopped: document.getElementById('badge-stopped'),
    badgeFiles: document.getElementById('badge-files'),
    navFiles: document.getElementById('nav-files'),
    modalNewTask: document.getElementById('modal-new-task'),
    taskUrls: document.getElementById('task-urls'),
    torrentDropzone: document.getElementById('torrent-dropzone'),
    torrentFileInput: document.getElementById('torrent-file-input'),
    taskDir: document.getElementById('task-dir'),
    btnSubmitTask: document.getElementById('btn-submit-task'),
    modalDetail: document.getElementById('modal-detail'),
    detailContent: document.getElementById('detail-content'),
    viewTasks: document.getElementById('view-tasks'),
    viewFiles: document.getElementById('view-files'),
    viewSettings: document.getElementById('view-settings'),
    fileCurrentPathText: document.getElementById('file-current-path-text'),
    fileTableBody: document.getElementById('file-table-body'),
    fileEmptyState: document.getElementById('file-empty-state'),
    btnFileUp: document.getElementById('btn-file-up'),
    btnFileMkdir: document.getElementById('btn-file-mkdir'),
    btnFileRefresh: document.getElementById('btn-file-refresh'),
    modalFileRename: document.getElementById('modal-file-rename'),
    renameOldName: document.getElementById('rename-old-name'),
    renameNewName: document.getElementById('rename-new-name'),
    btnSubmitRename: document.getElementById('btn-submit-rename'),
    modalFileMkdir: document.getElementById('modal-file-mkdir'),
    mkdirName: document.getElementById('mkdir-name'),
    btnSubmitMkdir: document.getElementById('btn-submit-mkdir'),
    settingsTabTitle: document.getElementById('settings-tab-title'),
    settingsPageSubtitle: document.getElementById('settings-page-subtitle'),
    settingsDropdown: document.getElementById('settings-dropdown'),
    toggleSettings: document.getElementById('toggle-settings'),
    btnSaveSettings: document.getElementById('btn-save-settings'),
    btnResetSettings: document.getElementById('btn-reset-settings'),
    saveStatus: document.getElementById('save-status'),
    settingsActionBar: document.getElementById('settings-action-bar'),
    setVersion: document.getElementById('set-version'),
    syslogView: document.getElementById('syslog-view'),
    logTextFilter: document.getElementById('log-text-filter'),
    logTextInvert: document.getElementById('log-text-invert'),
    logMaxRows: document.getElementById('log-max-rows'),
    logAutoScroll: document.getElementById('log-auto-scroll'),
    logAutoRefresh: document.getElementById('log-auto-refresh'),
    btnRefreshLogs: document.getElementById('btn-refresh-logs'),
    btnClearSyslog: document.getElementById('btn-clear-syslog'),
    btnScrollBottom: document.getElementById('btn-scroll-bottom'),
    btnScrollTop: document.getElementById('btn-scroll-top'),
    btnCopySyslog: document.getElementById('btn-copy-syslog'),
    logStatusHint: document.getElementById('log-status-hint')
  };

  // --- i18n Application ---
  var TAB_SUBTITLES = {
    'zh-CN': {
      'engine': '修改参数后点击下方「保存 & 应用」即可生效',
      'speed': '修改参数后点击下方「保存 & 应用」即可生效',
      'bittorrent': '修改参数后点击下方「保存 & 应用」即可生效',
      'network': '修改参数后点击下方「保存 & 应用」即可生效',
      'logs': '实时记录 Ariox Web 控制台与 Aria2 下载引擎专用日志'
    },
    'en': {
      'engine': 'Modify parameters and click "Save & Apply" below to apply changes',
      'speed': 'Modify parameters and click "Save & Apply" below to apply changes',
      'bittorrent': 'Modify parameters and click "Save & Apply" below to apply changes',
      'network': 'Modify parameters and click "Save & Apply" below to apply changes',
      'logs': 'Real-time logs for Ariox Web Console and Aria2 download engine'
    }
  };

  var FILTER_HINTS = {
    'zh-CN': {
      'all': '显示全部任务',
      'active': '仅显示正在下载的任务',
      'waiting': '仅显示排队等待中的任务',
      'stopped': '仅显示已完成及已停止的任务'
    },
    'en': {
      'all': 'Showing all download tasks',
      'active': 'Showing active downloading tasks only',
      'waiting': 'Showing waiting/queued tasks only',
      'stopped': 'Showing completed and stopped tasks only'
    }
  };

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('ariox_lang', lang);
    var dict = I18N[lang] || I18N['en'];

    // Update all text nodes with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });

    if (el.langLabel) el.langLabel.textContent = dict.langLabel;

    // Placeholders
    if (el.searchInput) {
      el.searchInput.placeholder = (lang === 'zh-CN') ? '搜索任务名称或 GID...' : 'Search task name or GID...';
    }
    if (el.logTextFilter) {
      el.logTextFilter.placeholder = (lang === 'zh-CN') ? '搜索关键字 (例: NOTICE, ERROR)...' : 'Filter logs (e.g. NOTICE, ERROR)...';
    }

    // Select options localization
    var selectMap = {
      'set-file-alloc': {
        'none': (lang === 'zh-CN') ? 'none (不预分配, 节省空间与启动延迟)' : 'none (Do not pre-allocate)',
        'prealloc': (lang === 'zh-CN') ? 'prealloc (预先分配完整空间)' : 'prealloc (Pre-allocate full space)',
        'trunc': (lang === 'zh-CN') ? 'trunc (通过 ftruncate 预分配)' : 'trunc (Truncate pre-allocation)',
        'falloc': (lang === 'zh-CN') ? 'falloc (快速预分配, 需要 ext4/xfs 文件系统支持)' : 'falloc (Fast allocation)'
      },
      'set-enable-dht': {
        'true': (lang === 'zh-CN') ? '启用 (推荐, 无 Tracker 时也能发现节点)' : 'Enabled (Recommended)',
        'false': (lang === 'zh-CN') ? '禁用' : 'Disabled'
      },
      'set-enable-pex': {
        'true': (lang === 'zh-CN') ? '启用 (推荐, 提高连接速度)' : 'Enabled (Recommended)',
        'false': (lang === 'zh-CN') ? '禁用' : 'Disabled'
      },
      'set-bt-enable-lpd': {
        'true': (lang === 'zh-CN') ? '启用 (局域网发现)' : 'Enabled (Local peer discovery)',
        'false': (lang === 'zh-CN') ? '禁用' : 'Disabled'
      },
      'set-bt-force-encryption': {
        'false': (lang === 'zh-CN') ? '否 (兼容旧客户端)' : 'No (Compatible with older clients)',
        'true': (lang === 'zh-CN') ? '是 (防运营商协议检测)' : 'Yes (Enforce encrypted transport)'
      },
      'set-disable-ipv6': {
        'false': (lang === 'zh-CN') ? '否 (优先双栈)' : 'No (Dual stack enabled)',
        'true': (lang === 'zh-CN') ? '是 (仅使用 IPv4)' : 'Yes (IPv4 only)'
      }
    };

    Object.keys(selectMap).forEach(function (selId) {
      var selEl = document.getElementById(selId);
      if (selEl) {
        var optionsDict = selectMap[selId];
        Array.from(selEl.options).forEach(function (opt) {
          if (optionsDict[opt.value]) {
            opt.textContent = optionsDict[opt.value];
          }
        });
      }
    });

    // Update settings header subtitles
    var subDict = TAB_SUBTITLES[lang] || TAB_SUBTITLES['en'];
    if (el.settingsPageSubtitle && subDict[state.activeTab]) {
      el.settingsPageSubtitle.textContent = subDict[state.activeTab];
    }
    var titleDict = TAB_TITLES[lang] || TAB_TITLES['en'];
    if (el.settingsTabTitle && titleDict[state.activeTab]) {
      el.settingsTabTitle.textContent = titleDict[state.activeTab];
    }

    // Filter hints
    var fHints = FILTER_HINTS[lang] || FILTER_HINTS['en'];
    if (el.taskFilterHint && fHints[state.filter]) {
      el.taskFilterHint.textContent = fHints[state.filter];
    }

    if (state.currentView === 'tasks') {
      renderTasks();
    } else if (state.currentView === 'files') {
      renderFileList();
    } else if (state.currentView === 'settings' && state.activeTab === 'logs') {
      renderSyslog(false);
    }
  }

  // Language Toggle Button
  if (el.btnLangToggle) {
    el.btnLangToggle.addEventListener('click', function () {
      var nextLang = (currentLang === 'zh-CN') ? 'en' : 'zh-CN';
      applyLanguage(nextLang);
    });
  }

  // --- RPC Client ---
  function rpc(method, params) {
    var p = [];
    if (state.token) {
      p.push('token:' + state.token);
    }
    if (params && params.length > 0) {
      p = p.concat(params);
    }

    return fetch('/jsonrpc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 'ariox_' + Date.now(),
        method: 'aria2.' + method,
        params: p
      })
    })
    .then(function (res) {
      return res.json().catch(function () {
        throw new Error('HTTP ' + res.status);
      }).then(function (data) {
        if (data && data.error) {
          throw new Error(data.error.message || 'Unauthorized');
        }
        return data ? data.result : null;
      });
    });
  }

  // --- Formatting Helpers ---
  function formatBytes(bytes, decimals) {
    if (!+bytes) return '0 B';
    var k = 1024;
    var dm = decimals < 0 ? 0 : (decimals || 1);
    var sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    var i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  function formatSpeed(bytesPerSec) {
    return formatBytes(bytesPerSec) + '/s';
  }

  function formatETA(totalLength, completedLength, speed) {
    if (!+speed || !+totalLength) return '--';
    var remaining = totalLength - completedLength;
    if (remaining <= 0) return '0s';
    var seconds = Math.floor(remaining / speed);
    var h = Math.floor(seconds / 3600);
    var m = Math.floor((seconds % 3600) / 60);
    var s = seconds % 60;
    if (h > 0) return h + 'h ' + m + 'm';
    if (m > 0) return m + 'm ' + s + 's';
    return s + 's';
  }

  function getTaskName(task) {
    if (task.bittorrent && task.bittorrent.info && task.bittorrent.info.name) {
      return task.bittorrent.info.name;
    }
    if (task.files && task.files.length > 0) {
      var path = task.files[0].path;
      if (path) {
        var parts = path.split('/');
        return parts[parts.length - 1];
      }
      if (task.files[0].uris && task.files[0].uris.length > 0) {
        var uri = task.files[0].uris[0].uri;
        var clean = uri.split('?')[0].split('#')[0];
        var parts2 = clean.split('/');
        return decodeURIComponent(parts2[parts2.length - 1] || uri);
      }
    }
    return task.gid;
  }

  // --- Navigation & Route Persistence ---
  function closeMobileMenu() {
    if (el.appSidebar) el.appSidebar.classList.remove('mobile-open');
    if (el.sidebarBackdrop) el.sidebarBackdrop.classList.remove('show');
  }

  if (el.btnMobileMenu) {
    el.btnMobileMenu.addEventListener('click', function () {
      if (el.appSidebar) el.appSidebar.classList.toggle('mobile-open');
      if (el.sidebarBackdrop) el.sidebarBackdrop.classList.toggle('show');
    });
  }

  if (el.sidebarBackdrop) {
    el.sidebarBackdrop.addEventListener('click', closeMobileMenu);
  }

  function updateRouteHash(view, target) {
    var route = '';
    if (view === 'tasks') {
      route = '#tasks/' + (target || 'all');
    } else if (view === 'files') {
      route = '#files';
    } else if (view === 'settings') {
      route = '#settings/' + (target || 'engine');
    }
    if (window.location.hash !== route) {
      window.location.hash = route;
    }
    localStorage.setItem('ariox_route', route);
  }

  function showTasksView(filter, skipHash) {
    state.currentView = 'tasks';
    if (filter) state.filter = filter;

    if (!skipHash) {
      updateRouteHash('tasks', state.filter);
    }

    closeMobileMenu();

    el.viewTasks.style.display = 'flex';
    if (el.viewFiles) el.viewFiles.style.display = 'none';
    el.viewSettings.style.display = 'none';

    document.querySelectorAll('.sidebar .nav-link').forEach(function (l) {
      if (l.getAttribute('data-nav') === 'tasks' && l.getAttribute('data-filter') === state.filter) {
        l.classList.add('active');
      } else {
        l.classList.remove('active');
      }
    });

    document.querySelectorAll('.nav-sub-link').forEach(function (sl) {
      sl.classList.remove('active');
    });

    renderTasks();
  }

  function showFilesView(path, skipHash) {
    state.currentView = 'files';

    if (!skipHash) {
      updateRouteHash('files');
    }

    closeMobileMenu();

    el.viewTasks.style.display = 'none';
    if (el.viewFiles) el.viewFiles.style.display = 'flex';
    el.viewSettings.style.display = 'none';

    document.querySelectorAll('.sidebar .nav-link').forEach(function (l) {
      if (l.getAttribute('data-nav') === 'files') {
        l.classList.add('active');
      } else {
        l.classList.remove('active');
      }
    });

    document.querySelectorAll('.nav-sub-link').forEach(function (sl) {
      sl.classList.remove('active');
    });

    fetchFileList(path || state.currentFilePath);
  }

  function showSettingsView(tab, skipHash) {
    state.currentView = 'settings';
    state.activeTab = tab || 'engine';

    if (!skipHash) {
      updateRouteHash('settings', state.activeTab);
    }

    closeMobileMenu();

    el.viewTasks.style.display = 'none';
    if (el.viewFiles) el.viewFiles.style.display = 'none';
    el.viewSettings.style.display = 'flex';

    document.querySelectorAll('.sidebar .nav-link').forEach(function (l) {
      l.classList.remove('active');
    });

    el.settingsDropdown.classList.add('open');

    document.querySelectorAll('.nav-sub-link').forEach(function (sl) {
      if (sl.getAttribute('data-tab') === state.activeTab) {
        sl.classList.add('active');
      } else {
        sl.classList.remove('active');
      }
    });

    var titles = TAB_TITLES[currentLang] || TAB_TITLES['en'];
    if (el.settingsTabTitle && titles[state.activeTab]) {
      el.settingsTabTitle.textContent = titles[state.activeTab];
    }
    var subtitles = TAB_SUBTITLES[currentLang] || TAB_SUBTITLES['en'];
    if (el.settingsPageSubtitle && subtitles[state.activeTab]) {
      el.settingsPageSubtitle.textContent = subtitles[state.activeTab];
    }

    ['engine', 'speed', 'bittorrent', 'network', 'logs'].forEach(function (t) {
      var sec = document.getElementById('sec-' + t);
      if (sec) {
        sec.style.display = (t === state.activeTab) ? 'block' : 'none';
      }
    });

    if (state.activeTab === 'logs') {
      if (el.settingsActionBar) el.settingsActionBar.style.display = 'none';
      fetchSyslog(false);
    } else {
      if (el.settingsActionBar) el.settingsActionBar.style.display = 'flex';
      loadGlobalSettings();
    }
  }

  function restoreCurrentRoute() {
    var raw = window.location.hash || localStorage.getItem('ariox_route') || '#tasks/all';
    var clean = raw.replace(/^#\/?/, '');
    var parts = clean.split('/');
    var view = parts[0] || 'tasks';
    var target = parts[1] || '';

    if (view === 'settings') {
      var validTabs = ['engine', 'speed', 'bittorrent', 'network', 'logs'];
      var tab = validTabs.indexOf(target) !== -1 ? target : 'engine';
      showSettingsView(tab, true);
    } else if (view === 'files') {
      showFilesView(null, true);
    } else {
      var validFilters = ['all', 'active', 'waiting', 'stopped'];
      var filter = validFilters.indexOf(target) !== -1 ? target : 'all';
      showTasksView(filter, true);
    }
  }

  window.addEventListener('hashchange', function () {
    restoreCurrentRoute();
  });

  // --- File Manager Controller ---
  function getFileIconSvg(item) {
    if (item.is_dir) {
      return '<div class="file-type-icon dir"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></div>';
    }
    var ext = (item.ext || '').toLowerCase();
    var videoExts = ['mp4', 'mkv', 'avi', 'mov', 'wmv', 'flv', 'rmvb', 'iso'];
    var archiveExts = ['zip', 'rar', '7z', 'tar', 'gz', 'bz2', 'xz'];

    if (videoExts.indexOf(ext) !== -1) {
      return '<div class="file-type-icon video"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg></div>';
    }
    if (archiveExts.indexOf(ext) !== -1) {
      return '<div class="file-type-icon archive"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg></div>';
    }
    return '<div class="file-type-icon file"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>';
  }

  function fetchFileList(path) {
    var query = 'action=list&path=' + encodeURIComponent(path || '');
    fetch('/cgi-bin/ariox-file?' + query)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (data && data.success) {
          state.currentFilePath = data.current_path || path || '/tmp/aria2/download';
          state.baseDownloadDir = data.base_dir || '/tmp/aria2/download';
          state.fileList = data.files || [];
          if (el.fileCurrentPathText) {
            el.fileCurrentPathText.textContent = state.currentFilePath;
          }
          if (el.badgeFiles) {
            el.badgeFiles.textContent = state.fileList.length;
          }
          renderFileList();
        }
      })
      .catch(function (err) {
        console.warn('File fetch error:', err);
      });
  }

  function renderFileList() {
    if (!el.fileTableBody) return;
    var dict = I18N[currentLang] || I18N['zh-CN'];
    var files = state.fileList || [];

    files.sort(function (a, b) {
      if (a.is_dir && !b.is_dir) return -1;
      if (!a.is_dir && b.is_dir) return 1;
      return a.name.localeCompare(b.name);
    });

    if (files.length === 0) {
      el.fileTableBody.innerHTML = '';
      if (el.fileEmptyState) el.fileEmptyState.style.display = 'flex';
      return;
    }

    if (el.fileEmptyState) el.fileEmptyState.style.display = 'none';

    var html = files.map(function (item) {
      var icon = getFileIconSvg(item);
      var sizeText = item.is_dir ? '<span style="color:var(--text-muted)">Folder</span>' : formatBytes(item.size);
      var timeText = item.mtime || '-';
      var encodedPath = encodeURIComponent(item.path);
      var encodedName = encodeURIComponent(item.name);

      var nameClick = item.is_dir
        ? 'onclick="window.arioxFile.cd(\'' + encodedPath + '\')"'
        : '';

      return '<tr>' +
        '<td>' +
          '<div class="file-row-name" ' + nameClick + ' title="' + item.name + '">' +
            icon +
            '<span>' + item.name + '</span>' +
          '</div>' +
        '</td>' +
        '<td style="font-family:var(--font-mono);font-size:12px">' + sizeText + '</td>' +
        '<td style="color:var(--text-muted);font-family:var(--font-mono);font-size:12px">' + timeText + '</td>' +
        '<td style="text-align:right">' +
          '<div class="file-item-actions">' +
            '<button type="button" class="ibtn" onclick="window.arioxFile.openRename(\'' + encodedPath + '\', \'' + encodedName + '\')" title="Rename">' +
              '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>' +
            '</button>' +
            '<button type="button" class="ibtn danger" onclick="window.arioxFile.delete(\'' + encodedPath + '\', \'' + encodedName + '\')" title="Delete">' +
              '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>' +
            '</button>' +
          '</div>' +
        '</td>' +
      '</tr>';
    }).join('');

    el.fileTableBody.innerHTML = html;
  }

  // --- File Manager Global Actions ---
  window.arioxFile = {
    cd: function (encodedPath) {
      var path = decodeURIComponent(encodedPath);
      fetchFileList(path);
    },
    openRename: function (encodedPath, encodedName) {
      var path = decodeURIComponent(encodedPath);
      var name = decodeURIComponent(encodedName);
      state.pendingRenamePath = path;
      if (el.renameOldName) el.renameOldName.value = name;
      if (el.renameNewName) {
        el.renameNewName.value = name;
        setTimeout(function () { el.renameNewName.focus(); }, 100);
      }
      if (el.modalFileRename) el.modalFileRename.classList.add('show');
    },
    delete: function (encodedPath, encodedName) {
      var path = decodeURIComponent(encodedPath);
      var name = decodeURIComponent(encodedName);
      if (confirm('Delete file/folder: "' + name + '"?')) {
        var query = 'action=delete&path=' + encodeURIComponent(path);
        fetch('/cgi-bin/ariox-file?' + query)
          .then(function (res) { return res.json(); })
          .then(function (data) {
            if (data && data.success) {
              fetchFileList(state.currentFilePath);
            } else {
              alert('Delete failed: ' + ((data && data.error) || 'Unknown error'));
            }
          })
          .catch(function (e) { alert('Delete failed: ' + e.message); });
      }
    }
  };

  // Submit Rename
  if (el.btnSubmitRename) {
    el.btnSubmitRename.addEventListener('click', function () {
      var newName = (el.renameNewName && el.renameNewName.value.trim()) || '';
      if (!newName) return;
      var query = 'action=rename&path=' + encodeURIComponent(state.pendingRenamePath) + '&new_name=' + encodeURIComponent(newName);
      fetch('/cgi-bin/ariox-file?' + query)
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data && data.success) {
            if (el.modalFileRename) el.modalFileRename.classList.remove('show');
            fetchFileList(state.currentFilePath);
          } else {
            alert('Rename failed: ' + ((data && data.error) || 'Error'));
          }
        })
        .catch(function (e) { alert('Rename failed: ' + e.message); });
    });
  }

  // Submit Mkdir
  if (el.btnSubmitMkdir) {
    el.btnSubmitMkdir.addEventListener('click', function () {
      var folder = (el.mkdirName && el.mkdirName.value.trim()) || '';
      if (!folder) return;
      var query = 'action=mkdir&path=' + encodeURIComponent(state.currentFilePath) + '&name=' + encodeURIComponent(folder);
      fetch('/cgi-bin/ariox-file?' + query)
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data && data.success) {
            if (el.modalFileMkdir) el.modalFileMkdir.classList.remove('show');
            if (el.mkdirName) el.mkdirName.value = '';
            fetchFileList(state.currentFilePath);
          } else {
            alert('Failed to create directory: ' + ((data && data.error) || 'Error'));
          }
        })
        .catch(function (e) { alert('Failed: ' + e.message); });
    });
  }

  if (el.btnFileUp) {
    el.btnFileUp.addEventListener('click', function () {
      var curr = state.currentFilePath.replace(/\/+$/, '');
      var parts = curr.split('/');
      if (parts.length > 2) {
        parts.pop();
        var parentPath = parts.join('/') || '/';
        fetchFileList(parentPath);
      } else {
        fetchFileList(state.baseDownloadDir);
      }
    });
  }

  if (el.btnFileMkdir) {
    el.btnFileMkdir.addEventListener('click', function () {
      if (el.mkdirName) el.mkdirName.value = '';
      if (el.modalFileMkdir) el.modalFileMkdir.classList.add('show');
      setTimeout(function () { if (el.mkdirName) el.mkdirName.focus(); }, 100);
    });
  }

  if (el.btnFileRefresh) {
    el.btnFileRefresh.addEventListener('click', function () {
      fetchFileList(state.currentFilePath);
    });
  }

  // --- Fetch and Render Dedicated Ariox Log ---
  function fetchSyslog(isAuto) {
    var maxRows = (el.logMaxRows && parseInt(el.logMaxRows.value, 10)) || 500;
    fetch('/cgi-bin/ariox-log?action=read&lines=' + maxRows)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (data && data.lines) {
          state.rawLogLines = data.lines;
          renderSyslog(isAuto);
        }
      })
      .catch(function (err) {
        if (!isAuto && el.syslogView) el.syslogView.value = 'Failed to read logs: ' + err.message;
      });
  }

  function renderSyslog(isAuto) {
    if (!el.syslogView) return;

    var textFilter = el.logTextFilter.value.trim().toLowerCase();
    var textInvert = el.logTextInvert.checked;
    var maxRows = parseInt(el.logMaxRows.value, 10) || 500;

    var lines = state.rawLogLines || [];

    var filtered = lines.filter(function (line) {
      var l = line.toLowerCase();
      if (textFilter) {
        var hasText = l.indexOf(textFilter) !== -1;
        if (textInvert ? hasText : !hasText) return false;
      }
      return true;
    });

    if (filtered.length > maxRows) {
      filtered = filtered.slice(filtered.length - maxRows);
    }

    el.syslogView.value = filtered.length > 0 ? filtered.join('\n') : 'No log entries recorded.';
    if (el.logStatusHint) {
      el.logStatusHint.textContent = filtered.length + ' entries · Log file: /var/log/aria2.log';
    }

    // Auto scroll to bottom
    if (el.logAutoScroll && el.logAutoScroll.checked) {
      setTimeout(function () {
        if (el.syslogView) {
          el.syslogView.scrollTop = el.syslogView.scrollHeight;
        }
      }, 10);
    }
  }

  // --- Auth Check ---
  function checkAuth(customToken, isUserAction) {
    if (customToken !== undefined) {
      state.token = customToken;
    }

    var username = (el.loginUser && el.loginUser.value.trim()) || 'admin';
    var dict = I18N[currentLang] || I18N['zh-CN'];

    return rpc('getVersion')
      .then(function (res) {
        if (el.loginError) el.loginError.style.display = 'none';
        el.loginScreen.style.display = 'none';
        el.appContainer.style.display = 'grid';
        el.headerStats.style.display = 'flex';
        el.headerActions.style.display = 'flex';
        if (el.setVersion && res.version) {
          el.setVersion.textContent = 'aria2 v' + res.version;
        }

        if (isUserAction) {
          writeBackendLog('[AUTH-SUCCESS] User \'' + username + '\' logged in successfully (aria2 v' + (res.version || '1.37.0') + ')');
        }

        restoreCurrentRoute();
        startPolling();
      })
      .catch(function (err) {
        stopPolling();
        el.appContainer.style.display = 'none';
        el.headerStats.style.display = 'none';
        el.headerActions.style.display = 'none';
        el.loginScreen.style.display = 'flex';

        if (isUserAction) {
          writeBackendLog('[AUTH-FAILED] User \'' + username + '\' login rejected (Invalid password)');
          if (el.loginError) {
            el.loginError.textContent = dict.loginFailed;
            el.loginError.style.display = 'block';
          }
        }
      });
  }

  // --- Polling & Data Refresh ---
  function startPolling() {
    if (state.pollTimer) clearInterval(state.pollTimer);
    fetchData();
    state.pollTimer = setInterval(fetchData, 1500);
  }

  function stopPolling() {
    if (state.pollTimer) {
      clearInterval(state.pollTimer);
      state.pollTimer = null;
    }
  }

  function fetchData() {
    Promise.all([
      rpc('getGlobalStat'),
      rpc('tellActive'),
      rpc('tellWaiting', [0, 100]),
      rpc('tellStopped', [0, 100])
    ])
    .then(function (results) {
      var stats = results[0];
      var active = results[1] || [];
      var waiting = results[2] || [];
      var stopped = results[3] || [];

      // Update global speeds
      el.globalDownSpeed.textContent = formatSpeed(stats.downloadSpeed);
      el.globalUpSpeed.textContent = formatSpeed(stats.uploadSpeed);

      // Update counts
      el.badgeAll.textContent = active.length + waiting.length + stopped.length;
      el.badgeActive.textContent = active.length;
      el.badgeWaiting.textContent = waiting.length;
      el.badgeStopped.textContent = stopped.length;

      // Track task events in English [ARIOX-WEB]
      var currentGids = {};
      var allCurrent = active.concat(waiting).concat(stopped);

      allCurrent.forEach(function (t) {
        currentGids[t.gid] = true;
        var prev = state.previousTaskStatus[t.gid];
        var name = getTaskName(t);

        if (!prev) {
          state.previousTaskStatus[t.gid] = t.status;
        } else if (prev !== t.status) {
          state.previousTaskStatus[t.gid] = t.status;

          if (t.status === 'complete') {
            writeBackendLog('[TASK-COMPLETE] Task \'' + name + '\' completed (Size: ' + formatBytes(t.totalLength) + ')');
          } else if (t.status === 'error') {
            var errMsg = t.errorMessage || 'Unknown error';
            writeBackendLog('[TASK-ERROR] Task \'' + name + '\' failed: ' + errMsg);
          } else if (t.status === 'active' && prev === 'waiting') {
            writeBackendLog('[TASK-START] Task \'' + name + '\' started transfer');
          }
        }
      });

      // Merge tasks
      active.forEach(function (t) { t._status = 'active'; });
      waiting.forEach(function (t) { t._status = 'waiting'; });
      stopped.forEach(function (t) { t._status = 'stopped'; });

      state.tasks = allCurrent;
      if (state.currentView === 'tasks') {
        renderTasks();
      }

      // Auto-refresh log if user is on the logs tab
      if (state.currentView === 'settings' && state.activeTab === 'logs') {
        if (el.logAutoRefresh && el.logAutoRefresh.checked) {
          fetchSyslog(true);
        }
      }
    })
    .catch(function (err) {
      console.warn('Polling error:', err);
    });
  }

  // --- Render Task List ---
  function renderTasks() {
    var dict = I18N[currentLang] || I18N['zh-CN'];
    var filtered = state.tasks.filter(function (t) {
      if (state.filter === 'active' && t._status !== 'active') return false;
      if (state.filter === 'waiting' && t._status !== 'waiting') return false;
      if (state.filter === 'stopped' && t._status !== 'stopped') return false;
      if (state.search) {
        var name = getTaskName(t).toLowerCase();
        if (name.indexOf(state.search.toLowerCase()) === -1) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      el.taskList.innerHTML = '';
      el.emptyState.style.display = 'flex';
      return;
    }

    el.emptyState.style.display = 'none';

    var html = filtered.map(function (task) {
      var name = getTaskName(task);
      var total = +task.totalLength || 0;
      var completed = +task.completedLength || 0;
      var speed = +task.downloadSpeed || 0;
      var percent = total > 0 ? ((completed / total) * 100).toFixed(1) : 0;
      var isBT = !!task.bittorrent;
      var isPaused = task.status === 'paused';
      var isDone = task.status === 'complete';
      var isError = task.status === 'error';

      var statusText = '';
      var progressClass = '';
      if (isDone) {
        statusText = '<span style="color:#059669;font-weight:600">' + dict.taskDone + '</span>';
        progressClass = 'completed';
        percent = 100;
      } else if (isPaused) {
        statusText = '<span style="color:#64748b">' + dict.taskPaused + '</span>';
        progressClass = 'paused';
      } else if (isError) {
        statusText = '<span style="color:#ef4444">' + dict.taskError + ': ' + (task.errorMessage || '') + '</span>';
        progressClass = 'paused';
      } else if (task._status === 'active') {
        statusText = '<span class="speed-hl">' + formatSpeed(speed) + '</span> · ' + formatETA(total, completed, speed);
      } else {
        statusText = dict.taskWaiting;
      }

      // Actions
      var actionButtons = '';
      if (task._status === 'active') {
        actionButtons += '<button class="ibtn" onclick="window.ariox.pause(\'' + task.gid + '\')" title="Pause"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg></button>';
      } else if (task._status === 'waiting' || isPaused) {
        actionButtons += '<button class="ibtn" onclick="window.ariox.unpause(\'' + task.gid + '\')" title="Resume"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21"/></svg></button>';
      }
      actionButtons += '<button class="ibtn" onclick="window.ariox.showDetail(\'' + task.gid + '\')" title="Detail"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></button>';
      actionButtons += '<button class="ibtn danger" onclick="window.ariox.remove(\'' + task.gid + '\', \'' + task._status + '\')" title="Delete"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>';

      return '<div class="task-item" data-gid="' + task.gid + '">' +
        '<div class="task-row-top">' +
          '<div class="task-identity">' +
            '<div class="task-icon-box">' +
              (isBT ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>' : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>') +
            '</div>' +
            '<div class="task-title" title="' + name + '">' + name + '</div>' +
          '</div>' +
          '<div class="task-item-actions">' + actionButtons + '</div>' +
        '</div>' +
        '<div class="task-bar-track">' +
          '<div class="task-bar-fill ' + progressClass + '" style="width: ' + percent + '%"></div>' +
        '</div>' +
        '<div class="task-row-bottom">' +
          '<div>' + formatBytes(completed) + ' / ' + formatBytes(total) + ' (' + percent + '%)</div>' +
          '<div>' + statusText + '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    el.taskList.innerHTML = html;
  }

  // --- Task Actions ---
  window.ariox = {
    pause: function (gid) {
      rpc('pause', [gid]).then(function () {
        writeBackendLog('[TASK-PAUSE] Paused task GID: ' + gid);
        fetchData();
      }).catch(function (e) { alert(e.message); });
    },
    unpause: function (gid) {
      rpc('unpause', [gid]).then(function () {
        writeBackendLog('[TASK-RESUME] Resumed task GID: ' + gid);
        fetchData();
      }).catch(function (e) { alert(e.message); });
    },
    remove: function (gid, status) {
      var method = (status === 'stopped') ? 'removeDownloadResult' : 'remove';
      rpc(method, [gid]).then(function () {
        writeBackendLog('[TASK-REMOVE] Removed task GID: ' + gid);
        fetchData();
      }).catch(function (e) { alert(e.message); });
    },
    showDetail: function (gid) {
      rpc('tellStatus', [gid])
        .then(function (task) {
          var name = getTaskName(task);
          var html = '<h3 style="font-size:14px;word-break:break-all;margin-bottom:12px;color:var(--text-main)">' + name + '</h3>';
          
          html += '<table class="detail-table">' +
            '<tr><th>GID</th><td><code>' + task.gid + '</code></td></tr>' +
            '<tr><th>Status</th><td>' + task.status + '</td></tr>' +
            '<tr><th>Total Size</th><td>' + formatBytes(task.totalLength) + '</td></tr>' +
            '<tr><th>Completed</th><td>' + formatBytes(task.completedLength) + '</td></tr>' +
            '<tr><th>Download Speed</th><td>' + formatSpeed(task.downloadSpeed) + '</td></tr>' +
            '<tr><th>Upload Speed</th><td>' + formatSpeed(task.uploadSpeed) + '</td></tr>' +
            '<tr><th>Pieces / Conns</th><td>' + (task.numPieces || '-') + ' / ' + (task.connections || '-') + '</td></tr>' +
            '<tr><th>Save Directory</th><td><code>' + (task.dir || '-') + '</code></td></tr>' +
          '</table>';

          if (task.files && task.files.length > 0) {
            html += '<div class="detail-section"><h4>Files (' + task.files.length + ')</h4>';
            html += '<table class="detail-table"><thead><tr><th>#</th><th>Name</th><th>Size</th><th>Progress</th></tr></thead><tbody>';
            task.files.forEach(function (f, i) {
              var fName = f.path ? f.path.split('/').pop() : 'File ' + (i + 1);
              var fPerc = f.length > 0 ? ((f.completedLength / f.length) * 100).toFixed(0) : 0;
              html += '<tr><td>' + (i + 1) + '</td><td style="word-break:break-all">' + fName + '</td><td>' + formatBytes(f.length) + '</td><td><span class="mini-bar"><span class="mini-fill" style="width:' + fPerc + '%"></span></span> ' + fPerc + '%</td></tr>';
            });
            html += '</tbody></table></div>';
          }

          if (task.files && task.files[0] && task.files[0].uris && task.files[0].uris.length > 0) {
            html += '<div class="detail-section"><h4>Peers / URIs (' + task.files[0].uris.length + ')</h4><ul class="uri-list">';
            task.files[0].uris.forEach(function (u) {
              html += '<li><span class="uri-badge ' + (u.status === 'used' ? 'used' : 'waiting') + '">' + u.status + '</span> <code>' + u.uri + '</code></li>';
            });
            html += '</ul></div>';
          }

          el.detailContent.innerHTML = html;
          el.modalDetail.classList.add('show');
        })
        .catch(function (e) { alert(e.message); });
    }
  };

  // --- Global Settings Logic ---
  function loadGlobalSettings() {
    rpc('getGlobalOption')
      .then(function (opts) {
        state.cachedOptions = Object.assign({}, opts);
        Object.keys(SETTINGS_MAP).forEach(function (key) {
          var inputId = SETTINGS_MAP[key];
          var input = document.getElementById(inputId);
          if (input && opts[key] !== undefined) {
            input.value = opts[key];
          }
        });
      })
      .catch(function (e) {
        console.warn('Failed to load global options:', e);
      });
  }

  function saveGlobalSettings() {
    var newOpts = {};
    var changedList = [];

    Object.keys(SETTINGS_MAP).forEach(function (key) {
      var inputId = SETTINGS_MAP[key];
      var input = document.getElementById(inputId);
      if (input && input.value !== undefined) {
        var val = input.value.trim();
        newOpts[key] = val;

        if (state.cachedOptions[key] !== undefined && state.cachedOptions[key] !== val) {
          changedList.push(key + ' [' + (state.cachedOptions[key] || 'default') + ' -> ' + (val || 'none') + ']');
        }
      }
    });

    rpc('changeGlobalOption', [newOpts])
      .then(function () {
        var dict = I18N[currentLang] || I18N['zh-CN'];
        el.saveStatus.textContent = dict.savedSuccess;
        state.cachedOptions = Object.assign({}, newOpts);

        var changeMsg = changedList.length > 0 ? ('[CONFIG-UPDATE] Changed: ' + changedList.join('; ')) : '[CONFIG-UPDATE] Applied parameters';
        writeBackendLog(changeMsg);

        setTimeout(function () { el.saveStatus.textContent = ''; }, 3000);
      })
      .catch(function (e) {
        alert('Save failed: ' + e.message);
      });
  }

  // --- Event Listeners ---

  if (el.brandLink) {
    el.brandLink.addEventListener('click', function (e) {
      e.preventDefault();
      showTasksView('all');
    });
  }

  if (el.btnTogglePwd) {
    el.btnTogglePwd.addEventListener('click', function () {
      el.loginToken.type = (el.loginToken.type === 'password') ? 'text' : 'password';
    });
  }

  function handleLoginSubmit() {
    var password = el.loginToken.value.trim();
    var dict = I18N[currentLang] || I18N['zh-CN'];

    if (el.btnLogin) {
      el.btnLogin.disabled = true;
      el.btnLogin.innerHTML = '<span class="login-spinner"></span> <span>' + dict.loginVerifying + '</span>';
    }
    if (el.loginError) el.loginError.style.display = 'none';

    localStorage.setItem('ariox_token', password);
    checkAuth(password, true).finally(function () {
      if (el.btnLogin) {
        el.btnLogin.disabled = false;
        el.btnLogin.innerHTML = '<span>' + dict.btnLogin + '</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>';
      }
    });
  }

  if (el.btnLogin) {
    el.btnLogin.addEventListener('click', handleLoginSubmit);
  }
  if (el.loginToken) {
    el.loginToken.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') handleLoginSubmit();
    });
  }
  if (el.loginUser) {
    el.loginUser.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        if (el.loginToken) el.loginToken.focus();
      }
    });
  }

  // Logout
  if (el.navLogout) {
    el.navLogout.addEventListener('click', function () {
      writeBackendLog('[AUTH-LOGOUT] User logged out and locked console');
      localStorage.removeItem('ariox_token');
      localStorage.removeItem('ariox_route');
      state.token = '';
      stopPolling();
      el.appContainer.style.display = 'none';
      el.headerStats.style.display = 'none';
      el.headerActions.style.display = 'none';
      el.loginScreen.style.display = 'flex';
      if (el.loginUser) el.loginUser.value = '';
      el.loginToken.value = '';
      if (el.loginError) el.loginError.style.display = 'none';
    });
  }

  // Sidebar Links
  document.querySelectorAll('.sidebar .nav-link[data-nav="tasks"]').forEach(function (link) {
    link.addEventListener('click', function () {
      var filter = this.getAttribute('data-filter');
      showTasksView(filter);
    });
  });

  if (el.navFiles) {
    el.navFiles.addEventListener('click', function () {
      showFilesView();
    });
  }

  el.toggleSettings.addEventListener('click', function (e) {
    e.preventDefault();
    el.settingsDropdown.classList.toggle('open');
    if (state.currentView !== 'settings') {
      showSettingsView(state.activeTab || 'engine');
    }
  });

  document.querySelectorAll('.nav-sub-link[data-nav="settings"]').forEach(function (subLink) {
    subLink.addEventListener('click', function (e) {
      e.preventDefault();
      var tab = this.getAttribute('data-tab');
      showSettingsView(tab);
    });
  });

  el.btnSaveSettings.addEventListener('click', saveGlobalSettings);
  el.btnResetSettings.addEventListener('click', loadGlobalSettings);

  if (el.logTextInvert) el.logTextInvert.addEventListener('change', function () { renderSyslog(false); });
  if (el.logTextFilter) el.logTextFilter.addEventListener('input', function () { renderSyslog(false); });
  if (el.logMaxRows) el.logMaxRows.addEventListener('change', function () { fetchSyslog(false); });
  if (el.btnRefreshLogs) el.btnRefreshLogs.addEventListener('click', function () { fetchSyslog(false); });

  if (el.btnClearSyslog) {
    el.btnClearSyslog.addEventListener('click', function () {
      if (confirm('Clear Ariox engine log file?')) {
        fetch('/cgi-bin/ariox-log?action=clear')
          .then(function () {
            state.rawLogLines = [];
            renderSyslog(false);
          })
          .catch(function (e) { alert('Failed: ' + e.message); });
      }
    });
  }

  if (el.btnScrollBottom) {
    el.btnScrollBottom.addEventListener('click', function () {
      if (el.syslogView) el.syslogView.scrollTop = el.syslogView.scrollHeight;
    });
  }

  if (el.btnScrollTop) {
    el.btnScrollTop.addEventListener('click', function () {
      if (el.syslogView) el.syslogView.scrollTop = 0;
    });
  }

  if (el.btnCopySyslog) {
    el.btnCopySyslog.addEventListener('click', function () {
      if (!el.syslogView || !el.syslogView.value) return alert('No log content');
      navigator.clipboard.writeText(el.syslogView.value).then(function () {
        alert('Copied to clipboard!');
      }).catch(function () {
        prompt('Log content:', el.syslogView.value);
      });
    });
  }

  el.searchInput.addEventListener('input', function () {
    state.search = this.value;
    renderTasks();
  });

  el.btnResumeAll.addEventListener('click', function () {
    rpc('unpauseAll').then(function () {
      writeBackendLog('[TASK-BATCH-RESUME] Resumed all active tasks');
      fetchData();
    }).catch(function (e) { alert(e.message); });
  });

  el.btnPauseAll.addEventListener('click', function () {
    rpc('pauseAll').then(function () {
      writeBackendLog('[TASK-BATCH-PAUSE] Paused all active tasks');
      fetchData();
    }).catch(function (e) { alert(e.message); });
  });

  el.btnPurge.addEventListener('click', function () {
    rpc('purgeDownloadResult').then(function () {
      writeBackendLog('[TASK-BATCH-PURGE] Purged all completed and stopped task records');
      fetchData();
    }).catch(function (e) { alert(e.message); });
  });

  el.btnNewTask.addEventListener('click', function () {
    el.taskUrls.value = '';
    el.taskDir.value = '';
    state.selectedFiles = [];
    var dict = I18N[currentLang] || I18N['zh-CN'];
    el.torrentDropzone.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg><div>' + dict.dropzoneHint + '</div>';
    el.modalNewTask.classList.add('show');
  });

  el.torrentDropzone.addEventListener('click', function () {
    el.torrentFileInput.click();
  });

  el.torrentFileInput.addEventListener('change', function (e) {
    handleFiles(e.target.files);
  });

  el.torrentDropzone.addEventListener('dragover', function (e) {
    e.preventDefault();
    this.style.borderColor = 'var(--luci-blue)';
  });

  el.torrentDropzone.addEventListener('dragleave', function () {
    this.style.borderColor = 'var(--border-main)';
  });

  el.torrentDropzone.addEventListener('drop', function (e) {
    e.preventDefault();
    this.style.borderColor = 'var(--border-main)';
    handleFiles(e.dataTransfer.files);
  });

  function handleFiles(files) {
    state.selectedFiles = Array.from(files);
    if (state.selectedFiles.length > 0) {
      el.torrentDropzone.innerHTML = '<div style="color:var(--luci-blue);font-weight:600">Selected ' + state.selectedFiles.length + ' file(s):</div><div style="font-size:11px;color:var(--text-muted)">' +
        state.selectedFiles.map(function (f) { return f.name; }).join(', ') + '</div>';
    }
  }

  el.btnSubmitTask.addEventListener('click', function () {
    var rawUrls = el.taskUrls.value.trim();
    var customDir = el.taskDir.value.trim();
    var options = {};
    if (customDir) options.dir = customDir;

    var promises = [];
    var createdItems = [];

    if (rawUrls) {
      var urls = rawUrls.split('\n').map(function (u) { return u.trim(); }).filter(Boolean);
      urls.forEach(function (url) {
        createdItems.push(url.length > 40 ? (url.substring(0, 40) + '...') : url);
        promises.push(rpc('addUri', [[url], options]));
      });
    }

    if (state.selectedFiles.length > 0) {
      state.selectedFiles.forEach(function (file) {
        createdItems.push(file.name);
        var p = new Promise(function (resolve, reject) {
          var reader = new FileReader();
          reader.onload = function () {
            var base64 = reader.result.split(',')[1];
            if (file.name.endsWith('.torrent')) {
              rpc('addTorrent', [base64, [], options]).then(resolve).catch(reject);
            } else if (file.name.endsWith('.metalink')) {
              rpc('addMetalink', [base64, options]).then(resolve).catch(reject);
            } else {
              resolve();
            }
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        promises.push(p);
      });
    }

    if (promises.length === 0) {
      alert('Please provide download URLs or select torrent files');
      return;
    }

    Promise.all(promises)
      .then(function () {
        writeBackendLog('[TASK-ADD] Added ' + promises.length + ' download task(s): ' + createdItems.join(', '));
        el.modalNewTask.classList.remove('show');
        showTasksView('all');
        fetchData();
      })
      .catch(function (e) {
        writeBackendLog('[TASK-ADD-ERROR] Failed to add task: ' + e.message);
        alert('Failed: ' + e.message);
      });
  });

  // --- Initialize App & Apply Language ---
  applyLanguage(currentLang);
  // Background OpenWrt System Language Auto-Sync
  if (!urlLang) {
    fetch('/cgi-bin/ariox-log?action=lang')
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data && data.lang && !storedLang) {
          var sysLang = (data.lang.indexOf('zh') !== -1) ? 'zh-CN' : 'en';
          if (sysLang !== currentLang) {
            applyLanguage(sysLang);
          }
        }
      })
      .catch(function () {});
  }

  checkAuth();

})();
