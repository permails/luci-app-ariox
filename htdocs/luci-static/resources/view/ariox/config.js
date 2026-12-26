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
'require session';
'require tools.widgets as widgets';
'require uci';
'require ui';
'require view';

var callServiceList = rpc.declare({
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

var STYLE_ID = 'ariox-luci-css';

var LUCI_CSS = [
	'#cbi-aria2 { background: transparent !important; border: none !important; padding: 0 !important; box-shadow: none !important; }',
	'#cbi-aria2 > h2, #cbi-aria2 > .cbi-map-descr { display: none; }',
	'#cbi-aria2 > .cbi-section { background: transparent !important; border: none !important; padding: 0 !important; margin: 0 !important; box-shadow: none !important; }',

	/* Top segmented tab menu */
	'#cbi-aria2 ul.cbi-tabmenu {',
	'  display: flex; flex-wrap: wrap; gap: 4px; padding: 4px; margin: 0 0 16px 0;',
	'  border-radius: 8px; list-style: none;',
	'  background: var(--background-color-medium);',
	'  background: color-mix(in srgb, var(--background-color-low) 60%, var(--background-color-high));',
	'  border: 1px solid var(--border-color-low);',
	'  background-image: none; background-size: auto;',
	'}',
	'#cbi-aria2 ul.cbi-tabmenu > li {',
	'  height: auto !important; max-width: none; margin: 0 !important; padding: 0 !important;',
	'  border-radius: 6px; border: 1px solid transparent !important;',
	'  background: transparent; background-image: none;',
	'  color: var(--text-color-medium);',
	'  transition: background 0.15s ease, color 0.15s ease;',
	'}',
	'#cbi-aria2 ul.cbi-tabmenu > li > a {',
	'  display: block; padding: 6px 14px; line-height: 1.4; font-size: 13.5px; font-weight: 500;',
	'  border-radius: 6px; background: transparent; color: inherit; text-decoration: none; border: none;',
	'}',
	'#cbi-aria2 ul.cbi-tabmenu > li:not(.cbi-tab):hover {',
	'  background: var(--background-color-high); background-image: none; color: var(--primary-color-high);',
	'}',
	'#cbi-aria2 ul.cbi-tabmenu > li.cbi-tab,',
	'#cbi-aria2 ul.cbi-tabmenu > li.active {',
	'  background: var(--background-color-high) !important; background-image: none !important;',
	'  border-color: var(--border-color-low) !important; color: var(--primary-color-high) !important;',
	'  font-weight: 600; box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);',
	'}',

	/* Zero out inactive tab containers */
	'#cbi-aria2 [data-tab-title]:not([data-tab-active="true"]) {',
	'  height: 0 !important; padding: 0 !important; margin: 0 !important; border: none !important; overflow: hidden !important;',
	'}',
	'#cbi-aria2 [data-tab-title][data-tab-active="true"] {',
	'  padding: 0 !important; margin: 0 !important; border: none !important; background: transparent !important;',
	'}',

	/* Independent title card */
	'.app-title-box {',
	'  background: var(--background-color-high);',
	'  border: 1px solid var(--border-color-low);',
	'  border-radius: 10px; padding: 14px 18px; margin-bottom: 16px;',
	'  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.04);',
	'}',
	'.app-title-row {',
	'  display: flex; align-items: center; flex-wrap: wrap; gap: 10px;',
	'}',
	'.app-title-row h2 {',
	'  margin: 0 !important; padding: 0 !important; border: none !important;',
	'  font-size: 18px; font-weight: 600; color: var(--text-color-high); line-height: 1.3;',
	'}',
	'.app-title-desc {',
	'  margin: 4px 0 0 0; font-size: 12.5px; color: var(--text-color-medium); line-height: 1.45;',
	'}',

	/* Outer panels */
	'.app-outer-box, .app-panel, .app-tables-box {',
	'  border-radius: 10px;',
	'  border: 1px solid var(--border-color-low);',
	'  background: var(--background-color-medium);',
	'  background: color-mix(in srgb, var(--background-color-low) 60%, var(--background-color-high));',
	'  padding: 16px; box-sizing: border-box;',
	'}',
	'.app-tables-box { margin-top: 16px; }',

	/* Header bar & toolbar */
	'.app-header-bar {',
	'  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;',
	'  gap: 10px; margin-bottom: 12px;',
	'}',
	'.app-header-left { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }',
	'.app-header-bar h3 {',
	'  margin: 0 !important; padding: 0 !important; border: none !important;',
	'  font-size: 15px; font-weight: 600; color: var(--text-color-high); line-height: 1.3;',
	'}',
	'.app-toolbar {',
	'  display: flex; align-items: center; flex-wrap: wrap; gap: 6px;',
	'}',
	'.app-toolbar .btn { margin: 0 !important; white-space: nowrap; }',

	/* Status pills / dots */
	'.app-dot {',
	'  display: inline-flex; align-items: center; gap: 6px;',
	'  padding: 2px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 600;',
	'  line-height: 1.4; white-space: nowrap; border: 1px solid transparent;',
	'}',
	'.app-dot::before {',
	'  content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: 0 0 auto;',
	'}',
	'.app-dot-ok {',
	'  color: var(--success-color-low);',
	'  background: rgba(var(--success-color-high-rgb), 0.12);',
	'  border-color: rgba(var(--success-color-high-rgb), 0.28);',
	'}',
	'.app-dot-info {',
	'  color: var(--primary-color-low);',
	'  background: color-mix(in srgb, var(--primary-color-high) 12%, transparent);',
	'  border-color: color-mix(in srgb, var(--primary-color-high) 26%, transparent);',
	'}',
	'.app-dot-warn {',
	'  color: var(--text-color-high);',
	'  background: color-mix(in srgb, var(--warn-color-high) 22%, transparent);',
	'  border-color: color-mix(in srgb, var(--warn-color-high) 38%, transparent);',
	'}',
	'.app-dot-err {',
	'  color: var(--error-color-low);',
	'  background: rgba(var(--error-color-high-rgb), 0.12);',
	'  border-color: rgba(var(--error-color-high-rgb), 0.28);',
	'}',
	'.app-dot-muted {',
	'  color: var(--text-color-medium);',
	'  background: var(--background-color-low);',
	'  border-color: var(--border-color-low);',
	'}',
	':root[data-darkmode="true"] .app-dot-ok { color: var(--success-color-high); }',
	':root[data-darkmode="true"] .app-dot-info { color: var(--primary-color-high); }',
	':root[data-darkmode="true"] .app-dot-warn { color: var(--warn-color-low); }',
	':root[data-darkmode="true"] .app-dot-err { color: var(--error-color-high); }',

	/* Title badge slightly larger */
	'.app-title-badge { font-size: 12px; padding: 3px 10px; }',

	/* 4-column summary card grid */
	'.app-summary-grid {',
	'  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px;',
	'}',
	'.app-card {',
	'  min-height: 92px; padding: 14px 16px; border-radius: 8px; box-sizing: border-box;',
	'  display: flex; flex-direction: column; justify-content: space-between; gap: 10px;',
	'  background: var(--background-color-high);',
	'  border: 1px solid var(--border-color-medium);',
	'  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);',
	'}',
	'.app-card.tone-ok { background: color-mix(in srgb, var(--success-color-high) 5%, var(--background-color-high)); }',
	'.app-card.tone-info { background: color-mix(in srgb, var(--primary-color-high) 5%, var(--background-color-high)); }',
	'.app-card.tone-warn { background: color-mix(in srgb, var(--warn-color-high) 7%, var(--background-color-high)); }',
	'.app-card.tone-err { background: color-mix(in srgb, var(--error-color-high) 5.5%, var(--background-color-high)); }',
	'.app-card-head {',
	'  display: flex; align-items: center; justify-content: space-between; gap: 8px;',
	'}',
	'.app-card-title { font-size: 12px; font-weight: 600; color: var(--text-color-medium); white-space: nowrap; }',
	'.app-card-body { display: flex; flex-direction: column; gap: 6px; min-width: 0; }',
	'.app-card-main {',
	'  font-size: 15px; font-weight: 600; color: var(--text-color-high);',
	'  line-height: 1.35; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;',
	'}',
	'.app-card-foot {',
	'  display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0;',
	'}',
	'.app-card-sub {',
	'  font-size: 12px; color: var(--text-color-medium); line-height: 1.35;',
	'  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0;',
	'}',
	'.app-card-btn {',
	'  padding: 2px 9px !important; min-height: 24px !important; font-size: 11.5px !important;',
	'  line-height: 1.3 !important; margin: 0 !important; flex: 0 0 auto; white-space: nowrap;',
	'}',

	/* Three-state status banner (uniform 1px border, no border-left thick bar) */
	'.app-status-banner {',
	'  margin-top: 12px; padding: 10px 14px; border-radius: 6px; font-size: 12.5px;',
	'  line-height: 1.45; border: 1px solid var(--border-color-medium);',
	'  background: var(--background-color-high); color: var(--text-color-high);',
	'}',
	'.app-status-banner.is-ok {',
	'  border-color: rgba(var(--success-color-high-rgb), 0.35);',
	'  background: rgba(var(--success-color-high-rgb), 0.08);',
	'  color: var(--success-color-low);',
	'}',
	'.app-status-banner.is-warn {',
	'  border-color: color-mix(in srgb, var(--warn-color-high) 42%, transparent);',
	'  background: color-mix(in srgb, var(--warn-color-high) 12%, var(--background-color-high));',
	'  color: var(--text-color-high);',
	'}',
	'.app-status-banner.is-err {',
	'  border-color: rgba(var(--error-color-high-rgb), 0.35);',
	'  background: rgba(var(--error-color-high-rgb), 0.08);',
	'  color: var(--error-color-low);',
	'}',
	':root[data-darkmode="true"] .app-status-banner.is-ok { color: var(--success-color-high); }',
	':root[data-darkmode="true"] .app-status-banner.is-warn { color: var(--warn-color-low); }',
	':root[data-darkmode="true"] .app-status-banner.is-err { color: var(--error-color-high); }',

	/* Detached capsule table header & body */
	'.app-panel-head {',
	'  display: inline-flex; min-width: 176px; height: 36px; box-sizing: border-box;',
	'  align-items: center; justify-content: space-between; gap: 10px;',
	'  margin: 0 0 8px 0; padding: 0 14px;',
	'  border: 1px solid color-mix(in srgb, var(--primary-color-high) 24%, var(--border-color-medium));',
	'  border-radius: 8px;',
	'  background: color-mix(in srgb, var(--primary-color-high) 7%, var(--background-color-high));',
	'  font-size: 13.5px; font-weight: 600; color: var(--primary-color-low);',
	'  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);',
	'}',
	':root[data-darkmode="true"] .app-panel-head { color: var(--primary-color-high); }',
	'.app-count-pill {',
	'  display: inline-flex; align-items: center; justify-content: center;',
	'  padding: 1px 7px; border-radius: 999px; font-size: 11px; font-weight: 600;',
	'  background: var(--background-color-high); color: var(--primary-color-low);',
	'  border: 1px solid color-mix(in srgb, var(--primary-color-high) 22%, var(--border-color-low));',
	'}',
	':root[data-darkmode="true"] .app-count-pill { color: var(--primary-color-high); }',
	'.app-panel-body {',
	'  border-radius: 8px; border: 1px solid var(--border-color-medium);',
	'  background: var(--background-color-high); overflow-x: auto; overflow-y: hidden;',
	'  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);',
	'}',
	'.app-data-table { display: block; width: 100%; border-collapse: collapse; margin: 0; border: none; }',
	'.app-storage-body { display: block; }',
	'.app-data-table .tr { display: grid; grid-template-columns: minmax(0, 2fr) 100px 200px 110px; align-items: center; border-bottom: 1px solid var(--border-color-low); background: transparent; }',
	'.app-data-table .tr.placeholder { display: block; }',
	'.app-data-table .tr:last-child { border-bottom: none; }',
	'.app-data-table .tr:not(.table-titles):not(.placeholder):hover {',
	'  background: color-mix(in srgb, var(--primary-color-high) 3%, transparent);',
	'}',
	'.app-data-table .th {',
	'  padding: 10px 14px; font-size: 11.5px; font-weight: 600; letter-spacing: 0.02em;',
	'  color: var(--text-color-medium); text-align: left; white-space: nowrap;',
	'  background: color-mix(in srgb, var(--primary-color-high) 3%, var(--background-color-high));',
	'  border-bottom: 1px solid var(--border-color-low);',
	'}',
	'.app-data-table .td {',
	'  padding: 10px 14px; font-size: 13px; color: var(--text-color-high);',
	'  vertical-align: middle; border: none;',
	'}',
	'.app-data-table .td.is-nowrap { white-space: nowrap; }',
	'.app-data-table .tr.placeholder .td {',
	'  height: 52px; line-height: 52px; padding: 0 16px;',
	'  color: var(--text-color-medium); font-size: 12.5px; text-align: center;',
	'}',
	'.app-mono { font-family: var(--font-mono, monospace); font-size: 12.5px; }',
	'.app-tag {',
	'  display: inline-flex; align-items: center; padding: 2px 9px; border-radius: 999px;',
	'  font-size: 11.5px; font-weight: 600; white-space: nowrap; border: 1px solid transparent;',
	'}',
	'.app-tag-ok {',
	'  color: var(--success-color-low); background: rgba(var(--success-color-high-rgb), 0.12);',
	'  border-color: rgba(var(--success-color-high-rgb), 0.25);',
	'}',
	'.app-tag-muted {',
	'  color: var(--text-color-medium); background: var(--background-color-low);',
	'  border-color: var(--border-color-low);',
	'}',
	':root[data-darkmode="true"] .app-tag-ok { color: var(--success-color-high); }',

	/* Grouped settings cards */
	'.app-tab-grouped { display: flex; flex-direction: column; gap: 14px; }',
	'.app-form-card {',
	'  background: var(--background-color-high); border-radius: 8px;',
	'  border: 1px solid var(--border-color-medium); padding: 0; overflow: hidden;',
	'  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);',
	'}',
	'.app-form-card-head {',
	'  padding: 12px 18px;',
	'  background: color-mix(in srgb, var(--primary-color-high) 3%, var(--background-color-high));',
	'  border-bottom: 1px solid var(--border-color-low);',
	'}',
	'.app-form-card-title { font-size: 13.5px; font-weight: 600; color: var(--text-color-high); line-height: 1.4; }',
	'.app-form-card-desc { font-size: 12px; color: var(--text-color-medium); margin-top: 2px; line-height: 1.45; }',
	'.app-form-card-body { padding: 2px 18px; }',

	/* Dual-track alignment for form rows */
	'.app-form-card-body > .cbi-value {',
	'  display: flex !important; flex-wrap: nowrap !important; align-items: flex-start !important; gap: 14px !important;',
	'  padding: 11px 0 !important; margin: 0 !important; border-bottom: none !important;',
	'}',
	'.app-form-card-body > .cbi-value:has(~ .cbi-value:not([hidden]):not(.hidden):not([style*="display: none"])) {',
	'  border-bottom: 1px solid var(--border-color-low) !important;',
	'}',
	'.app-form-card-body > .cbi-value > label.cbi-value-title {',
	'  float: none !important; flex: 0 0 180px !important; width: 180px !important;',
	'  text-align: left !important; padding: 6px 0 0 0 !important; margin: 0 !important;',
	'  font-weight: 600 !important; font-size: 13px !important; color: var(--text-color-high) !important;',
	'}',
	'.app-form-card-body > .cbi-value > .cbi-value-field {',
	'  float: none !important; flex: 1 1 auto !important; min-width: 0 !important; width: auto !important;',
	'  margin: 0 !important; padding: 0 !important; text-align: left !important;',
	'  display: grid !important; grid-template-columns: 260px minmax(0, 1fr) !important;',
	'  align-items: center !important; justify-items: start !important;',
	'  column-gap: 14px !important; row-gap: 6px !important;',
	'}',
	'.app-form-card-body > .cbi-value > .cbi-value-field > input.cbi-input-text,',
	'.app-form-card-body > .cbi-value > .cbi-value-field > input.cbi-input-password,',
	'.app-form-card-body > .cbi-value > .cbi-value-field > select.cbi-input-select,',
	'.app-form-card-body > .cbi-value > .cbi-value-field > .cbi-dropdown,',
	'.app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist),',
	'.app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist) > input.cbi-input-text,',
	'.app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist) > input.cbi-input-password,',
	'.app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist) > select.cbi-input-select,',
	'.app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist) > .cbi-select,',
	'.app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist) > .cbi-dropdown,',
	'.app-form-card-body > .cbi-value > .cbi-value-field .control-group:not(.add-item) {',
	'  width: 260px !important; min-width: 0 !important; max-width: 260px !important; box-sizing: border-box !important;',
	'}',
	'.app-form-card-body > .cbi-value > .cbi-value-field .control-group:not(.add-item) {',
	'  display: flex !important; align-items: stretch !important; gap: 4px !important;',
	'}',
	'.app-form-card-body > .cbi-value > .cbi-value-field .control-group:not(.add-item) > input {',
	'  flex: 1 1 0% !important; width: 0 !important; min-width: 0 !important; max-width: none !important;',
	'}',
	'.app-form-card-body > .cbi-value > .cbi-value-field .control-group:not(.add-item) > button {',
	'  flex: 0 0 auto !important; margin: 0 !important; min-height: 34px !important;',
	'}',
	'.app-form-card-body .cbi-value-description {',
	'  grid-column: 2; justify-self: stretch; min-width: 0 !important;',
	'  margin: 0 !important; padding: 0 !important; font-size: 12px !important; line-height: 1.5 !important;',
	'  color: var(--text-color-medium) !important;',
	'}',
	/* Inline tag + description row */
	'.app-form-card-body .app-input-row {',
	'  grid-column: 1 / -1; display: grid; grid-template-columns: 260px minmax(0, 1fr);',
	'  align-items: center; justify-items: start; column-gap: 14px; row-gap: 6px; width: 100%;',
	'}',
	'.app-form-card-body .app-input-row > div[id]:not(.cbi-checkbox):not(.cbi-dynlist):not(.app-right-meta),',
	'.app-form-card-body .app-input-row > div[id]:not(.cbi-checkbox):not(.cbi-dynlist):not(.app-right-meta) > select,',
	'.app-form-card-body .app-input-row > div[id]:not(.cbi-checkbox):not(.cbi-dynlist):not(.app-right-meta) > input,',
	'.app-form-card-body .app-input-row > select {',
	'  width: 260px !important; max-width: 260px !important; box-sizing: border-box !important;',
	'}',
	'.app-form-card-body .app-right-meta {',
	'  grid-column: 2; display: flex; align-items: center; flex-wrap: nowrap;',
	'  gap: 8px; min-width: 0; width: 100%;',
	'}',
	'.app-form-card-body .app-right-meta > .cbi-value-description {',
	'  grid-column: auto !important; flex: 1 1 auto; min-width: 0 !important;',
	'}',
	'.app-req-tag {',
	'  display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 999px;',
	'  font-size: 11px; font-weight: 600; white-space: nowrap; flex: 0 0 auto;',
	'  color: var(--primary-color-low);',
	'  background: color-mix(in srgb, var(--primary-color-high) 10%, transparent);',
	'  border: 1px solid color-mix(in srgb, var(--primary-color-high) 22%, transparent);',
	'}',
	':root[data-darkmode="true"] .app-req-tag { color: var(--primary-color-high); }',

	/* Remove LuCI ? / i tooltip icons inside cards and modals */
	'.app-form-card-body .cbi-value-description::before,',
	'.app-form-card-body .cbi-value-description::after,',
	'.app-form-card-body .cbi-value-description > img,',
	'.app-form-card-body .cbi-value-description > svg,',
	'.app-form-card-body .cbi-tooltip-icon,',
	'#modal_overlay > .modal .cbi-value-description::before,',
	'#modal_overlay > .modal .cbi-value-description::after,',
	'#modal_overlay > .modal .cbi-value-description > img,',
	'#modal_overlay > .modal .cbi-value-description > svg,',
	'#modal_overlay > .modal .cbi-tooltip-icon,',
	'#modal_overlay > .modal.cbi-modal .cbi-value-description::before,',
	'#modal_overlay > .modal.cbi-modal .cbi-value-description::after,',
	'#modal_overlay > .modal.cbi-modal .cbi-value-description > img,',
	'#modal_overlay > .modal.cbi-modal .cbi-value-description > svg,',
	'#modal_overlay > .modal.cbi-modal .cbi-tooltip-icon { display: none !important; }',

	/* Log viewer card */
	'.app-log-card {',
	'  background: var(--background-color-high); border-radius: 8px;',
	'  border: 1px solid var(--border-color-medium); overflow: hidden;',
	'  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);',
	'}',
	'.app-log-head {',
	'  padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;',
	'  gap: 10px; border-bottom: 1px solid var(--border-color-low);',
	'  background: color-mix(in srgb, var(--primary-color-high) 3%, var(--background-color-high));',
	'}',
	'.app-log-title-wrap { display: flex; align-items: center; gap: 8px; }',
	'.app-log-title { font-size: 13.5px; font-weight: 600; color: var(--text-color-high); }',
	'.app-log-filter { width: 200px !important; max-width: 100%; height: 30px; box-sizing: border-box; }',
	'.app-log-body { padding: 12px 16px 16px 16px; }',
	'.app-log-textarea {',
	'  width: 100%; height: 500px; box-sizing: border-box; resize: vertical;',
	'  font-family: var(--font-mono, monospace); font-size: 12px; line-height: 1.5;',
	'  background: var(--background-color-low); color: var(--text-color-high);',
	'  border: 1px solid var(--border-color-medium); border-radius: 6px;',
	'  padding: 10px 12px; white-space: pre; overflow: auto;',
	'}',

	/* Page actions spacing and auto-hide on overview/log tabs */
	'#cbi-aria2 ~ .cbi-page-actions {',
	'  margin-top: 16px !important; border-radius: 10px;',
	'  border: 1px solid var(--border-color-low); padding: 12px 16px !important;',
	'  background: var(--background-color-high);',
	'}',
	'#cbi-aria2:has([data-tab="overview"][data-tab-active="true"]) ~ .cbi-page-actions,',
	'#cbi-aria2:has([data-tab="log"][data-tab-active="true"]) ~ .cbi-page-actions {',
	'  display: none !important;',
	'}',

	/* Floating single-slot toast */
	'.app-toast {',
	'  position: fixed; top: 18px; right: 18px; z-index: 2000;',
	'  max-width: min(380px, calc(100vw - 36px));',
	'  padding: 10px 14px; border-radius: 6px; font-size: 12.5px; font-weight: 500;',
	'  border: 1px solid var(--border-color-medium);',
	'  background: var(--background-color-high); color: var(--text-color-high);',
	'  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.16);',
	'  transition: opacity 0.2s ease, transform 0.2s ease;',
	'}',
	'.app-toast.is-ok {',
	'  border-color: rgba(var(--success-color-high-rgb), 0.38);',
	'  background: var(--background-color-high); color: var(--success-color-low);',
	'}',
	'.app-toast.is-warn {',
	'  border-color: color-mix(in srgb, var(--warn-color-high) 45%, transparent);',
	'  background: var(--background-color-high); color: var(--text-color-high);',
	'}',
	'.app-toast.is-err {',
	'  border-color: rgba(var(--error-color-high-rgb), 0.38);',
	'  background: var(--background-color-high); color: var(--error-color-low);',
	'}',
	':root[data-darkmode="true"] .app-toast.is-ok { color: var(--success-color-high); }',
	':root[data-darkmode="true"] .app-toast.is-err { color: var(--error-color-high); }',

	/* Modals */
	'#modal_overlay > .modal, #modal_overlay > .modal.cbi-modal {',
	'  border-radius: 10px; padding: 18px 22px 14px 22px;',
	'  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16);',
	'  border: 1px solid var(--border-color-low);',
	'  background: var(--background-color-high);',
	'  overflow: hidden;',
	'}',
	'#modal_overlay > .modal > h4, #modal_overlay > .modal.cbi-modal > h4 {',
	'  margin: -18px -22px 16px -22px; padding: 14px 22px;',
	'  width: auto !important; max-width: none !important; box-sizing: border-box;',
	'  border-radius: 10px 10px 0 0;',
	'  background: var(--background-color-medium);',
	'  border-bottom: 1px solid var(--border-color-low);',
	'  font-size: 15px; font-weight: 600; color: var(--text-color-high);',
	'}',
	'#modal_overlay > .modal > .button-row, #modal_overlay > .modal > .right,',
	'#modal_overlay > .modal.cbi-modal > .button-row, #modal_overlay > .modal.cbi-modal > .right {',
	'  margin: 14px -22px -14px -22px; padding: 12px 22px;',
	'  width: auto !important; max-width: none !important; box-sizing: border-box;',
	'  border-radius: 0 0 10px 10px;',
	'  background: var(--background-color-medium);',
	'  border-top: 1px solid var(--border-color-low);',
	'}',

	/* Tablet breakpoint <= 860px */
	'@media screen and (max-width: 860px) {',
	'  .app-summary-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }',
	'}',

	/* Mobile breakpoint <= 768px */
	'@media screen and (max-width: 768px), screen and (max-device-width: 600px) {',
	'  #cbi-aria2 ul.cbi-tabmenu > li { flex: 1 1 0%; text-align: center; }',
	'  #cbi-aria2 ul.cbi-tabmenu > li > a { width: 100%; box-sizing: border-box; text-align: center; padding: 6px 8px; }',
	'  #cbi-aria2 input:not([type="checkbox"]):not([type="radio"]),',
	'  #cbi-aria2 select,',
	'  #cbi-aria2 textarea:not(.app-log-textarea) {',
	'    font-size: 16px !important; min-height: 36px; box-sizing: border-box;',
	'  }',
	'  #cbi-aria2 input[type="checkbox"], #cbi-aria2 input[type="radio"] { width: 18px; height: 18px; }',
	'  .app-log-textarea {',
	'    font-size: 11.5px !important; line-height: 1.45; white-space: pre-wrap; word-break: break-all; height: 380px;',
	'  }',
	'  .app-summary-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }',
	'  .app-card { min-height: 76px; padding: 10px 12px; }',
	'  .app-card-main { font-size: 14px; }',
	'  .app-toolbar { width: 100%; display: flex; flex-wrap: wrap; gap: 6px; }',
	'  .app-toolbar .btn { flex: 1 1 0%; min-width: 84px; min-height: 34px; text-align: center; }',
	'  .app-toolbar .app-btn-console { flex: 1 1 100%; }',
	'  .app-log-filter { width: 100% !important; flex: 1 1 100%; }',
	'  .app-form-card-body > .cbi-value { flex-direction: column !important; gap: 6px !important; }',
	'  .app-form-card-body > .cbi-value > label.cbi-value-title { flex: 0 0 auto !important; width: 100% !important; padding-top: 0 !important; }',
	'  .app-form-card-body > .cbi-value > .cbi-value-field { display: flex !important; flex-direction: column !important; align-items: stretch !important; width: 100% !important; }',
	'  .app-form-card-body > .cbi-value > .cbi-value-field > input.cbi-input-text,',
	'  .app-form-card-body > .cbi-value > .cbi-value-field > input.cbi-input-password,',
	'  .app-form-card-body > .cbi-value > .cbi-value-field > select.cbi-input-select,',
	'  .app-form-card-body > .cbi-value > .cbi-value-field > .cbi-dropdown,',
	'  .app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist),',
	'  .app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist) > input,',
	'  .app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist) > select,',
	'  .app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist) > .cbi-select,',
	'  .app-form-card-body > .cbi-value > .cbi-value-field > div[id]:not(.cbi-checkbox):not(.cbi-dynlist) > .cbi-dropdown,',
	'  .app-form-card-body > .cbi-value > .cbi-value-field .control-group:not(.add-item),',
	'  .app-form-card-body .app-input-row > div[id]:not(.cbi-checkbox):not(.cbi-dynlist):not(.app-right-meta),',
	'  .app-form-card-body .app-input-row > div[id]:not(.cbi-checkbox):not(.cbi-dynlist):not(.app-right-meta) > select,',
	'  .app-form-card-body .app-input-row > div[id]:not(.cbi-checkbox):not(.cbi-dynlist):not(.app-right-meta) > input {',
	'    width: 100% !important; max-width: 100% !important;',
	'  }',
	'  .app-form-card-body .app-input-row { display: flex; flex-direction: column; align-items: stretch; gap: 6px; }',
	'  .app-form-card-body .app-right-meta { flex-direction: column; align-items: flex-start; gap: 4px; }',
	'  .app-form-card-body .app-right-meta > .cbi-value-description,',
	'  .app-form-card-body .cbi-value-description { flex: 0 0 auto; width: 100%; }',
	'  /* Cardified storage table */',
	'  .app-data-table .table-titles { display: none !important; }',
	'  .app-storage-body { display: block; }',
	'  .app-data-table .tr:not(.table-titles):not(.placeholder) {',
	'    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px 10px; padding: 10px 12px;',
	'  }',
	'  .app-data-table .td { padding: 2px 0; white-space: normal; word-break: break-word; }',
	'  .app-data-table .td:first-child { grid-column: 1 / -1; font-weight: 600; }',
	'  .app-data-table .td[data-title]::before {',
	'    content: attr(data-title); display: block; font-size: 10.5px; font-weight: 600;',
	'    color: var(--text-color-medium); margin-bottom: 1px;',
	'  }',
	'  #modal_overlay > .modal, #modal_overlay > .modal.cbi-modal {',
	'    width: calc(100vw - 20px) !important; margin: 10px auto; padding: 14px 14px 12px 14px;',
	'  }',
	'  #modal_overlay > .modal > h4, #modal_overlay > .modal.cbi-modal > h4 {',
	'    margin: -14px -14px 12px -14px; padding: 12px 14px;',
	'  }',
	'  #modal_overlay > .modal > .button-row, #modal_overlay > .modal > .right,',
	'  #modal_overlay > .modal.cbi-modal > .button-row, #modal_overlay > .modal.cbi-modal > .right {',
	'    margin: 12px -14px -12px -14px; padding: 10px 14px;',
	'  }',
	'}',

	/* Very narrow <= 520px */
	'@media screen and (max-width: 520px) {',
	'  #modal_overlay > .modal > .button-row .btn, #modal_overlay > .modal > .right .btn { flex: 1 1 auto; }',
	'}',

	/* Ultra-narrow <= 340px */
	'@media screen and (max-width: 340px) {',
	'  .app-summary-grid { grid-template-columns: 1fr; }',
	'  .app-data-table .tr:not(.table-titles):not(.placeholder) { grid-template-columns: 1fr; }',
	'}'
].join('\n');

function ensureStyle() {
	if (document.getElementById(STYLE_ID)) return;
	document.head.appendChild(E('style', { 'id': STYLE_ID }, LUCI_CSS));
}

function stripAnsi(str) {
	return String(str || '').replace(/\x1b\[[0-9;]*[A-Za-z]/g, '');
}

function safeJsonParse(raw, fallback) {
	try {
		return JSON.parse((raw || '').trim());
	} catch (e) {
		return fallback;
	}
}

function parseAvailablePartitions(dfOutput) {
	var lines = (dfOutput || '').trim().split('\n');
	var partitions = [];
	var minBlocks = 4 * 1024 * 1024;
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
				mount: mountPoint,
				targetDir: targetDir,
				total1k: total1k,
				avail1k: avail1k,
				totalGB: totalGB,
				availGB: availGB,
				typeTag: typeTag,
				priority: pri,
				attrLabel: _('%s GB free / %s GB · %s').format(availGB, totalGB, typeTag)
			});
		}
	}

	partitions.sort(function (a, b) {
		if (a.priority !== b.priority) return a.priority - b.priority;
		return b.total1k - a.total1k;
	});

	return partitions;
}

