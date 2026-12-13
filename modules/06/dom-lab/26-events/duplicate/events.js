const estimateButton = document.querySelector("#request-estimate");

function setupEstimateButton() {
  estimateButton.addEventListener("click", () => {
    console.count("Estimate request handled");
  });
}

setupEstimateButton();
setupEstimateButton();
