async function generateInvoice(){

  const { jsPDF } = window.jspdf;

  const doc = new jsPDF();

  doc.setFontSize(20);

  doc.text("SuperMart Invoice",20,20);

  doc.text(
    "Thank You For Shopping",
    20,
    40
  );

  doc.save("invoice.pdf");

}