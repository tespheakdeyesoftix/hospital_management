import frappe
from frappe.model.naming import make_autoname
from frappe.desk.form.assign_to import add




@frappe.whitelist()
def get_ticket_summary_by_counter(counter):
    sql ="""
        select
            count(*) as total_tickets,
            sum(status = 'Closed' and call_counter = %(counter)s) as total_served
        from `tabQueue Number` where queue_type in (
            select queue_type from `tabCounter Queue Type` where parent = %(counter)s
        ) and 
        status in ("Pending","Call","Serving","Closed") and 
        posting_date = DATE_FORMAT(CURDATE(), '%%Y-%%m-%%d')
      
    """
    data = frappe.db.sql(sql,{"counter":counter},as_dict = 1)
    if data:
        return data[0]
    return {"total_tickets":0,"total_served":0}


@frappe.whitelist()
def get_preview_counter_number(queue_type):
    doc = frappe.get_cached_doc("Queue Type",queue_type)
    return make_autoname(doc.series_number)
 
@frappe.whitelist()
def get_total_served():
    sql = "select count(*) as total from `tabQueue Number` where served_by =%(user)s and posting_date = DATE_FORMAT(CURDATE(), '%%Y-%%m-%%d')"
    data = frappe.db.sql(sql, {"user":frappe.session.user},as_dict =1)
    if not data: 
        return 0
    else:
        return data[0].get("total")
    




@frappe.whitelist()
def get_counter_queues(counter="01"):
    sql ="""
        select name, call_counter,creation,status,served_start_date 
        from `tabQueue Number` where queue_type in (
            select queue_type from `tabCounter Queue Type` where parent = %(counter)s
        ) and 
        status in ("Pending","Call","Serving") and 
        (coalesce(call_counter,'') = '' or coalesce(call_counter,'') = %(counter)s) and 
        posting_date = DATE_FORMAT(CURDATE(), '%%Y-%%m-%%d')
        order by
        creation asc
    """

    data = frappe.db.sql(sql, {"counter":counter},as_dict = 1)
    return data

@frappe.whitelist()
def save_queue_call(queue_name,counter):
    if not  counter:
        frappe.throw("សូមកំណត់លេខ Counter របស់អ្នក")
    doc= frappe.get_doc("Queue Number",queue_name)
    if doc.status != "Pending" and doc.call_counter != counter:
        frappe.throw("លេខរៀងនេះត្រូបានហៅរួយហើយ")
    doc.call_counter= counter
    doc.status = "Call"
    
    doc.save()

    add({
        "assign_to": [frappe.session.user],   
        "doctype": "Queue Number",
        "name": doc.name
    })

    # add to commend
    doc.add_comment("Comment", "Calling this queue number")
    frappe.db.commit()
    return doc

@frappe.whitelist()
def save_queue_recall(queue_name):
    doc= frappe.get_doc("Queue Number",queue_name)
    doc.status = "Call"
    
    doc.save()

    add({
        "assign_to": [frappe.session.user],   
        "doctype": "Queue Number",
        "name": doc.name
    })

    # add to commend
    doc.add_comment("Comment", "Re call this queue number")
    frappe.db.commit()
    return doc

@frappe.whitelist()
def save_cancell_queue_call(queue_name):
    doc= frappe.get_doc("Queue Number",queue_name)
    doc.call_counter = ""
    doc.status = "Pending"
    doc.save()
    

    #delete assign
    filters = {
        "reference_type": "Queue Number",
        "reference_name": doc.name,
        "allocated_to":frappe.session.user
    }
    frappe.db.sql("delete from `tabToDo` where allocated_to=%(allocated_to)s and reference_type='Queue Number' and reference_name=%(reference_name)s",filters)
    # add to commend
    doc.add_comment("Comment", "Cancell call")
    frappe.db.commit()
    return doc


@frappe.whitelist()
def save_serve_queue(queue_name):
    doc= frappe.get_doc("Queue Number",queue_name)
    
    doc.status = "Serving"
    doc.served_start_date = frappe.utils.now()
    doc.served_by = frappe.session.user
    doc.save()

    # add to commend
    doc.add_comment("Comment", "Start serve client")
    frappe.db.commit()
    return doc

@frappe.whitelist()
def save_close_queue(queue_name):
    doc= frappe.get_doc("Queue Number",queue_name)
    
    doc.status = "Closed"
    doc.served_end_date = frappe.utils.now()

    doc.save()

    # add to commend
    doc.add_comment("Comment", "Close queue")
    frappe.db.commit()
    return doc




