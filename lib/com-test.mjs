import { Search as e } from "@element-plus/icons-vue";
import { Fragment as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createTextVNode as a, createVNode as o, openBlock as s, renderList as c, renderSlot as l, resolveComponent as u, toDisplayString as d, withCtx as f, withKeys as p } from "vue";
// \0plugin-vue:export-helper
var m = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, h = [
	{
		label: "全部",
		value: ""
	},
	{
		label: "启用",
		value: "1"
	},
	{
		label: "禁用",
		value: "0"
	}
], g = {
	name: "BaseSearch",
	components: { Search: e },
	props: {
		modelValue: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: "请输入关键词"
		},
		showStatus: {
			type: Boolean,
			default: !0
		},
		statusValue: {
			type: [String, Number],
			default: ""
		},
		statusOptions: {
			type: Array,
			default: () => h
		},
		statusPlaceholder: {
			type: String,
			default: "请选择状态"
		},
		searchText: {
			type: String,
			default: "搜索"
		},
		resetText: {
			type: String,
			default: "重置"
		},
		size: {
			type: String,
			default: "small"
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"update:modelValue",
		"update:statusValue",
		"search",
		"reset",
		"clear"
	],
	data() {
		return {
			keyword: this.modelValue,
			status: this.statusValue
		};
	},
	watch: {
		modelValue(e) {
			this.keyword = e;
		},
		keyword(e) {
			this.$emit("update:modelValue", e);
		},
		statusValue(e) {
			this.status = e;
		},
		status(e) {
			this.$emit("update:statusValue", e ?? "");
		}
	},
	methods: {
		getParams() {
			return {
				keyword: this.keyword,
				status: this.status == null ? "" : this.status
			};
		},
		handleSearch() {
			let e = this.getParams();
			this.$emit("search", e);
		},
		handleReset() {
			this.keyword = "", this.status = "";
			let e = this.getParams();
			this.$emit("reset", e), this.$emit("search", e);
		},
		handleClear() {
			this.$emit("clear");
		}
	}
}, _ = { class: "base-search" };
function v(e, m, h, g, v, y) {
	let b = u("Search"), x = u("el-icon"), S = u("el-input"), C = u("el-option"), w = u("el-select"), T = u("el-button");
	return s(), i("div", _, [
		o(S, {
			modelValue: v.keyword,
			"onUpdate:modelValue": m[0] ||= (e) => v.keyword = e,
			class: "base-search__input",
			clearable: "",
			placeholder: h.placeholder,
			disabled: h.disabled,
			size: h.size,
			onKeyup: p(y.handleSearch, ["enter"]),
			onClear: y.handleClear
		}, {
			prefix: f(() => [o(x, { class: "base-search__prefix-icon" }, {
				default: f(() => [o(b)]),
				_: 1
			})]),
			_: 1
		}, 8, [
			"modelValue",
			"placeholder",
			"disabled",
			"size",
			"onKeyup",
			"onClear"
		]),
		h.showStatus ? (s(), n(w, {
			key: 0,
			modelValue: v.status,
			"onUpdate:modelValue": m[1] ||= (e) => v.status = e,
			class: "base-search__select",
			clearable: "",
			placeholder: h.statusPlaceholder,
			disabled: h.disabled,
			size: h.size
		}, {
			default: f(() => [(s(!0), i(t, null, c(h.statusOptions, (e) => (s(), n(C, {
				key: e.value,
				label: e.label,
				value: e.value
			}, null, 8, ["label", "value"]))), 128))]),
			_: 1
		}, 8, [
			"modelValue",
			"placeholder",
			"disabled",
			"size"
		])) : r("", !0),
		o(T, {
			type: "primary",
			size: h.size,
			disabled: h.disabled,
			loading: h.loading,
			onClick: y.handleSearch
		}, {
			icon: f(() => [o(b)]),
			default: f(() => [a(" " + d(h.searchText), 1)]),
			_: 1
		}, 8, [
			"size",
			"disabled",
			"loading",
			"onClick"
		]),
		o(T, {
			size: h.size,
			disabled: h.disabled,
			onClick: y.handleReset
		}, {
			default: f(() => [a(d(h.resetText), 1)]),
			_: 1
		}, 8, [
			"size",
			"disabled",
			"onClick"
		]),
		l(e.$slots, "default", {
			keyword: v.keyword,
			status: v.status
		}, void 0, !0)
	]);
}
var y = /*#__PURE__*/ m(g, [["render", v], ["__scopeId", "data-v-e50d8cbc"]]), b = function(e) {
	b.installed || (b.installed = !0, e.component(y.name, y));
}, x = {
	install: b,
	BaseSearch: y
};
export { y as BaseSearch, x as default };
