# 31. Challenge and review: DOM and persistent preferences

[Course index](../../../../README.md)

## Learning objective

Correct a preference-loading failure caused by corrupted stored data.

## Materials

- [preference-corruption-test-record.txt](resources/01-preference-corruption-test-record.txt) — Record the exact stored values, reload behavior, repaired value, and Console result used to verify the preference-loading repair.
- [preference-loading-repair.txt](resources/02-preference-loading-repair.txt) — Provide the complete reference implementation for validating, repairing, saving, loading, and applying the card-spacing preference.
- [preference-corruption-commands.txt](resources/03-preference-corruption-commands.txt) — Provide copyable local-server and browser Console commands for reproducing and verifying the storage cases.

Integration: [Run the preference recovery check](../../../../project/examples/README.md#lesson-31--malformed-preferences).

- [Run the lesson 31 fixture and compare expected results](../../dom-lab/README.md) — independent saved-lesson route; originals retained.

## Check your understanding

You confirmed that preferences return after reload and bad stored data does not break the page.

## Next lesson

Next, request service listings from an API.
