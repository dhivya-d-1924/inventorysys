function openScanner(){

  document
  .getElementById("scannerModal")
  .classList.remove("hidden");

  const scanner = new Html5Qrcode("reader");

  scanner.start(
    { facingMode: "environment" },

    {
      fps:10,
      qrbox:250
    },

    (decodedText)=>{

      alert("Scanned : " + decodedText);

      scanner.stop();

      closeScanner();

    }

  );

}

function closeScanner(){

  document
  .getElementById("scannerModal")
  .classList.add("hidden");

}