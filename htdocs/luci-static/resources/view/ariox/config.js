/*
 * Copyright (C) 2026 permails <logo@permails.com>
 *
 * This is free software, licensed under the MIT License.
 */

'use strict';
'require dom';
'require form';
'require fs';
'require poll';
'require rpc';
'require tools.widgets as widgets';
'require uci';
'require ui';
'require view';

const callServiceList = rpc.declare({
	object: 'service',
	method: 'list',
	params: [ 'name' ],
	expect: { '': {} },
	filter: function (data, args, extra) {
		var i, res = data[args.name] || {};
		for (i = 0; (i < extra.length) && (Object.keys(res).length > 0); ++i)
			res = res[extra[i]] || {};
		return res;
	}
});

function parseAvailablePartitions(dfOutput) {
	var lines = (dfOutput || '').trim().split('\n');
	var partitions = [];
	var minBlocks = 4 * 1024 * 1024; // 4GB in 1K blocks (4194304 KB)
	var excludedMounts = ['/rom', '/tmp', '/overlay', '/', '/dev', '/sys', '/proc', '/run', '/var'];

	for (var i = 1; i < lines.length; i++) {
		var line = lines[i].trim();
		if (!line) continue;
		var parts = line.split(/\s+/);
		if (parts.length < 6) continue;

		var fsName = parts[0];
		var total1k = parseInt(parts[1], 10) || 0;
		var avail1k = parseInt(parts[3], 10) || 0;
		var mountPoint = parts[5];

		// Exclude OpenWrt system mounts and pseudo-filesystems
		if (excludedMounts.indexOf(mountPoint) !== -1 || 
		    mountPoint.startsWith('/tmp') || 
		    mountPoint.startsWith('/sys') || 
		    mountPoint.startsWith('/proc') || 
		    mountPoint.startsWith('/dev')) {
			continue;
		}
		if (fsName.startsWith('overlay') || fsName.startsWith('tmpfs') || fsName === 'none' || fsName.startsWith('devpts')) {
			continue;
		}

		// Must be at least 4GB (4194304 KB)
		if (total1k >= minBlocks) {
			var totalGB = (total1k / (1024 * 1024)).toFixed(1);
			var availGB = (avail1k / (1024 * 1024)).toFixed(1);
			var devBasename = fsName.split('/').pop();
			var targetDir = mountPoint.replace(/\/+$/, '') + '/download';

			var typeTag = 'Storage';
			var pri = 4;
			if (mountPoint.indexOf('hdd') !== -1 || devBasename.indexOf('nvme') !== -1) {
				typeTag = 'HDD';
				pri = 1;
			} else if (mountPoint.indexOf('udisk') !== -1) {
				typeTag = 'U-Disk';
				pri = 2;
			} else if (mountPoint.indexOf('emmc') !== -1 || devBasename.indexOf('mmcblk') !== -1) {
				typeTag = 'EMMC';
				pri = 3;
			} else if (devBasename.indexOf('sd') !== -1) {
				typeTag = 'HDD';
				pri = 1;
			}

			partitions.push({
				fs: fsName,
				dev: devBasename,
				mount: mountPoint,
				targetDir: targetDir,
				total1k: total1k,
				avail1k: avail1k,
				totalGB: totalGB,
				availGB: availGB,
				typeTag: typeTag,
				priority: pri,
				attrLabel: '(' + _('%s GB free / %s GB · %s').format(availGB, totalGB, typeTag) + ')'
			});
		}
	}

	// Sort priority: SATA/NVMe HDD (1) > USB Drive (2) > EMMC (3); capacity descending within same priority
	partitions.sort(function(a, b) {
		if (a.priority !== b.priority) {
			return a.priority - b.priority;
		}
		return b.total1k - a.total1k;
	});

	return partitions;
}

