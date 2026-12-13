const PREFERENCE_KEY = "business-site.preferences";

const DEFAULT_PREFERENCES = {
  version: 1,
  cardDensity: "comfortable",
};

const densityControl = document.querySelector("#card-density");
const serviceList = document.querySelector("[data-service-list]");

function isPreferences(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    value.version === 1 &&
    ["comfortable", "compact"].includes(value.cardDensity)
  );
}

function savePreferences(preferences) {
  localStorage.setItem(PREFERENCE_KEY, JSON.stringify(preferences));
}

function resetPreferences() {
  const fallback = { ...DEFAULT_PREFERENCES };
  savePreferences(fallback);
  return fallback;
}

function loadPreferences() {
  const storedValue = localStorage.getItem(PREFERENCE_KEY);

  if (storedValue === null) {
    return resetPreferences();
  }

  let parsedValue;

  try {
    parsedValue = JSON.parse(storedValue);
  } catch {
    return resetPreferences();
  }

  if (!isPreferences(parsedValue)) {
    return resetPreferences();
  }

  return parsedValue;
}

function applyPreferences(preferences) {
  densityControl.value = preferences.cardDensity;
  serviceList.dataset.density = preferences.cardDensity;
}

const preferences = loadPreferences();
applyPreferences(preferences);

densityControl.addEventListener("change", () => {
  const nextPreferences = {
    version: 1,
    cardDensity: densityControl.value,
  };

  savePreferences(nextPreferences);
  applyPreferences(nextPreferences);
});
