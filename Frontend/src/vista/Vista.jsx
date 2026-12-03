import React, { useState, useEffect, useRef } from "react";
import {
  Smartphone,
  Search,
  ArrowUpRight,
  ArrowRight,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Heart,
  X,
  Plus,
  Check,
  Download,
  ArrowLeftRight,
  RotateCcw,
  ChevronRight,
  Wifi,
  Bluetooth,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";
import {
  localSamples,
  loadCatalog,
  filterDevices,
  readSaved,
  exportCatalog,
} from "./catalog";
import "./vista.css";
const money = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
function DeviceImage({ device, ...props }) {
  const [failed, setFailed] = useState(!!device.imageUnavailable);
  return failed ? (
    <div className="v-no-image">
      <Smartphone size={55} />
      <span>Image unavailable</span>
    </div>
  ) : (
    <img
      {...props}
      src={device.localImage || device.image}
      alt={`${device.modelNumber} from the sample catalog`}
      onError={() => setFailed(true)}
    />
  );
}
export default function Vista() {
  const [devices, setDevices] = useState([]),
    [mode, setMode] = useState("Loading catalog"),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [query, setQuery] = useState(""),
    [brand, setBrand] = useState("All brands"),
    [system, setSystem] = useState("All systems"),
    [sort, setSort] = useState("Name"),
    [saved, setSaved] = useState(readSaved),
    [savedOnly, setSavedOnly] = useState(false),
    [view, setView] = useState("grid"),
    [compare, setCompare] = useState([]),
    [compareOpen, setCompareOpen] = useState(false),
    [detail, setDetail] = useState(null),
    [showFilters, setShowFilters] = useState(false),
    [notice, setNotice] = useState(""),
    [attempt, setAttempt] = useState(0);
  const dialog = useRef(null),
    lastFocus = useRef(null);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    loadCatalog(controller.signal)
      .then(({ devices, mode }) => {
        setDevices(devices);
        setMode(mode);
      })
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => {
    try {
      localStorage.setItem("vista-saved", JSON.stringify(saved));
    } catch {
      setNotice(
        "Storage is unavailable. Saved devices will last for this session.",
      );
    }
  }, [saved]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    if (detail || compareOpen) {
      lastFocus.current = document.activeElement;
      dialog.current?.showModal();
    } else if (dialog.current?.open) {
      dialog.current.close();
      lastFocus.current?.focus();
    }
  }, [detail, compareOpen]);
  const close = () => {
    setDetail(null);
    setCompareOpen(false);
  };
  const toggleSave = (d) =>
    setSaved((old) =>
      old.includes(d.modelNumber)
        ? old.filter((s) => s !== d.modelNumber)
        : [...old, d.modelNumber],
    );
  const toggleCompare = (d) => {
    if (compare.includes(d.modelNumber))
      setCompare((old) => old.filter((v) => v !== d.modelNumber));
    else if (compare.length < 3) setCompare((old) => [...old, d.modelNumber]);
    else setNotice("Compare up to three devices. Remove one to add another.");
  };
  const reset = () => {
    setQuery("");
    setBrand("All brands");
    setSystem("All systems");
    setSavedOnly(false);
  };
  const filtered = filterDevices(devices, {
    query,
    brand,
    system,
    savedOnly,
    saved,
    sort,
  });
  const brands = [...new Set(devices.map((d) => d.brand))].sort();
  const featured =
    devices.find((d) => d.modelNumber === "iPhone 13 Pro") || devices[0];
  const compared = devices.filter((d) => compare.includes(d.modelNumber));
  const download = () => {
    const url = URL.createObjectURL(
      new Blob([exportCatalog(filtered)], { type: "text/csv;charset=utf-8;" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "mobile-vista-catalog.csv";
    a.click();
    URL.revokeObjectURL(url);
    setNotice("Filtered catalog exported as CSV.");
  };
  return (
    <div className="vista">
      <a className="v-skip" href="#catalog">
        Skip to catalog
      </a>
      <header className="v-header">
        <a className="v-brand" href="/">
          <span>
            <Smartphone size={21} />
          </span>
          mobile<span className="v-brand-light">vista</span>
          <i />
        </a>
        <nav aria-label="Main navigation">
          <button
            className={!savedOnly ? "active" : ""}
            onClick={() => {
              setSavedOnly(false);
              document.getElementById("catalog").scrollIntoView();
            }}
          >
            Discover
          </button>
          <button
            className={savedOnly ? "active" : ""}
            onClick={() => {
              setSavedOnly(true);
              document.getElementById("catalog").scrollIntoView();
            }}
          >
            Saved <span>{saved.length}</span>
          </button>
        </nav>
        <a
          className="v-manage"
          href={
            process.env.REACT_APP_BASE_URL
              ? "/?classic=1"
              : "https://github.com/Pranjhi/mobile-viesta-by-mern"
          }
        >
          {process.env.REACT_APP_BASE_URL ? "Manage catalog" : "Project source"}{" "}
          <ArrowUpRight size={16} />
        </a>
        <a
          href="https://github.com/Pranjhi"
          className="v-avatar"
          aria-label="Pranjhi on GitHub"
        >
          PS
        </a>
      </header>
      <main>
        <section className="v-hero">
          <div className="v-hero-copy">
            <h1>
              A better view of
              <br />
              your next device<span>.</span>
            </h1>
            <p>
              Great choices start with the details.
              <br />
              Explore, shortlist, and compare in one clear space.
            </p>
            <button
              onClick={() =>
                document.getElementById("catalog").scrollIntoView()
              }
              className="v-primary"
            >
              Explore the collection <ArrowRight size={17} />
            </button>
            <div className="v-hero-bottom">
              <span>
                <span className="v-status-dot" />
                {mode}
              </span>
              <span>Explore · shortlist · compare</span>
            </div>
          </div>
          <div className="v-hero-image">
            {featured && <DeviceImage device={featured} />}
            <div className="v-image-caption">
              <span>From the sample collection</span>
              <strong>{featured?.modelNumber || "Mobile Vista"}</strong>
              {featured && (
                <button
                  aria-label={`View ${featured.modelNumber}`}
                  onClick={() => setDetail(featured)}
                >
                  <ArrowUpRight size={22} />
                </button>
              )}
            </div>
          </div>
        </section>
        <section className="v-catalog" id="catalog">
          <div className="v-section-top">
            <div>
              <h2>
                {savedOnly ? "Your shortlist" : "The device collection"}
                <span>{filtered.length}</span>
              </h2>
              <p>
                {savedOnly
                  ? "Good options, kept close."
                  : "An original sample catalog, made easier to explore."}
              </p>
            </div>
            <button
              className="v-export"
              disabled={!filtered.length}
              onClick={download}
            >
              <Download size={16} /> Export collection
            </button>
          </div>
          <div className="v-catalog-layout">
            <aside
              className={`v-filters ${showFilters ? "v-filters-open" : ""}`}
            >
              <div className="v-filter-heading">
                <h3>Refine your view</h3>
                <button aria-label="Reset filters" onClick={reset}>
                  <RotateCcw size={15} />
                </button>
              </div>
              <h4>Brand</h4>
              <div className="v-brand-options">
                {["All brands", ...brands].map((b) => (
                  <button
                    key={b}
                    className={brand === b ? "selected" : ""}
                    aria-pressed={brand === b}
                    onClick={() => setBrand(b)}
                  >
                    <span className="v-radio">{brand === b && <span />}</span>
                    {b}
                    <small>
                      {b === "All brands"
                        ? devices.length
                        : devices.filter((d) => d.brand === b).length}
                    </small>
                  </button>
                ))}
              </div>
              <h4>Operating system</h4>
              {["All systems", "Android", "iOS"].map((s) => (
                <button
                  className={`v-system ${system === s ? "selected" : ""}`}
                  key={s}
                  aria-pressed={system === s}
                  onClick={() => setSystem(s)}
                >
                  {s}
                  {system === s && <Check size={14} />}
                </button>
              ))}
              <div className="v-filter-note">
                <ShieldCheck size={20} />
                <strong>Clarity before commitment.</strong>
                <p>
                  Compare specifications side by side. Prices and images are
                  original sample data, not current retail offers.
                </p>
              </div>
            </aside>
            <div className="v-results">
              <div className="v-toolbar">
                <label className="v-search">
                  <Search size={17} />
                  <input
                    aria-label="Search devices"
                    placeholder="Find a model, brand, or color"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  {query && (
                    <button
                      aria-label="Clear search"
                      onClick={() => setQuery("")}
                    >
                      <X size={15} />
                    </button>
                  )}
                </label>
                <button
                  className="v-filter-toggle"
                  aria-label="Toggle filters"
                  aria-expanded={showFilters}
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal size={18} />
                </button>
                <label className="v-sort">
                  <span>Sort by</span>
                  <select
                    aria-label="Sort devices"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    {["Name", "Price: low to high", "Price: high to low"].map(
                      (v) => (
                        <option key={v}>{v}</option>
                      ),
                    )}
                  </select>
                </label>
                <div className="v-view">
                  <button
                    aria-label="Grid view"
                    aria-pressed={view === "grid"}
                    onClick={() => setView("grid")}
                  >
                    <LayoutGrid size={17} />
                  </button>
                  <button
                    aria-label="List view"
                    aria-pressed={view === "list"}
                    onClick={() => setView("list")}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
              <div className="v-result-meta">
                <span>
                  {loading
                    ? "Connecting to catalog…"
                    : `${filtered.length} devices to explore`}
                </span>
                <span>Sample prices · USD</span>
              </div>
              {loading ? (
                <div className="v-empty">
                  <LoaderCircle size={30} />
                  <h3>Opening the collection</h3>
                  <p>Fetching devices from your catalog.</p>
                </div>
              ) : error ? (
                <div className="v-empty" role="alert">
                  <h3>We couldn’t load your catalog</h3>
                  <p>{error}</p>
                  <button
                    className="v-primary"
                    onClick={() => setAttempt((v) => v + 1)}
                  >
                    Try again
                  </button>
                  <button
                    className="v-secondary"
                    onClick={() => {
                      setDevices(localSamples);
                      setMode("Sample catalog · offline");
                      setError("");
                    }}
                  >
                    Browse sample catalog
                  </button>
                </div>
              ) : filtered.length ? (
                <div className={`v-grid ${view === "list" ? "v-list" : ""}`}>
                  {filtered.map((d) => (
                    <article className="v-device" key={d._id}>
                      <button
                        className="v-device-photo"
                        aria-label={`View ${d.modelNumber}`}
                        onClick={() => setDetail(d)}
                      >
                        <DeviceImage device={d} loading="lazy" />
                      </button>
                      <button
                        className={`v-save ${saved.includes(d.modelNumber) ? "is-saved" : ""}`}
                        aria-label={`${saved.includes(d.modelNumber) ? "Unsave" : "Save"} ${d.modelNumber}`}
                        aria-pressed={saved.includes(d.modelNumber)}
                        onClick={() => toggleSave(d)}
                      >
                        <Heart
                          size={17}
                          fill={
                            saved.includes(d.modelNumber)
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>
                      <div className="v-device-copy">
                        <div className="v-device-brand">
                          {d.brand}{" "}
                          <span>
                            {d.operatingSystem?.startsWith("iOS")
                              ? "iOS"
                              : "Android"}
                          </span>
                        </div>
                        <button
                          className="v-device-title"
                          onClick={() => setDetail(d)}
                        >
                          {d.modelNumber}
                          <ChevronRight size={17} />
                        </button>
                        <p>
                          {d.specifications?.storage} <span>·</span> {d.color}
                        </p>
                        <div className="v-device-bottom">
                          <strong>{money(d.price)}</strong>
                          <button
                            aria-pressed={compare.includes(d.modelNumber)}
                            onClick={() => toggleCompare(d)}
                          >
                            {compare.includes(d.modelNumber) ? (
                              <Check size={14} />
                            ) : (
                              <Plus size={14} />
                            )}
                            Compare
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="v-empty">
                  <Search size={30} />
                  <h3>
                    {savedOnly
                      ? "Your shortlist is waiting"
                      : "No devices found"}
                  </h3>
                  <p>
                    {savedOnly
                      ? "Tap the heart on a device to save it here."
                      : "Try another search or reset your filters."}
                  </p>
                  <button className="v-primary" onClick={reset}>
                    Explore all devices <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="v-endnote">
          <Smartphone size={25} />
          <p>
            The right device is in the details.
            <br />
            <strong>Keep your options in perspective.</strong>
          </p>
          <button
            onClick={() => document.getElementById("catalog").scrollIntoView()}
          >
            Back to the collection <ArrowUpRight size={19} />
          </button>
        </section>
      </main>
      <footer className="v-footer">
        <span>
          mobile vista<span className="v-footer-dot">.</span>
        </span>
        <p>
          A MERN catalog project by{" "}
          <a href="https://github.com/Pranjhi">Pranjhi Singh</a>
        </p>
        <a href="https://github.com/Pranjhi/mobile-viesta-by-mern">
          Explore the source <ArrowUpRight size={14} />
        </a>
      </footer>
      {compare.length > 0 && (
        <div className="v-compare-bar">
          <span>
            <ArrowLeftRight size={18} />
            <strong>{compare.length}/3</strong> devices selected
          </span>
          <div>
            {compare.map((model) => (
              <button
                key={model}
                onClick={() =>
                  setCompare((old) => old.filter((m) => m !== model))
                }
              >
                {model}
                <X size={12} />
              </button>
            ))}
          </div>
          <button
            className="v-primary"
            disabled={compare.length < 2}
            onClick={() => setCompareOpen(true)}
          >
            Compare devices <ArrowRight size={16} />
          </button>
          <button
            className="v-clear"
            aria-label="Clear comparison"
            onClick={() => setCompare([])}
          >
            <X size={18} />
          </button>
        </div>
      )}
      <dialog
        ref={dialog}
        aria-labelledby="vista-dialog-title"
        className="v-dialog"
        onCancel={close}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <button
          className="v-dialog-close"
          aria-label="Close details"
          onClick={close}
        >
          <X size={21} />
        </button>
        {compareOpen ? (
          <>
            <h2 id="vista-dialog-title">A clearer comparison</h2>
            <p className="v-dialog-subtitle">
              Original sample specifications · prices in USD
            </p>
            <div className="v-compare-table">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Specification</th>
                    {compared.map((d) => (
                      <th scope="col" key={d._id}>
                        {d.modelNumber}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Brand", (d) => d.brand],
                    ["Sample price", (d) => money(d.price)],
                    ["Display", (d) => d.specifications?.display],
                    ["Processor", (d) => d.specifications?.processor],
                    ["Storage", (d) => d.specifications?.storage],
                    ["Camera", (d) => d.specifications?.camera],
                    ["Battery", (d) => d.batteryCapacity],
                    ["System", (d) => d.operatingSystem],
                    ["Weight", (d) => `${d.weight || "—"} g`],
                  ].map(([label, get]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {compared.map((d) => (
                        <td key={d._id}>{get(d)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          detail && (
            <div className="v-detail">
              <div className="v-detail-image">
                <DeviceImage device={detail} />
                <small>Original sample catalog image</small>
              </div>
              <div>
                <div className="v-detail-brand">{detail.brand}</div>
                <h2 id="vista-dialog-title">{detail.modelNumber}</h2>
                <p className="v-dialog-subtitle">
                  {detail.color} · {detail.operatingSystem}
                </p>
                <strong className="v-detail-price">
                  {money(detail.price)} <small>Sample price</small>
                </strong>
                <dl>
                  {[
                    ["Display", detail.specifications?.display],
                    ["Camera", detail.specifications?.camera],
                    ["Processor", detail.specifications?.processor],
                    ["Storage", detail.specifications?.storage],
                    ["Battery", detail.batteryCapacity],
                  ].map(([key, value]) => (
                    <div key={key}>
                      <dt>{key}</dt>
                      <dd>{value || "Not provided"}</dd>
                    </div>
                  ))}
                </dl>
                <div className="v-connectivity">
                  {detail.connectivity?.wifi && (
                    <span>
                      <Wifi size={14} /> Wi-Fi
                    </span>
                  )}
                  {detail.connectivity?.bluetooth && (
                    <span>
                      <Bluetooth size={14} /> Bluetooth
                    </span>
                  )}
                </div>
                <div className="v-detail-actions">
                  <button
                    className="v-primary"
                    onClick={() => toggleCompare(detail)}
                  >
                    {compare.includes(detail.modelNumber) ? (
                      <Check size={16} />
                    ) : (
                      <ArrowLeftRight size={16} />
                    )}{" "}
                    {compare.includes(detail.modelNumber)
                      ? "Added to compare"
                      : "Add to compare"}
                  </button>
                  <button
                    className="v-secondary"
                    aria-pressed={saved.includes(detail.modelNumber)}
                    onClick={() => toggleSave(detail)}
                  >
                    <Heart size={16} />{" "}
                    {saved.includes(detail.modelNumber)
                      ? "Saved"
                      : "Save device"}
                  </button>
                </div>
              </div>
            </div>
          )
        )}
      </dialog>
      <div className="v-toast" role="status">
        {notice && (
          <>
            <Check size={16} />
            {notice}
          </>
        )}
      </div>
    </div>
  );
}