// Interactive Service Status & Direct Start/Stop Button (No Checkbox)
var CBIArioxStatusControl = form.DummyValue.extend({
	renderWidget: function(section_id, option_index, cfgvalue) {
		var container = E('div', {
			'id': 'ariox_service_control_box',
			'style': 'display: inline-flex; align-items: center; flex-wrap: wrap; gap: 10px; margin: 0; padding: 0; text-align: left;'
		}, [
			E('em', {}, _('Collecting data...'))
		]);

		var isRunningState = false;
		var isBusy = false;

		function getWebUrl() {
			var webPort = uci.get('aria2', 'main', 'web_port') || '6880';
			var secret = uci.get('aria2', 'main', 'rpc_secret') || '';
			var sysLang = (L.env && L.env.lang && L.env.lang !== 'auto') ? L.env.lang : (uci.get('luci', 'main', 'lang') || 'auto');
			if (sysLang === 'auto') {
				var navLang = (navigator.language || '').toLowerCase();
				sysLang = (navLang.indexOf('zh') !== -1) ? 'zh-CN' : 'en';
			}

			var queryParams = [];
			if (secret) queryParams.push('token=' + encodeURIComponent(secret));
			if (sysLang) queryParams.push('lang=' + encodeURIComponent(sysLang));

			return 'https://' + window.location.hostname + ':' + webPort + '/' + (queryParams.length > 0 ? ('?' + queryParams.join('&')) : '');
		}

		function updateDom(isRunning) {
			isRunningState = isRunning;

			var statusText = E('span', {
				'style': 'font-weight: bold; font-style: italic; font-size: 14px; margin-right: 6px; ' +
				         (isRunning ? 'color: #008000;' : 'color: #cc0000;')
			}, isRunning ? _('Ariox RUNNING') : _('Ariox NOT RUNNING'));

			var toggleBtn = E('button', {
				'id': 'btn_toggle_ariox_service',
				'class': 'btn cbi-button ' + (isRunning ? 'cbi-button-reset' : 'cbi-button-action'),
				'type': 'button',
				'style': 'margin: 0;',
				'disabled': isBusy ? true : null
			}, isRunning ? _('Stop Service') : _('Start Service'));

			var openBtn = isRunning ? E('button', {
				'id': 'btn_open_ariox_web',
				'class': 'btn cbi-button cbi-button-action',
				'type': 'button',
				'style': 'margin: 0; display: inline-flex; align-items: center;'
			}, _('Open Web Interface')) : E('button', {
				'class': 'btn cbi-button cbi-button-action',
				'type': 'button',
				'disabled': true
			}, _('Open Web Interface'));

			dom.content(container, [statusText, toggleBtn, openBtn]);
		}

		container.addEventListener('click', function(ev) {
			var openTarget = ev.target.closest('#btn_open_ariox_web');
			if (openTarget) {
				ev.preventDefault();

				var webUrl = getWebUrl();

				// Step 1: Pre-allocate new window/tab synchronously to prevent popup blockers
				var newWin = window.open('', '_blank');

				// Step 2: Ensure server certificate sync & web reload finishes
				fs.exec('/usr/bin/ariox-service', ['sync-cert']).then(function() {
					// Step 3: Navigate target URL after server applies configuration
					if (newWin && !newWin.closed) {
						newWin.location.href = webUrl;
					} else {
						window.location.href = webUrl;
					}
				}).catch(function() {
					if (newWin && !newWin.closed) {
						newWin.location.href = webUrl;
					} else {
						window.location.href = webUrl;
					}
				});
				return;
			}

			var btn = ev.target.closest('#btn_toggle_ariox_service');
			if (!btn || isBusy) return;
			ev.preventDefault();

			isBusy = true;
			var targetAction = isRunningState ? 'stop' : 'start';
			var modalTitle = isRunningState ? _('Stopping Ariox Service') : _('Starting Ariox Service');

			var secondsLeft = 3;
			var progressText = E('p', {}, _('Applying service configuration (%ds)...').format(secondsLeft));
			var modalBody = [
				E('p', { 'class': 'spinning' }, _('Please wait while Ariox service is being updated...')),
				progressText
			];

			ui.showModal(modalTitle, modalBody);

			var countdownTimer = window.setInterval(function() {
				secondsLeft--;
				if (secondsLeft > 0) {
					dom.content(progressText, _('Applying service configuration (%ds)...').format(secondsLeft));
				}
			}, 1000);

			var execPromise = fs.exec('/usr/bin/ariox-service', [targetAction]);
			var delayPromise = new Promise(function(resolve) {
				window.setTimeout(resolve, 3000);
			});

			Promise.all([execPromise, delayPromise]).then(function(resArray) {
				window.clearInterval(countdownTimer);
				ui.hideModal();
				isBusy = false;

				var execRes = resArray[0] || {};
				var result = {};
				try {
					result = JSON.parse((execRes.stdout || '').trim());
				} catch(e) {}

				var finalRunning = (result.running !== undefined) ? result.running : (targetAction === 'start');
				updateDom(finalRunning);
			}).catch(function(err) {
				window.clearInterval(countdownTimer);
				ui.hideModal();
				isBusy = false;
				callServiceList('aria2', ['instances', 'aria2.main']).then(function(sd) {
					updateDom(!!(sd && sd.running));
				});
			});
		});

		callServiceList('aria2', ['instances', 'aria2.main']).then(function(serviceData) {
			updateDom(!!(serviceData && serviceData.running));
		}).catch(function() {
			updateDom(false);
		});

		poll.add(function() {
			if (!isBusy) {
				return callServiceList('aria2', ['instances', 'aria2.main']).then(function(serviceData) {
					if (!isBusy) updateDom(!!(serviceData && serviceData.running));
				});
			}
		});

		return container;
	}
});

