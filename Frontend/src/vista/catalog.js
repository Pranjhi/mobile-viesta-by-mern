import samples from "./sample-devices.json";
export const localSamples = samples.map((d, i) => ({
  ...d,
  localImage: `/devices/${i + 1}.jpg`,
  imageUnavailable: [13, 14, 16].includes(i),
}));
export function filterDevices(
  devices,
  {
    query = "",
    brand = "All brands",
    system = "All systems",
    savedOnly = false,
    saved = [],
    sort = "Name",
  } = {},
) {
  const matches = devices.filter(
    (d) =>
      `${d.brand} ${d.modelNumber} ${d.color}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (brand === "All brands" || d.brand === brand) &&
      (system === "All systems" || d.operatingSystem?.startsWith(system)) &&
      (!savedOnly || saved.includes(d.modelNumber)),
  );
  return matches.sort((a, b) =>
    sort === "Price: low to high"
      ? a.price - b.price
      : sort === "Price: high to low"
        ? b.price - a.price
        : a.modelNumber.localeCompare(b.modelNumber),
  );
}
export async function loadCatalog(signal) {
  const base = process.env.REACT_APP_BASE_URL;
  if (!base) return { devices: localSamples, mode: "Sample catalog" };
  const response = await fetch(
    `${base.replace(/\/$/, "")}/api/mobiles?page=1&limit=100`,
    { signal },
  );
  if (!response.ok)
    throw new Error(
      `Catalog server returned ${response.status}. Check that your API is running.`,
    );
  const result = await response.json();
  if (!Array.isArray(result?.data?.mobiles))
    throw new Error("The catalog server returned an unexpected response.");
  return {
    mode: "Connected to local API",
    devices: result.data.mobiles.map((d) => {
      const sample = localSamples.find((s) => s.modelNumber === d.modelNumber);
      return {
        ...d,
        localImage: sample?.localImage,
        imageUnavailable: sample?.imageUnavailable,
      };
    }),
  };
}
export function readSaved() {
  try {
    const v = JSON.parse(localStorage.getItem("vista-saved"));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
export function exportCatalog(devices) {
  const cols = [
    "brand",
    "modelNumber",
    "price",
    "color",
    "operatingSystem",
    "batteryCapacity",
  ];
  const escape = (v) => {
    let text = String(v ?? "");
    if (/^[=+@\t\r-]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  };
  return [
    cols.join(","),
    ...devices.map((d) => cols.map((k) => escape(d[k])).join(",")),
  ].join("\r\n");
}
