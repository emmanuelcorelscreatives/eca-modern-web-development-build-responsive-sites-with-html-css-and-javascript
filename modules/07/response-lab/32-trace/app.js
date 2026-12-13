async function loadServices() {
  console.log("A: starting request");
  const pendingResponse = fetch("./api/services.json");
  console.log("B: fetch returned a promise");
  const response = await pendingResponse;
  console.log("D: response available", response.status);
  const services = await response.json();
  console.log("E: body parsed", services);
}

loadServices();
console.log("C: other code kept running");