// Interactive Firewall Port Control Button with Countdown Modal
var CBIFirewallPortControl = form.DummyValue.extend({
	renderWidget: function(section_id, option_index, cfgvalue) {
		var container = E('div', {
			'id': 'ariox_firewall_control_box',
			'style': 'display: inline-flex; align-items: center; gap: 12px; margin: 0; padding: 0; text-align: left;'
		});

		var currentState = {
			open: (window._ariox_init_firewall && window._ariox_init_firewall.open) || false,
			port: (window._ariox_init_firewall && window._ariox_init_firewall.port) || uci.get('aria2', 'main', 'web_port') || '6880',
			busy: false
		};

		function updateDom() {
			var isOpen = !!currentState.open;
			var port = currentState.port;

			var btn = E('button', {
				'id': 'btn_toggle_ariox_firewall',
				'class': 'btn cbi-button ' + (isOpen ? 'cbi-button-reset' : 'cbi-button-action'),
				'type': 'button',
				'style': 'margin: 0;',
				'disabled': currentState.busy ? true : null
			}, isOpen ? _('Close Firewall Port') : _('Open Firewall Port'));

			var statusColor = isOpen ? '#d97706' : '#008000';
			var statusMsg = isOpen ? _('(WAN port %s is open)').format(port) : _('(Current: LAN only, port %s closed)').format(port);

			var txt = E('span', {
				'style': 'color: ' + statusColor + '; font-size: 13px; font-weight: 500;'
			}, statusMsg);

			dom.content(container, [btn, txt]);
		}

		container.addEventListener('click', function(ev) {
			var btn = ev.target.closest('#btn_toggle_ariox_firewall');
			if (!btn || currentState.busy) return;
			ev.preventDefault();

			currentState.busy = true;

			var portInput = document.getElementById('widget.cbid.aria2.main.web_port') ||
			                document.querySelector('#cbid\\\\.aria2\\\\.main\\\\.web_port input') ||
			                document.querySelector('input[name="cbid.aria2.main.web_port"]');
			var currentPort = (portInput && portInput.value && String(portInput.value).trim()) ? String(portInput.value).trim() : (currentState.port || '6880');
			var targetAction = currentState.open ? 'close' : 'open';

			var secondsLeft = 3;
			var progressText = E('p', {}, _('Reloading firewall and applying network changes (%ds)...').format(secondsLeft));
			var modalBody = [
				E('p', { 'class': 'spinning' }, _('Please wait while firewall configuration is being applied...')),
				progressText
			];

			ui.showModal(_('Applying Firewall Configuration'), modalBody);

			var countdownTimer = window.setInterval(function() {
				secondsLeft--;
				if (secondsLeft > 0) {
					dom.content(progressText, _('Reloading firewall and applying network changes (%ds)...').format(secondsLeft));
				}
			}, 1000);

			var execPromise = fs.exec('/usr/bin/ariox-firewall', [targetAction, currentPort]);
			var delayPromise = new Promise(function(resolve) {
				window.setTimeout(resolve, 3000);
			});

			Promise.all([execPromise, delayPromise]).then(function(resArray) {
				window.clearInterval(countdownTimer);
				ui.hideModal();

				var execRes = resArray[0] || {};
				var result = {};
				try {
					result = JSON.parse((execRes.stdout || '').trim());
				} catch(e) {}

				if (execRes.code !== 0 || result.success === false) {
					ui.addNotification(null, E('p', {}, _('Failed to update firewall rule: %s').format(result.error || execRes.stderr || _('Unknown error'))), 'error');
					fs.exec('/usr/bin/ariox-firewall', ['status', currentPort]).then(function(st) {
						try {
							var sr = JSON.parse((st.stdout || '').trim());
							if (sr.open !== undefined) currentState.open = !!sr.open;
							if (sr.port) currentState.port = sr.port;
						} catch(e) {}
						currentState.busy = false;
						updateDom();
					}).catch(function() {
						currentState.busy = false;
						updateDom();
					});
					return;
				}

				currentState.open = (result.open !== undefined) ? result.open : (targetAction === 'open');
				currentState.port = result.port || currentPort;
				currentState.busy = false;

				updateDom();
			}).catch(function(err) {
				window.clearInterval(countdownTimer);
				ui.hideModal();
				ui.addNotification(null, E('p', {}, _('Failed to update firewall rule: %s').format((err && err.message) || err || _('Unknown error'))), 'error');
				currentState.busy = false;
				updateDom();
			});
		});

		updateDom();
		return container;
	}
});