var toastEl = null;
var toastTimer = null;
function showToast(msg, variant, delayMs) {
	if (!toastEl || !toastEl.isConnected) {
		toastEl = E('div', { 'class': 'app-toast', 'role': 'status' });
		document.body.appendChild(toastEl);
	}
	if (toastTimer) {
		window.clearTimeout(toastTimer);
		toastTimer = null;
	}
	toastEl.className = 'app-toast' + (variant ? (' is-' + variant) : '');
	toastEl.textContent = String(msg || '');
	toastEl.style.opacity = '1';
	toastEl.style.transform = 'translateY(0)';
	var ms = (typeof delayMs === 'number') ? delayMs : 3200;
	if (ms > 0) {
		toastTimer = window.setTimeout(function () {
			if (toastEl) {
				toastEl.style.opacity = '0';
				toastEl.style.transform = 'translateY(-6px)';
			}
			toastTimer = null;
		}, ms);
	}
}

var CBIDownloadDirectory = form.ListValue.extend({
	renderWidget: function (section_id, option_index, cfgvalue) {
		var selectNode = form.ListValue.prototype.renderWidget.apply(this, arguments);
		var attrMap = this.attrMap || {};
		var currentVal = cfgvalue || uci.get('aria2', section_id, 'dir') || '';
		var initialAttr = attrMap[currentVal] || '';

		var badgeNode = E('span', {
			'class': 'app-req-tag',
			'id': 'ariox_dir_attr_badge',
			'style': initialAttr ? '' : 'display:none;'
		}, initialAttr);

		selectNode.addEventListener('change', function (ev) {
			var val = ev.target.value;
			var label = attrMap[val] || '';
			badgeNode.textContent = label;
			badgeNode.style.display = label ? '' : 'none';
		});

		return E('div', { 'class': 'app-input-row' }, [
			selectNode,
			E('div', { 'class': 'app-right-meta' }, [ badgeNode ])
		]);
	}
});

