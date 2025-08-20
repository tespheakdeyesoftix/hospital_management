frappe.pages["test-vue"].on_page_load = function (wrapper) {
	frappe.ui.make_app_page({
		parent: wrapper,
		title: __("test-vue"),
		single_column: true,
	});
};

frappe.pages["test-vue"].on_page_show = function (wrapper) {
	load_desk_page(wrapper);
};

function load_desk_page(wrapper) {
	let $parent = $(wrapper).find(".layout-main-section");
	$parent.empty();

	frappe.require("test_vue.bundle.js").then(() => {
		frappe.test_vue = new frappe.ui.TestVue({
			wrapper: $parent,
			page: wrapper.page,
		});
	});
}