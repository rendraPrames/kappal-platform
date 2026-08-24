"use client";

import {
  FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";

const API =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "http://localhost:8080";

type Section =
  | "dashboard"
  | "beranda"
  | "tentang"
  | "angkatan"
  | "anggota"
  | "kenangan"
  | "pendiri"
  | "pengaturan";

type Row = Record<string, any>;

type LoginProps = {
  login: {
    username: string;
    password: string;
  };
  setLogin: React.Dispatch<
    React.SetStateAction<{
      username: string;
      password: string;
    }>
  >;
  onSubmit: (event: FormEvent) => void;
  error: string;
};

export default function AdminPage() {
  const [section, setSection] =
    useState<Section>("dashboard");

  const [authed, setAuthed] =
    useState<boolean | null>(null);

  const [login, setLogin] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const response = await fetch(
          `${API}/api/admin/auth/me`,
          {
            credentials: "include",
            cache: "no-store",
          },
        );

        if (active) {
          setAuthed(response.ok);
        }
      } catch {
        if (active) {
          setAuthed(false);
        }
      }
    }

    void checkSession();

    return () => {
      active = false;
    };
  }, []);

  async function signIn(event: FormEvent) {
    event.preventDefault();
    setError("");

    const username = login.username.trim();

    if (!username || !login.password) {
      setError(
        "Username dan password wajib diisi.",
      );
      return;
    }

    try {
      const response = await fetch(
        `${API}/api/admin/auth/login`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password: login.password,
          }),
        },
      );

      if (!response.ok) {
        const body = await response
          .json()
          .catch(() => ({}));

        setError(
          body.message ||
            "Username atau password salah.",
        );
        return;
      }

      /*
       * Do not immediately assume authentication succeeded.
       * Verify that the browser can actually use the
       * session cookie returned by the login response.
       */
      const session = await fetch(
        `${API}/api/admin/auth/me`,
        {
          credentials: "include",
          cache: "no-store",
        },
      );

      if (!session.ok) {
        setError(
          "Login berhasil, tetapi sesi admin tidak dapat digunakan. Periksa konfigurasi cookie dan CORS.",
        );
        setAuthed(false);
        return;
      }

      setAuthed(true);
    } catch {
      setError(
        `Tidak dapat terhubung ke server KAPPAL di ${API}. Pastikan backend sedang berjalan dan konfigurasi CORS sudah benar.`,
      );
      setAuthed(false);
    }
  }

  async function signOut() {
    try {
      await fetch(
        `${API}/api/admin/auth/logout`,
        {
          method: "POST",
          credentials: "include",
          cache: "no-store",
        },
      );
    } finally {
      setAuthed(false);
    }
  }

  if (authed === null) {
    return (
      <>
        <div className="kadmin-screen">
          <div className="kadmin-screen-loader">
            <span className="kadmin-screen-mark">
              K
            </span>
            <span className="kadmin-screen-label">
              Memeriksa akses admin...
            </span>
          </div>
        </div>
        <AdminStyles />
      </>
    );
  }

  if (!authed) {
    return (
      <Login
        login={login}
        setLogin={setLogin}
        onSubmit={signIn}
        error={error}
      />
    );
  }

  return (
    <AdminShell
      section={section}
      setSection={setSection}
      signOut={signOut}
    />
  );
}

function Login({
  login,
  setLogin,
  onSubmit,
  error,
}: LoginProps) {
  return (
    <main className="kadmin-login-page">
      <div
        className="kadmin-login-background"
        aria-hidden="true"
      >
        <div className="kadmin-login-grid" />
        <div className="kadmin-login-glow" />

        <span className="kadmin-login-mark kadmin-login-mark-one">
          K
        </span>

        <span className="kadmin-login-mark kadmin-login-mark-two">
          KAPPAL
        </span>

        <div className="kadmin-login-contour contour-one" />
        <div className="kadmin-login-contour contour-two" />
      </div>

      <div className="kadmin-login-layout">
        <section className="kadmin-login-story">
          <Link
            href="/"
            className="kadmin-login-brand"
          >
            <strong>KAPPAL</strong>
            <span>
              Kelompok Aktivitas Pelajar
              <br />
              Pecinta Alam dan Lingkungan
            </span>
          </Link>

          <div className="kadmin-login-story-copy">
            <span className="kadmin-eyebrow">
              RUANG PENGELOLA
            </span>

            <h1>
              Menjaga cerita KAPPAL tetap hidup.
            </h1>

            <p>
              Kelola angkatan, anggota, nomor rimba,
              kenangan, dan informasi KAPPAL dari satu
              tempat. Sederhana untuk dipakai, rapi
              untuk diteruskan.
            </p>

            <div className="kadmin-login-story-meta">
              <span>01 · DATA</span>
              <span>02 · CERITA</span>
              <span>03 · WARISAN</span>
            </div>
          </div>

          <div className="kadmin-login-story-footer">
            <span>
              “Satria Wira Dharma Buana”
            </span>
            <span>© KAPPAL</span>
          </div>
        </section>

        <section className="kadmin-login-panel">
          <form
            onSubmit={onSubmit}
            className="kadmin-login-card"
          >
            <div className="kadmin-login-card-head">
              <div>
                <span className="kadmin-eyebrow">
                  PANEL ADMIN KAPPAL
                </span>
                <div className="kadmin-login-card-rule" />
              </div>

              <div className="kadmin-login-number">
                01
              </div>
            </div>

            <div className="kadmin-login-card-intro">
              <span className="kadmin-login-card-kicker">
                RUANG TERBATAS
              </span>

              <h2>Masuk</h2>

              <p>
                Gunakan akun pengelola untuk
                melanjutkan.
              </p>
            </div>

            <div className="kadmin-login-fields">
              <label className="kadmin-login-field">
                <span>USERNAME</span>

                <div className="kadmin-login-input-wrap">
                  <span
                    className="kadmin-login-input-index"
                    aria-hidden="true"
                  >
                    01
                  </span>

                  <input
                    value={login.username}
                    onChange={(event) =>
                      setLogin({
                        ...login,
                        username:
                          event.target.value,
                      })
                    }
                    autoComplete="username"
                    autoFocus
                    placeholder="Masukkan username"
                  />
                </div>
              </label>

              <label className="kadmin-login-field">
                <span>PASSWORD</span>

                <div className="kadmin-login-input-wrap">
                  <span
                    className="kadmin-login-input-index"
                    aria-hidden="true"
                  >
                    02
                  </span>

                  <input
                    type="password"
                    value={login.password}
                    onChange={(event) =>
                      setLogin({
                        ...login,
                        password:
                          event.target.value,
                      })
                    }
                    autoComplete="current-password"
                    placeholder="Masukkan password"
                  />
                </div>
              </label>
            </div>

            {error && (
              <div
                className="kadmin-login-error"
                role="alert"
              >
                <div className="kadmin-login-error-icon">
                  !
                </div>

                <div>
                  <strong>
                    Login belum berhasil.
                  </strong>

                  <span>{error}</span>
                </div>
              </div>
            )}

            <button
              className="kadmin-login-submit"
              type="submit"
            >
              <span>Masuk ke panel</span>
              <b>↗</b>
            </button>

            <Link
              href="/"
              className="kadmin-login-back"
            >
              <span>←</span>
              <span>Kembali ke website KAPPAL</span>
            </Link>
          </form>
        </section>
      </div>

      <AdminStyles />
    </main>
  );
}

