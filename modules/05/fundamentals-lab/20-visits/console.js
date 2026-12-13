{
  const visits = 3;
  const pricePerVisit = 80;
  const bookingFee = 25;

  if (!Number.isInteger(visits) || visits < 1) {
    console.log("Enter a positive whole number of visits.");
  } else {
    let subtotal = 0;

    for (let visit = 1; visit <= visits; visit += 1) {
      subtotal += pricePerVisit;
      console.log("Visit", visit, "subtotal", subtotal);
    }

    let discount = 0;
    if (visits >= 3) {
      discount = subtotal * 0.1;
    }

    const total = subtotal - discount + bookingFee;
    console.log("Subtotal:", subtotal, "Discount:", discount, "Total:", total);
  }
}
