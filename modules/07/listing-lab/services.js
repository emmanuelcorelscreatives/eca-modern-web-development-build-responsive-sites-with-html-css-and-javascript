import { serviceConfig } from "./service-config.js";
import { serviceFixture } from "./service-fixture.js";
import { validateServices } from "./services-data.js";

const list = document.querySelector("#service-list");
const status = document.querySelector("#service-status");
const fixtureLabel = document.querySelector("#fixture-label");
const retryButton = document.querySelector("#retry-services");

async function getServiceData() {
  if (serviceConfig.mode === "fixture") {
    return serviceFixture;
  }

  if (serviceConfig.mode !== "api" || !serviceConfig.endpoint.trim()) {
    throw new Error("Service source is not configured");
  }

  const response = await fetch(serviceConfig.endpoint);
  if (!response.ok) {
    throw new Error(`Service request failed: ${response.status}`);
  }
  return response.json();
}

function renderServices(services) {
  const fragment = document.createDocumentFragment();

  for (const service of services) {
    const item = document.createElement("li");
    item.className = "service-card";
    const heading = document.createElement("h3");
    heading.textContent = service.name;
    const summary = document.createElement("p");
    summary.textContent = service.summary;
    item.append(heading, summary);
    fragment.append(item);
  }

  list.replaceChildren(fragment);
}

async function loadServices() {
  fixtureLabel.hidden = serviceConfig.mode !== "fixture";
  status.textContent = "Loading services…";
  retryButton.hidden = true;
  list.replaceChildren();

  try {
    const data = await getServiceData();
    const services = validateServices(data);
    renderServices(services);

    if (services.length === 0) {
      status.textContent = "No services are available right now.";
    } else if (serviceConfig.mode === "fixture") {
      status.textContent = `Showing ${services.length} simulated services for testing.`;
    } else {
      status.textContent = `${services.length} services available.`;
    }
  } catch {
    status.textContent = "Services couldn’t be loaded. Please try again.";
    retryButton.hidden = false;
  }
}

retryButton.addEventListener("click", loadServices);
loadServices();
