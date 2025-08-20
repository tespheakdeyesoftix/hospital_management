import frappe
 
 
import base64
 

from estc_hospital_management.api.pdf import get_pdf
 
 
## print invoice or receipt
@frappe.whitelist()
def get_print_data(
                doctype = "Queue Number",
                docname = "QUE25-08-13-001",
                template="Queue Counter Template", 
                return_type= "pdf",
                lang="en"
    ): 
   

    
    doc = frappe.get_doc(doctype, docname) 
    data_template,css= frappe.db.get_value("Print Template",template,["template","css"])
    html= frappe.render_template(data_template, {"doc":doc})
    html_template = """
    <html>
    <head>
        <style>
           {css}
        </style>
    </head>
    <body>
     {template}
    </body>
    </html>
    """.format(css=css,template=html)
    options = {
        "margin-top": "0mm",
        "margin-bottom": "0mm",
        "margin-left": "0mm",
        "margin-right": "0mm",
        "disable-smart-shrinking": None,
        "no-outline": None,
        "header-spacing": "0",
        "footer-spacing": "0",
        "print-media-type": None,
        "page-width": "80mm",          # width of the thermal receipt
        "page-height": "297mm"
    }

    pdfDoc = get_pdf(html_template,options=options)
    if return_type=="pdf":
        frappe.local.response.filename = "custom_report.pdf"
        frappe.local.response.filecontent = pdfDoc
        frappe.local.response.type = "download"
    else:
        pdf_base64 = base64.b64encode(pdfDoc)
        return pdf_base64.decode()