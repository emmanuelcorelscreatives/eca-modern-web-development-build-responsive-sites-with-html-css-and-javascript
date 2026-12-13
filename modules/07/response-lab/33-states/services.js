const listingStatus = document.querySelector("#listing-status");
const emptyMessage = document.querySelector("#empty-message");
const list = document.querySelector("#services-list");

async function loadServices() {
  list.replaceChildren();
  emptyMessage.hidden = true;
  listingStatus.textContent = "Loading services…";

  const response = await fetch("./services.json");
  if (!response.ok) {
    throw new Error("Services request failed.");
  }

  const data = await response.json();
  const services = data.services;

  if (services.length === 0) {
    listingStatus.textContent = "No services available.";
    emptyMessage.hidden = false;
    return;
  }

  const items = services.map((service) => {
    const item = document.createElement("li");
    const title = document.createElement("h2");
    title.textContent = service.name;
    const description = document.createElement("p");
    description.textContent = service.description;
    item.append(title, description);
    return item;
  });

  list.replaceChildren(...items);
  listingStatus.textContent = `${services.length} services available.`;
}

// A failed request does not establish that the catalogue is empty.
loadServices().catch(() => {
  listingStatus.textContent = "Could not load services. Reload to try again.";
});
