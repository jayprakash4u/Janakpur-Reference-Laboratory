"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  initialAdminData,
  normalizeAdminData,
  previewSessionKey,
  type AdminData,
  type AdminHomeSection,
  type AdminPackage,
  type AdminRequest,
  type AdminSection,
  type AdminService,
  type AdminTest,
  type RequestKind,
  type RequestStatus,
} from "./admin-data";
import styles from "./admin.module.css";

type IconName =
  | "overview"
  | "home"
  | "test"
  | "package"
  | "catalogue"
  | "chevron"
  | "close"
  | "menu"
  | "search"
  | "plus"
  | "edit"
  | "eye"
  | "archive"
  | "trash"
  | "up"
  | "down"
  | "website"
  | "inbox"
  | "clock"
  | "check"
  | "signOut";

type Notice = {
  tone: "success" | "error";
  text: string;
};

type EditorState =
  | { kind: "test"; item?: AdminTest }
  | { kind: "package"; item?: AdminPackage }
  | { kind: "service"; item?: AdminService }
  | { kind: "homeSection"; item: AdminHomeSection };

type DeleteTarget = {
  kind: "test" | "package" | "service";
  id: string;
  name: string;
};

const iconPaths: Record<IconName, string[]> = {
  overview: ["M3 3h7v7H3z", "M14 3h7v7h-7z", "M14 14h7v7h-7z", "M3 14h7v7H3z"],
  home: ["m3 10 9-7 9 7", "M5 9v12h14V9", "M9 21v-7h6v7"],
  test: [
    "M9 3h6",
    "M10 3v6l-5.5 9.2A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.8L14 9V3",
    "M8 16h8",
  ],
  package: [
    "m12 3 9 5-9 5-9-5 9-5z",
    "M3 8v9l9 5 9-5V8",
    "M12 13v9",
    "m7.5 5.5 9 5",
  ],
  catalogue: [
    "M4 5h16",
    "M4 12h16",
    "M4 19h16",
    "M2 5h.01",
    "M2 12h.01",
    "M2 19h.01",
  ],
  chevron: ["m9 18 6-6-6-6"],
  close: ["m6 6 12 12", "M18 6 6 18"],
  menu: ["M4 6h16", "M4 12h16", "M4 18h16"],
  search: ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "m21 21-4.4-4.4"],
  plus: ["M12 5v14", "M5 12h14"],
  edit: ["M12 20h9", "M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"],
  eye: [
    "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z",
    "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  ],
  archive: ["M3 4h18v4H3z", "M5 8v12h14V8", "M10 12h4"],
  trash: ["M3 6h18", "M8 6V4h8v2", "M6 6l1 15h10l1-15", "M10 11v6", "M14 11v6"],
  up: ["m18 15-6-6-6 6", "M12 9v12"],
  down: ["m6 9 6 6 6-6", "M12 15V3"],
  website: ["M3 4h18v16H3z", "M3 9h18", "M8 14h.01", "M12 14h4"],
  inbox: ["M4 4h16l2 11h-6l-2 3h-4l-2-3H2z", "M2 15h6"],
  clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 6v6l4 2"],
  check: ["m5 12 4 4L19 6"],
  signOut: [
    "M10 17l5-5-5-5",
    "M15 12H3",
    "M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7",
  ],
};

const navGroups: {
  title?: string;
  items: { section: AdminSection; label: string; icon: IconName }[];
}[] = [
  {
    items: [{ section: "overview", label: "Overview", icon: "overview" }],
  },
  {
    title: "Requests",
    items: [
      { section: "requests", label: "All requests", icon: "inbox" },
      { section: "homeCollection", label: "Home collection", icon: "home" },
      { section: "testBookings", label: "Test bookings", icon: "test" },
      {
        section: "packageBookings",
        label: "Package bookings",
        icon: "package",
      },
    ],
  },
  {
    title: "Catalogue",
    items: [
      { section: "tests", label: "Tests", icon: "test" },
      { section: "packages", label: "Packages", icon: "package" },
      { section: "services", label: "Services", icon: "catalogue" },
    ],
  },
  {
    title: "Website",
    items: [{ section: "homePage", label: "Home page", icon: "website" }],
  },
];

const sectionContent: Record<
  AdminSection,
  { title: string; subtitle: string }
> = {
  overview: {
    title: "Good care starts with a clear view.",
    subtitle: "A simple overview of requests and the public catalogue.",
  },
  requests: {
    title: "All requests",
    subtitle: "Review incoming sample requests and update their progress.",
  },
  homeCollection: {
    title: "Home collection",
    subtitle: "Review sample home visit requests and update their progress.",
  },
  testBookings: {
    title: "Test bookings",
    subtitle: "Keep track of test appointment requests from patients.",
  },
  packageBookings: {
    title: "Package bookings",
    subtitle: "Review health package booking requests in one place.",
  },
  tests: {
    title: "Manage tests",
    subtitle: "Keep test names, pricing, and report times up to date.",
  },
  packages: {
    title: "Manage packages",
    subtitle: "Build clear health packages with the right included tests.",
  },
  services: {
    title: "Manage services",
    subtitle:
      "Edit the service cards patients can browse on the Services page.",
  },
  homePage: {
    title: "Homepage sections",
    subtitle:
      "Adjust section copy, visibility, and order for the website home page.",
  },
};

const statusOptions: RequestStatus[] = [
  "New",
  "In progress",
  "Confirmed",
  "Completed",
  "Cancelled",
];
const statusClassNames: Record<RequestStatus, string> = {
  New: styles.statusNew,
  "In progress": styles.statusInprogress,
  Confirmed: styles.statusConfirmed,
  Completed: styles.statusCompleted,
  Cancelled: styles.statusCancelled,
};

function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {iconPaths[name].map((path) => (
        <path d={path} key={path} />
      ))}
    </svg>
  );
}

