import { isValidElement, type ReactNode } from "react";
import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
    AlertTriangle,
    ExternalLink,
    FileText,
    Globe,
    Shield,
} from "lucide-react";
import {
    PRIVACY_POLICY_SECTIONS,
    PRIVACY_POLICY_SOURCE,
    UPSTREAM_PRIVACY_POLICY_BODY,
    headingToSlug,
} from "@/data/privacy-policy";
import { CONTACT_EMAIL } from "@/lib/constants";

function extractText(node: ReactNode): string {
    if (typeof node === "string" || typeof node === "number") {
        return String(node);
    }
    if (Array.isArray(node)) {
        return node.map(extractText).join("");
    }
    if (isValidElement(node) && node.props) {
        return extractText((node.props as { children?: ReactNode }).children);
    }
    return "";
}

function resolvePolicyHref(href?: string): string {
    if (!href) return "#";
    if (href === "./SECURITY.md" || href === "SECURITY.md") {
        return PRIVACY_POLICY_SOURCE.securityPolicyUrl;
    }
    return href;
}

export function PrivacyContent() {
    return (
        <div className="px-4 py-12 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-5xl">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="mb-6">
                    <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-dim)]">
                        <li>
                            <Link
                                href="/"
                                className="transition-colors hover:text-[var(--text)]"
                            >
                                Home
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li>
                            <span
                                aria-current="page"
                                className="font-semibold text-[var(--text)]"
                            >
                                Privacy Policy (Draft)
                            </span>
                        </li>
                    </ol>
                </nav>

                {/* Document Masthead */}
                <header className="border-b border-[var(--border-light)] pb-8">
                    <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
                        Privacy Policy
                    </h1>
                    <p className="mt-2.5 max-w-[68ch] text-base leading-relaxed text-[var(--text-muted)]">
                        Draft privacy policy for the{" "}
                        <strong className="font-semibold text-[var(--text)]">
                            Passcodes Android application
                        </strong>
                        , preserved verbatim from{" "}
                        <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 font-mono text-xs text-[var(--code-fg)]">
                            {PRIVACY_POLICY_SOURCE.repository}/
                            {PRIVACY_POLICY_SOURCE.filePath}
                        </code>
                        .
                    </p>

                    {/* Status & Source Provenance Strip */}
                    <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-semibold text-amber-700 dark:text-amber-300">
                            <AlertTriangle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                            />
                            Draft Policy — Not Finalized
                        </span>
                        <span className="rounded-full border border-[var(--border-light)] bg-[var(--card-bg)] px-3 py-1 text-[var(--text-muted)]">
                            Effective date:{" "}
                            <strong className="font-semibold text-[var(--text)]">
                                {PRIVACY_POLICY_SOURCE.effectiveStatus}
                            </strong>
                        </span>
                        <Link
                            href={PRIVACY_POLICY_SOURCE.canonicalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-3 py-1 font-medium text-[var(--accent-light)] transition-opacity hover:opacity-85"
                        >
                            <FileText
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                            />
                            <span>Canonical PRIVACY.md on GitHub</span>
                            <ExternalLink
                                className="h-3 w-3 opacity-75"
                                aria-hidden="true"
                            />
                        </Link>
                        <Link
                            href={PRIVACY_POLICY_SOURCE.pinnedSnapshotUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-light)] bg-[var(--card-bg)] px-3 py-1 font-mono text-[var(--text-muted)] transition-colors hover:border-[var(--border)] hover:text-[var(--text)]"
                        >
                            <span>
                                Snapshot{" "}
                                {PRIVACY_POLICY_SOURCE.inspectedCommitShort}
                            </span>
                            <ExternalLink
                                className="h-3 w-3 opacity-60"
                                aria-hidden="true"
                            />
                        </Link>
                    </div>
                </header>

                {/* Website vs. Android App & Release Context Notes */}
                <section
                    aria-label="Scope and release verification notes"
                    className="mt-8 grid gap-4 md:grid-cols-2"
                >
                    <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--card-bg)] p-5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                            <Globe
                                className="h-4 w-4 shrink-0 text-[var(--accent-light)]"
                                aria-hidden="true"
                            />
                            <h2>Scope: Android App vs. Website</h2>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                            The policy text below applies to the{" "}
                            <strong className="font-semibold text-[var(--text)]">
                                Passcodes Android application
                            </strong>
                            . This website (
                            <code className="rounded bg-[var(--code-bg)] px-1 py-0.5 font-mono text-xs text-[var(--code-fg)]">
                                Passcodes-Website
                            </code>
                            ) is a static site hosted on GitHub Pages: it does
                            not store user passwords, require accounts, or run
                            analytics trackers.
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                            Your browser stores UI preferences locally via{" "}
                            <code className="rounded bg-[var(--code-bg)] px-1 py-0.5 font-mono text-xs text-[var(--code-fg)]">
                                localStorage
                            </code>{" "}
                            (theme selection and dismissed notices), and the
                            Downloads and Community pages make client-side
                            requests to GitHub&apos;s public API and avatar
                            hosts. GitHub Pages and external links are governed
                            by their respective policies.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--card-bg)] p-5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                            <Shield
                                className="h-4 w-4 shrink-0 text-[var(--accent-light)]"
                                aria-hidden="true"
                            />
                            <h2>Release &amp; Encryption Status Context</h2>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                            The current downloadable release (
                            <strong className="font-semibold text-[var(--text)]">
                                {PRIVACY_POLICY_SOURCE.latestReleasedAppVersion}
                            </strong>
                            , {PRIVACY_POLICY_SOURCE.latestReleasedAppDate})
                            predates{" "}
                            <code className="rounded bg-[var(--code-bg)] px-1 py-0.5 font-mono text-xs text-[var(--code-fg)]">
                                PRIVACY.md
                            </code>{" "}
                            and the cryptographic module. On{" "}
                            <code className="rounded bg-[var(--code-bg)] px-1 py-0.5 font-mono text-xs text-[var(--code-fg)]">
                                main
                            </code>{" "}
                            (unreleased{" "}
                            {PRIVACY_POLICY_SOURCE.unreleasedMainVersion}
                            ), password-protected{" "}
                            <code className="rounded bg-[var(--code-bg)] px-1 py-0.5 font-mono text-xs text-[var(--code-fg)]">
                                .passcodes
                            </code>{" "}
                            backups and the Settings text-encryption tool use{" "}
                            <strong className="font-semibold text-[var(--text)]">
                                Argon2id
                            </strong>{" "}
                            key derivation and{" "}
                            <strong className="font-semibold text-[var(--text)]">
                                XChaCha20-Poly1305
                            </strong>{" "}
                            authenticated encryption via{" "}
                            <Link
                                href={PRIVACY_POLICY_SOURCE.cryptoSourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-[var(--accent-light)] underline underline-offset-2 hover:opacity-85"
                            >
                                libsodium
                            </Link>
                            .
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                            As noted in the draft policy below, on-device vault
                            records (SQLite{" "}
                            <code className="rounded bg-[var(--code-bg)] px-1 py-0.5 font-mono text-xs text-[var(--code-fg)]">
                                master.db
                            </code>
                            ), Autofill personal details, and Google CSV /
                            Passcodes JSON exports remain unencrypted.
                        </p>
                    </div>
                </section>

                {/* Mobile / Tablet Compact Section Jump Nav */}
                <nav
                    aria-label="Privacy policy sections"
                    className="mt-8 rounded-2xl border border-[var(--border-light)] bg-[var(--card-bg)] p-4 lg:hidden"
                >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-dim)]">
                        Jump to section
                    </p>
                    <ol className="mt-3 grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2">
                        {PRIVACY_POLICY_SECTIONS.map((sec, idx) => (
                            <li key={sec.id}>
                                <a
                                    href={`#${sec.id}`}
                                    className="flex items-baseline gap-2 rounded-lg px-2 py-1 text-[var(--text-muted)] transition-colors hover:bg-[var(--card-bg-hover)] hover:text-[var(--text)]"
                                >
                                    <span className="font-mono text-xs text-[var(--text-dim)]">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <span>{sec.title}</span>
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>

                {/* Two-Column Document Reading Area */}
                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-10">
                    {/* Desktop Sticky Contents Rail */}
                    <aside className="hidden lg:sticky lg:top-24 lg:block">
                        <nav
                            aria-label="Privacy policy contents"
                            className="rounded-2xl border border-[var(--border-light)] bg-[var(--card-bg)] p-4"
                        >
                            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-dim)]">
                                Policy Sections
                            </p>
                            <ol className="space-y-1 text-sm">
                                {PRIVACY_POLICY_SECTIONS.map((sec, idx) => (
                                    <li key={sec.id}>
                                        <a
                                            href={`#${sec.id}`}
                                            className="flex items-baseline gap-2 rounded-lg px-2 py-1.5 text-[13px] leading-snug text-[var(--text-muted)] transition-colors hover:bg-[var(--card-bg-hover)] hover:text-[var(--text)]"
                                        >
                                            <span className="font-mono text-[11px] text-[var(--text-dim)]">
                                                {String(idx + 1).padStart(
                                                    2,
                                                    "0"
                                                )}
                                            </span>
                                            <span>{sec.title}</span>
                                        </a>
                                    </li>
                                ))}
                            </ol>
                            <div className="mt-4 border-t border-[var(--border-light)] pt-3 text-xs text-[var(--text-dim)]">
                                <p>
                                    Updated:{" "}
                                    {
                                        PRIVACY_POLICY_SOURCE.policyLastModifiedDate
                                    }
                                </p>
                                <Link
                                    href={PRIVACY_POLICY_SOURCE.canonicalUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-1.5 inline-flex items-center gap-1 font-medium text-[var(--accent-light)] underline underline-offset-2 hover:opacity-85"
                                >
                                    <span>View on GitHub</span>
                                    <ExternalLink
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                    />
                                </Link>
                            </div>
                        </nav>
                    </aside>

                    {/* Verbatim Policy Reading Column */}
                    <div className="min-w-0 rounded-2xl border border-[var(--border-light)] bg-[var(--card-bg)] p-6 sm:p-9">
                        <article
                            aria-label="Upstream Passcodes Privacy Policy (Draft)"
                            className="mx-auto max-w-[68ch]"
                        >
                            <Markdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                    h2: ({ children }) => {
                                        const text = extractText(children);
                                        const id = headingToSlug(text);
                                        return (
                                            <h2
                                                id={id}
                                                className="mb-3 mt-10 scroll-mt-24 border-b border-[var(--border-lighter)] pb-2 text-xl font-bold tracking-tight text-[var(--text)]"
                                            >
                                                {children}
                                            </h2>
                                        );
                                    },
                                    p: ({ children }) => (
                                        <p className="my-3.5 text-[15px] leading-[1.7] text-[var(--text-muted)] sm:text-base">
                                            {children}
                                        </p>
                                    ),
                                    ul: ({ children }) => (
                                        <ul className="my-4 list-disc space-y-2.5 pl-5 text-[15px] leading-[1.7] text-[var(--text-muted)] sm:text-base">
                                            {children}
                                        </ul>
                                    ),
                                    li: ({ children }) => (
                                        <li className="pl-1">{children}</li>
                                    ),
                                    strong: ({ children }) => (
                                        <strong className="font-semibold text-[var(--text)]">
                                            {children}
                                        </strong>
                                    ),
                                    code: ({ children }) => (
                                        <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 font-mono text-[0.875em] text-[var(--code-fg)]">
                                            {children}
                                        </code>
                                    ),
                                    blockquote: ({ children }) => (
                                        <blockquote className="my-5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3.5 text-sm leading-relaxed text-[var(--text)] [&_p]:my-0 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-[var(--text)] [&_strong]:text-amber-700 dark:[&_strong]:text-amber-300">
                                            {children}
                                        </blockquote>
                                    ),
                                    a: ({ href, children }) => {
                                        const resolved =
                                            resolvePolicyHref(href);
                                        const isExternal =
                                            resolved.startsWith("http://") ||
                                            resolved.startsWith("https://");
                                        return (
                                            <a
                                                href={resolved}
                                                target={
                                                    isExternal
                                                        ? "_blank"
                                                        : undefined
                                                }
                                                rel={
                                                    isExternal
                                                        ? "noopener noreferrer"
                                                        : undefined
                                                }
                                                className="font-medium text-[var(--accent-light)] underline underline-offset-2 transition-opacity hover:opacity-85"
                                            >
                                                {children}
                                            </a>
                                        );
                                    },
                                }}
                            >
                                {UPSTREAM_PRIVACY_POLICY_BODY}
                            </Markdown>
                        </article>

                        {/* Policy Source & Contact Footer */}
                        <div className="mx-auto mt-10 flex max-w-[68ch] flex-col gap-3 border-t border-[var(--border-light)] pt-6 text-xs text-[var(--text-dim)] sm:flex-row sm:items-center sm:justify-between">
                            <p>
                                Direct policy contact:{" "}
                                <Link
                                    href={`mailto:${CONTACT_EMAIL}`}
                                    className="font-medium text-[var(--accent-light)] underline underline-offset-2"
                                >
                                    {CONTACT_EMAIL}
                                </Link>
                            </p>
                            <div className="flex flex-wrap items-center gap-4">
                                <Link
                                    href={
                                        PRIVACY_POLICY_SOURCE.securityPolicyUrl
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                                >
                                    <span>SECURITY.md</span>
                                    <ExternalLink
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                    />
                                </Link>
                                <Link
                                    href={PRIVACY_POLICY_SOURCE.canonicalUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                                >
                                    <span>History &amp; Source on GitHub</span>
                                    <ExternalLink
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                    />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
