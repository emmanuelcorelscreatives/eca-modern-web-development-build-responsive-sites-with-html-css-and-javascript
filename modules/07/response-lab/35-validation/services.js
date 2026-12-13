const validResponse = {
  services: [
    {
      id: "home-visit",
      name: "Home visit",
      summary: "A visit to discuss your project.",
      priceFromCents: 4500
    },
    {
      id: "garden-plan",
      name: "Garden plan",
      summary: "A practical plan for your outdoor space.",
      priceFromCents: 12000
    }
  ]
};

function validateServices(data) {
  if (
    data === null ||
    typeof data !== "object" ||
    Array.isArray(data) ||
    !Array.isArray(data.services) ||
    data.services.length > 50
  ) {
    throw new TypeError("Invalid services collection");
  }

  const ids = new Set();
  return data.services.map((service, index) => {
    if (
      service === null ||
      typeof service !== "object" ||
      Array.isArray(service)
    ) {
      throw new TypeError(`Invalid service at index ${index}`);
    }

    if (typeof service.id !== "string") {
      throw new TypeError(`Invalid id at service ${index}`);
    }
    const id = service.id.trim();
    if (!id || ids.has(id)) {
      throw new TypeError(`Blank or duplicate id at service ${index}`);
    }

    if (typeof service.name !== "string") {
      throw new TypeError(`Invalid name at service ${index}`);
    }
    const name = service.name.trim();
    if (!name || name.length > 80) {
      throw new TypeError(`Invalid name at service ${index}`);
    }

    if (typeof service.summary !== "string") {
      throw new TypeError(`Invalid summary at service ${index}`);
    }
    const summary = service.summary.trim();
    if (!summary || summary.length > 240) {
      throw new TypeError(`Invalid summary at service ${index}`);
    }

    if (
      !Number.isSafeInteger(service.priceFromCents) ||
      service.priceFromCents < 0
    ) {
      throw new TypeError(`Invalid priceFromCents at service ${index}`);
    }

    ids.add(id);
    return { id, name, summary, priceFromCents: service.priceFromCents };
  });
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

function renderServices(services) {
  const list = document.querySelector("#service-list");
  const fragment = document.createDocumentFragment();

  for (const service of services) {
    const item = document.createElement("li");
    const heading = document.createElement("h2");
    heading.textContent = service.name;
    const summary = document.createElement("p");
    summary.textContent = service.summary;
    const price = document.createElement("p");
    price.textContent = "From " + money.format(service.priceFromCents / 100);
    item.append(heading, summary, price);
    fragment.append(item);
  }

  list.replaceChildren(fragment);
}

function showServices(payload) {
  try {
    const accepted = validateServices(payload);
    renderServices(accepted);
  } catch (error) {
    console.error("Listing data rejected:", error);
  }
}

showServices(validResponse);

// Added controls replay the narration's sample order without editing the source.
const malformed = { services: [{ ...validResponse.services[0], priceFromCents: "4500" }] };
const tagText = { services: [{ ...validResponse.services[0], id: "tag-example", name: "<img src=example.jpg>", summary: "An example of supplied text." }] };
for (const [id, data] of Object.entries({ valid: validResponse, invalid: malformed, literal: tagText, empty: { services: [] } })) {
  document.getElementById(id).addEventListener("click", () => showServices(data));
}
