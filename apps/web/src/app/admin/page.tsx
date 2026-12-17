"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Navbar } from "../../components/layout/Navbar";
import { Footer } from "../../components/layout/Footer";
import { Container } from "../../components/ui/Container";
import { Button } from "../../components/ui/Button";
import { footerData } from "../../data/footer";
import { navCta, navLinks, logoSrc } from "../../data/nav";
import type { ApiEntry } from "../../lib/media/api";

type EntryInput = {
  title: string;
  date: string;
  category: "Event" | "Podcast" | "Workshop";
  description: string;
  driveFolderUrl: string;
  tags: string[];
  featured: boolean;
};

type Feedback = {
  type: "success" | "error";
  message: string;
  fields?: Record<string, string>;
};

const emptyEntry: EntryInput = {
  title: "",
  date: "",
  category: "Event",
  description: "",
  driveFolderUrl: "",
  tags: [],
  featured: false,
};

const apiBase = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api"
).replace(/\/$/, "");

export default function AdminPage() {
  const [token, setToken] = useState(() =>
    typeof window === "undefined"
      ? ""
      : (sessionStorage.getItem("gdgoc-admin-token") ?? ""),
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [entries, setEntries] = useState<ApiEntry[]>([]);
  const [form, setForm] = useState<EntryInput>(emptyEntry);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tagText, setTagText] = useState("");
  const [loginError, setLoginError] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [removeId, setRemoveId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const request = useCallback(
    async (
      path: string,
      options: RequestInit = {},
      authToken: string = token,
    ) => {
      const response = await fetch(`${apiBase}${path}`, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
          ...options.headers,
        },
      });

      const data =
        response.status === 204
          ? null
          : await response.json().catch(() => null);

      if (!response.ok) {
        const error = data?.error;
        throw {
          message: error?.message ?? "The request could not be completed.",
          fields: error?.fields,
        } as { message: string; fields?: Record<string, string> };
      }

      return data;
    },
    [token],
  );

  const loadEntries = useCallback(
    async (authToken?: string) => {
      try {
        const data = (await request("/entries", {}, authToken)) as ApiEntry[];
        setEntries(data);
      } catch (error) {
        setFeedback({
          type: "error",
          message:
            error instanceof Error
              ? error.message
              : "Could not load the archive entries.",
        });
      }
    },
    [request],
  );

  useEffect(() => {
    if (token) {
      queueMicrotask(() => void loadEntries(token));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setLoginError("");

    try {
      const data = await request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      sessionStorage.setItem("gdgoc-admin-token", data.token);
      setToken(data.token);
      await loadEntries(data.token);
      setPassword("");
    } catch (error) {
      setLoginError(
        typeof error === "object" &&
          error !== null &&
          "message" in error &&
          typeof error.message === "string"
          ? error.message
          : "Sign-in failed.",
      );
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    sessionStorage.removeItem("gdgoc-admin-token");
    setToken("");
  }

  function editEntry(entry: ApiEntry) {
    setEditingId(entry.id);
    setForm({
      title: entry.title,
      date: entry.date,
      category: entry.category,
      description: entry.description,
      driveFolderUrl: entry.driveFolderUrl,
      tags: entry.tags,
      featured: entry.featured,
    });
    setTagText(entry.tags.join(", "));
    setFeedback(null);
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyEntry);
    setTagText("");
  }

  async function saveEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setFeedback(null);

    const tags = tagText
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    try {
      const saved = await request(
        editingId ? `/entries/${editingId}` : "/entries",
        {
          method: editingId ? "PATCH" : "POST",
          body: JSON.stringify({ ...form, tags }),
        },
      );
      await loadEntries();
      resetForm();
      setFeedback({
        type: "success",
        message: editingId
          ? "Saved. Entry updated in the archive."
          : "Saved. Entry added to the media archive.",
      });
      void saved;
    } catch (error) {
      const details =
        typeof error === "object" && error !== null && "message" in error
          ? (error as { message: string; fields?: Record<string, string> })
          : { message: "Not saved. Check the fields below." };
      setFeedback({
        type: "error",
        message: details.message,
        fields: details.fields,
      });
    } finally {
      setBusy(false);
    }
  }

  async function removeEntry() {
    if (!removeId) return;
    setBusy(true);
    setFeedback(null);

    try {
      await request(`/entries/${removeId}`, { method: "DELETE" });
      await loadEntries();
      setRemoveId(null);
      if (editingId === removeId) resetForm();
      setFeedback({
        type: "success",
        message: "Removed. Drive files remain untouched.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          typeof error === "object" &&
          error !== null &&
          "message" in error &&
          typeof error.message === "string"
            ? error.message
            : "The listing could not be removed.",
      });
    } finally {
      setBusy(false);
    }
  }

  const fieldError = (name: string) => feedback?.fields?.[name];
  const inputClass = (name: string) =>
    `mt-1 min-h-11 w-full rounded-xl border bg-white px-3 text-sm text-ink outline-none transition focus:border-google-blue focus:ring-2 focus:ring-google-blue/20 ${
      fieldError(name) ? "border-google-red" : "border-neutral-300"
    }`;

  return (
    <>
      <Navbar logoSrc={logoSrc} homeHref="/" links={navLinks} cta={navCta} />
      <main className="min-h-[calc(100vh-80px)] bg-white">
        <Container className="pb-14 pt-10 sm:pt-12">
          <div
            className={!token ? "blur-sm pointer-events-none select-none" : ""}
          >
            <div className="flex items-end justify-between gap-4">
              <h1 className="font-heading text-4xl font-bold text-ink sm:text-5xl">
                Admin
              </h1>
              {token && (
                <button
                  type="button"
                  onClick={logout}
                  className="text-sm font-medium text-neutral-700 underline decoration-neutral-300 underline-offset-4"
                >
                  Sign out
                </button>
              )}
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-6 rounded-2xl px-5 py-4 text-sm font-medium ${
                  feedback.type === "success"
                    ? "bg-google-green/20 text-[#137333]"
                    : "bg-google-red/15 text-[#b3261e]"
                }`}
              >
                {feedback.message}
              </div>
            )}

            {token && (
              <section className="mt-7">
                <div className="grid gap-8 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)]">
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-ink">
                      Entries
                    </h2>
                    <div className="mt-3 divide-y divide-neutral-200 border-t border-neutral-200">
                      {entries.map((entry) => (
                        <div
                          key={entry.id}
                          className="flex items-center justify-between gap-3 py-3"
                        >
                          <div className="min-w-0">
                            <span className="mr-2 font-mono text-xs text-neutral-500">
                              [{entry.id.slice(0, 3)}]
                            </span>
                            <span className="text-sm font-medium text-ink">
                              [{entry.title}]
                            </span>
                          </div>
                          <div className="flex shrink-0 gap-2">
                            <button
                              type="button"
                              onClick={() => editEntry(entry)}
                              className="rounded-full border border-ink px-4 py-1.5 text-xs font-medium text-ink"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setRemoveId(entry.id)}
                              className="rounded-full border border-google-red px-4 py-1.5 text-xs font-medium text-google-red"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                      {entries.length === 0 && (
                        <p className="py-5 text-sm text-neutral-600">
                          No archive entries yet.
                        </p>
                      )}
                    </div>
                  </div>

                  <form onSubmit={saveEntry} noValidate>
                    <h2 className="font-heading text-2xl font-bold text-ink">
                      {editingId ? "Edit entry" : "Add entry"}
                    </h2>

                    <div className="mt-5 max-w-xl">
                      <label className="block text-xs font-semibold text-ink">
                        Title / event name
                        <input
                          value={form.title}
                          onChange={(event) =>
                            setForm({ ...form, title: event.target.value })
                          }
                          className={inputClass("title")}
                          required
                        />
                        {fieldError("title") && (
                          <span className="mt-1 block text-xs text-google-red">
                            {fieldError("title")}
                          </span>
                        )}
                      </label>

                      <label className="mt-4 block text-xs font-semibold text-ink">
                        Date
                        <input
                          type="date"
                          value={form.date}
                          onChange={(event) =>
                            setForm({ ...form, date: event.target.value })
                          }
                          className={inputClass("date")}
                          required
                        />
                      </label>

                      <label className="mt-4 block text-xs font-semibold text-ink">
                        Category
                        <select
                          value={form.category}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              category: event.target
                                .value as EntryInput["category"],
                            })
                          }
                          className={inputClass("category")}
                        >
                          <option value="Event">Event</option>
                          <option value="Podcast">Podcast</option>
                          <option value="Workshop">Workshop</option>
                        </select>
                      </label>

                      <label className="mt-4 block text-xs font-semibold text-ink">
                        Short description
                        <textarea
                          value={form.description}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              description: event.target.value,
                            })
                          }
                          className={`${inputClass("description")} min-h-24 resize-y py-3`}
                          required
                        />
                      </label>

                      <label className="mt-4 block text-xs font-semibold text-ink">
                        Google Drive folder link
                        <input
                          type="url"
                          value={form.driveFolderUrl}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              driveFolderUrl: event.target.value,
                            })
                          }
                          className={inputClass("driveFolderUrl")}
                          required
                        />
                        {fieldError("driveFolderUrl") && (
                          <span className="mt-1 block text-xs text-google-red">
                            {fieldError("driveFolderUrl")}
                          </span>
                        )}
                      </label>

                      <label className="mt-4 block text-xs font-semibold text-ink">
                        Tags (optional)
                        <input
                          value={tagText}
                          onChange={(event) => setTagText(event.target.value)}
                          className={inputClass("tags")}
                          placeholder="AI, workshop, 2026"
                        />
                      </label>

                      <label className="mt-4 flex items-center gap-2 text-xs font-semibold text-ink">
                        <input
                          type="checkbox"
                          checked={form.featured}
                          onChange={(event) =>
                            setForm({ ...form, featured: event.target.checked })
                          }
                          className="size-4 accent-google-red"
                        />
                        Featured on homepage
                      </label>

                      <div className="mt-5 flex gap-2">
                        <Button type="submit" disabled={busy}>
                          {busy
                            ? "Saving..."
                            : editingId
                              ? "Save changes"
                              : "Save entry"}
                        </Button>
                        {editingId && (
                          <Button
                            type="button"
                            variant="ghost"
                            onClick={resetForm}
                          >
                            Cancel
                          </Button>
                        )}
                      </div>
                    </div>
                  </form>
                </div>
              </section>
            )}
          </div>
        </Container>
      </main>

      {!token && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/25 px-5 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-login-title"
        >
          <form
            onSubmit={login}
            className="w-full max-w-sm rounded-2xl border border-black/10 bg-white p-6 shadow-2xl"
          >
            <h2
              id="admin-login-title"
              className="font-heading text-2xl font-bold text-ink"
            >
              Sign in
            </h2>
            {loginError && (
              <p
                role="alert"
                className="mt-3 rounded-lg bg-google-red/10 px-3 py-2 text-xs font-medium text-[#b3261e]"
              >
                {loginError}
              </p>
            )}
            <label className="mt-5 block text-xs font-semibold text-ink">
              Email
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={inputClass("email")}
                autoComplete="email"
                required
              />
            </label>
            <label className="mt-4 block text-xs font-semibold text-ink">
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={inputClass("password")}
                autoComplete="current-password"
                required
              />
            </label>
            <Button type="submit" className="mt-5" disabled={busy}>
              {busy ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </div>
      )}

      {removeId && (
        <div
          className="fixed inset-0 z-[110] grid place-items-center bg-black/25 px-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-2xl">
            <h2
              id="remove-title"
              className="font-heading text-xl font-bold text-ink"
            >
              Remove this listing?
            </h2>
            <p className="mt-3 font-mono text-sm leading-6 text-neutral-700">
              Drive files stay untouched. Only the Media entry goes.
            </p>
            <div className="mt-5 flex gap-3">
              <Button type="button" onClick={removeEntry} disabled={busy}>
                {busy ? "Removing..." : "Remove"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setRemoveId(null)}
                className="border border-google-yellow"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      <Footer {...footerData} />
    </>
  );
}