return view.extend({
	load: function () {
		try {
			var navEntries = window.performance && window.performance.getEntriesByType
				? window.performance.getEntriesByType('navigation')
				: [];
			var navType = (navEntries && navEntries[0]) ? navEntries[0].type : '';
			var refPath = '';
			if (document.referrer) {
				try {
					refPath = new URL(document.referrer).pathname;
				} catch (e) {}
			}
			if (navType !== 'reload' && refPath !== window.location.pathname) {
				if (session && typeof session.setLocalData === 'function') {
					session.setLocalData('tab', null);
				}
			}
		} catch (e) {}

		return Promise.all([
			uci.load('aria2'),
			uci.load('firewall'),
			uci.load('luci'),
			fs.exec('/bin/df', ['-k']).catch(function () { return { stdout: '' }; }),
			fs.exec('/usr/bin/ariox-firewall', ['status']).catch(function () { return { stdout: '{"open":false,"port":"6880"}' }; }),
			callServiceList('aria2', ['instances', 'aria2.main']).catch(function () { return {}; }),
			fs.exec('/usr/bin/ariox-service', ['stats']).catch(function () { return { stdout: '{"running":false,"statsAvailable":false,"downloadingCount":0,"completedCount":0}' }; }),
			fs.read('/var/log/aria2.log').catch(function () { return ''; })
		]);
	},

	render: function (res) {
		ensureStyle();

		var self = this;
		var partitions = parseAvailablePartitions((res[3] && res[3].stdout) || '');
		var initFirewall = safeJsonParse((res[4] && res[4].stdout) || '', { open: false, port: '6880' });
		var initService = res[5] || {};
		var initStats = safeJsonParse((res[6] && res[6].stdout) || '', {
			running: !!initService.running,
			statsAvailable: false,
			downloadingCount: 0,
			completedCount: 0
		});
		var initLogRaw = (res[7] || '');

		var state = {
			running: !!initService.running || !!initStats.running,
			statsAvailable: !!initStats.statsAvailable,
			downloadingCount: parseInt(initStats.downloadingCount, 10) || 0,
			completedCount: parseInt(initStats.completedCount, 10) || 0,
			fwOpen: !!initFirewall.open,
			fwPort: String(initFirewall.port || uci.get('aria2', 'main', 'web_port') || '6880'),
			partitions: partitions,
			logRaw: initLogRaw,
			bannerOverride: null,
			actionBusy: false,
			pollInFlight: false,
			logPollInFlight: false
		};

		var m = new form.Map('aria2', _('Ariox Downloader'),
			_('High-speed download engine with an independent HTTPS web console.')
		);

		var s = m.section(form.NamedSection, 'main', 'aria2');
		s.addremove = false;
		s.anonymous = true;

		s.tab('overview', _('Overview'));
		s.tab('settings', _('Settings'));
		s.tab('log', _('System Log'));

		/* Placeholder DummyValues so OpenWrt 25.12 never hides custom-populated tabs */
		s.taboption('overview', form.DummyValue, '_overview');
		s.taboption('log', form.DummyValue, '_log');

		/* Settings Tab options */
		var o_dir = s.taboption('settings', CBIDownloadDirectory, 'dir', _('Download directory'));
		o_dir.rmempty = false;
		o_dir.attrMap = {};

		var currentDir = uci.get('aria2', 'main', 'dir') || '';
		var hasConfiguredMatch = false;

		if (partitions.length > 0) {
			partitions.forEach(function (p) {
				o_dir.value(p.targetDir, p.targetDir);
				o_dir.attrMap[p.targetDir] = p.attrLabel;
				if (currentDir === p.targetDir || currentDir === p.mount) {
					hasConfiguredMatch = true;
				}
			});
			if (currentDir && !hasConfiguredMatch && !currentDir.startsWith('/tmp') && !currentDir.startsWith('/rom') && !currentDir.startsWith('/overlay') && currentDir !== '/') {
				o_dir.value(currentDir, currentDir);
				o_dir.attrMap[currentDir] = _('Custom Path');
			}
			o_dir.description = _('Data storage partition (>= 4GB); system partitions excluded.');
		} else {
			o_dir.value('', _('None (No storage partition >= 4GB found)'));
			o_dir.attrMap[''] = '';
			o_dir.description = _('No storage partition >= 4GB detected.');
		}

		var o_user = s.taboption('settings', widgets.UserSelect, 'user', _('Run daemon as user'),
			_('System account used by the background engine.')
		);
		o_user.default = 'aria2';

		var o_web_port = s.taboption('settings', form.Value, 'web_port', _('Web Console Port'),
			_('HTTPS port for the independent web console.')
		);
		o_web_port.datatype = 'port';
		o_web_port.default = '6880';
		o_web_port.rmempty = false;
		o_web_port.write = function (section_id, formvalue) {
			uci.set('aria2', 'main', 'web_port', formvalue);
			var rules = uci.sections('firewall', 'rule') || [];
			for (var i = 0; i < rules.length; i++) {
				if (rules[i].name === 'Allow-Ariox-Web') {
					uci.set('firewall', rules[i]['.name'], 'dest_port', String(formvalue));
				}
			}
		};

		var o_web_user = s.taboption('settings', form.Value, 'web_user', _('Web Login Username'),
			_('Username for direct web console sign-in.')
		);
		o_web_user.placeholder = 'ariox';
		o_web_user.default = 'ariox';
		o_web_user.rmempty = false;

		var o_secret = s.taboption('settings', form.Value, 'rpc_secret', _('Web Login Password'),
			_('Password for direct sign-in; auto-authenticated from LuCI.')
		);
		o_secret.password = true;
		o_secret.rmempty = true;

		/* Refs updated on each enhanceMap pass */
		var refs = {};
		var bannerTimer = null;

		function getWebUrl() {
			var webPort = uci.get('aria2', 'main', 'web_port') || '6880';
			var secret = uci.get('aria2', 'main', 'rpc_secret') || '';
			var sysLang = (L.env && L.env.lang && L.env.lang !== 'auto')
				? L.env.lang
				: (uci.get('luci', 'main', 'lang') || 'auto');
			if (sysLang === 'auto') {
				var navLang = (navigator.language || '').toLowerCase();
				sysLang = (navLang.indexOf('zh') !== -1) ? 'zh-CN' : 'en';
			}
			var q = [];
			if (secret) q.push('token=' + encodeURIComponent(secret));
			if (sysLang) q.push('lang=' + encodeURIComponent(sysLang));
			return 'https://' + window.location.hostname + ':' + webPort + '/' + (q.length ? ('?' + q.join('&')) : '');
		}

		function setBannerOverride(text, level, ms) {
			if (bannerTimer) {
				window.clearTimeout(bannerTimer);
				bannerTimer = null;
			}
			state.bannerOverride = { text: text, level: level || 'ok' };
			applyState(false);
			if (ms !== 0) {
				bannerTimer = window.setTimeout(function () {
					state.bannerOverride = null;
					bannerTimer = null;
					applyState(false);
				}, ms || 4000);
			}
		}

		function applyState(force) {
			if (!force && (!refs.overviewRoot || !refs.overviewRoot.isConnected)) return;

			var running = !!state.running;
			var webPort = String(uci.get('aria2', 'main', 'web_port') || '6880');
			var rpcPort = String(uci.get('aria2', 'main', 'rpc_listen_port') || '6800');
			var webUser = String(uci.get('aria2', 'main', 'web_user') || 'ariox');
			var runUser = String(uci.get('aria2', 'main', 'user') || 'aria2');
			var activeDir = String(uci.get('aria2', 'main', 'dir') || '');

			/* Title bar badge */
			if (refs.titleBadge) {
				refs.titleBadge.className = 'app-dot app-title-badge ' + (running ? 'app-dot-ok' : 'app-dot-err');
				refs.titleBadge.textContent = running ? _('Running') : _('Stopped');
			}

			/* Toolbar mutually exclusive buttons */
			if (refs.btnStart) refs.btnStart.style.display = running ? 'none' : '';
			if (refs.btnStop) refs.btnStop.style.display = running ? '' : 'none';
			if (refs.btnRestart) refs.btnRestart.style.display = running ? '' : 'none';
			if (refs.btnConsole) refs.btnConsole.style.display = running ? '' : 'none';

			/* Disabled during busy action */
			[refs.btnStart, refs.btnStop, refs.btnRestart, refs.btnFw].forEach(function (b) {
				if (b) b.disabled = !!state.actionBusy;
			});

			/* Card 1: Download Engine */
			if (refs.cardEngine) {
				refs.cardEngine.className = 'app-card ' + (running ? 'tone-ok' : 'tone-err');
				refs.engineBadge.className = 'app-dot ' + (running ? 'app-dot-ok' : 'app-dot-err');
				refs.engineBadge.textContent = running ? _('Running') : _('Stopped');
				refs.engineMain.textContent = _('RPC :%s').format(rpcPort);
				refs.engineSub.textContent = _('User: %s').format(runUser);
			}

			/* Card 2: Download Tasks */
			if (refs.cardTasks) {
				var synced = running && state.statsAvailable;
				refs.cardTasks.className = 'app-card ' + (synced ? 'tone-info' : '');
				refs.tasksBadge.className = 'app-dot ' + (synced ? 'app-dot-info' : 'app-dot-muted');
				refs.tasksBadge.textContent = synced ? _('Synced') : _('Offline');
				refs.tasksMain.textContent = _('Downloading: %d').format(state.downloadingCount);
				refs.tasksSub.textContent = _('Completed: %d').format(state.completedCount);
			}

			/* Card 3: Web Console */
			if (refs.cardWeb) {
				refs.cardWeb.className = 'app-card ' + (running ? 'tone-ok' : '');
				refs.webBadge.className = 'app-dot ' + (running ? 'app-dot-ok' : 'app-dot-muted');
				refs.webBadge.textContent = running ? _('Ready') : _('Offline');
				refs.webMain.textContent = _('HTTPS :%s').format(webPort);
				refs.webSub.textContent = _('User: %s').format(webUser);
			}

			/* Card 4: WAN Access */
			if (refs.cardFw) {
				var open = !!state.fwOpen;
				refs.cardFw.className = 'app-card ' + (open ? 'tone-warn' : '');
				refs.fwBadge.className = 'app-dot ' + (open ? 'app-dot-warn' : 'app-dot-muted');
				refs.fwBadge.textContent = open ? _('Allowed') : _('Closed');
				refs.fwMain.textContent = open ? _('WAN Accessible') : _('LAN Only');
				refs.fwSub.textContent = _('Port %s').format(state.fwPort || webPort);
				if (refs.btnFw) {
					refs.btnFw.textContent = open ? _('Close Port') : _('Open Port');
					refs.btnFw.className = 'btn cbi-button app-card-btn ' + (open ? 'cbi-button-reset' : 'cbi-button-action');
				}
			}

			/* Three-state status banner */
			if (refs.banner) {
				if (state.bannerOverride) {
					refs.banner.className = 'app-status-banner is-' + state.bannerOverride.level;
					refs.banner.textContent = state.bannerOverride.text;
				} else if (!running) {
					refs.banner.className = 'app-status-banner is-err';
					refs.banner.textContent = _('Service is stopped. Click "Start Service" to enable downloads and the web console.');
				} else if (state.fwOpen) {
					refs.banner.className = 'app-status-banner is-warn';
					refs.banner.textContent = _('Service is running with WAN port %s/TCP exposed. Ensure a strong password is configured.').format(state.fwPort || webPort);
				} else {
					refs.banner.className = 'app-status-banner is-ok';
					refs.banner.textContent = _('Service is running normally and restricted to LAN access.');
				}
			}

			/* Storage partitions table (4 columns, no block device column) */
			if (refs.storageBody && refs.storageCount) {
				refs.storageCount.textContent = String(state.partitions.length);
				if (state.partitions.length === 0) {
					dom.content(refs.storageBody, [
						E('div', { 'class': 'tr placeholder' }, [
							E('div', { 'class': 'td', 'style': 'grid-column: 1 / -1;' }, _('No storage partition >= 4GB detected.'))
						])
					]);
				} else {
					var rows = state.partitions.map(function (p) {
						var inUse = (activeDir === p.targetDir || activeDir === p.mount);
						return E('div', { 'class': 'tr' }, [
							E('div', { 'class': 'td app-mono', 'data-title': _('Target Directory') }, p.targetDir),
							E('div', { 'class': 'td is-nowrap', 'data-title': _('Type') }, p.typeTag),
							E('div', { 'class': 'td is-nowrap app-mono', 'data-title': _('Available / Total') }, p.availGB + ' GB / ' + p.totalGB + ' GB'),
							E('div', { 'class': 'td is-nowrap', 'data-title': _('Status') }, [
								E('span', { 'class': 'app-tag ' + (inUse ? 'app-tag-ok' : 'app-tag-muted') },
									inUse ? _('In Use') : _('Available'))
							])
						]);
					});
					dom.content(refs.storageBody, rows);
				}
			}
		}

		function renderLogText(scrollToBottom) {
			if (!refs.logTextarea) return;
			var raw = stripAnsi(state.logRaw || '');
			var filter = (refs.logFilter && refs.logFilter.value || '').trim().toLowerCase();
			var lines = raw.trim() ? raw.trim().split('\n') : [];
			if (filter) {
				lines = lines.filter(function (l) { return l.toLowerCase().indexOf(filter) !== -1; });
			}
			var nearBottom = (refs.logTextarea.scrollHeight - refs.logTextarea.scrollTop - refs.logTextarea.clientHeight) < 24;
			refs.logTextarea.value = lines.length > 0 ? lines.join('\n') : _('No log entries recorded.');
			if (refs.logCount) refs.logCount.textContent = String(lines.length);
			if (scrollToBottom || nearBottom) {
				refs.logTextarea.scrollTop = refs.logTextarea.scrollHeight;
			}
		}

		function refreshLogs(scrollToBottom) {
			if (state.logPollInFlight) return Promise.resolve();
			state.logPollInFlight = true;
			return fs.read('/var/log/aria2.log').then(function (content) {
				state.logRaw = content || '';
				renderLogText(scrollToBottom);
			}).catch(function () {
				state.logRaw = '';
				if (refs.logTextarea) refs.logTextarea.value = _('No log file or entries (/var/log/aria2.log)');
				if (refs.logCount) refs.logCount.textContent = '0';
			}).then(function () {
				state.logPollInFlight = false;
			});
		}

		function refreshStatus() {
			if (state.actionBusy || state.pollInFlight) return Promise.resolve();
			if (!refs.overviewRoot || !refs.overviewRoot.isConnected) return Promise.resolve();
			state.pollInFlight = true;
			return Promise.all([
				callServiceList('aria2', ['instances', 'aria2.main']).catch(function () { return null; }),
				fs.exec('/usr/bin/ariox-service', ['stats']).catch(function () { return null; }),
				fs.exec('/usr/bin/ariox-firewall', ['status']).catch(function () { return null; })
			]).then(function (arr) {
				if (state.actionBusy) return;
				if (arr[0] !== null) {
					state.running = !!arr[0].running;
				}
				if (arr[1] && arr[1].stdout) {
					var st = safeJsonParse(arr[1].stdout, null);
					if (st) {
						if (st.running !== undefined) state.running = !!st.running;
						state.statsAvailable = !!st.statsAvailable;
						state.downloadingCount = parseInt(st.downloadingCount, 10) || 0;
						state.completedCount = parseInt(st.completedCount, 10) || 0;
					}
				}
				if (arr[2] && arr[2].stdout) {
					var fw = safeJsonParse(arr[2].stdout, null);
					if (fw) {
						state.fwOpen = !!fw.open;
						if (fw.port) state.fwPort = String(fw.port);
					}
				}
				applyState(false);
			}).then(function () {
				state.pollInFlight = false;
			}, function () {
				state.pollInFlight = false;
			});
		}

		function runServiceAction(action) {
			if (state.actionBusy) return;
			state.actionBusy = true;
			applyState(false);

			var msgMap = {
				start: _('Starting service...'),
				stop: _('Stopping service...'),
				restart: _('Restarting service...')
			};
			setBannerOverride(msgMap[action] || _('Applying...'), 'warn', 0);

			fs.exec('/usr/bin/ariox-service', [action]).then(function (execRes) {
				var parsed = safeJsonParse((execRes && execRes.stdout) || '', {});
				if (parsed.running !== undefined) {
					state.running = !!parsed.running;
				} else {
					state.running = (action !== 'stop');
				}
				state.statsAvailable = false;
				return uci.load('aria2').then(function () {
					if (ui && ui.changes && typeof ui.changes.init === 'function') {
						ui.changes.init();
					}
				}).catch(function () {});
			}).then(function () {
				state.actionBusy = false;
				if (action === 'stop') {
					setBannerOverride(_('Service stopped.'), 'ok', 3500);
				} else if (state.running) {
					setBannerOverride(action === 'restart' ? _('Service restarted.') : _('Service started.'), 'ok', 3500);
				} else {
					setBannerOverride(_('Failed to start service. Check System Log.'), 'err', 5000);
				}
				return refreshStatus();
			}).catch(function () {
				state.actionBusy = false;
				setBannerOverride(_('Service action failed.'), 'err', 5000);
				applyState(false);
			});
		}

		function toggleFirewall() {
			if (state.actionBusy) return;
			state.actionBusy = true;
			applyState(false);

			var currentPort = String(uci.get('aria2', 'main', 'web_port') || state.fwPort || '6880');
			var action = state.fwOpen ? 'close' : 'open';
			setBannerOverride(_('Applying firewall configuration...'), 'warn', 0);

			fs.exec('/usr/bin/ariox-firewall', [action, currentPort]).then(function (execRes) {
				var parsed = safeJsonParse((execRes && execRes.stdout) || '', {});
				if ((execRes && execRes.code !== 0) || parsed.success === false) {
					var errText = _('Failed to update firewall rule: %s').format(parsed.error || (execRes && execRes.stderr) || _('Unknown error'));
					state.actionBusy = false;
					setBannerOverride(errText, 'err', 5000);
					return;
				}
				state.fwOpen = (parsed.open !== undefined) ? !!parsed.open : (action === 'open');
				state.fwPort = String(parsed.port || currentPort);
				state.actionBusy = false;
				setBannerOverride(
					state.fwOpen
						? _('WAN port %s/TCP opened.').format(state.fwPort)
						: _('WAN access closed (LAN only).'),
					'ok',
					3500
				);
			}).catch(function (err) {
				state.actionBusy = false;
				setBannerOverride(_('Failed to update firewall rule: %s').format((err && err.message) || err || _('Unknown error')), 'err', 5000);
			});
		}

		function syncActionsVisibility(mapNode) {
			var root = mapNode || document.getElementById('cbi-aria2');
			if (!root) return;
			var actions = root.parentNode ? root.parentNode.querySelector('.cbi-page-actions') : null;
			if (!actions) return;
			var activeTab = root.querySelector('div[data-tab][data-tab-active="true"]');
			var tabName = activeTab ? activeTab.getAttribute('data-tab') : 'overview';
			actions.style.display = (tabName === 'settings') ? '' : 'none';
		}

		function ensureTitleBox(mapNode) {
			var root = mapNode || document.getElementById('cbi-aria2');
			if (!root || !root.parentNode) return;
			var existing = root.parentNode.querySelector('.app-title-box');
			if (!existing) {
				refs.titleBadge = E('span', { 'class': 'app-dot app-title-badge app-dot-err' }, _('Stopped'));
				var titleBox = E('div', { 'class': 'app-title-box' }, [
					E('div', { 'class': 'app-title-row' }, [
						E('h2', {}, _('Ariox Downloader')),
						refs.titleBadge
					]),
					E('p', { 'class': 'app-title-desc' },
						_('High-speed download engine with an independent HTTPS web console.'))
				]);
				root.parentNode.insertBefore(titleBox, root);
			} else {
				refs.titleBadge = existing.querySelector('.app-title-badge');
			}
			applyState(true);
		}

		function enhanceMap(mapNode) {
			if (!mapNode) return mapNode;
			ensureStyle();

			/* 1. Independent title card above tabmenu (also retried after DOM attach) */
			ensureTitleBox(mapNode);

			/* 2. Build Overview tab */
			var overviewTab = mapNode.querySelector('div[data-tab="overview"]');
			if (overviewTab && !overviewTab.querySelector('.app-overview-wrap')) {
				refs.btnStart = E('button', {
					'type': 'button',
					'class': 'btn cbi-button cbi-button-action',
					'click': function (ev) { ev.preventDefault(); runServiceAction('start'); }
				}, _('Start Service'));

				refs.btnStop = E('button', {
					'type': 'button',
					'class': 'btn cbi-button cbi-button-negative',
					'click': function (ev) { ev.preventDefault(); runServiceAction('stop'); }
				}, _('Stop Service'));

				refs.btnRestart = E('button', {
					'type': 'button',
					'class': 'btn cbi-button cbi-button-neutral',
					'click': function (ev) { ev.preventDefault(); runServiceAction('restart'); }
				}, _('Restart'));

				refs.btnConsole = E('button', {
					'type': 'button',
					'class': 'btn cbi-button cbi-button-action app-btn-console',
					'click': function (ev) {
						ev.preventDefault();
						/* Open directly without triggering proxy/nginx reload */
						window.open(getWebUrl(), '_blank', 'noopener');
					}
				}, _('Download Console'));

				refs.engineBadge = E('span', { 'class': 'app-dot app-dot-err' });
				refs.engineMain = E('div', { 'class': 'app-card-main' });
				refs.engineSub = E('div', { 'class': 'app-card-sub' });
				refs.cardEngine = E('div', { 'class': 'app-card' }, [
					E('div', { 'class': 'app-card-head' }, [
						E('span', { 'class': 'app-card-title' }, _('Download Engine')),
						refs.engineBadge
					]),
					E('div', { 'class': 'app-card-body' }, [
						refs.engineMain,
						E('div', { 'class': 'app-card-foot' }, [ refs.engineSub ])
					])
				]);

				refs.tasksBadge = E('span', { 'class': 'app-dot app-dot-muted' });
				refs.tasksMain = E('div', { 'class': 'app-card-main' });
				refs.tasksSub = E('div', { 'class': 'app-card-sub' });
				refs.cardTasks = E('div', { 'class': 'app-card' }, [
					E('div', { 'class': 'app-card-head' }, [
						E('span', { 'class': 'app-card-title' }, _('Download Tasks')),
						refs.tasksBadge
					]),
					E('div', { 'class': 'app-card-body' }, [
						refs.tasksMain,
						E('div', { 'class': 'app-card-foot' }, [ refs.tasksSub ])
					])
				]);

				refs.webBadge = E('span', { 'class': 'app-dot app-dot-muted' });
				refs.webMain = E('div', { 'class': 'app-card-main' });
				refs.webSub = E('div', { 'class': 'app-card-sub' });
				refs.cardWeb = E('div', { 'class': 'app-card' }, [
					E('div', { 'class': 'app-card-head' }, [
						E('span', { 'class': 'app-card-title' }, _('Web Console')),
						refs.webBadge
					]),
					E('div', { 'class': 'app-card-body' }, [
						refs.webMain,
						E('div', { 'class': 'app-card-foot' }, [ refs.webSub ])
					])
				]);

				refs.fwBadge = E('span', { 'class': 'app-dot app-dot-muted' });
				refs.fwMain = E('div', { 'class': 'app-card-main' });
				refs.fwSub = E('div', { 'class': 'app-card-sub' });
				refs.btnFw = E('button', {
					'type': 'button',
					'class': 'btn cbi-button cbi-button-action app-card-btn',
					'click': function (ev) { ev.preventDefault(); toggleFirewall(); }
				}, _('Open Port'));
				refs.cardFw = E('div', { 'class': 'app-card' }, [
					E('div', { 'class': 'app-card-head' }, [
						E('span', { 'class': 'app-card-title' }, _('WAN Access')),
						refs.fwBadge
					]),
					E('div', { 'class': 'app-card-body' }, [
						refs.fwMain,
						E('div', { 'class': 'app-card-foot' }, [ refs.fwSub, refs.btnFw ])
					])
				]);

				refs.banner = E('div', { 'class': 'app-status-banner' });
				refs.storageCount = E('span', { 'class': 'app-count-pill' }, '0');
				refs.storageBody = E('div', { 'class': 'app-storage-body' });

				refs.overviewRoot = E('div', { 'class': 'app-overview-wrap' }, [
					E('div', { 'class': 'app-panel' }, [
						E('div', { 'class': 'app-header-bar' }, [
							E('div', { 'class': 'app-header-left' }, [
								E('h3', {}, _('Service Status'))
							]),
							E('div', { 'class': 'app-toolbar' }, [
								refs.btnStart,
								refs.btnStop,
								refs.btnRestart,
								refs.btnConsole
							])
						]),
						E('div', { 'class': 'app-summary-grid' }, [
							refs.cardEngine,
							refs.cardTasks,
							refs.cardWeb,
							refs.cardFw
						]),
						refs.banner
					]),
					E('div', { 'class': 'app-tables-box' }, [
						E('div', { 'class': 'app-panel-head' }, [
							E('span', {}, _('Storage Partitions')),
							refs.storageCount
						]),
						E('div', { 'class': 'app-panel-body' }, [
							E('div', { 'class': 'table app-data-table' }, [
								E('div', { 'class': 'tr table-titles' }, [
									E('div', { 'class': 'th' }, _('Target Directory')),
									E('div', { 'class': 'th' }, _('Type')),
									E('div', { 'class': 'th' }, _('Available / Total')),
									E('div', { 'class': 'th' }, _('Status'))
								]),
								refs.storageBody
							])
						])
					])
				]);

				dom.content(overviewTab, refs.overviewRoot);
			}

			/* 3. Group Settings tab into cards and migrate sibling description into .app-right-meta */
			var settingsTab = mapNode.querySelector('div[data-tab="settings"]');
			if (settingsTab && !settingsTab.querySelector('.app-outer-box')) {
				var storageCardBody = E('div', { 'class': 'app-form-card-body' });
				var webCardBody = E('div', { 'class': 'app-form-card-body' });

				var storageRows = ['dir', 'user'];
				var webRows = ['web_port', 'web_user', 'rpc_secret'];

				storageRows.forEach(function (name) {
					var row = settingsTab.querySelector('#cbi-aria2-main-' + name);
					if (row) storageCardBody.appendChild(row);
				});
				webRows.forEach(function (name) {
					var row = settingsTab.querySelector('#cbi-aria2-main-' + name);
					if (row) webCardBody.appendChild(row);
				});

				/* Move sibling .cbi-value-description inside .app-right-meta */
				var dirField = storageCardBody.querySelector('#cbi-aria2-main-dir > .cbi-value-field');
				if (dirField) {
					var rightMeta = dirField.querySelector('.app-right-meta');
					var siblingDesc = dirField.querySelector(':scope > .cbi-value-description');
					if (rightMeta && siblingDesc) {
						rightMeta.appendChild(siblingDesc);
					}
				}

				var grouped = E('div', { 'class': 'app-outer-box' }, [
					E('div', { 'class': 'app-tab-grouped' }, [
						E('div', { 'class': 'app-form-card' }, [
							E('div', { 'class': 'app-form-card-head' }, [
								E('div', { 'class': 'app-form-card-title' }, _('Storage & Runtime')),
								E('div', { 'class': 'app-form-card-desc' }, _('Download target partition and daemon execution user.'))
							]),
							storageCardBody
						]),
						E('div', { 'class': 'app-form-card' }, [
							E('div', { 'class': 'app-form-card-head' }, [
								E('div', { 'class': 'app-form-card-title' }, _('Web Console Access')),
								E('div', { 'class': 'app-form-card-desc' }, _('Listening port and sign-in credentials for the web console.'))
							]),
							webCardBody
						])
					])
				]);

				dom.content(settingsTab, grouped);
			}

			/* 4. Build Log tab */
			var logTab = mapNode.querySelector('div[data-tab="log"]');
			if (logTab && !logTab.querySelector('.app-outer-box')) {
				refs.logCount = E('span', { 'class': 'app-count-pill' }, '0');
				refs.logFilter = E('input', {
					'type': 'text',
					'class': 'cbi-input-text app-log-filter',
					'placeholder': _('Filter keywords...'),
					'input': function () { renderLogText(false); }
				});
				refs.logTextarea = E('textarea', {
					'class': 'app-log-textarea',
					'id': 'aria2_syslog',
					'readonly': 'readonly',
					'wrap': 'off'
				});

				var logWrap = E('div', { 'class': 'app-outer-box' }, [
					E('div', { 'class': 'app-log-card' }, [
						E('div', { 'class': 'app-log-head' }, [
							E('div', { 'class': 'app-log-title-wrap' }, [
								E('span', { 'class': 'app-log-title' }, _('System Log')),
								refs.logCount
							]),
							E('div', { 'class': 'app-toolbar' }, [
								refs.logFilter,
								E('button', {
									'type': 'button',
									'class': 'btn cbi-button cbi-button-neutral',
									'click': function () { refreshLogs(false); }
								}, _('Refresh')),
								E('button', {
									'type': 'button',
									'class': 'btn cbi-button cbi-button-neutral',
									'click': function () {
										if (refs.logTextarea) refs.logTextarea.scrollTop = refs.logTextarea.scrollHeight;
									}
								}, _('Scroll to Bottom')),
								E('button', {
									'type': 'button',
									'class': 'btn cbi-button cbi-button-neutral',
									'click': function () {
										if (refs.logTextarea) refs.logTextarea.scrollTop = 0;
									}
								}, _('Scroll to Top')),
								E('button', {
									'type': 'button',
									'class': 'btn cbi-button cbi-button-reset',
									'click': function () {
										if (window.confirm(_('Are you sure you want to clear the engine log?'))) {
											fs.write('/var/log/aria2.log', '').then(function () {
												state.logRaw = '';
												renderLogText(false);
												showToast(_('Log cleared.'), 'ok', 2500);
											}).catch(function () {
												showToast(_('Failed to clear log.'), 'err', 3500);
											});
										}
									}
								}, _('Clear Log'))
							])
						]),
						E('div', { 'class': 'app-log-body' }, [ refs.logTextarea ])
					])
				]);

				dom.content(logTab, logWrap);
				renderLogText(true);
			}

			/* 5. Wire tab clicks to keep .cbi-page-actions visibility in sync */
			if (!mapNode._arioxTabBound) {
				mapNode._arioxTabBound = true;
				mapNode.addEventListener('click', function (ev) {
					if (ev.target && ev.target.closest('ul.cbi-tabmenu > li')) {
						window.setTimeout(function () { syncActionsVisibility(mapNode); }, 0);
					}
				});
			}

			/* Reset tab on top-level LuCI menu click */
			if (!document._arioxMenuBound) {
				document._arioxMenuBound = true;
				document.addEventListener('click', function (ev) {
					var link = ev.target && ev.target.closest ? ev.target.closest('#topmenu a, .nav a, #maincontent ul.tabs a') : null;
					if (link && session && typeof session.setLocalData === 'function') {
						session.setLocalData('tab', null);
					}
				});
			}

			/* Force initial state paint before DOM attachment */
			applyState(true);
			window.setTimeout(function () {
				ensureTitleBox(mapNode);
				syncActionsVisibility(mapNode);
			}, 0);

			return mapNode;
		}

		/* Intercept m.renderContents() idempotently so Save/Reset never collapses layout */
		var origRenderContents = m.renderContents.bind(m);
		m.renderContents = function () {
			return origRenderContents().then(function (node) {
				return enhanceMap(node);
			});
		};

		/* Register background polling (only when connected; logs only when log tab active) */
		if (!self._arioxPollAdded) {
			self._arioxPollAdded = true;
			poll.add(function () {
				var tasks = [];
				if (refs.overviewRoot && refs.overviewRoot.isConnected) {
					tasks.push(refreshStatus());
				}
				if (refs.logTextarea && refs.logTextarea.isConnected) {
					var logTabEl = refs.logTextarea.closest('div[data-tab="log"]');
					if (logTabEl && logTabEl.getAttribute('data-tab-active') === 'true') {
						tasks.push(refreshLogs(false));
					}
				}
				return Promise.all(tasks);
			}, 3);
		}

		return m.render();
	}
});
