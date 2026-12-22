#!/usr/bin/env node
try {
  const { query } = await import("./scripts/catalog.mjs");
  console.log(JSON.stringify(query(process.argv.slice(2)), null, 2));
} catch (error) {
  const known =
    error?.name === "Error" &&
    [
      "USAGE",
      "NOT_FOUND",
      "BAD_VIEW",
      "BAD_QUERY",
      "BAD_CHAPTER",
      "UNAVAILABLE",
    ].includes(error.code);
  console.error(
    JSON.stringify({
      ok: false,
      code: known ? error.code : "BANK_ERROR",
      message: known
        ? error.message
        : "Check the tracked bank, English titles and Node.js version.",
    }),
  );
  process.exitCode = known ? 2 : 1;
}
