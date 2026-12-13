const estimateButton = document.querySelector("#request-estimate");

function handleEstimateRequest(event) {
  console.count("Estimate request handled");
  console.log("Event type:", event.type);
  console.log("Listener attached to:", event.currentTarget.id);
}

estimateButton.addEventListener("click", handleEstimateRequest);
