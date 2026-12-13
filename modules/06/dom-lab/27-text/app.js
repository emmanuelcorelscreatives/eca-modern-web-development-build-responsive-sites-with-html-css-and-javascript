const suppliedEstimate = {
  projectName: "Kitchen refresh",
  total: "$2,400",
  note: "Includes planning and installation.",
  status: "Draft",
};

const result = document.querySelector("#estimate-result");
const projectName = document.querySelector("#project-name");
const estimateTotal = document.querySelector("#estimate-total");
const estimateNote = document.querySelector("#estimate-note");

const status = document.createElement("p");
status.className = "estimate-card__status";
result.append(status);

function renderEstimate(estimate) {
  projectName.textContent = estimate.projectName;
  estimateTotal.textContent = estimate.total;
  estimateNote.textContent = estimate.note;
  status.textContent = `Status: ${estimate.status}`;
  result.hidden = false;
}

renderEstimate(suppliedEstimate);