// Download Directory Custom Component: Clean Path in Select + Inline Attribute Label Behind
var CBIDownloadDirectory = form.ListValue.extend({
	renderWidget: function(section_id, option_index, cfgvalue) {
		var selectNode = form.ListValue.prototype.renderWidget.apply(this, arguments);

		var attrMap = this.attrMap || {};
		var currentVal = cfgvalue || uci.get('aria2', section_id, 'dir') || '';
		var initialAttr = attrMap[currentVal] || '';

		var badgeNode = E('span', {
			'id': 'ariox_dir_attr_badge',
			'style': 'margin-left: 8px;'
		}, initialAttr);

		// Listen to change event on the select box
		selectNode.addEventListener('change', function(ev) {
			var val = ev.target.value;
			dom.content(badgeNode, attrMap[val] || '');
		});

		return E('div', { 'style': 'display: inline-flex; align-items: center; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0;' }, [
			selectNode,
			badgeNode
		]);
	}
});

var CBIAria2Log = form.DummyValue.extend({
	render: function(section_id, option_index, cfgvalue) {
		var container = E('div', { 'id': 'log_textarea', 'style': 'padding: 10px 0; text-align: left; width: 100%;' });

		var filterInput = E('input', { 'type': 'text', 'class': 'cbi-input-text', 'style': 'width: 220px; margin-right: 10px;', 'placeholder': _('Filter keywords...') });
		var scrollDownBtn = E('button', { 'class': 'cbi-button cbi-button-neutral', 'type': 'button', 'style': 'margin-right: 8px;' }, _('Scroll to Bottom'));
		var scrollUpBtn = E('button', { 'class': 'cbi-button cbi-button-neutral', 'type': 'button' }, _('Scroll to Top'));
		var clearBtn = E('button', { 'class': 'cbi-button cbi-button-reset', 'type': 'button', 'style': 'margin-right: 8px;' }, _('Clear Log'));

		var textarea = E('textarea', {
			'id': 'aria2_syslog',
			'style': 'width: 100%; min-height: 420px; font-family: monospace; font-size: 12px; line-height: 1.5; background: #ffffff; border: 1px solid #d8e2ea; border-radius: 4px; padding: 8px 12px; margin: 10px 0; box-sizing: border-box; resize: vertical;',
			'readonly': 'readonly',
			'wrap': 'off'
		});

		scrollDownBtn.addEventListener('click', function() { textarea.scrollTop = textarea.scrollHeight; });
		scrollUpBtn.addEventListener('click', function() { textarea.scrollTop = 0; });

		function loadLogContent() {
			fs.read_direct('/var/log/aria2.log').then(function(content) {
				var filter = filterInput.value.trim().toLowerCase();
				var lines = (content || '').trim().split('\n');
				if (filter) {
					lines = lines.filter(function(l) { return l.toLowerCase().indexOf(filter) !== -1; });
				}
				textarea.value = lines.length > 0 ? lines.join('\n') : _('No log entries recorded.');
			}).catch(function(err) {
				textarea.value = _('No log file or entries (/var/log/aria2.log)');
			});
		}

		clearBtn.addEventListener('click', function() {
			if (confirm(_('Are you sure you want to clear the Ariox engine log?'))) {
				fs.write('/var/log/aria2.log', '').then(loadLogContent);
			}
		});

		filterInput.addEventListener('input', loadLogContent);

		loadLogContent();
		poll.add(loadLogContent);

		dom.content(container, [
			E('div', { 'style': 'margin-bottom: 8px; display: flex; align-items: center; flex-wrap: wrap; gap: 8px;' }, [
				E('label', {}, _('Filter: ')),
				filterInput,
				scrollDownBtn,
				clearBtn
			]),
			textarea,
			E('div', {}, [scrollUpBtn])
		]);

		return E('div', { 'class': 'aria2-log-container', 'style': 'width: 100%;' }, container);
	}
});