function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}`;
}

function kindLabel(kind: RequestKind) {
  if (kind === "home") return "Home collection";
  if (kind === "test") return "Test booking";
  return "Package booking";
}

function shortDate(value: string) {
  return value.split(",")[0];
}

function parseRequestStatus(value: string): RequestStatus | null {
  return statusOptions.find((status) => status === value) ?? null;
}

function parseServiceCategory(value: string): AdminService["category"] | null {
  return value === "laboratory" ||
    value === "collection" ||
    value === "packages" ||
    value === "reports"
    ? value
    : null;
}

function parseImageFit(value: string): AdminService["imageFit"] | null {
  return value === "contain" || value === "cover" ? value : null;
}

function categoryLabel(category: string) {
  const labels: Record<string, string> = {
    blood: "Blood health",
    complete: "Complete health",
    diabetes: "Diabetes",
    heart: "Heart health",
    organ: "Organ function",
    thyroid: "Thyroid",
    vitamin: "Vitamins",
    women: "Women’s health",
    laboratory: "Laboratory tests",
    collection: "Home collection",
    packages: "Health packages",
    reports: "Report support",
  };
  return labels[category] ?? category;
}

function subscribeToPreviewSession(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function getPreviewSessionSnapshot() {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem(previewSessionKey) === "active";
  } catch (error) {
    console.error("Could not check the admin preview session.", error);
    return false;
  }
}

function getServerPreviewSessionSnapshot(): boolean | null {
  return null;
}

function TestEditor({
  item,
  onCancel,
  onSave,
}: {
  item?: AdminTest;
  onCancel: () => void;
  onSave: (test: AdminTest) => void;
}) {
  const [name, setName] = useState(item?.name ?? "");
  const [code, setCode] = useState(item?.code ?? "");
  const [category, setCategory] = useState(item?.category ?? "blood");
  const [sampleType, setSampleType] = useState(item?.sampleType ?? "Blood");
  const [gender, setGender] = useState(item?.gender ?? "Both");
  const [price, setPrice] = useState(item?.price ?? "");
  const [time, setTime] = useState(item?.time ?? "");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave({
      id: item?.id ?? newId("test"),
      name: name.trim(),
      code: code.trim().toUpperCase(),
      category,
      sampleType: sampleType.trim(),
      gender,
      price: price.trim(),
      time: time.trim(),
      showOnHome: item?.showOnHome ?? false,
    });
  }

  return (
    <EditorDialog
      title={item ? "Edit test" : "Add a test"}
      onCancel={onCancel}
      onSubmit={submit}
    >
      <label className={styles.formField}>
        Test name
        <input
          autoFocus
          onChange={(event) => setName(event.target.value)}
          required
          value={name}
        />
      </label>
      <div className={styles.formGrid}>
        <label className={styles.formField}>
          Test code
          <input
            onChange={(event) => setCode(event.target.value)}
            required
            value={code}
          />
        </label>
        <label className={styles.formField}>
          Category
          <select
            onChange={(event) => setCategory(event.target.value)}
            value={category}
          >
            <option value="blood">Blood health</option>
            <option value="diabetes">Diabetes</option>
            <option value="thyroid">Thyroid</option>
            <option value="heart">Heart health</option>
            <option value="organ">Organ function</option>
            <option value="vitamin">Vitamins</option>
          </select>
        </label>
        <label className={styles.formField}>
          Sample type
          <input
            onChange={(event) => setSampleType(event.target.value)}
            required
            value={sampleType}
          />
        </label>
        <label className={styles.formField}>
          Gender
          <select
            onChange={(event) => setGender(event.target.value)}
            value={gender}
          >
            <option>Both</option>
            <option>Female</option>
            <option>Male</option>
          </select>
        </label>
        <label className={styles.formField}>
          Price (Rs.)
          <input
            inputMode="decimal"
            onChange={(event) => setPrice(event.target.value)}
            required
            value={price}
          />
        </label>
        <label className={styles.formField}>
          Report time
          <input
            onChange={(event) => setTime(event.target.value)}
            placeholder="e.g. 6 hrs"
            required
            value={time}
          />
        </label>
      </div>
    </EditorDialog>
  );
}

function PackageEditor({
  item,
  onCancel,
  onSave,
}: {
  item?: AdminPackage;
  onCancel: () => void;
  onSave: (healthPackage: AdminPackage) => void;
}) {
  const [name, setName] = useState(item?.name ?? "");
  const [category, setCategory] = useState(item?.category ?? "complete");
  const [eyebrow, setEyebrow] = useState(item?.eyebrow ?? "");
  const [price, setPrice] = useState(item?.price ?? "");
  const [discountPrice, setDiscountPrice] = useState(item?.discountPrice ?? "");
  const [features, setFeatures] = useState(item?.features.join("\n") ?? "");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave({
      id: item?.id ?? newId("package"),
      name: name.trim(),
      category,
      eyebrow: eyebrow.trim(),
      price: price.trim(),
      discountPrice: discountPrice.trim(),
      features: features
        .split("\n")
        .map((feature) => feature.trim())
        .filter(Boolean),
      showOnHome: item?.showOnHome ?? false,
    });
  }

  return (
    <EditorDialog
      title={item ? "Edit package" : "Add a package"}
      onCancel={onCancel}
      onSubmit={submit}
    >
      <label className={styles.formField}>
        Package name
        <input
          autoFocus
          onChange={(event) => setName(event.target.value)}
          required
          value={name}
        />
      </label>
      <div className={styles.formGrid}>
        <label className={styles.formField}>
          Category
          <select
            onChange={(event) => setCategory(event.target.value)}
            value={category}
          >
            <option value="complete">Complete health</option>
            <option value="diabetes">Diabetes</option>
            <option value="heart">Heart health</option>
            <option value="women">Women’s health</option>
          </select>
        </label>
        <label className={styles.formField}>
          Short description
          <input
            onChange={(event) => setEyebrow(event.target.value)}
            required
            value={eyebrow}
          />
        </label>
        <label className={styles.formField}>
          Price (Rs.)
          <input
            inputMode="decimal"
            onChange={(event) => setPrice(event.target.value)}
            required
            value={price}
          />
        </label>
        <label className={styles.formField}>
          Discounted price (optional)
          <input
            inputMode="decimal"
            onChange={(event) => setDiscountPrice(event.target.value)}
            value={discountPrice}
          />
        </label>
      </div>
      <label className={styles.formField}>
        Included tests{" "}
        <span className={styles.fieldHint}>One test per line</span>
        <textarea
          onChange={(event) => setFeatures(event.target.value)}
          required
          rows={5}
          value={features}
        />
      </label>
    </EditorDialog>
  );
}

function ServiceEditor({
  item,
  onCancel,
  onSave,
}: {
  item?: AdminService;
  onCancel: () => void;
  onSave: (service: AdminService) => void;
}) {
  const [category, setCategory] = useState<AdminService["category"]>(
    item?.category ?? "laboratory",
  );
  const [title, setTitle] = useState(item?.title ?? "");
  const [label, setLabel] = useState(item?.label ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [image, setImage] = useState(item?.image ?? "");
  const [imageFit, setImageFit] = useState<AdminService["imageFit"]>(
    item?.imageFit ?? "cover",
  );
  const [href, setHref] = useState(item?.href ?? "");
  const [action, setAction] = useState(item?.action ?? "");
  const [details, setDetails] = useState(item?.details ?? "");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const service: AdminService = {
      id: item?.id ?? newId("service"),
      category,
      title: title.trim(),
      label: label.trim(),
      description: description.trim(),
      image: image.trim(),
      imageFit,
      href: href.trim(),
      action: action.trim(),
      ...(details.trim() ? { details: details.trim() } : {}),
    };
    onSave(service);
  }

  return (
    <EditorDialog
      title={item ? "Edit service" : "Add a service"}
      onCancel={onCancel}
      onSubmit={submit}
    >
      <label className={styles.formField}>
        Service name
        <input
          autoFocus
          onChange={(event) => setTitle(event.target.value)}
          required
          value={title}
        />
      </label>
      <div className={styles.formGrid}>
        <label className={styles.formField}>
          Category
          <select
            onChange={(event) => {
              const nextCategory = parseServiceCategory(event.target.value);
              if (nextCategory) setCategory(nextCategory);
            }}
            value={category}
          >
            <option value="laboratory">Laboratory tests</option>
            <option value="collection">Home collection</option>
            <option value="packages">Health packages</option>
            <option value="reports">Report support</option>
          </select>
        </label>
        <label className={styles.formField}>
          Card label
          <input
            onChange={(event) => setLabel(event.target.value)}
            required
            value={label}
          />
        </label>
      </div>
      <label className={styles.formField}>
        Description
        <textarea
          onChange={(event) => setDescription(event.target.value)}
          required
          rows={3}
          value={description}
        />
      </label>
      <label className={styles.formField}>
        Image path
        <input
          onChange={(event) => setImage(event.target.value)}
          placeholder="/images/..."
          required
          value={image}
        />
        <span className={styles.fieldHint}>
          Use an image already available in the website’s public folder.
        </span>
      </label>
      <div className={styles.formGrid}>
        <label className={styles.formField}>
          Image fit
          <select
            onChange={(event) => {
              const nextImageFit = parseImageFit(event.target.value);
              if (nextImageFit) setImageFit(nextImageFit);
            }}
            value={imageFit}
          >
            <option value="cover">Cover</option>
            <option value="contain">Contain</option>
          </select>
        </label>
        <label className={styles.formField}>
          Card action
          <input
            onChange={(event) => setAction(event.target.value)}
            required
            value={action}
          />
        </label>
        <label className={styles.formField}>
          Destination path
          <input
            onChange={(event) => setHref(event.target.value)}
            placeholder="/tests"
            required
            value={href}
          />
        </label>
        <label className={styles.formField}>
          Supporting details (optional)
          <input
            onChange={(event) => setDetails(event.target.value)}
            value={details}
          />
        </label>
      </div>
    </EditorDialog>
  );
}

function HomeSectionEditor({
  item,
  onCancel,
  onSave,
}: {
  item: AdminHomeSection;
  onCancel: () => void;
  onSave: (section: AdminHomeSection) => void;
}) {
  const [eyebrow, setEyebrow] = useState(item.eyebrow);
  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave({
      ...item,
      eyebrow: eyebrow.trim(),
      title: title.trim(),
      description: description.trim(),
    });
  }

  return (
    <EditorDialog
      title="Edit homepage section"
      onCancel={onCancel}
      onSubmit={submit}
    >
      <label className={styles.formField}>
        Eyebrow
        <input
          autoFocus
          onChange={(event) => setEyebrow(event.target.value)}
          required
          value={eyebrow}
        />
      </label>
      <label className={styles.formField}>
        Section heading
        <input
          onChange={(event) => setTitle(event.target.value)}
          required
          value={title}
        />
      </label>
      <label className={styles.formField}>
        Section description
        <textarea
          onChange={(event) => setDescription(event.target.value)}
          required
          rows={4}
          value={description}
        />
      </label>
    </EditorDialog>
  );
}

function EditorDialog({
  title,
  children,
  onCancel,
  onSubmit,
}: {
  title: string;
  children: ReactNode;
  onCancel: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <div className={styles.modalLayer}>
      <button
        aria-label="Close editor"
        className={styles.modalScrim}
        onClick={onCancel}
        type="button"
      />
      <section
        aria-labelledby="admin-editor-title"
        aria-modal="true"
        className={styles.editorDialog}
        role="dialog"
      >
        <header className={styles.dialogHeader}>
          <div>
            <span className={styles.eyebrow}>Catalogue editor</span>
            <h2 id="admin-editor-title">{title}</h2>
          </div>
          <button
            aria-label="Close editor"
            className={styles.iconButton}
            onClick={onCancel}
            type="button"
          >
            <Icon name="close" />
          </button>
        </header>
        <form className={styles.editorForm} onSubmit={onSubmit}>
          <div className={styles.editorFields}>{children}</div>
          <footer className={styles.dialogFooter}>
            <button
              className={styles.secondaryButton}
              onClick={onCancel}
              type="button"
            >
              Cancel
            </button>
            <button className={styles.primaryButton} type="submit">
              Save changes
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}

export function AdminPanel() {
  const router = useRouter();
  const hasPreviewSession = useSyncExternalStore(
    subscribeToPreviewSession,
    getPreviewSessionSnapshot,
    getServerPreviewSessionSnapshot,
  );
  const [section, setSection] = useState<AdminSection>("overview");
  const [data, setData] = useState<AdminData>(initialAdminData);
  const [dataLoading, setDataLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<RequestStatus | "All">(
    "All",
  );
  const [notice, setNotice] = useState<Notice | null>(null);
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    if (hasPreviewSession === false) {
      router.replace("/admin/login");
      return;
    }
    if (hasPreviewSession !== true) return;

    let cancelled = false;
    async function loadData() {
      try {
        const response = await fetch("/api/admin/data", { cache: "no-store" });
        if (!response.ok) throw new Error("Database request failed.");
        const loaded = normalizeAdminData(await response.json());
        if (!loaded) throw new Error("Database returned invalid admin data.");
        if (!cancelled) setData(loaded);
      } catch (error) {
        console.error("Could not load admin data.", error);
        if (!cancelled) {
          setNotice({ tone: "error", text: "Could not load admin data from the database." });
        }
      } finally {
        if (!cancelled) setDataLoading(false);
      }
    }
    void loadData();
    return () => { cancelled = true; };
  }, [hasPreviewSession, router]);

  const activeRequests = data.requests.filter(
    (request) =>
      request.status !== "Completed" && request.status !== "Cancelled",
  );
  const newRequestsCount = data.requests.filter(
    (request) => request.status === "New",
  ).length;
  const homeRequestsCount = data.requests.filter(
    (request) => request.kind === "home",
  ).length;
  const activeCatalogueCount =
    data.tests.length + data.packages.length + data.services.length;

  const filteredRequests = useMemo(() => {
    const sectionKind: RequestKind | null =
      section === "homeCollection"
        ? "home"
        : section === "testBookings"
          ? "test"
          : section === "packageBookings"
            ? "package"
            : null;
    const search = query.trim().toLowerCase();

    return data.requests.filter((request) => {
      const matchesKind = !sectionKind || request.kind === sectionKind;
      const matchesStatus =
        statusFilter === "All" || request.status === statusFilter;
      const matchesSearch =
        !search ||
        `${request.id} ${request.customer} ${request.item} ${request.phone}`
          .toLowerCase()
          .includes(search);
      return matchesKind && matchesStatus && matchesSearch;
    });
  }, [data.requests, query, section, statusFilter]);

  const selectedRequest =
    data.requests.find((request) => request.id === selectedRequestId) ?? null;

  async function persist(nextData: AdminData, message: string) {
    try {
      const response = await fetch("/api/admin/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextData),
      });
      if (!response.ok) throw new Error("Database save failed.");
      setData(nextData);
      setNotice({ tone: "success", text: message });
      return true;
    } catch (error) {
      console.error("Could not save admin data.", error);
      setNotice({
        tone: "error",
        text: "The database could not save this change. Please try again.",
      });
      return false;
    }
  }

  async function changeRequestStatus(requestId: string, status: RequestStatus) {
    await persist(
      {
        ...data,
        requests: data.requests.map((request) =>
          request.id === requestId ? { ...request, status } : request,
        ),
      },
      "Request status saved to the database.",
    );
  }

  async function saveTest(test: AdminTest) {
    const exists = data.tests.some((existing) => existing.id === test.id);
    const nextTests = exists
      ? data.tests.map((existing) =>
          existing.id === test.id ? test : existing,
        )
      : [test, ...data.tests];

    if (
      await persist(
        { ...data, tests: nextTests },
        "Test saved to the database.",
      )
    ) {
      setEditor(null);
    }
  }

  async function savePackage(healthPackage: AdminPackage) {
    const exists = data.packages.some(
      (existing) => existing.id === healthPackage.id,
    );
    const nextPackages = exists
      ? data.packages.map((existing) =>
          existing.id === healthPackage.id ? healthPackage : existing,
        )
      : [healthPackage, ...data.packages];

    if (
      await persist(
        { ...data, packages: nextPackages },
        "Package saved to the database.",
      )
    ) {
      setEditor(null);
    }
  }

  async function toggleTestOnHome(testId: string) {
    await persist(
      {
        ...data,
        tests: data.tests.map((test) =>
          test.id === testId
            ? { ...test, showOnHome: !test.showOnHome }
            : test,
        ),
      },
      "Homepage test visibility saved.",
    );
  }

  async function togglePackageOnHome(packageId: string) {
    await persist(
      {
        ...data,
        packages: data.packages.map((healthPackage) =>
          healthPackage.id === packageId
            ? { ...healthPackage, showOnHome: !healthPackage.showOnHome }
            : healthPackage,
        ),
      },
      "Homepage package visibility saved.",
    );
  }

  async function saveService(service: AdminService) {
    const exists = data.services.some((existing) => existing.id === service.id);
    const nextServices = exists
      ? data.services.map((existing) =>
          existing.id === service.id ? service : existing,
        )
      : [service, ...data.services];

    if (
      await persist(
        { ...data, services: nextServices },
        "Service saved to the database.",
      )
    ) {
      setEditor(null);
    }
  }

  async function saveHomeSection(homeSection: AdminHomeSection) {
    if (
      await persist(
        {
          ...data,
          homeSections: data.homeSections.map((section) =>
            section.id === homeSection.id ? homeSection : section,
          ),
        },
        "Homepage section saved to the database.",
      )
    ) {
      setEditor(null);
    }
  }

  async function deleteCatalogueItem() {
    if (!deleteTarget) return;

    let nextData: AdminData;
    switch (deleteTarget.kind) {
      case "test":
        nextData = {
          ...data,
          tests: data.tests.filter((test) => test.id !== deleteTarget.id),
        };
        break;
      case "package":
        nextData = {
          ...data,
          packages: data.packages.filter(
            (healthPackage) => healthPackage.id !== deleteTarget.id,
          ),
        };
        break;
      case "service":
        nextData = {
          ...data,
          services: data.services.filter(
            (service) => service.id !== deleteTarget.id,
          ),
        };
        break;
    }

    const label =
      deleteTarget.kind === "test"
        ? "Test"
        : deleteTarget.kind === "package"
          ? "Package"
          : "Service";
    if (
      await persist(
        nextData,
        `${label} permanently deleted from the database.`,
      )
    ) {
      setDeleteTarget(null);
    }
  }

  async function toggleHomeSection(sectionId: AdminHomeSection["id"]) {
    const homeSection = data.homeSections.find(
      (section) => section.id === sectionId,
    );
    if (!homeSection) return;
    await persist(
      {
        ...data,
        homeSections: data.homeSections.map((section) =>
          section.id === sectionId
            ? { ...section, active: !section.active }
            : section,
        ),
      },
      homeSection.active
        ? "Homepage section hidden and saved to the database."
        : "Homepage section shown and saved to the database.",
    );
  }

  async function moveHomeSection(
    sectionId: AdminHomeSection["id"],
    direction: -1 | 1,
  ) {
    const orderedSections = [...data.homeSections].sort(
      (first, second) => first.order - second.order,
    );
    const index = orderedSections.findIndex(
      (section) => section.id === sectionId,
    );
    const destination = index + direction;
    if (index < 0 || destination < 0 || destination >= orderedSections.length) {
      return;
    }

    const current = orderedSections[index];
    const adjacent = orderedSections[destination];
    const nextSections = orderedSections.map((section) => {
      if (section.id === current.id) {
        return { ...section, order: adjacent.order };
      }
      if (section.id === adjacent.id) {
        return { ...section, order: current.order };
      }
      return section;
    });
    await persist(
      { ...data, homeSections: nextSections },
      "Homepage section order saved to the database.",
    );
  }

  function signOut() {
    try {
      sessionStorage.removeItem(previewSessionKey);
    } catch (error) {
      console.error("Could not clear the admin preview session.", error);
    }
    router.replace("/admin/login");
  }

  function navigate(nextSection: AdminSection) {
    setSection(nextSection);
    setQuery("");
    setStatusFilter("All");
    setSelectedRequestId(null);
    setMenuOpen(false);
    setNotice(null);
  }

  if (hasPreviewSession !== true || dataLoading) {
    return (
      <main
        className={styles.loadingScreen}
        aria-label="Loading admin workspace"
      >
        <span />
      </main>
    );
  }

  return (
    <main className={styles.adminRoot}>
      {menuOpen && (
        <button
          aria-label="Close navigation"
          className={styles.mobileScrim}
          onClick={() => setMenuOpen(false)}
          type="button"
        />
      )}
      <aside
        className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ""}`}
        aria-label="Admin navigation"
      >
        <div className={styles.brand}>
          <div className={styles.brandLogo}>
            <Image
              src="/brand/jrl-mark.png"
              alt=""
              width={48}
              height={48}
              priority
            />
          </div>
          <span className={styles.brandName}>
            <strong>Janaki Reference</strong>
            <span>Laboratory</span>
          </span>
        </div>

        <div className={styles.sidebarMode}>
          <span /> Database connected
        </div>

        <nav className={styles.sidebarNav} aria-label="Main navigation">
          {navGroups.map((group, index) => (
            <div
              className={styles.navGroup}
              key={group.title ?? `group-${index}`}
            >
              {group.title && (
                <p className={styles.navGroupTitle}>{group.title}</p>
              )}
              {group.items.map((item) => (
                <button
                  aria-current={section === item.section ? "page" : undefined}
                  className={`${styles.navLink} ${section === item.section ? styles.navLinkActive : ""}`}
                  key={item.section}
                  onClick={() => navigate(item.section)}
                  type="button"
                >
                  <Icon name={item.icon} />
                  <span>{item.label}</span>
                  {section === item.section && (
                    <Icon className={styles.navChevron} name="chevron" />
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className={styles.sidebarBottom}>
          <div className={styles.userCard}>
            <div className={styles.avatar}>J</div>
            <div>
              <strong>JRL Admin</strong>
              <span>Admin account</span>
            </div>
            <span className={styles.userStatus} />
          </div>
          <button
            className={styles.signOutButton}
            onClick={signOut}
            type="button"
          >
            <Icon name="signOut" />
            Sign out
          </button>
        </div>
      </aside>

      <div className={styles.mainColumn}>
        <header className={styles.topbar}>
          <button
            aria-label="Open navigation"
            className={styles.menuButton}
            onClick={() => setMenuOpen(true)}
            type="button"
          >
            <Icon name="menu" />
          </button>
          <div className={styles.topbarContext}>
            <span>JRL</span>
            <Icon name="chevron" />
            <strong>Admin workspace</strong>
          </div>
          <div className={styles.topbarActions}>
            <span className={styles.previewPill}>Database live</span>
            <div className={styles.topbarUser}>
              <span className={styles.avatarSmall}>J</span>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <section className={styles.pageContent}>
          <div className={styles.pageHeading}>
            <div>
              <span className={styles.eyebrow}>JRL OPERATIONS</span>
              <h1>{sectionContent[section].title}</h1>
              <p>{sectionContent[section].subtitle}</p>
            </div>
            {(section === "tests" ||
              section === "packages" ||
              section === "services") && (
              <button
                className={styles.primaryButton}
                onClick={() => {
                  if (section === "tests") setEditor({ kind: "test" });
                  else if (section === "packages")
                    setEditor({ kind: "package" });
                  else setEditor({ kind: "service" });
                }}
                type="button"
              >
                <Icon name="plus" />
                {section === "tests"
                  ? "Add test"
                  : section === "packages"
                    ? "Add package"
                    : "Add service"}
              </button>
            )}
          </div>

          <div className={styles.prototypeBanner} role="note">
            <span className={styles.bannerIcon}>
              <Icon name="overview" />
            </span>
            <div>
              <strong>Connected to the JRL database</strong>
              <p>
                Admin changes are saved centrally and remain available across
                browsers and devices.
              </p>
            </div>
            <span className={styles.bannerTag}>MYSQL ACTIVE</span>
          </div>

          {notice && (
            <div
              className={`${styles.notice} ${notice.tone === "error" ? styles.noticeError : ""}`}
              role={notice.tone === "error" ? "alert" : "status"}
            >
              <span>{notice.text}</span>
              <button
                aria-label="Dismiss message"
                onClick={() => setNotice(null)}
                type="button"
              >
                <Icon name="close" />
              </button>
            </div>
          )}

          {section === "overview" && (
            <Overview
              activeRequests={activeRequests}
              activeCatalogueCount={activeCatalogueCount}
              data={data}
              homeRequestsCount={homeRequestsCount}
              newRequestsCount={newRequestsCount}
              onOpenRequest={(requestId) => setSelectedRequestId(requestId)}
              onNavigate={navigate}
            />
          )}
          {(section === "requests" ||
            section === "homeCollection" ||
            section === "testBookings" ||
            section === "packageBookings") && (
            <RequestsView
              requests={filteredRequests}
              query={query}
              section={section}
              selectedStatus={statusFilter}
              onQueryChange={setQuery}
              onSelectRequest={setSelectedRequestId}
              onStatusChange={changeRequestStatus}
              onStatusFilterChange={setStatusFilter}
            />
          )}
          {section === "tests" && (
            <TestsView
              tests={data.tests}
              query={query}
              onEdit={(test) => setEditor({ kind: "test", item: test })}
              onQueryChange={setQuery}
              onDelete={(test) =>
                setDeleteTarget({ kind: "test", id: test.id, name: test.name })
              }
              onToggleHome={toggleTestOnHome}
            />
          )}
          {section === "packages" && (
            <PackagesView
              packages={data.packages}
              query={query}
              onEdit={(healthPackage) =>
                setEditor({ kind: "package", item: healthPackage })
              }
              onQueryChange={setQuery}
              onDelete={(healthPackage) =>
                setDeleteTarget({
                  kind: "package",
                  id: healthPackage.id,
                  name: healthPackage.name,
                })
              }
              onToggleHome={togglePackageOnHome}
            />
          )}
          {section === "services" && (
            <ServicesView
              services={data.services}
              query={query}
              onEdit={(service) =>
                setEditor({ kind: "service", item: service })
              }
              onQueryChange={setQuery}
              onDelete={(service) =>
                setDeleteTarget({
                  kind: "service",
                  id: service.id,
                  name: service.title,
                })
              }
            />
          )}
          {section === "homePage" && (
            <HomePageSectionsView
              sections={data.homeSections}
              onEdit={(homeSection) =>
                setEditor({ kind: "homeSection", item: homeSection })
              }
              onMove={moveHomeSection}
              onToggle={toggleHomeSection}
            />
          )}
        </section>
      </div>

      {editor?.kind === "test" && (
        <TestEditor
          item={editor.item}
          onCancel={() => setEditor(null)}
          onSave={saveTest}
        />
      )}
      {editor?.kind === "package" && (
        <PackageEditor
          item={editor.item}
          onCancel={() => setEditor(null)}
          onSave={savePackage}
        />
      )}
      {editor?.kind === "service" && (
        <ServiceEditor
          item={editor.item}
          onCancel={() => setEditor(null)}
          onSave={saveService}
        />
      )}
      {editor?.kind === "homeSection" && (
        <HomeSectionEditor
          item={editor.item}
          onCancel={() => setEditor(null)}
          onSave={saveHomeSection}
        />
      )}
      {deleteTarget && (
        <DeleteConfirmation
          target={deleteTarget}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={deleteCatalogueItem}
        />
      )}
      {selectedRequest && (
        <RequestDialog
          request={selectedRequest}
          onClose={() => setSelectedRequestId(null)}
          onStatusChange={(status) =>
            changeRequestStatus(selectedRequest.id, status)
          }
        />
      )}
    </main>
  );
}

function Overview({
  data,
  activeRequests,
  activeCatalogueCount,
  homeRequestsCount,
  newRequestsCount,
  onNavigate,
  onOpenRequest,
}: {
  data: AdminData;
  activeRequests: AdminRequest[];
  activeCatalogueCount: number;
  homeRequestsCount: number;
  newRequestsCount: number;
  onNavigate: (section: AdminSection) => void;
  onOpenRequest: (requestId: string) => void;
}) {
  const recentRequests = data.requests.slice(0, 4);
  const quickLinks: {
    section: AdminSection;
    title: string;
    text: string;
    icon: IconName;
  }[] = [
    {
      section: "homeCollection",
      title: "Home collection",
      text: "Review home visit requests",
      icon: "home",
    },
    {
      section: "testBookings",
      title: "Test bookings",
      text: "Follow up on test appointments",
      icon: "test",
    },
    {
      section: "packageBookings",
      title: "Package bookings",
      text: "Manage package requests",
      icon: "package",
    },
  ];

  return (
    <>
      <div className={styles.statsGrid}>
        <StatCard
          label="New requests"
          value={String(newRequestsCount).padStart(2, "0")}
          caption="Needs a first look"
          icon="inbox"
          accent="blue"
        />
        <StatCard
          label="Active requests"
          value={String(activeRequests.length).padStart(2, "0")}
          caption="In progress or awaiting confirmation"
          icon="clock"
          accent="teal"
        />
        <StatCard
          label="Home collection"
          value={String(homeRequestsCount).padStart(2, "0")}
          caption="Sample home visit requests"
          icon="home"
          accent="red"
        />
        <StatCard
          label="Catalogue items"
          value={String(activeCatalogueCount).padStart(2, "0")}
          caption={`${data.tests.length} tests · ${data.packages.length} packages · ${data.services.length} services`}
          icon="catalogue"
          accent="gold"
        />
      </div>

      <div className={styles.overviewGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <h2>Recent requests</h2>
              <p>Latest sample activity</p>
            </div>
            <button
              className={styles.textButton}
              onClick={() => onNavigate("requests")}
              type="button"
            >
              View requests <Icon name="chevron" />
            </button>
          </div>
          <div className={styles.recentList}>
            {recentRequests.map((request) => (
              <button
                className={styles.recentRow}
                key={request.id}
                onClick={() => onOpenRequest(request.id)}
                type="button"
              >
                <span
                  className={`${styles.requestIcon} ${request.kind === "home" ? styles.requestIconTeal : ""}`}
                >
                  <Icon
                    name={
                      request.kind === "home"
                        ? "home"
                        : request.kind === "test"
                          ? "test"
                          : "package"
                    }
                  />
                </span>
                <span className={styles.recentText}>
                  <strong>{request.customer}</strong>
                  <small>
                    {request.item} · {shortDate(request.submittedAt)}
                  </small>
                </span>
                <StatusBadge status={request.status} />
                <Icon className={styles.rowChevron} name="chevron" />
              </button>
            ))}
          </div>
        </section>

        <section className={styles.quickPanel}>
          <span className={styles.eyebrow}>QUICK ACCESS</span>
          <h2>Keep the day moving.</h2>
          <p>Jump directly to the work that needs your attention.</p>
          <div className={styles.quickLinks}>
            {quickLinks.map((link) => (
              <button
                key={link.section}
                onClick={() => onNavigate(link.section)}
                type="button"
              >
                <span className={styles.quickIcon}>
                  <Icon name={link.icon} />
                </span>
                <span>
                  <strong>{link.title}</strong>
                  <small>{link.text}</small>
                </span>
                <Icon className={styles.rowChevron} name="chevron" />
              </button>
            ))}
          </div>
          <div className={styles.quickFootnote}>
            <Icon name="check" /> Clear updates, fewer loose ends.
          </div>
        </section>
      </div>
    </>
  );
}

function StatCard({
  label,
  value,
  caption,
  icon,
  accent,
}: {
  label: string;
  value: string;
  caption: string;
  icon: IconName;
  accent: "blue" | "teal" | "red" | "gold";
}) {
  const accentClass = {
    blue: styles.statBlue,
    teal: styles.statTeal,
    red: styles.statRed,
    gold: styles.statGold,
  }[accent];

  return (
    <article className={styles.statCard}>
      <div className={styles.statTop}>
        <span>{label}</span>
        <span className={`${styles.statIcon} ${accentClass}`}>
          <Icon name={icon} />
        </span>
      </div>
      <strong className={styles.statValue}>{value}</strong>
      <span className={styles.statCaption}>{caption}</span>
    </article>
  );
}

function RequestsView({
  requests,
  section,
  query,
  selectedStatus,
  onQueryChange,
  onStatusFilterChange,
  onStatusChange,
  onSelectRequest,
}: {
  requests: AdminRequest[];
  section: AdminSection;
  query: string;
  selectedStatus: RequestStatus | "All";
  onQueryChange: (value: string) => void;
  onStatusFilterChange: (value: RequestStatus | "All") => void;
  onStatusChange: (requestId: string, status: RequestStatus) => void;
  onSelectRequest: (requestId: string) => void;
}) {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<{ key: "item" | "customer" | "submittedAt" | "status"; direction: "asc" | "desc" }>({
    key: "submittedAt",
    direction: "desc",
  });
  const statusCounts = statusOptions.reduce<Record<RequestStatus, number>>(
    (counts, status) => {
      counts[status] = requests.filter(
        (request) => request.status === status,
      ).length;
      return counts;
    },
    { New: 0, "In progress": 0, Confirmed: 0, Completed: 0, Cancelled: 0 },
  );
  const sortedRequests = [...requests].sort((first, second) => {
    const comparison = String(first[sort.key]).localeCompare(String(second[sort.key]), undefined, {
      numeric: true,
      sensitivity: "base",
    });
    return sort.direction === "asc" ? comparison : -comparison;
  });
  const pageCount = Math.max(1, Math.ceil(sortedRequests.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageStart = (currentPage - 1) * pageSize;
  const visibleRequests = sortedRequests.slice(pageStart, pageStart + pageSize);
  const changeSort = (key: typeof sort.key) => {
    setPage(1);
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === "asc" ? "desc" : "asc",
    }));
  };
  const exportRows = () => {
    const lines = [
      ["Request ID", "Request", "Type", "Patient", "Phone", "Submitted", "Status"],
      ...sortedRequests.map((request) => [
        request.id,
        request.item,
        kindLabel(request.kind),
        request.customer,
        request.phone,
        request.submittedAt,
        request.status,
      ]),
    ];
    const csv = lines.map((line) => line.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "jrl-requests.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className={`${styles.panel} ${styles.dataPanel}`}>
      <div className={styles.listToolbar}>
        <div className={styles.tableToolbarLeft}>
          <label className={styles.entriesControl}>
            <span>Show</span>
            <select aria-label="Show entries per page" onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }} value={pageSize}>
              {[10, 15, 25, 50].map((size) => <option key={size}>{size}</option>)}
            </select>
            <span>entries per page</span>
          </label>
          <div className={styles.compactFilterPills} aria-label="Filter requests by status">
            <button
              className={selectedStatus === "All" ? styles.compactFilterActive : ""}
              onClick={() => { onStatusFilterChange("All"); setPage(1); }}
              type="button"
            >
              All
            </button>
            {statusOptions.map((status) => (
              <button className={selectedStatus === status ? styles.compactFilterActive : ""} key={status} onClick={() => { onStatusFilterChange(status); setPage(1); }} type="button">
                {status} ({statusCounts[status]})
              </button>
            ))}
          </div>
        </div>
        <div className={styles.tableToolbarActions}>
          <label className={styles.searchControl}>Search:
            <span className={styles.searchBox}><Icon name="search" /><input aria-label="Search requests" onChange={(event) => { onQueryChange(event.target.value); setPage(1); }} value={query} /></span>
          </label>
          <button className={styles.exportButton} disabled={!requests.length} onClick={exportRows} type="button">Export CSV</button>
        </div>
      </div>
      <div className={styles.tableScroll}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>#</th>
              <th><button className={styles.sortButton} onClick={() => changeSort("item")} type="button">Request <span>⇅</span></button></th>
              <th><button className={styles.sortButton} onClick={() => changeSort("customer")} type="button">Patient <span>⇅</span></button></th>
              <th><button className={styles.sortButton} onClick={() => changeSort("submittedAt")} type="button">Submitted <span>⇅</span></button></th>
              <th><button className={styles.sortButton} onClick={() => changeSort("status")} type="button">Status <span>⇅</span></button></th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {visibleRequests.map((request, index) => (
              <tr key={request.id}>
                <td className={styles.rowNumberCell}>{pageStart + index + 1}</td>
                <td>
                  <strong className={styles.tablePrimary}>
                    {request.item}
                  </strong>
                  <span className={styles.tableSecondary}>
                    {request.id} · {kindLabel(request.kind)}
                  </span>
                </td>
                <td>
                  <strong className={styles.tablePrimary}>
                    {request.customer}
                  </strong>
                  <span className={styles.tableSecondary}>{request.phone}</span>
                </td>
                <td>
                  <span className={styles.tableDate}>
                    {request.submittedAt}
                  </span>
                </td>
                <td>
                  <select
                    aria-label={`Update status for ${request.id}`}
                    className={`${styles.statusSelect} ${statusClassNames[request.status]}`}
                    onChange={(event) => {
                      const status = parseRequestStatus(event.target.value);
                      if (status) onStatusChange(request.id, status);
                    }}
                    value={request.status}
                  >
                    {statusOptions.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <button
                    aria-label={`View ${request.id}`}
                    className={styles.viewButton}
                    onClick={() => onSelectRequest(request.id)}
                    type="button"
                  >
                    <Icon name="eye" />
                  </button>
                </td>
              </tr>
            ))}
            {!requests.length && (
              <tr>
                <td className={styles.emptyState} colSpan={6}>
                  No requests match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className={styles.tableFooter}>
        <span>Showing <strong>{requests.length ? pageStart + 1 : 0} – {Math.min(pageStart + pageSize, requests.length)}</strong> of <strong>{requests.length}</strong> entries</span>
        <div className={styles.tableControls}>
          <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} type="button">Previous</button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button className={number === currentPage ? styles.pageButtonActive : ""} key={number} onClick={() => setPage(number)} type="button">{number}</button>)}
          <button disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)} type="button">Next</button>
        </div>
      </div>
    </section>
  );
}

function TestsView({
  tests,
  query,
  onQueryChange,
  onEdit,
  onDelete,
  onToggleHome,
}: {
  tests: AdminTest[];
  query: string;
  onQueryChange: (value: string) => void;
  onEdit: (test: AdminTest) => void;
  onDelete: (test: AdminTest) => void;
  onToggleHome: (testId: string) => void;
}) {
  const search = query.trim().toLowerCase();
  const filtered = tests.filter((test) =>
    `${test.name} ${test.code} ${test.category}`.toLowerCase().includes(search),
  );

  return (
    <CatalogueTable
      countLabel="tests"
      query={query}
      onQueryChange={onQueryChange}
      rows={filtered.map((test) => ({
        id: test.id,
        name: test.name,
        detail: `${test.code} · ${test.sampleType} · Reports in ${test.time}`,
        category: categoryLabel(test.category),
        price: `Rs. ${test.price}`,
        showOnHome: test.showOnHome,
        onToggleHome: () => onToggleHome(test.id),
        onEdit: () => onEdit(test),
        onDelete: () => onDelete(test),
      }))}
    />
  );
}

function PackagesView({
  packages,
  query,
  onQueryChange,
  onEdit,
  onDelete,
  onToggleHome,
}: {
  packages: AdminPackage[];
  query: string;
  onQueryChange: (value: string) => void;
  onEdit: (healthPackage: AdminPackage) => void;
  onDelete: (healthPackage: AdminPackage) => void;
  onToggleHome: (packageId: string) => void;
}) {
  const search = query.trim().toLowerCase();
  const filtered = packages.filter((healthPackage) =>
    `${healthPackage.name} ${healthPackage.eyebrow} ${healthPackage.features.join(" ")}`
      .toLowerCase()
      .includes(search),
  );

  return (
    <CatalogueTable
      countLabel="packages"
      query={query}
      onQueryChange={onQueryChange}
      rows={filtered.map((healthPackage) => ({
        id: healthPackage.id,
        name: healthPackage.name,
        detail: `${healthPackage.eyebrow} · ${healthPackage.features.length} included tests`,
        category: categoryLabel(healthPackage.category),
        price: healthPackage.discountPrice
          ? `Rs. ${healthPackage.discountPrice} (was Rs. ${healthPackage.price})`
          : `Rs. ${healthPackage.price}`,
        showOnHome: healthPackage.showOnHome,
        onToggleHome: () => onToggleHome(healthPackage.id),
        onEdit: () => onEdit(healthPackage),
        onDelete: () => onDelete(healthPackage),
      }))}
    />
  );
}

function ServicesView({
  services,
  query,
  onQueryChange,
  onEdit,
  onDelete,
}: {
  services: AdminService[];
  query: string;
  onQueryChange: (value: string) => void;
  onEdit: (service: AdminService) => void;
  onDelete: (service: AdminService) => void;
}) {
  const search = query.trim().toLowerCase();
  const filtered = services.filter((service) =>
    `${service.title} ${service.label} ${service.description} ${service.category}`
      .toLowerCase()
      .includes(search),
  );

  return (
    <CatalogueTable
      countLabel="services"
      query={query}
      onQueryChange={onQueryChange}
      rows={filtered.map((service) => ({
        id: service.id,
        name: service.title,
        detail: `${service.label} · ${service.description}`,
        category: categoryLabel(service.category),
        price: `${service.action} → ${service.href}`,
        onEdit: () => onEdit(service),
        onDelete: () => onDelete(service),
      }))}
      valueLabel="Destination"
    />
  );
}

function CatalogueTable({
  countLabel,
  query,
  onQueryChange,
  rows,
  valueLabel = "Price",
}: {
  countLabel: string;
  query: string;
  onQueryChange: (value: string) => void;
  valueLabel?: string;
  rows: {
    id: string;
    name: string;
    detail: string;
    category: string;
    price: string;
    showOnHome?: boolean;
    onToggleHome?: () => void;
    onEdit: () => void;
    onDelete: () => void;
  }[];
}) {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("All");
  const [homeVisibility, setHomeVisibility] = useState("All");
  const [sort, setSort] = useState<{ key: "name" | "category" | "price"; direction: "asc" | "desc" }>({ key: "name", direction: "asc" });
  const categories = ["All", ...Array.from(new Set(rows.map((row) => row.category)))];
  const supportsHomepage = rows.some((row) => row.showOnHome !== undefined);
  const homepageShowingCount = rows.filter((row) => row.showOnHome).length;
  const homepageHiddenCount = rows.filter(
    (row) => row.showOnHome === false,
  ).length;
  const categoryRows = category === "All" ? rows : rows.filter((row) => row.category === category);
  const filteredRows = !supportsHomepage || homeVisibility === "All"
    ? categoryRows
    : categoryRows.filter((row) =>
        homeVisibility === "Showing" ? row.showOnHome : !row.showOnHome,
      );
  const sortedRows = [...filteredRows].sort((first, second) => {
    const comparison = String(first[sort.key]).localeCompare(String(second[sort.key]), undefined, { numeric: true, sensitivity: "base" });
    return sort.direction === "asc" ? comparison : -comparison;
  });
  const pageCount = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageStart = (currentPage - 1) * pageSize;
  const visibleRows = sortedRows.slice(pageStart, pageStart + pageSize);
  const changeSort = (key: typeof sort.key) => {
    setPage(1);
    setSort((current) => ({ key, direction: current.key === key && current.direction === "asc" ? "desc" : "asc" }));
  };
  const exportRows = () => {
    const lines = [["Name", "Details", "Category", valueLabel], ...sortedRows.map((row) => [row.name, row.detail, row.category, row.price])];
    const csv = lines.map((line) => line.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `jrl-${countLabel}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };
  return (
    <section className={`${styles.panel} ${styles.dataPanel}`}>
      <div className={styles.catalogueToolbar}>
        <div className={styles.tableToolbarLeft}>
          <label className={styles.entriesControl}>
            <span>Show</span>
            <select aria-label="Show entries per page" onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }} value={pageSize}>
              {[10, 15, 25, 50].map((size) => <option key={size}>{size}</option>)}
            </select>
            <span>entries per page</span>
          </label>
          {supportsHomepage && (
            <label className={`${styles.inlineFilter} ${styles.homepageFilter}`}>
              <span>Homepage:</span>
              <select
                aria-label={`Filter ${countLabel} by homepage visibility`}
                onChange={(event) => {
                  setHomeVisibility(event.target.value);
                  setPage(1);
                }}
                value={homeVisibility}
              >
                <option value="All">All ({rows.length})</option>
                <option value="Showing">
                  Showing ({homepageShowingCount})
                </option>
                <option value="Hidden">
                  Hidden ({homepageHiddenCount})
                </option>
              </select>
            </label>
          )}
          <label className={styles.inlineFilter}>
            <span>Category:</span>
            <select
              aria-label={`Filter ${countLabel} by category`}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
              value={category}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={styles.tableToolbarActions}>
          <label className={styles.searchControl}>Search:
            <span className={styles.searchBox}><Icon name="search" /><input aria-label={`Search ${countLabel}`} onChange={(event) => { onQueryChange(event.target.value); setPage(1); }} value={query} /></span>
          </label>
          <button className={styles.exportButton} disabled={!sortedRows.length} onClick={exportRows} type="button">Export CSV</button>
        </div>
      </div>
      <div className={styles.tableScroll}>
        <table className={`${styles.dataTable} ${styles.catalogueTable}`}>
          <thead>
            <tr>
              <th>#</th>
              <th><button className={styles.sortButton} onClick={() => changeSort("name")} type="button">Name <span>⇅</span></button></th>
              <th><button className={styles.sortButton} onClick={() => changeSort("category")} type="button">Category <span>⇅</span></button></th>
              <th><button className={styles.sortButton} onClick={() => changeSort("price")} type="button">{valueLabel} <span>⇅</span></button></th>
              {supportsHomepage && <th>Show on homepage</th>}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, index) => (
              <tr key={row.id}>
                <td className={styles.rowNumberCell}>{pageStart + index + 1}</td>
                <td>
                  <strong className={styles.tablePrimary}>{row.name}</strong>
                  <span className={styles.tableSecondary}>{row.detail}</span>
                </td>
                <td>
                  <span className={styles.categoryPill}>{row.category}</span>
                </td>
                <td>
                  <span className={styles.priceText}>{row.price}</span>
                </td>
                {supportsHomepage && (
                  <td>
                    <label className={styles.homeVisibilityCheck}>
                      <input
                        aria-label={`Show ${row.name} on homepage`}
                        checked={Boolean(row.showOnHome)}
                        onChange={row.onToggleHome}
                        type="checkbox"
                      />
                      <span>{row.showOnHome ? "Showing" : "Hidden"}</span>
                    </label>
                  </td>
                )}
                <td>
                  <div className={styles.rowActions}>
                    <button
                      aria-label={`Edit ${row.name}`}
                      className={styles.viewButton}
                      onClick={row.onEdit}
                      type="button"
                    >
                      <Icon name="edit" />
                    </button>
                    <button
                      aria-label={`Delete ${row.name}`}
                      className={styles.deleteButton}
                      onClick={row.onDelete}
                      type="button"
                    >
                      <Icon name="trash" />
                      <span>Delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!sortedRows.length && (
              <tr>
                <td className={styles.emptyState} colSpan={supportsHomepage ? 6 : 5}>
                  No {countLabel} match this search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className={styles.tableFooter}>
        <span>Showing <strong>{sortedRows.length ? pageStart + 1 : 0} – {Math.min(pageStart + pageSize, sortedRows.length)}</strong> of <strong>{sortedRows.length}</strong> entries</span>
        <div className={styles.tableControls}>
          <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} type="button">Previous</button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button className={number === currentPage ? styles.pageButtonActive : ""} key={number} onClick={() => setPage(number)} type="button">{number}</button>)}
          <button disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)} type="button">Next</button>
        </div>
      </div>
    </section>
  );
}

function HomePageSectionsView({
  sections,
  onEdit,
  onMove,
  onToggle,
}: {
  sections: AdminHomeSection[];
  onEdit: (section: AdminHomeSection) => void;
  onMove: (sectionId: AdminHomeSection["id"], direction: -1 | 1) => void;
  onToggle: (sectionId: AdminHomeSection["id"]) => void;
}) {
  const orderedSections = [...sections].sort(
    (first, second) => first.order - second.order,
  );

  return (
    <section className={styles.panel}>
      <div className={styles.panelHeading}>
        <div>
          <h2>Homepage section settings</h2>
          <p>
            Changes here are saved in the JRL database.
          </p>
        </div>
      </div>
      <div className={styles.homeSectionList}>
        {orderedSections.map((section, index) => (
          <article className={styles.homeSectionRow} key={section.id}>
            <span className={styles.sectionOrder}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className={styles.homeSectionInfo}>
              <span>{section.eyebrow}</span>
              <strong>{section.title}</strong>
              <p>{section.description}</p>
            </div>
            <StatusBadge status={section.active ? "Active" : "Hidden"} />
            <div className={styles.sectionControls}>
              <button
                aria-label={`Move ${section.title} up`}
                className={styles.iconButton}
                disabled={index === 0}
                onClick={() => onMove(section.id, -1)}
                type="button"
              >
                <Icon name="up" />
              </button>
              <button
                aria-label={`Move ${section.title} down`}
                className={styles.iconButton}
                disabled={index === orderedSections.length - 1}
                onClick={() => onMove(section.id, 1)}
                type="button"
              >
                <Icon name="down" />
              </button>
              <button
                aria-label={`Edit ${section.title}`}
                className={styles.viewButton}
                onClick={() => onEdit(section)}
                type="button"
              >
                <Icon name="edit" />
              </button>
              <button
                className={styles.archiveButton}
                onClick={() => onToggle(section.id)}
                type="button"
              >
                {section.active ? "Hide" : "Show"}
              </button>
            </div>
          </article>
        ))}
        {!orderedSections.length && (
          <p className={styles.emptyState}>
            No homepage sections are available.
          </p>
        )}
      </div>
      <div className={styles.tableFooter}>
        Homepage section changes are stored in the JRL database.
      </div>
    </section>
  );
}

function DeleteConfirmation({
  target,
  onCancel,
  onConfirm,
}: {
  target: DeleteTarget;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className={styles.modalLayer}>
      <button
        aria-label="Cancel delete"
        className={styles.modalScrim}
        onClick={onCancel}
        type="button"
      />
      <section
        aria-labelledby="delete-confirmation-title"
        aria-modal="true"
        className={styles.confirmDialog}
        role="dialog"
      >
        <header className={styles.dialogHeader}>
          <div>
            <span className={styles.eyebrow}>Permanent database change</span>
            <h2 id="delete-confirmation-title">Delete {target.name}?</h2>
          </div>
          <button
            aria-label="Cancel delete"
            className={styles.iconButton}
            onClick={onCancel}
            type="button"
          >
            <Icon name="close" />
          </button>
        </header>
        <div className={styles.confirmationCopy}>
          <p>
            This will permanently remove this {target.kind} from the database.
            This cannot be undone.
          </p>
          <p>This change will be visible to every admin using this database.</p>
        </div>
        <footer className={styles.dialogFooter}>
          <button
            className={styles.secondaryButton}
            onClick={onCancel}
            type="button"
          >
            Keep item
          </button>
          <button
            className={styles.dangerButton}
            onClick={onConfirm}
            type="button"
          >
            Delete permanently
          </button>
        </footer>
      </section>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: RequestStatus | "Active" | "Hidden";
}) {
  const className =
    status === "Active"
      ? styles.badgeActive
      : status === "Hidden" || status === "Cancelled"
        ? styles.badgeMuted
        : status === "Completed"
          ? styles.badgeComplete
          : status === "New"
            ? styles.badgeNew
            : styles.badgeProgress;

  return <span className={`${styles.statusBadge} ${className}`}>{status}</span>;
}

function RequestDialog({
  request,
  onClose,
  onStatusChange,
}: {
  request: AdminRequest;
  onClose: () => void;
  onStatusChange: (status: RequestStatus) => void;
}) {
  return (
    <div className={styles.modalLayer}>
      <button
        aria-label="Close request details"
        className={styles.modalScrim}
        onClick={onClose}
        type="button"
      />
      <section
        aria-labelledby="request-dialog-title"
        aria-modal="true"
        className={styles.requestDialog}
        role="dialog"
      >
        <header className={styles.dialogHeader}>
          <div>
            <span className={styles.eyebrow}>{kindLabel(request.kind)}</span>
            <h2 id="request-dialog-title">Request details</h2>
          </div>
          <button
            aria-label="Close request details"
            className={styles.iconButton}
            onClick={onClose}
            type="button"
          >
            <Icon name="close" />
          </button>
        </header>
        <div className={styles.requestDetails}>
          <div className={styles.requestSummary}>
            <span>{request.id}</span>
            <StatusBadge status={request.status} />
            <strong>{request.item}</strong>
            <small>Submitted {request.submittedAt}</small>
          </div>
          <dl>
            <div>
              <dt>Patient</dt>
              <dd>{request.customer}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{request.phone}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{request.email}</dd>
            </div>
            <div>
              <dt>Preferred time</dt>
              <dd>{request.preferredTime}</dd>
            </div>
            <div>
              <dt>City</dt>
              <dd>{request.city}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>{request.address}</dd>
            </div>
            <div className={styles.detailFull}>
              <dt>Notes</dt>
              <dd>{request.notes}</dd>
            </div>
          </dl>
          <label className={styles.formField}>
            Update request status
            <select
              onChange={(event) => {
                const status = parseRequestStatus(event.target.value);
                if (status) onStatusChange(status);
              }}
              value={request.status}
            >
              {statusOptions.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </label>
        </div>
        <footer className={styles.dialogFooter}>
          <button
            className={styles.primaryButton}
            onClick={onClose}
            type="button"
          >
            Done
          </button>
        </footer>
      </section>
    </div>
  );
}

