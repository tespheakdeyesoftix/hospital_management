import frappe

@frappe.whitelist(allow_guest=True)
def get_settings():
    setting_doc = frappe.get_cached_doc("System Configuration",None).as_dict()
    queue_setting = frappe.get_cached_doc("Queue Settings",None).as_dict()
   
    return {
        **setting_doc,
        "queue_setting":queue_setting
    }