return view.extend({
	load: function() {
		return Promise.all([
			uci.load('aria2'),
			uci.load('firewall'),
			uci.load('luci'),
			fs.exec('/bin/df', ['-k']).catch(function() { return { stdout: '' }; }),
			fs.exec('/usr/bin/ariox-firewall', ['status']).catch(function() { return { stdout: '{"open":false,"port":"6880"}' }; })
		]);
	},

	render: function(res) {
		var m, s, o;
		var dfOutput = (res[3] && res[3].stdout) || '';
		var partitions = parseAvailablePartitions(dfOutput);

		try {
			window._ariox_init_firewall = JSON.parse(((res[4] && res[4].stdout) || '').trim());
		} catch(e) {
			window._ariox_init_firewall = { open: false, port: '6880' };
		}

		m = new form.Map('aria2', _('Ariox Downloader'), 
			_('Ariox is a high-speed download engine with an independent modern web management interface. All download, BitTorrent and bandwidth settings are managed directly inside the Web Console.')
		);

		s = m.section(form.NamedSection, 'main', 'aria2');
		s.addremove = false;
		s.anonymous = true;

		s.tab('general', _('General Settings'));
		s.tab('log', _('System Log'));

		// 1. Service Status & Control Buttons (No Checkbox)
		o = s.taboption('general', CBIArioxStatusControl, '_status', _('Service Status'));

		// 2. Storage Partition Dropdown (Clean Path in Select + Inline Attribute Label Behind)
		o = s.taboption('general', CBIDownloadDirectory, 'dir', _('Download directory'));
		o.rmempty = false;
		o.attrMap = {};

		var currentDir = uci.get('aria2', 'main', 'dir') || '';
		var hasConfiguredMatch = false;

		if (partitions.length > 0) {
			partitions.forEach(function(p) {
				o.value(p.targetDir, p.targetDir);
				o.attrMap[p.targetDir] = p.attrLabel;
				if (currentDir === p.targetDir || currentDir === p.mount) {
					hasConfiguredMatch = true;
				}
			});

			if (currentDir && !hasConfiguredMatch && !currentDir.startsWith('/tmp') && !currentDir.startsWith('/rom') && !currentDir.startsWith('/overlay') && currentDir !== '/') {
				o.value(currentDir, currentDir);
				o.attrMap[currentDir] = '(' + _('Custom Path') + ')';
			}

			o.description = _('Select an external USB drive, TF/SD card, or EMMC data storage partition (>= 4GB).');
		} else {
			o.value('', _('None (No storage partition >= 4GB found)'));
			o.attrMap[''] = '';
			o.description = _('No storage partition >= 4GB detected. Please connect a USB drive, TF/SD card, or external hard drive.');
		}

		// 3. Run Daemon User
		o = s.taboption('general', widgets.UserSelect, 'user', _('Run daemon as user'), 
			_('System user for running the background downloader process.')
		);
		o.default = 'aria2';

		// 4. Web Console Port
		var o_web_port = s.taboption('general', form.Value, 'web_port', _('Web Console Port'), 
			_('The independent port used to access the Ariox Web Management UI.')
		);
		o_web_port.datatype = 'port';
		o_web_port.default = '6880';
		o_web_port.rmempty = false;
		o_web_port.write = function(section_id, formvalue) {
			uci.set('aria2', 'main', 'web_port', formvalue);
			var rules = uci.sections('firewall', 'rule') || [];
			for (var i = 0; i < rules.length; i++) {
				if (rules[i].name === 'Allow-Ariox-Web') {
					uci.set('firewall', rules[i]['.name'], 'dest_port', String(formvalue));
				}
			}
		};

		// 5. Interactive Firewall Port Control Button
		o = s.taboption('general', CBIFirewallPortControl, '_firewall_port', _('Firewall Access'),
			_('Open or close external remote WAN access for the configured Web Console port.')
		);

		// 6. Web Login Username & Password
		o = s.taboption('general', form.Value, 'web_user', _('Web Login Username'),
			_('Independent username for logging in to the Web Console.')
		);
		o.placeholder = 'ariox';
		o.default = 'ariox';
		o.rmempty = false;

		o = s.taboption('general', form.Value, 'rpc_secret', _('Web Login Password'),
			_('Password for remote or direct access to the Web Console. Clicking "Open Web Interface" in LuCI will automatically log in.')
		);
		o.password = true;
		o.rmempty = true;

		// --- Tab 2: System Log ---
		s.taboption('log', CBIAria2Log, '_log');

		return m.render();
	},

	handleSaveApply: function(ev, mode) {
		return this.super('handleSaveApply', [ ev, mode ]).then(function() {
			return fs.exec('/usr/bin/ariox-service', ['sync-web']).catch(function() {});
		});
	}
});
