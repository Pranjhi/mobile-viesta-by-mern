import {
  filterDevices,
  exportCatalog,
  loadCatalog,
  localSamples,
} from "./catalog";
test("brand, text, system and saved filters compose", () => {
  expect(
    filterDevices(localSamples, {
      query: "iphone",
      brand: "Apple",
      system: "iOS",
      savedOnly: true,
      saved: ["iPhone 13 Pro"],
    }),
  ).toHaveLength(1);
  expect(
    filterDevices(localSamples, { brand: "Apple", system: "Android" }),
  ).toHaveLength(0);
});
test("price ordering is numeric and does not mutate the catalog", () => {
  const before = localSamples.map((d) => d._id);
  const result = filterDevices(localSamples, { sort: "Price: low to high" });
  expect(result[0].price).toBe(Math.min(...localSamples.map((d) => d.price)));
  expect(localSamples.map((d) => d._id)).toEqual(before);
});
test("CSV quotes delimiters and protects spreadsheet formula cells", () => {
  const output = exportCatalog([
    { brand: "=1+1", modelNumber: 'Phone, "A"', price: 12 },
  ]);
  expect(output).toContain('"\'=1+1"');
  expect(output).toContain('"Phone, ""A"""');
});
test("API failures stay visible rather than silently showing sample data", async () => {
  const previous = process.env.REACT_APP_BASE_URL;
  process.env.REACT_APP_BASE_URL = "https://example.test";
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 503 });
  await expect(loadCatalog()).rejects.toThrow("503");
  process.env.REACT_APP_BASE_URL = previous;
});
test("API maps original images and rejects malformed results", async () => {
  process.env.REACT_APP_BASE_URL = "https://example.test";
  global.fetch = jest
    .fn()
    .mockResolvedValue({
      ok: true,
      json: async () => ({ data: { mobiles: [localSamples[1]] } }),
    });
  expect((await loadCatalog()).devices[0].localImage).toBe("/devices/2.jpg");
  global.fetch.mockResolvedValue({
    ok: true,
    json: async () => ({ data: [] }),
  });
  await expect(loadCatalog()).rejects.toThrow("unexpected response");
});