function AdminShell({
  section,
  setSection,
  signOut,
}: {
  section: Section;
  setSection: (s: Section) => void;
  signOut: () => void;
}) {
  const [data, setData] = useState<Row[]>([]);
  const [overview, setOverview] = useState<Row>({});
  const [content, setContent] = useState<Row>({});
  const [generations, setGenerations] =
    useState<Row[]>([]);
  const [refresh, setRefresh] = useState(0);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loadedSection, setLoadedSection] =
    useState<Section | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        if (section === "dashboard") {
          const result = await api(
            "/api/admin/overview",
          );

          if (active) {
            setOverview(result as Row);
          }
        } else if (
          section === "beranda" ||
          section === "tentang"
        ) {
          const rows = (await api(
            "/api/admin/content",
          )) as Row[];

          if (active) {
            setContent(
              Object.fromEntries(
                rows.map((row) => [
                  row.content_key,
                  row.content_value,
                ]),
              ),
            );
          }
        } else if (
          [
            "angkatan",
            "anggota",
            "kenangan",
            "pendiri",
          ].includes(section)
        ) {
          const endpoint =
            section === "angkatan"
              ? "generations"
              : section === "anggota"
                ? "members"
                : section === "kenangan"
                  ? "memories"
                  : "founders";

          const promises: Promise<unknown>[] = [
            api(`/api/admin/${endpoint}`),
          ];

          if (
            section === "anggota" ||
            section === "kenangan"
          ) {
            promises.push(
              api("/api/admin/generations"),
            );
          }

          const results =
            await Promise.all(promises);

          if (active) {
            setData(
              (results[0] as Row[]) ?? [],
            );

            if (results[1]) {
              setGenerations(
                (results[1] as Row[]) ?? [],
              );
            }
          }
        }

        if (active) {
          setError("");
          setLoadedSection(section);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Panel belum dapat memuat data.",
          );

          setLoadedSection(section);
        }
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [section, refresh]);

  const filtered = useMemo(() => {
    const needle = search
      .trim()
      .toLowerCase();

    if (!needle) {
      return data;
    }

    return data.filter((row) =>
      JSON.stringify(row)
        .toLowerCase()
        .includes(needle),
    );
  }, [data, search]);

  const refreshAll = () =>
    setRefresh((value) => value + 1);

  return (
    <main className="kadmin">
      <aside className="kadmin-side">
        <Link
          href="/"
          className="kadmin-logo"
        >
          KAPPAL
          <span>Panel Pengelola</span>
        </Link>

        <nav
          className="kadmin-menu"
          aria-label="Navigasi panel pengelola"
        >
          {(
            [
              "dashboard",
              "beranda",
              "tentang",
              "angkatan",
              "anggota",
              "kenangan",
              "pendiri",
              "pengaturan",
            ] as Section[]
          ).map((item) => (
            <button
              key={item}
              type="button"
              className={
                section === item
                  ? "active"
                  : ""
              }
              onClick={() =>
                setSection(item)
              }
            >
              {labels[item]}
            </button>
          ))}
        </nav>

        <div className="kadmin-side-bottom">
          <small>Administrator</small>

          <button
            type="button"
            onClick={signOut}
          >
            Keluar
          </button>
        </div>
      </aside>

      <section className="kadmin-main">
        <header className="kadmin-main-head">
          <div>
            <span className="kadmin-eyebrow">
              KAPPAL · PANEL PENGELOLA
            </span>

            <h1>{labels[section]}</h1>
          </div>

          <span className="kadmin-live">
            <i />
            Website aktif
          </span>
        </header>

        <div className="kadmin-content">
          {error && (
            <div
              className="kadmin-error"
              role="alert"
            >
              <strong>
                Panel belum dapat memuat data.
              </strong>

              <span>{error}</span>

              <button
                type="button"
                onClick={refreshAll}
              >
                Coba lagi
              </button>
            </div>
          )}

          {section === "dashboard" && (
            <Dashboard
              overview={overview}
            />
          )}

          {(section === "beranda" ||
            section === "tentang") && (
            <ContentEditor
              section={section}
              content={content}
              setContent={setContent}
              refresh={refreshAll}
            />
          )}

          {[
            "angkatan",
            "anggota",
            "kenangan",
            "pendiri",
          ].includes(section) && (
            <CrudList
              section={section}
              rows={
                loadedSection === section
                  ? filtered
                  : []
              }
              generations={generations}
              search={search}
              setSearch={setSearch}
              refresh={refreshAll}
            />
          )}

          {section === "pengaturan" && (
            <Settings />
          )}
        </div>
      </section>

      <AdminStyles />
    </main>
  );
}

const labels: Record<
  Section,
  string
> = {
  dashboard: "Dashboard",
  beranda: "Beranda",
  tentang: "Tentang KAPPAL",
  angkatan: "Angkatan",
  anggota: "Anggota",
  kenangan: "Kenangan",
  pendiri: "Elang Rimba",
  pengaturan: "Pengaturan",
};

