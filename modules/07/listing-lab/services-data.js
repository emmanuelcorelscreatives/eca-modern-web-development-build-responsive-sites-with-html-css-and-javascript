export function validateServices(data) {
  if (!data || typeof data !== "object" || !Array.isArray(data.services)) {
    throw new Error("Invalid service collection");
  }

  const seenIds = new Set();
  return data.services.map((service) => {
    if (!service || typeof service !== "object") {
      throw new Error("Invalid service item");
    }

    for (const field of ["id", "name", "summary"]) {
      if (typeof service[field] !== "string" || !service[field].trim()) {
        throw new Error(`Invalid service ${field}`);
      }
    }

    const id = service.id.trim();
    if (seenIds.has(id)) {
      throw new Error("Duplicate service id");
    }
    seenIds.add(id);

    return {
      id,
      name: service.name.trim(),
      summary: service.summary.trim()
    };
  });
}
