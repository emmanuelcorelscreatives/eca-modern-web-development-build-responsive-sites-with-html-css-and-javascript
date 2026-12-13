// Run as one block, or use the individual steps in the original handout.
{
  const estimator = {
    currency: 'USD',
    selectedIds: ['landing', 'contact'],
    options: [
      { id: 'landing', label: 'Landing page', unitPriceCents: 30000, units: 1 },
      { id: 'contact', label: 'Contact page', unitPriceCents: 12000, units: 2 },
      { id: 'gallery', label: 'Image gallery', unitPriceCents: 8000, units: 1 }
    ]
  };

  console.log(estimator.options[0].unitPriceCents);
  console.log(estimator.selectedIds.includes('gallery'), estimator.selectedIds.includes('contact'));
  const selectedOptions = estimator.options.filter(option => estimator.selectedIds.includes(option.id));
  console.table(selectedOptions);

  const quoteLines = selectedOptions.map(option => ({
    id: option.id,
    label: option.label,
    units: option.units,
    unitPriceCents: option.unitPriceCents,
    lineTotalCents: option.units * option.unitPriceCents
  }));
  console.table(quoteLines);
  console.log(quoteLines.map(line => line.lineTotalCents));
  console.log({ original: estimator.options[0], transformed: quoteLines[0] });

  estimator.selectedIds = ['gallery'];
  const gallerySelection = estimator.options.filter(option => estimator.selectedIds.includes(option.id));
  const galleryLines = gallerySelection.map(option => ({
    id: option.id,
    label: option.label,
    units: option.units,
    unitPriceCents: option.unitPriceCents,
    lineTotalCents: option.units * option.unitPriceCents
  }));
  console.table(galleryLines);
  console.log('Earlier selection:', selectedOptions.map(option => option.id));
  console.log('Earlier amounts:', quoteLines.map(line => line.lineTotalCents));
  console.log('Source option count:', estimator.options.length);
}
