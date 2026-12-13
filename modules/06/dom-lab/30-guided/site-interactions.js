const categoryFilter = document.getElementById("category-filter");
const sortOrder = document.getElementById("sort-order");
const serviceList = document.getElementById("service-list");
const serviceStatus = document.getElementById("service-status");
const emptyServices = document.getElementById("empty-services");

if (categoryFilter && sortOrder && serviceList && serviceStatus && emptyServices) {
  const STORAGE_KEY = "harbor-service-preferences";
  const DEFAULTS = { category: "all", sort: "name-asc" };
  const categories = ["all", "design", "care"];
  const sorts = ["name-asc", "name-desc"];
  const serviceItems = Array.from(serviceList.querySelectorAll("li[data-category][data-name]"));

  function readPreferences() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULTS };
      const value = JSON.parse(raw);
      if (
        value &&
        value.version === 1 &&
        categories.includes(value.category) &&
        sorts.includes(value.sort)
      ) {
        return { category: value.category, sort: value.sort };
      }
    } catch {
      // Storage may be unavailable; the controls still work in this page.
    }
    return { ...DEFAULTS };
  }

  function savePreferences() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: 1,
          category: categoryFilter.value,
          sort: sortOrder.value
        })
      );
    } catch {
      // The visible filter and sort still work without persistence.
    }
  }

  function renderServices() {
    const category = categoryFilter.value;
    const direction = sortOrder.value === "name-desc" ? -1 : 1;
    const ordered = [...serviceItems].sort((a, b) =>
      direction * a.dataset.name.localeCompare(b.dataset.name)
    );
    serviceList.append(...ordered);

    let count = 0;
    for (const item of ordered) {
      const matches = category === "all" || item.dataset.category === category;
      item.hidden = !matches;
      if (matches) count += 1;
    }
    serviceStatus.textContent = `${count} ${count === 1 ? "service" : "services"} shown.`;
    emptyServices.hidden = count !== 0;
  }

  function updateServices() {
    renderServices();
    savePreferences();
  }

  const saved = readPreferences();
  categoryFilter.value = saved.category;
  sortOrder.value = saved.sort;
  categoryFilter.addEventListener("change", updateServices);
  sortOrder.addEventListener("change", updateServices);
  renderServices();
}

const form = document.getElementById("enquiry-form");
const enquiryStatus = document.getElementById("enquiry-status");

if (form && enquiryStatus) {
  const fields = Array.from(form.querySelectorAll("[data-error-id]"));
  form.noValidate = true;

  function showFieldError(field) {
    const error = document.getElementById(field.dataset.errorId);
    const valid = field.checkValidity();
    error.textContent = valid ? "" : field.validationMessage;
    if (valid) {
      field.removeAttribute("aria-invalid");
    } else {
      field.setAttribute("aria-invalid", "true");
    }
    return valid;
  }

  for (const field of fields) {
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) showFieldError(field);
      enquiryStatus.textContent = "";
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;
    for (const field of fields) {
      if (!showFieldError(field) && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      enquiryStatus.textContent = "Please correct the fields with error messages.";
      firstInvalid.focus();
      return;
    }
    enquiryStatus.textContent = "Enquiry details look ready. This demo has not sent a message.";
  });
}