@frappe.whitelist()
def get_next_queue(current_queue_name="",counter=""):
    sql ="""
            select name, call_counter,creation,status,served_start_date 
            from `tabQueue Number` where queue_type in (
                select queue_type from `tabCounter Queue Type` where parent = %(counter)s
            ) and 
            status =%(status)s and 
            (coalesce(call_counter,'') = '' or coalesce(call_counter,'') = %(counter)s) and 
            posting_date = DATE_FORMAT(CURDATE(), '%%Y-%%m-%%d')
            order by
            creation asc limit 1
        """
    creation = frappe.utils.now()
    if current_queue_name:
       creation = frappe.get_cached_value("Queue Number",current_queue_name,"creation") 
       sql ="""
            select name, call_counter,creation,status,served_start_date 
            from `tabQueue Number` where queue_type in (
                select queue_type from `tabCounter Queue Type` where parent = %(counter)s
            ) and 
            status =%(status)s and 
            (coalesce(call_counter,'') = '' or coalesce(call_counter,'') = %(counter)s) and 
            posting_date = DATE_FORMAT(CURDATE(), '%%Y-%%m-%%d') and 
            creation> %(creation)s
            order by
            creation asc limit 1
        """
  

     
    # get current searve 
    data = frappe.db.sql(sql, {"status":"Serving","counter":counter,"creation":creation},as_dict=1)
    if data:
        return data[0]
    # get call transaction
    data = frappe.db.sql(sql, {"status":"Call","counter":counter,"creation":creation},as_dict=1)
    if data:
        return data[0]
    
        # get pending
    data = frappe.db.sql(sql, {"status":"Pending","counter":counter,"creation":creation},as_dict=1)
    if data:
        return data[0]
    

    frappe.throw("មិនមានលេខរងចាំទៀតទេ")


@frappe.whitelist()
def get_back_queue(current_queue_name="",counter=""):
    sql ="""
            select name, call_counter,creation,status,served_start_date 
            from `tabQueue Number` where queue_type in (
                select queue_type from `tabCounter Queue Type` where parent = %(counter)s
            ) and 
            status =%(status)s and 
            (coalesce(call_counter,'') = '' or coalesce(call_counter,'') = %(counter)s) and 
            posting_date = DATE_FORMAT(CURDATE(), '%%Y-%%m-%%d')
            order by
            creation desc limit 1
        """
    creation = frappe.utils.now()
    if current_queue_name:
       creation = frappe.get_cached_value("Queue Number",current_queue_name,"creation") 
       sql ="""
            select name, call_counter,creation,status,served_start_date 
            from `tabQueue Number` where queue_type in (
                select queue_type from `tabCounter Queue Type` where parent = %(counter)s
            ) and 
            status =%(status)s and 
            (coalesce(call_counter,'') = '' or coalesce(call_counter,'') = %(counter)s) and 
            posting_date = DATE_FORMAT(CURDATE(), '%%Y-%%m-%%d') and 
            creation< %(creation)s
            order by
            creation desc limit 1
        """
  


    # get current searve 
    data = frappe.db.sql(sql, {"status":"Serving","counter":counter,"creation":creation},as_dict=1)
    if data:
        return data[0]
    # get call transaction
    data = frappe.db.sql(sql, {"status":"Call","counter":counter,"creation":creation},as_dict=1)
    if data:
        return data[0]
    
        # get pending
    data = frappe.db.sql(sql, {"status":"Pending","counter":counter,"creation":creation},as_dict=1)
    if data:
        return data[0]
    

    frappe.throw("មិនមានលេខរងចាំទៀតទេ")



@frappe.whitelist()
def transfer_queue_number(queue_number,new_counter):

    if not new_counter:
        frappe.throw("សូមជ្រើសរើសទីតាំងត្រូបបញ្ជូន")
    sql = "select name from `tabQueue Number` where call_counter=%(counter)s and status in ('Call','Serving') and posting_date = DATE_FORMAT(CURDATE(), '%%Y-%%m-%%d') "
    data = frappe.db.sql(sql,{"counter":new_counter})
    if data:
        frappe.throw("ទីតាំងនេះកំពុងមានភ្ងៀវ")
    
    doc = frappe.get_doc("Queue Number", queue_number)
    if doc.status !="Serving":
        frappe.throw("Cannot transfer")
    doc.call_counter = new_counter
    doc.save()



    # add comment
    doc.add_comment("Comment", "Transfer this queue number to " + new_counter)
    frappe.db.commit()
    frappe.db.commit()

    return doc