async function api(
  path: string,
  init: RequestInit = {},
) {
  const headers = new Headers(
    init.headers,
  );

  if (
    init.body &&
    !headers.has("Content-Type")
  ) {
    headers.set(
      "Content-Type",
      "application/json",
    );
  }

  let response: Response;

  try {
    response = await fetch(
      `${API}${path}`,
      {
        ...init,
        credentials: "include",
        headers,
        cache: "no-store",
      },
    );
  } catch {
    throw new Error(
      `Tidak dapat menghubungi API KAPPAL di ${API}. Periksa backend dan konfigurasi CORS.`,
    );
  }

  if (!response.ok) {
    const body = await response
      .json()
      .catch(() => ({}));

    throw new Error(
      body.message ||
        `Request gagal (${response.status}).`,
    );
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function Dashboard({
  overview,
}: {
  overview: Row;
}) {
  return (
    <>
      <div className="kadmin-welcome">
        <div>
          <span className="kadmin-eyebrow">
            SELAMAT DATANG
          </span>

          <h2>
            Kelola cerita KAPPAL dari sini.
          </h2>

          <p>
            Kelola angkatan, anggota, nomor
            rimba, kenangan, dan informasi KAPPAL
            dari satu tempat.
          </p>
        </div>

        <Link
          className="kadmin-outline"
          href="/"
        >
          Lihat website ↗
        </Link>
      </div>

      <div className="kadmin-stats">
        {[
          [
            overview.generations || 0,
            "Angkatan",
          ],
          [
            overview.members || 0,
            "Anggota",
          ],
          [
            overview.memories || 0,
            "Kenangan",
          ],
          [
            overview.founders || 0,
            "Elang Rimba",
          ],
        ].map(([number, label]) => (
          <div key={String(label)}>
            <strong>{number}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="kadmin-note">
        <b>Catatan</b>

        <p>
          Data panel tersimpan langsung ke
          database melalui API admin.
        </p>
      </div>
    </>
  );
}

type ContentField = readonly [
  key: string,
  label: string,
  type: "input" | "textarea",
];

type ContentGroup = readonly [
  number: string,
  title: string,
  description: string,
  fields: readonly ContentField[],
];

const CONTENT_GROUPS: Record<
  "beranda" | "tentang",
  readonly ContentGroup[]
> = {
  beranda: [
    [
      "01",
      "Hero",
      "Tulisan utama yang pertama kali dilihat pengunjung.",
      [
        [
          "home.hero.title",
          "Judul utama",
          "input",
        ],
        [
          "home.hero.description",
          "Deskripsi",
          "textarea",
        ],
        [
          "home.hero.primary_label",
          "Tombol utama",
          "input",
        ],
        [
          "home.hero.secondary_label",
          "Tombol kedua",
          "input",
        ],
      ],
    ],
    [
      "02",
      "Tentang KAPPAL",
      "Intro singkat yang tampil setelah hero.",
      [
        [
          "home.intro.kicker",
          "Label section",
          "input",
        ],
        [
          "home.intro.title",
          "Judul",
          "input",
        ],
        [
          "home.intro.description",
          "Deskripsi",
          "textarea",
        ],
        [
          "home.intro.values",
          "Nilai utama",
          "input",
        ],
      ],
    ],
    [
      "03",
      "Kegiatan",
      "Headline dan teks pengantar bagian kegiatan.",
      [
        [
          "home.moments.kicker",
          "Label section",
          "input",
        ],
        [
          "home.moments.title",
          "Judul",
          "input",
        ],
        [
          "home.moments.description",
          "Deskripsi",
          "textarea",
        ],
        [
          "home.moment1.label",
          "Kegiatan 1 · Label",
          "input",
        ],
        [
          "home.moment1.title",
          "Kegiatan 1 · Judul",
          "input",
        ],
        [
          "home.moment2.label",
          "Kegiatan 2 · Label",
          "input",
        ],
        [
          "home.moment2.title",
          "Kegiatan 2 · Judul",
          "input",
        ],
        [
          "home.moment3.label",
          "Kegiatan 3 · Label",
          "input",
        ],
        [
          "home.moment3.title",
          "Kegiatan 3 · Judul",
          "input",
        ],
      ],
    ],
    [
      "04",
      "Elang Rimba",
      "Pengantar pendiri di Beranda.",
      [
        [
          "home.founders.kicker",
          "Label section",
          "input",
        ],
        [
          "home.founders.title",
          "Judul",
          "input",
        ],
        [
          "home.founders.description",
          "Deskripsi",
          "textarea",
        ],
        [
          "home.founders.link_label",
          "Teks tautan",
          "input",
        ],
      ],
    ],
    [
      "05",
      "Lintas Generasi",
      "Ringkasan angkatan di Beranda.",
      [
        [
          "home.generations.kicker",
          "Label section",
          "input",
        ],
        [
          "home.generations.title",
          "Judul",
          "input",
        ],
        [
          "home.generations.description",
          "Deskripsi",
          "textarea",
        ],
        [
          "home.generations.link_label",
          "Teks tautan",
          "input",
        ],
      ],
    ],
    [
      "06",
      "Nomor Rimba",
      "Bagian edukasi nomor rimba di Beranda.",
      [
        [
          "home.number.kicker",
          "Label section",
          "input",
        ],
        [
          "home.number.title",
          "Judul",
          "input",
        ],
        [
          "home.number.description",
          "Deskripsi",
          "textarea",
        ],
        [
          "home.number.button_label",
          "Tombol",
          "input",
        ],
      ],
    ],
    [
      "07",
      "Kenangan",
      "Headline arsip kenangan di Beranda.",
      [
        [
          "home.archive.kicker",
          "Label section",
          "input",
        ],
        [
          "home.archive.title",
          "Judul",
          "input",
        ],
        [
          "home.archive.link_label",
          "Teks tautan",
          "input",
        ],
      ],
    ],
  ],

  tentang: [
    [
      "01",
      "Hero",
      "Headline halaman Tentang KAPPAL.",
      [
        [
          "about.hero.kicker",
          "Label",
          "input",
        ],
        [
          "about.hero.title",
          "Judul",
          "input",
        ],
        [
          "about.hero.motto",
          "Semboyan",
          "textarea",
        ],
      ],
    ],
    [
      "02",
      "Pengantar",
      "Identitas utama organisasi.",
      [
        [
          "about.intro.label",
          "Label organisasi",
          "input",
        ],
        [
          "about.intro.title",
          "Judul",
          "input",
        ],
        [
          "about.intro.description",
          "Deskripsi",
          "textarea",
        ],
      ],
    ],
    [
      "03",
      "Elang Rimba",
      "Teks bagian pendiri pada halaman Tentang.",
      [
        [
          "about.founders.kicker",
          "Label",
          "input",
        ],
        [
          "about.founders.title",
          "Judul",
          "input",
        ],
        [
          "about.founders.description",
          "Deskripsi",
          "textarea",
        ],
        [
          "about.founders.link_label",
          "Teks tautan",
          "input",
        ],
      ],
    ],
    [
      "04",
      "Empat pilar",
      "Nilai utama KAPPAL.",
      [
        [
          "about.pillar1.title",
          "Pilar 1 · Judul",
          "input",
        ],
        [
          "about.pillar1.description",
          "Pilar 1 · Deskripsi",
          "textarea",
        ],
        [
          "about.pillar2.title",
          "Pilar 2 · Judul",
          "input",
        ],
        [
          "about.pillar2.description",
          "Pilar 2 · Deskripsi",
          "textarea",
        ],
        [
          "about.pillar3.title",
          "Pilar 3 · Judul",
          "input",
        ],
        [
          "about.pillar3.description",
          "Pilar 3 · Deskripsi",
          "textarea",
        ],
        [
          "about.pillar4.title",
          "Pilar 4 · Judul",
          "input",
        ],
        [
          "about.pillar4.description",
          "Pilar 4 · Deskripsi",
          "textarea",
        ],
      ],
    ],
    [
      "05",
      "Penutup",
      "Semboyan dan tombol akhir halaman Tentang.",
      [
        [
          "about.creed.label",
          "Label",
          "input",
        ],
        [
          "about.creed.title",
          "Semboyan",
          "textarea",
        ],
        [
          "about.creed.button_label",
          "Tombol",
          "input",
        ],
      ],
    ],
  ],
};

function ContentEditor({
  section,
  content,
  setContent,
  refresh,
}: {
  section: "beranda" | "tentang";
  content: Row;
  setContent: (value: Row) => void;
  refresh: () => void;
}) {
  const [saving, setSaving] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const groups = CONTENT_GROUPS[section];
  const fields =
    groups.flatMap(
      (group) => group[3],
    );

  async function save() {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      for (const [key] of fields) {
        await api(
          `/api/admin/content/${encodeURIComponent(
            key,
          )}`,
          {
            method: "PUT",
            body: JSON.stringify({
              value: String(
                content[key] ?? "",
              ),
            }),
          },
        );
      }

      setMessage(
        "Perubahan berhasil disimpan.",
      );

      refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Perubahan gagal disimpan.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="kadmin-editor">
      <div className="kadmin-editor-head">
        <div>
          <span className="kadmin-eyebrow">
            KONTEN WEBSITE
          </span>

          <h2>
            {section === "beranda"
              ? "Beranda"
              : "Tentang KAPPAL"}
          </h2>

          <p className="kadmin-description">
            Kelola tulisan yang digunakan di
            halaman publik. Perubahan disimpan
            ke database.
          </p>
        </div>

        <Link
          href={
            section === "beranda"
              ? "/"
              : "/tentang"
          }
          className="kadmin-outline"
        >
          Lihat website ↗
        </Link>
      </div>

      {groups.map(
        ([
          number,
          title,
          description,
          groupFields,
        ]) => (
          <section
            className="kadmin-content-group"
            key={number}
          >
            <div className="kadmin-content-group-head">
              <span>{number}</span>

              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>

            <div className="kadmin-form-grid">
              {groupFields.map(
                ([key, label, type]) => (
                  <label
                    key={key}
                    className={
                      type === "textarea"
                        ? "wide"
                        : ""
                    }
                  >
                    <span>{label}</span>

                    {type ===
                    "textarea" ? (
                      <textarea
                        value={String(
                          content[key] ?? "",
                        )}
                        onChange={(event) =>
                          setContent({
                            ...content,
                            [key]:
                              event.target.value,
                          })
                        }
                        rows={5}
                      />
                    ) : (
                      <input
                        value={String(
                          content[key] ?? "",
                        )}
                        onChange={(event) =>
                          setContent({
                            ...content,
                            [key]:
                              event.target.value,
                          })
                        }
                      />
                    )}

                    <small>{key}</small>
                  </label>
                ),
              )}
            </div>
          </section>
        ),
      )}

      {error && (
        <div className="kadmin-error">
          <strong>
            Gagal menyimpan.
          </strong>
          <span>{error}</span>
        </div>
      )}

      {message && (
        <div className="kadmin-success">
          {message}
        </div>
      )}

      <button
        className="kadmin-primary"
        type="button"
        disabled={saving}
        onClick={save}
      >
        {saving
          ? "Menyimpan..."
          : "Simpan perubahan"}
      </button>
    </div>
  );
}

function CrudList({
  section,
  rows,
  generations,
  search,
  setSearch,
  refresh,
}: {
  section: Section;
  rows: Row[];
  generations: Row[];
  search: string;
  setSearch: (value: string) => void;
  refresh: () => void;
}) {
  const [editing, setEditing] =
    useState<Row | null>(null);

  const [modalError, setModalError] =
    useState("");

  const singular =
    section === "angkatan"
      ? "Angkatan"
      : section === "anggota"
        ? "Anggota"
        : section === "kenangan"
          ? "Kenangan"
          : "Pendiri";

  async function remove(row: Row) {
    if (
      !confirm(
        `Hapus ${
          row.full_name ||
          row.name ||
          row.title ||
          "data ini"
        }?`,
      )
    ) {
      return;
    }

    try {
      const endpoint =
        section === "angkatan"
          ? "generations"
          : section === "anggota"
            ? "members"
            : section === "kenangan"
              ? "memories"
              : "founders";

      await api(
        `/api/admin/${endpoint}/${row.id}`,
        {
          method: "DELETE",
        },
      );

      refresh();
    } catch (err) {
      setModalError(
        err instanceof Error
          ? err.message
          : "Data gagal dihapus.",
      );
    }
  }

  return (
    <div>
      <div className="kadmin-list-head">
        <div>
          <span className="kadmin-eyebrow">
            DATA PUBLIK
          </span>

          <h2>{singular}</h2>

          <p className="kadmin-description">
            Data yang ditampilkan di panel ini
            berasal langsung dari database KAPPAL.
          </p>
        </div>

        <button
          className="kadmin-primary"
          type="button"
          onClick={() => {
            setModalError("");
            setEditing({});
          }}
        >
          + Tambah {singular}
        </button>
      </div>

      <div className="kadmin-toolbar">
        <input
          placeholder={`Cari ${singular.toLowerCase()}...`}
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />
      </div>

      {modalError && (
        <div className="kadmin-error">
          <strong>Aksi gagal.</strong>
          <span>{modalError}</span>
        </div>
      )}

      {rows.length === 0 ? (
        <div className="kadmin-empty">
          <strong>
            Belum ada data yang dapat
            ditampilkan.
          </strong>

          <span>
            {search
              ? "Tidak ada data yang cocok dengan pencarian."
              : "Jika data sudah ada di database, periksa endpoint API admin dan coba muat ulang."}
          </span>

          <button
            type="button"
            onClick={refresh}
          >
            Muat ulang
          </button>
        </div>
      ) : (
        <div className="kadmin-table">
          {rows.map((row) => {
            const forestNumber =
              row.forest_sequence ||
              row.forestNumber ||
              (row.forest_prefix
                ? `${row.forest_prefix} ${row.forest_sequence} ${row.generation_code}`
                : "");

            const secondary =
              section === "angkatan"
                ? `${row.code || ""}${
                    row.year
                      ? ` · ${row.year}`
                      : ""
                  }`
                : section === "anggota"
                  ? row.generation_name || ""
                  : section === "kenangan"
                    ? row.generation_name ||
                      row.location ||
                      ""
                    : row.nickname ||
                      row.role_label ||
                      "";

            return (
              <div
                className="kadmin-row"
                key={row.id}
              >
                <div>
                  <b>
                    {row.full_name ||
                      row.name ||
                      row.title}
                  </b>

                  <small>{secondary}</small>
                </div>

                {section ===
                  "anggota" && (
                  <span className="kadmin-chip">
                    {forestNumber}
                  </span>
                )}

                {section ===
                  "angkatan" && (
                  <span className="kadmin-chip">
                    #
                    {row.generation_number ??
                      "—"}
                  </span>
                )}

                {section ===
                  "kenangan" && (
                  <span className="kadmin-chip">
                    {row.event_date ||
                      "Tanpa tanggal"}
                  </span>
                )}

                {section ===
                  "pendiri" && (
                  <span className="kadmin-chip">
                    {row.group_name ||
                      "Elang Rimba"}
                  </span>
                )}

                <div className="kadmin-row-actions">
                  <button
                    type="button"
                    onClick={() =>
                      setEditing(row)
                    }
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      void remove(row)
                    }
                  >
                    Hapus
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editing && (
        <EditorModal
          section={section}
          row={editing}
          generations={generations}
          close={() =>
            setEditing(null)
          }
          done={() => {
            setEditing(null);
            refresh();
          }}
        />
      )}
    </div>
  );
}

function EditorModal({
  section,
  row,
  generations,
  close,
  done,
}: {
  section: Section;
  row: Row;
  generations: Row[];
  close: () => void;
  done: () => void;
}) {
  const [form, setForm] =
    useState<Row>({ ...row });

  const [error, setError] =
    useState("");

  const [saving, setSaving] =
    useState(false);

  const key =
    section === "angkatan"
      ? "generations"
      : section === "anggota"
        ? "members"
        : section === "kenangan"
          ? "memories"
          : "founders";

  const isNew = !row.id;

  async function save() {
    setError("");
    setSaving(true);

    try {
      const payload = {
        ...form,
      };

      if (section === "anggota") {
        payload.forestPrefix = "K";
        delete payload.slug;
        delete payload.generationCode;
        delete payload.membershipStatus;
      }

      await api(
        `/api/admin/${key}${
          isNew ? "" : `/${row.id}`
        }`,
        {
          method: isNew ? "POST" : "PUT",
          body: JSON.stringify(payload),
        },
      );

      done();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Data gagal disimpan.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="kadmin-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`${isNew ? "Tambah" : "Edit"} ${labels[section]}`}
    >
      <div className="kadmin-modal-card">
        <button
          className="close"
          type="button"
          onClick={close}
          aria-label="Tutup"
        >
          ×
        </button>

        <span className="kadmin-eyebrow">
          DATA PUBLIK
        </span>

        <h2>
          {isNew ? "Tambah" : "Edit"}{" "}
          {labels[section]}
        </h2>

        {section === "angkatan" && (
          <>
            <Field
              label="Nama angkatan"
              value={form.name}
              set={(value) =>
                setForm({
                  ...form,
                  name: value,
                })
              }
            />

            <Field
              label="Kode"
              value={form.code}
              set={(value) =>
                setForm({
                  ...form,
                  code: value,
                })
              }
            />

            <Field
              label="Tahun"
              value={form.year}
              set={(value) =>
                setForm({
                  ...form,
                  year: value,
                })
              }
              inputMode="numeric"
            />

            <Field
              label="Arti nama"
              value={form.meaning}
              set={(value) =>
                setForm({
                  ...form,
                  meaning: value,
                })
              }
            />

            <Field
              label="Deskripsi"
              value={form.description}
              set={(value) =>
                setForm({
                  ...form,
                  description: value,
                })
              }
              area
            />

            <Field
              label="Korum"
              value={form.korumName}
              set={(value) =>
                setForm({
                  ...form,
                  korumName: value,
                })
              }
            />

            <Field
              label="Wakorum"
              value={form.wakorumName}
              set={(value) =>
                setForm({
                  ...form,
                  wakorumName: value,
                })
              }
            />
          </>
        )}

        {section === "anggota" && (
          <>
            <Field
              label="Nama lengkap"
              value={form.fullName}
              set={(value) =>
                setForm({
                  ...form,
                  fullName: value,
                })
              }
              autoComplete="name"
            />

            <Field
              label="Nomor rimba"
              value={form.forestSequence}
              set={(value) =>
                setForm({
                  ...form,
                  forestSequence: value,
                })
              }
              placeholder="Contoh: K 283 SN"
            />

            <label className="kadmin-field">
              <span>Angkatan</span>

              <select
                value={
                  form.generationId ||
                  ""
                }
                onChange={(event) =>
                  setForm({
                    ...form,
                    generationId:
                      event.target.value,
                  })
                }
              >
                <option value="">
                  Pilih angkatan
                </option>

                {generations.map(
                  (generation) => (
                    <option
                      value={generation.id}
                      key={generation.id}
                    >
                      {generation.name}
                      {generation.code
                        ? ` · ${generation.code}`
                        : ""}
                    </option>
                  ),
                )}
              </select>
            </label>

            <small className="kadmin-helper">
              Nomor rimba disimpan sebagai teks,
              misalnya{" "}
              <b>K 283 SN</b>. Angkatan
              menentukan kode generasi.
            </small>
          </>
        )}

        {section === "kenangan" && (
          <>
            <Field
              label="Judul"
              value={form.title}
              set={(value) =>
                setForm({
                  ...form,
                  title: value,
                })
              }
            />

            <label className="kadmin-field">
              <span>Angkatan</span>

              <select
                value={
                  form.generationId ||
                  ""
                }
                onChange={(event) =>
                  setForm({
                    ...form,
                    generationId:
                      event.target.value,
                  })
                }
              >
                <option value="">
                  Tanpa angkatan
                </option>

                {generations.map(
                  (generation) => (
                    <option
                      value={generation.id}
                      key={generation.id}
                    >
                      {generation.name}
                    </option>
                  ),
                )}
              </select>
            </label>

            <Field
              label="Tanggal"
              value={form.eventDate}
              set={(value) =>
                setForm({
                  ...form,
                  eventDate: value,
                })
              }
              type="date"
            />

            <Field
              label="Lokasi"
              value={form.location}
              set={(value) =>
                setForm({
                  ...form,
                  location: value,
                })
              }
            />

            <Field
              label="Cerita"
              value={form.story}
              set={(value) =>
                setForm({
                  ...form,
                  story: value,
                })
              }
              area
            />
          </>
        )}

        {section === "pendiri" && (
          <>
            <Field
              label="Nama lengkap"
              value={form.fullName}
              set={(value) =>
                setForm({
                  ...form,
                  fullName: value,
                })
              }
            />

            <Field
              label="Nama panggilan"
              value={form.nickname}
              set={(value) =>
                setForm({
                  ...form,
                  nickname: value,
                })
              }
            />

            <Field
              label="Peran"
              value={form.roleLabel}
              set={(value) =>
                setForm({
                  ...form,
                  roleLabel: value,
                })
              }
            />

            <Field
              label="Grup"
              value={form.groupName}
              set={(value) =>
                setForm({
                  ...form,
                  groupName: value,
                })
              }
            />

            <Field
              label="Urutan"
              value={form.sortOrder}
              set={(value) =>
                setForm({
                  ...form,
                  sortOrder: value,
                })
              }
              inputMode="numeric"
            />
          </>
        )}

        {error && (
          <div className="kadmin-error">
            <strong>
              Gagal menyimpan.
            </strong>
            <span>{error}</span>
          </div>
        )}

        <div className="kadmin-modal-actions">
          <button
            type="button"
            className="kadmin-secondary"
            onClick={close}
          >
            Batal
          </button>

          <button
            type="button"
            className="kadmin-primary"
            disabled={saving}
            onClick={save}
          >
            {saving
              ? "Menyimpan..."
              : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  set,
  area = false,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
}: {
  label: string;
  value: unknown;
  set: (value: string) => void;
  area?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "text";
}) {
  const normalized = String(
    value ?? "",
  );

  return (
    <label
      className={`kadmin-field${
        area ? " wide" : ""
      }`}
    >
      <span>{label}</span>

      {area ? (
        <textarea
          value={normalized}
          onChange={(event) =>
            set(event.target.value)
          }
          rows={6}
          placeholder={placeholder}
        />
      ) : (
        <input
          value={normalized}
          type={type}
          inputMode={inputMode}
          onChange={(event) =>
            set(event.target.value)
          }
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
      )}
    </label>
  );
}

function Settings() {
  return (
    <div className="kadmin-editor">
      <span className="kadmin-eyebrow">
        PENGATURAN
      </span>

      <h2>
        Konfigurasi panel
      </h2>

      <p className="kadmin-description">
        Credential admin tetap dikelola melalui
        environment backend dan tidak disimpan
        di database CMS.
      </p>

      <div className="kadmin-note">
        <b>Environment backend</b>

        <p>
          KAPPAL_ADMIN_USERNAME ·
          KAPPAL_ADMIN_PASSWORD ·
          KAPPAL_ADMIN_SECRET
        </p>

        <p>
          Untuk production, cookie session
          menggunakan Secure + SameSite=None.
        </p>
      </div>
    </div>
  );
}

function AdminStyles() {
  return (
    <style jsx global>{`
      * {
        box-sizing: border-box;
      }

      .kadmin-screen {
        min-height: 100vh;
        display: grid;
        place-items: center;
        background: #f4f1e8;
        color: #17231b;
        font-family:
          Arial,
          Helvetica,
          sans-serif;
      }

      .kadmin-screen-loader {
        display: grid;
        justify-items: center;
        gap: 18px;
      }

      .kadmin-screen-mark {
        width: 52px;
        height: 52px;
        display: grid;
        place-items: center;
        border: 1px solid rgba(23, 35, 27, .18);
        color: #17231b;
        font-size: 22px;
        font-weight: 900;
      }

      .kadmin-screen-label {
        font-size: 11px;
        font-weight: 900;
        letter-spacing: .14em;
        text-transform: uppercase;
        color: #77746d;
      }

      /* =========================================================
         LOGIN
         ========================================================= */

      .kadmin-login-page {
        min-height: 100vh;
        background: #f4f1e8;
        color: #17231b;
        position: relative;
        overflow: hidden;
        font-family:
          Arial,
          Helvetica,
          sans-serif;
      }

      .kadmin-login-background {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        background:
          radial-gradient(
            circle at 12% 16%,
            rgba(200, 117, 50, .16),
            transparent 25%
          ),
          radial-gradient(
            circle at 82% 82%,
            rgba(23, 35, 27, .08),
            transparent 34%
          );
      }

      .kadmin-login-grid {
        position: absolute;
        inset: 0;
        opacity: .34;
        background-image:
          linear-gradient(
            rgba(23, 35, 27, .07) 1px,
            transparent 1px
          ),
          linear-gradient(
            90deg,
            rgba(23, 35, 27, .07) 1px,
            transparent 1px
          );
        background-size: 40px 40px;
        mask-image:
          linear-gradient(
            90deg,
            #000 0%,
            rgba(0, 0, 0, .72) 43%,
            transparent 78%
          );
      }

      .kadmin-login-glow {
        position: absolute;
        width: 520px;
        height: 520px;
        top: -200px;
        left: -190px;
        border-radius: 50%;
        border: 1px solid rgba(200, 117, 50, .2);
        box-shadow:
          0 0 0 80px rgba(200, 117, 50, .035),
          0 0 0 160px rgba(200, 117, 50, .02);
      }

      .kadmin-login-mark {
        position: absolute;
        color: rgba(23, 35, 27, .045);
        font-weight: 900;
        line-height: .8;
        letter-spacing: -.09em;
      }

      .kadmin-login-mark-one {
        right: -20px;
        top: 50px;
        font-size: min(36vw, 450px);
      }

      .kadmin-login-mark-two {
        left: 36px;
        bottom: 26px;
        font-size: clamp(48px, 8vw, 120px);
      }

      .kadmin-login-contour {
        position: absolute;
        border: 1px solid rgba(23, 35, 27, .09);
        border-radius: 50%;
      }

      .contour-one {
        width: 430px;
        height: 210px;
        right: -110px;
        bottom: 30px;
        transform: rotate(-13deg);
      }

      .contour-two {
        width: 360px;
        height: 170px;
        right: -85px;
        bottom: 55px;
        transform: rotate(-13deg);
      }

      .kadmin-login-layout {
        position: relative;
        z-index: 2;
        min-height: 100vh;
        width: min(1420px, 100%);
        margin: 0 auto;
        padding: 38px clamp(22px, 4vw, 70px);
        display: grid;
        grid-template-columns:
          minmax(0, 1.08fr)
          minmax(420px, .72fr);
        gap: clamp(52px, 8vw, 120px);
        align-items: center;
      }

      .kadmin-login-story {
        min-height: calc(100vh - 76px);
        padding: 26px 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      .kadmin-login-brand {
        width: max-content;
        color: #17231b;
        text-decoration: none;
        display: inline-flex;
        flex-direction: column;
        gap: 7px;
      }

      .kadmin-login-brand strong {
        font-size: clamp(30px, 3.5vw, 52px);
        line-height: .88;
        letter-spacing: -.075em;
      }

      .kadmin-login-brand span {
        font-size: 10px;
        line-height: 1.45;
        font-weight: 700;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: #716f67;
      }

      .kadmin-login-story-copy {
        max-width: 760px;
        padding: 60px 0 48px;
      }

      .kadmin-login-story-copy h1 {
        max-width: 760px;
        margin: 14px 0 22px;
        font-size: clamp(54px, 7vw, 106px);
        line-height: .86;
        letter-spacing: -.068em;
        text-wrap: balance;
      }

      .kadmin-login-story-copy p {
        max-width: 620px;
        margin: 0;
        color: #66675f;
        font-size: 15px;
        line-height: 1.8;
      }

      .kadmin-login-story-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 22px;
        margin-top: 30px;
        padding-top: 17px;
        border-top: 1px solid rgba(23, 35, 27, .13);
      }

      .kadmin-login-story-meta span {
        font-size: 9px;
        font-weight: 900;
        letter-spacing: .16em;
        color: #8a877e;
      }

      .kadmin-login-story-meta span:first-child {
        color: #c87532;
      }

      .kadmin-login-story-footer {
        display: flex;
        justify-content: space-between;
        gap: 20px;
        padding-top: 18px;
        border-top: 1px solid rgba(23, 35, 27, .14);
        color: #77756d;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: .12em;
        text-transform: uppercase;
      }

      .kadmin-login-panel {
        display: flex;
        justify-content: center;
      }

      .kadmin-login-card {
        width: min(100%, 510px);
        background: rgba(255, 255, 255, .97);
        border: 1px solid rgba(23, 35, 27, .12);
        box-shadow:
          20px 20px 0 rgba(23, 35, 27, .075);
        padding: clamp(28px, 4vw, 44px);
        display: grid;
        gap: 24px;
      }

      .kadmin-login-card-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 20px;
        padding-bottom: 20px;
        border-bottom: 1px solid rgba(23, 35, 27, .1);
      }

      .kadmin-login-card-rule {
        width: 56px;
        height: 2px;
        margin-top: 12px;
        background: #c87532;
      }

      .kadmin-login-number {
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 1px solid rgba(200, 117, 50, .42);
        color: #c87532;
        font-size: 10px;
        font-weight: 900;
      }

      .kadmin-login-card-intro {
        padding-bottom: 2px;
      }

      .kadmin-login-card-kicker {
        display: block;
        margin-bottom: 8px;
        font-size: 9px;
        font-weight: 900;
        letter-spacing: .17em;
        color: #a09b90;
      }

      .kadmin-login-card h2 {
        margin: 0;
        font-size: clamp(36px, 4vw, 48px);
        line-height: .92;
        letter-spacing: -.06em;
      }

      .kadmin-login-card-intro p {
        margin: 10px 0 0;
        color: #77746d;
        font-size: 13px;
        line-height: 1.65;
      }

      .kadmin-login-fields {
        display: grid;
        gap: 18px;
      }

      .kadmin-login-field {
        display: grid;
        gap: 9px;
      }

      .kadmin-login-field > span {
        font-size: 9px;
        font-weight: 900;
        letter-spacing: .16em;
        color: #5e625a;
      }

      .kadmin-login-input-wrap {
        min-height: 54px;
        display: grid;
        grid-template-columns: 42px minmax(0, 1fr);
        align-items: stretch;
        border: 1px solid rgba(23, 35, 27, .18);
        background: #fff8f5;
        transition:
          border-color .18s ease,
          box-shadow .18s ease,
          background .18s ease;
      }

      .kadmin-login-input-wrap:focus-within {
        border-color: #c87532;
        background: #fff;
        box-shadow:
          0 0 0 3px rgba(200, 117, 50, .13);
      }

      .kadmin-login-input-index {
        display: grid;
        place-items: center;
        border-right: 1px solid rgba(23, 35, 27, .1);
        color: #aaa59c;
        font-size: 9px;
        font-weight: 900;
        letter-spacing: .08em;
      }

      .kadmin-login-field input {
        display: block;
        width: 100%;
        min-width: 0;
        min-height: 52px;
        border: 0;
        outline: 0;
        background: transparent;
        color: #080808;
        -webkit-text-fill-color: #080808;
        caret-color: #080808;
        padding: 0 14px;
        font: inherit;
        font-size: 14px;
        line-height: 1;
        box-shadow: none;
      }

      .kadmin-login-field input::placeholder {
        color: #9a8d88;
        -webkit-text-fill-color: #9a8d88;
        opacity: 1;
      }

      .kadmin-login-field input:-webkit-autofill {
        -webkit-text-fill-color: #080808 !important;
        -webkit-box-shadow:
          0 0 0 1000px #fff8f5 inset;
        box-shadow:
          0 0 0 1000px #fff8f5 inset;
      }

      .kadmin-login-error {
        display: grid;
        grid-template-columns: 34px minmax(0, 1fr);
        gap: 11px;
        padding: 13px 14px;
        border-left: 3px solid #a24230;
        background: #f3dfdb;
        color: #733025;
      }

      .kadmin-login-error-icon {
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
        border: 1px solid rgba(162, 66, 48, .28);
        border-radius: 50%;
        font-size: 11px;
        font-weight: 900;
      }

      .kadmin-login-error strong,
      .kadmin-login-error span {
        display: block;
      }

      .kadmin-login-error strong {
        font-size: 11px;
      }

      .kadmin-login-error span {
        margin-top: 3px;
        font-size: 11px;
        line-height: 1.55;
      }

      .kadmin-login-submit {
        width: 100%;
        min-height: 56px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 20px;
        border: 0;
        padding: 0 18px;
        background: #17231b;
        color: #fff;
        cursor: pointer;
        font: 900 10px/1 Arial, Helvetica, sans-serif;
        letter-spacing: .07em;
        text-transform: uppercase;
        transition:
          background .18s ease,
          transform .18s ease;
      }

      .kadmin-login-submit:hover {
        background: #27372a;
        transform: translateY(-1px);
      }

      .kadmin-login-submit:active {
        transform: translateY(0);
      }

      .kadmin-login-submit b {
        font-size: 18px;
        font-weight: 700;
      }

      .kadmin-login-back {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        width: max-content;
        color: #77746d;
        text-decoration: none;
        font-size: 10px;
        font-weight: 800;
      }

      .kadmin-login-back:hover {
        color: #17231b;
      }

      /* =========================================================
         ADMIN SHELL
         ========================================================= */

      .kadmin,
      .kadmin * {
        box-sizing: border-box;
      }

      .kadmin {
        min-height: 100vh;
        background: #f4f1e8;
        color: #1c241e;
        font-family:
          Arial,
          Helvetica,
          sans-serif;
        display: flex;
      }

      .kadmin-side {
        width: 258px;
        flex: none;
        background: #17231b;
        color: #eef1ea;
        padding: 28px 20px;
        display: flex;
        flex-direction: column;
        gap: 30px;
        position: sticky;
        top: 0;
        height: 100vh;
      }

      .kadmin-logo {
        font-size: 25px;
        font-weight: 800;
        letter-spacing: .06em;
        color: #fff;
        text-decoration: none;
      }

      .kadmin-logo span {
        display: block;
        font-size: 11px;
        font-weight: 500;
        letter-spacing: .08em;
        opacity: .58;
        margin-top: 6px;
      }

      .kadmin-menu {
        display: grid;
        gap: 5px;
      }

      .kadmin-menu button,
      .kadmin-side-bottom button {
        background: none;
        border: 0;
        color: inherit;
        text-align: left;
        padding: 11px 13px;
        border-radius: 8px;
        cursor: pointer;
        font: inherit;
        font-size: 14px;
      }

      .kadmin-menu button:hover {
        background: rgba(255,255,255,.08);
      }

      .kadmin-menu button.active {
        background: #c87532;
        color: #fff;
      }

      .kadmin-side-bottom {
        margin-top: auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        border-top: 1px solid rgba(255,255,255,.1);
        padding-top: 18px;
      }

      .kadmin-side-bottom small {
        opacity: .55;
      }

      .kadmin-main {
        min-width: 0;
        flex: 1;
        background: #f4f1e8;
      }

      .kadmin-main-head {
        height: 112px;
        padding: 26px 34px;
        border-bottom: 1px solid rgba(28,36,30,.1);
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .kadmin-main-head h1 {
        margin: 7px 0 0;
        font-size: 32px;
        letter-spacing: -.04em;
      }

      .kadmin-eyebrow {
        font-size: 9px;
        font-weight: 900;
        letter-spacing: .18em;
        text-transform: uppercase;
        color: #7b7568;
      }

      .kadmin-live {
        font-size: 11px;
        font-weight: 800;
        color: #536155;
        display: flex;
        gap: 8px;
        align-items: center;
      }

      .kadmin-live i {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #4d9b5b;
        display: inline-block;
      }

      .kadmin-content {
        padding: 34px;
        max-width: 1240px;
      }

      .kadmin-welcome {
        padding: 28px;
        background: #17231b;
        color: #eef1ea;
        display: flex;
        justify-content: space-between;
        gap: 28px;
        align-items: flex-end;
      }

      .kadmin-welcome h2 {
        margin: 8px 0 10px;
        font-size: 36px;
        letter-spacing: -.05em;
      }

      .kadmin-welcome p {
        max-width: 700px;
        margin: 0;
        color: #bfc8be;
        line-height: 1.7;
      }

      .kadmin-outline {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 44px;
        padding: 0 16px;
        border: 1px solid rgba(255,255,255,.25);
        font-size: 11px;
        font-weight: 900;
        white-space: nowrap;
        text-decoration: none;
      }

      .kadmin-welcome .kadmin-outline {
        border-color: rgba(255,255,255,.28);
        color: #fff;
      }

      .kadmin-stats {
        display: grid;
        grid-template-columns: repeat(4,1fr);
        gap: 10px;
        margin-top: 10px;
      }

      .kadmin-stats > div {
        background: #fff;
        border: 1px solid rgba(28,36,30,.1);
        padding: 22px;
      }

      .kadmin-stats strong {
        display: block;
        font-size: 31px;
        letter-spacing: -.04em;
      }

      .kadmin-stats span {
        display: block;
        margin-top: 5px;
        font-size: 11px;
        color: #77746d;
      }

      .kadmin-note {
        margin-top: 12px;
        padding: 16px 18px;
        border: 1px solid rgba(28,36,30,.1);
        background: #ebe7da;
      }

      .kadmin-note p {
        margin: 5px 0 0;
        line-height: 1.6;
        color: #65645d;
      }

      .kadmin-editor {
        background: #fff;
        padding: 28px;
        border: 1px solid rgba(28,36,30,.1);
      }

      .kadmin-editor h2,
      .kadmin-list-head h2 {
        margin: 8px 0 7px;
        font-size: 32px;
        letter-spacing: -.04em;
      }

      .kadmin-description {
        margin: 0;
        color: #6a6a63;
        font-size: 13px;
        line-height: 1.7;
      }

      .kadmin-editor-head {
        display: flex;
        justify-content: space-between;
        gap: 24px;
        align-items: flex-end;
        padding-bottom: 22px;
        border-bottom: 1px solid rgba(28,36,30,.1);
      }

      .kadmin-editor-head .kadmin-outline {
        color: #1c241e;
        border-color: rgba(28,36,30,.2);
      }

      .kadmin-content-group {
        padding: 28px 0;
        border-bottom: 1px solid rgba(28,36,30,.1);
      }

      .kadmin-content-group:last-of-type {
        border-bottom: 0;
      }

      .kadmin-content-group-head {
        display: grid;
        grid-template-columns: 42px 1fr;
        gap: 18px;
        margin-bottom: 20px;
      }

      .kadmin-content-group-head > span {
        font-size: 11px;
        font-weight: 900;
        letter-spacing: .12em;
        color: #c87532;
      }

      .kadmin-content-group-head h3 {
        margin: 0 0 5px;
        font-size: 21px;
      }

      .kadmin-content-group-head p {
        margin: 0;
        color: #6a6a63;
        font-size: 12px;
        line-height: 1.6;
      }

      .kadmin-form-grid {
        display: grid;
        grid-template-columns:
          repeat(2,minmax(0,1fr));
        gap: 15px;
      }

      .kadmin-form-grid label.wide {
        grid-column: 1/-1;
      }

      .kadmin-field {
        display: grid;
        gap: 8px;
      }

      .kadmin-field > span,
      .kadmin-form-grid label > span {
        font-size: 10px;
        font-weight: 900;
        letter-spacing: .13em;
        text-transform: uppercase;
        color: #5e625a;
      }

      .kadmin-field input,
      .kadmin-field textarea,
      .kadmin-field select,
      .kadmin-toolbar input,
      .kadmin-form-grid input,
      .kadmin-form-grid textarea {
        display: block;
        width: 100%;
        border: 1px solid rgba(28,36,30,.2);
        background: #fff;
        color: #171b18 !important;
        -webkit-text-fill-color: #171b18;
        caret-color: #171b18;
        border-radius: 0;
        outline: none;
        padding: 12px 13px;
        font: inherit;
        font-size: 13px;
        line-height: 1.5;
        box-shadow: none;
        opacity: 1;
      }

      .kadmin-field input::placeholder,
      .kadmin-field textarea::placeholder,
      .kadmin-toolbar input::placeholder,
      .kadmin-form-grid input::placeholder,
      .kadmin-form-grid textarea::placeholder {
        color: #9a988f !important;
        -webkit-text-fill-color: #9a988f;
        opacity: 1;
      }

      .kadmin-field input:focus,
      .kadmin-field textarea:focus,
      .kadmin-field select:focus,
      .kadmin-toolbar input:focus,
      .kadmin-form-grid input:focus,
      .kadmin-form-grid textarea:focus {
        border-color: #c87532;
        box-shadow:
          0 0 0 3px rgba(200,117,50,.14);
      }

      .kadmin-field textarea,
      .kadmin-form-grid textarea {
        resize: vertical;
        min-height: 128px;
      }

      .kadmin-field select {
        -webkit-appearance: none;
        appearance: none;
        background-image:
          linear-gradient(
            45deg,
            transparent 50%,
            #65645d 50%
          ),
          linear-gradient(
            135deg,
            #65645d 50%,
            transparent 50%
          );
        background-position:
          calc(100% - 17px) calc(50% - 2px),
          calc(100% - 11px) calc(50% - 2px);
        background-size:
          6px 6px,
          6px 6px;
        background-repeat: no-repeat;
        padding-right: 36px;
      }

      .kadmin-field select option {
        color: #171b18;
        background: #fff;
      }

      .kadmin-helper {
        display: block;
        grid-column: 1/-1;
        color: #77746d;
        font-size: 11px;
        line-height: 1.6;
      }

      .kadmin-form-grid small {
        display: block;
        margin-top: 6px;
        color: #97948b;
        font-size: 10px;
      }

      .kadmin-primary,
      .kadmin-secondary {
        min-height: 44px;
        border: 0;
        padding: 0 16px;
        cursor: pointer;
        font-size: 11px;
        font-weight: 900;
        letter-spacing: .04em;
      }

      .kadmin-primary {
        background: #17231b;
        color: #fff;
      }

      .kadmin-primary:hover {
        background: #27372a;
      }

      .kadmin-primary:disabled {
        opacity: .55;
        cursor: not-allowed;
      }

      .kadmin-secondary {
        border: 1px solid rgba(28,36,30,.18);
        background: #fff;
        color: #1c241e;
      }

      .kadmin-success {
        margin: 15px 0 0;
        padding: 12px 14px;
        border-left: 3px solid #4d9b5b;
        background: #e7f0e5;
        color: #365d39;
        font-size: 12px;
      }

      .kadmin-error {
        margin: 0 0 15px;
        padding: 12px 14px;
        border-left: 3px solid #a24230;
        background: #f3dfdb;
        color: #733025;
        font-size: 12px;
        line-height: 1.55;
        display: grid;
        gap: 3px;
      }

      .kadmin-error button {
        width: max-content;
        border: 0;
        background: none;
        color: inherit;
        text-decoration: underline;
        cursor: pointer;
        padding: 0;
        font-weight: 800;
      }

      .kadmin-editor > .kadmin-primary {
        margin-top: 20px;
      }

      .kadmin-list-head {
        display: flex;
        justify-content: space-between;
        gap: 24px;
        align-items: flex-end;
        margin-bottom: 18px;
      }

      .kadmin-toolbar {
        margin-bottom: 12px;
      }

      .kadmin-toolbar input {
        background: #fff;
      }

      .kadmin-table {
        background: #fff;
        border: 1px solid rgba(28,36,30,.1);
      }

      .kadmin-row {
        display: grid;
        grid-template-columns:
          minmax(0,1fr)
          auto
          minmax(170px,auto);
        gap: 20px;
        align-items: center;
        padding: 16px 18px;
        border-bottom: 1px solid rgba(28,36,30,.08);
      }

      .kadmin-row:last-child {
        border-bottom: 0;
      }

      .kadmin-row > div:first-child {
        min-width: 0;
      }

      .kadmin-row > div > b {
        font-size: 13px;
      }

      .kadmin-row small {
        display: block;
        margin-top: 5px;
        color: #77746d;
        font-size: 11px;
      }

      .kadmin-row .kadmin-chip {
        padding: 6px 9px;
        background: #ebe7da;
        color: #454940;
        font-size: 10px;
        font-weight: 900;
        white-space: nowrap;
      }

      .kadmin-row-actions {
        display: flex;
        gap: 7px;
        justify-self: end;
      }

      .kadmin-row button {
        border: 1px solid rgba(28,36,30,.15);
        background: #fff;
        color: #1c241e;
        padding: 7px 10px;
        font-size: 10px;
        font-weight: 800;
        cursor: pointer;
      }

      .kadmin-row button:hover {
        border-color: #c87532;
      }

      .kadmin-empty {
        background: #fff;
        border: 1px dashed rgba(28,36,30,.2);
        padding: 32px;
      }

      .kadmin-empty strong {
        display: block;
        font-size: 16px;
      }

      .kadmin-empty span {
        display: block;
        color: #77746d;
        font-size: 12px;
        margin-top: 7px;
        line-height: 1.6;
      }

      .kadmin-empty button {
        margin-top: 14px;
        border: 1px solid rgba(28,36,30,.18);
        background: #fff;
        padding: 8px 11px;
        font-size: 10px;
        font-weight: 900;
        cursor: pointer;
      }

      .kadmin-modal {
        position: fixed;
        inset: 0;
        z-index: 100;
        background: rgba(8,8,8,.58);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        overflow: auto;
      }

      .kadmin-modal-card {
        width: min(680px,100%);
        max-height: calc(100vh - 48px);
        overflow: auto;
        background: #f4f1e8;
        color: #1c241e;
        padding: 26px;
        border: 1px solid rgba(255,255,255,.16);
        position: relative;
        display: grid;
        gap: 14px;
      }

      .kadmin-modal-card h2 {
        margin: 0 0 4px;
        font-size: 28px;
        letter-spacing: -.04em;
      }

      .kadmin-modal-card .close {
        position: absolute;
        top: 12px;
        right: 12px;
        border: 0;
        background: none;
        font-size: 28px;
        line-height: 1;
        cursor: pointer;
        color: #6a6a63;
      }

      .kadmin-modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 8px;
      }

      /* =========================================================
         RESPONSIVE
         ========================================================= */

      @media (max-width: 980px) {
        .kadmin-login-layout {
          grid-template-columns: 1fr;
          gap: 34px;
          padding-top: 28px;
          padding-bottom: 28px;
        }

        .kadmin-login-story {
          min-height: auto;
          padding: 10px 0;
        }

        .kadmin-login-story-copy {
          padding: 54px 0 20px;
        }

        .kadmin-login-story-copy h1 {
          font-size:
            clamp(
              48px,
              10vw,
              76px
            );
        }

        .kadmin-login-story-footer {
          margin-top: 28px;
        }

        .kadmin-login-panel {
          justify-content: stretch;
        }

        .kadmin-login-card {
          width: 100%;
        }

        .kadmin {
          display: block;
        }

        .kadmin-side {
          width: 100%;
          height: auto;
          position: sticky;
          top: 0;
          z-index: 90;
          padding: 14px 16px;
          gap: 14px;
        }

        .kadmin-menu {
          display: flex;
          overflow: auto;
        }

        .kadmin-menu button {
          white-space: nowrap;
        }

        .kadmin-main-head {
          height: auto;
          padding: 20px;
          align-items: flex-start;
          gap: 15px;
        }

        .kadmin-content {
          padding: 20px;
        }

        .kadmin-stats {
          grid-template-columns:
            repeat(2,1fr);
        }

        .kadmin-welcome,
        .kadmin-list-head,
        .kadmin-editor-head {
          display: block;
        }

        .kadmin-outline {
          margin-top: 16px;
        }

        .kadmin-row {
          grid-template-columns: 1fr;
          gap: 9px;
        }

        .kadmin-row-actions {
          justify-self: start;
        }

        .kadmin-form-grid {
          grid-template-columns: 1fr;
        }

        .kadmin-form-grid label.wide {
          grid-column: auto;
        }
      }

      @media (max-width: 640px) {
        .kadmin-login-layout {
          padding: 20px 16px 24px;
        }

        .kadmin-login-brand strong {
          font-size: 32px;
        }

        .kadmin-login-brand span {
          font-size: 8px;
        }

        .kadmin-login-story-copy {
          padding: 44px 0 12px;
        }

        .kadmin-login-story-copy h1 {
          font-size:
            clamp(
              42px,
              14vw,
              68px
            );
        }

        .kadmin-login-story-copy p {
          font-size: 14px;
        }

        .kadmin-login-story-meta {
          gap: 12px;
        }

        .kadmin-login-story-footer {
          font-size: 8px;
        }

        .kadmin-login-card {
          padding: 24px 20px;
          box-shadow:
            10px 10px 0
            rgba(23,35,27,.07);
        }

        .kadmin-login-card h2 {
          font-size: 34px;
        }

        .kadmin-login-input-wrap {
          grid-template-columns: 36px minmax(0,1fr);
        }

        .kadmin-login-field input {
          font-size: 13px;
        }

        .kadmin-stats {
          grid-template-columns: 1fr;
        }
      }
    `}</style>
  );
}
