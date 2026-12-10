const printContainer = document.querySelector('#pi-printer .pi-printer-reveal-container');
const printPaper = document.querySelector('#pi-printer .pi-printer-paper');
const printTimeEl = document.getElementById('pi-metrics-printed');
const printTime = 8400;
const dropTime = 1000;

let isPrinting = false;

function startPrint() {
  if (isPrinting || printContainer.classList.contains('drop')) {
    return;
  }

  // Start the drop
  if (printContainer.classList.contains('active') ) {
    const paperClone = printPaper.cloneNode(true);

    paperClone.classList.add('clone');
    printContainer.appendChild(paperClone);
    printContainer.classList.add('drop');

    setTimeout(() => {
      paperClone.remove();
      printContainer.classList.remove('active');
      printContainer.classList.remove('drop');

      startPrint();
    }, dropTime);

    return;
  }

  // Start printing
  printTimeEl.textContent = new Date().toLocaleTimeString();
  void printContainer.offsetWidth;
  printContainer.classList.add('active');

  isPrinting = true;

  setTimeout(() => {
    isPrinting = false;
  }, printTime);
}
