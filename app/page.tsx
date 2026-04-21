const APP_URL = "https://app.pandaqa.ai/";

export default function Home() {
  return (
    <>
      <div id="cursor-glow" aria-hidden="true" />

      {/* ============ NAV ============ */}
      <header>
        <div className="mx-auto flex max-w-6xl items-center px-6 py-4 sm:px-8 sm:py-8">
          <div className="flex-1">
            <a
              href="#"
              className="flex items-center gap-3 transition hover:opacity-80 sm:gap-4"
            >
              <img
                src="/logo.svg"
                alt="PandaQA"
                width={48}
                height={48}
                loading="eager"
                fetchPriority="high"
                className="h-9 w-9 sm:h-12 sm:w-12"
              />
              <span className="text-2xl font-bold tracking-tight">PandaQA</span>
            </a>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-ink-500 md:flex flex-2 justify-center">
            <a href="#how" className="transition hover:text-ink-900">
              How it works
            </a>
            <a href="#features" className="transition hover:text-ink-900">
              Capabilities
            </a>
            <a href="#templates" className="transition hover:text-ink-900">
              Templates
            </a>
            <a href="#reports" className="transition hover:text-ink-900">
              Reports
            </a>
          </nav>

          <div className="flex flex-1">
            <a
              href={APP_URL}
              className="btn btn-ghost text-sm hover:border-accent! hover:bg-accent! hover:text-white! ml-auto"
            >
              Account
            </a>
          </div>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <main className="border-b border-ink-200">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:py-28">
          <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_1fr]">
            {/* Text column */}
            <div>
              <h1 className="max-w-[470px] text-4xl leading-[1.1] tracking-tight sm:text-5xl lg:text-5xl">
                Automate browser QA testing without code via AI prompts
              </h1>

              <p className="mt-6 max-w-md text-lg text-ink-500">
                Describe test steps in plain English — AI agent runs them in a
                real browser with a video report. Manual QA, product managers
                and{" "}
                <span className="underline decoration-accent decoration-2 underline-offset-[3px]">
                  non-engineers now can automate quality assurance
                </span>{" "}
                via AI.
              </p>

              <form
                action={APP_URL}
                method="get"
                className="hero-prompt group mt-8 rounded-xl border border-ink-300 bg-white shadow-sm transition focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/15"
              >
                <label htmlFor="hero-test-input" className="sr-only">
                  Describe a test in plain English
                </label>
                <textarea
                  id="hero-test-input"
                  name="fromPrompt"
                  rows={3}
                  maxLength={600}
                  placeholder="Go to pandaqa.ai, sign up with a random email, go to profile and confirm you see the same email"
                  className="block w-full resize-none rounded-t-xl border-0 bg-transparent px-4 pt-3.5 text-[15px] leading-relaxed text-ink-900 placeholder:text-ink-400 focus:outline-none"
                />
                <div className="flex items-center justify-between gap-3 px-3 pb-3 pt-1">
                  <div className="hidden select-none items-center gap-1.5 pl-1 text-[11px] text-ink-500 sm:flex">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-3.5 w-3.5"
                    >
                      <path
                        d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span>Plain English · we turn it into steps</span>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary ml-auto whitespace-nowrap px-3.5! py-2! text-sm"
                  >
                    Run test for free
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                      <path
                        d="M5 12h14M13 5l7 7-7 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </form>

              <div className="mt-10 flex gap-10 select-none">
                <div>
                  <div className="text-2xl font-semibold tracking-tight">
                    100k+
                  </div>
                  <div className="mt-0.5 text-sm text-ink-500">
                    Tests run daily
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-semibold tracking-tight">
                    6× faster
                  </div>
                  <div className="mt-0.5 text-sm text-ink-500">
                    Than manually
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-semibold tracking-tight">0</div>
                  <div className="mt-0.5 text-sm text-ink-500">
                    Lines of code
                  </div>
                </div>
              </div>
            </div>

            {/* Demo panel */}
            <div className="select-none rounded-xl border border-ink-200 bg-white p-5">
              {/* 1. Input */}
              <div className="rounded-lg border border-ink-200 bg-ink-50 p-4">
                <div className="text-[11px] font-medium uppercase tracking-wider text-ink-500">
                  You said
                </div>
                <p className="mt-1.5 text-[15px] leading-snug">
                  Open products page, add any product to cart, apply coupon code{" "}
                  <span className="rounded bg-ink-100 px-1.5 py-0.5 font-mono text-xs">
                    SUMMER20
                  </span>{" "}
                  and verify it drops the total by{" "}
                  <span className="rounded bg-ink-100 px-1.5 py-0.5 font-mono text-xs">
                    20%
                  </span>
                  .
                </p>
              </div>

              {/* 2. Status */}
              <div className="flex items-center justify-center py-3">
                <span className="mark-running inline-flex items-center gap-2 text-xs font-medium text-accent">
                  <span className="ping-dot h-1.5 w-1.5" />
                  PandaQA is running it
                </span>
              </div>

              {/* 3. Browser */}
              <div className="overflow-hidden rounded-lg border border-ink-200">
                <div className="flex items-center gap-1.5 border-b border-ink-200 bg-ink-50 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-ink-300" />
                  <span className="h-2 w-2 rounded-full bg-ink-300" />
                  <span className="h-2 w-2 rounded-full bg-ink-300" />
                  <div className="ml-2 flex-1 truncate font-mono text-xs text-ink-500">
                    shop.com/checkout
                  </div>
                </div>
                <div className="relative space-y-3 bg-white p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-ink-100" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-1.5 w-4/5 rounded bg-ink-200" />
                      <div className="h-1.5 w-2/5 rounded bg-ink-100" />
                    </div>
                    <div className="font-mono text-xs text-ink-500">$84</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-ink-100" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-1.5 w-3/4 rounded bg-ink-200" />
                      <div className="h-1.5 w-1/3 rounded bg-ink-100" />
                    </div>
                    <div className="font-mono text-xs text-ink-500">$36</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-ink-100" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-1.5 w-2/3 rounded bg-ink-200" />
                      <div className="h-1.5 w-1/4 rounded bg-ink-100" />
                    </div>
                    <div className="font-mono text-xs text-ink-500">$24</div>
                  </div>

                  <div className="mark-pass rounded-md bg-ink-50 py-2 pr-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-ink-500">
                        Total after coupon
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-ink-400 line-through">
                          $120
                        </span>
                        <span className="font-mono text-sm font-semibold">
                          $96
                        </span>
                      </div>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-pass">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-3.5 w-3.5"
                      >
                        <path
                          d="m5 12 5 5 9-11"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      $96 is 20% below $120 · passed
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Result */}
              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-pass">
                  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
                    <path
                      d="m5 12 5 5 9-11"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Passed · 4.2s
                </span>
                <div className="flex items-center gap-2 text-[11px] text-ink-500">
                  <span>Ran on</span>
                  <div className="flex gap-1.5">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      aria-label="Desktop"
                    >
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="12"
                        rx="1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      aria-label="Tablet"
                    >
                      <rect
                        x="5"
                        y="3"
                        width="14"
                        height="18"
                        rx="1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      aria-label="Mobile"
                    >
                      <rect
                        x="7"
                        y="2"
                        width="10"
                        height="20"
                        rx="1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ============ SLOGAN ============ */}
      <section className="select-none border-b border-ink-200 bg-cream">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center sm:py-24">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-400">
            Take power of AI faster than others
          </div>
          <p className="slogan mt-5 font-display text-3xl font-bold leading-[1.2] tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
            <span className="block text-ink-500">
              Manual QA isn&apos;t dead.
            </span>
            <span className="mt-2 block sm:mt-3">
              Manual <span className="slogan-key">only</span> QA is.
            </span>
          </p>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how" className="border-b border-ink-200">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="mb-14 max-w-xl">
            <div className="select-none text-xs font-medium uppercase tracking-wider text-ink-500">
              How it works
            </div>
            <h2 className="mt-3 text-3xl tracking-tight sm:text-4xl">
              Type a sentence. <span className="text-accent">Get a test.</span>
            </h2>
            <p className="mt-3 text-base text-ink-500">
              Three steps. Written in English. Run in a real browser. No
              selectors, no scripts.
            </p>
          </div>

          <div className="grid gap-6 select-none md:grid-cols-3">
            {/* 1. Chat */}
            <div className="rounded-xl border border-ink-200 bg-white p-6">
              <div className="mb-5 flex items-center gap-2 text-xs text-ink-500">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-ink-200 font-medium text-ink-900">
                  1
                </span>
                <span className="font-medium uppercase tracking-wider">
                  Describe
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                <div className="max-w-[90%] self-end rounded-lg bg-ink-900 px-3.5 py-2.5 text-sm text-white">
                  Test that I can sign in with email, go to profile, and my name
                  is John.
                </div>
                <div className="max-w-[90%] self-start rounded-lg border border-ink-200 bg-ink-50 px-3.5 py-2.5 text-sm text-ink-700">
                  Got it. I&apos;ll open the login page, use{" "}
                  <b>Test user email</b> and <b>Test user password</b>, then
                  verify the profile shows{" "}
                  <span className="font-mono text-xs">John</span>. Generating 6
                  steps…
                </div>
              </div>
            </div>

            {/* 2. Workflow */}
            <div className="rounded-xl border border-ink-200 bg-white p-6">
              <div className="mb-5 flex items-center gap-2 text-xs text-ink-500">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-ink-200 font-medium text-ink-900">
                  2
                </span>
                <span className="font-medium uppercase tracking-wider">
                  Review steps
                </span>
              </div>
              <ol className="space-y-1.5 text-sm">
                <li className="flex items-center gap-3">
                  <span className="w-14 font-mono text-[10px] uppercase tracking-wider text-ink-500">
                    NAV
                  </span>
                  <span>
                    Open <b>Site URL</b>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-14 font-mono text-[10px] uppercase tracking-wider text-ink-500">
                    FILL
                  </span>
                  <span>
                    Email with <b>Test user email</b>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-14 font-mono text-[10px] uppercase tracking-wider text-ink-500">
                    FILL
                  </span>
                  <span>
                    Password with <b>Test user password</b>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-14 font-mono text-[10px] uppercase tracking-wider text-ink-500">
                    CLICK
                  </span>
                  <span>Click &quot;Sign in&quot;</span>
                </li>
                <li className="mark-pass flex items-center gap-3 py-1">
                  <span className="w-14 font-mono text-[10px] uppercase tracking-wider text-pass">
                    ASSERT
                  </span>
                  <span>
                    URL is <span className="font-mono text-xs">/profile</span>
                  </span>
                </li>
                <li className="mark-pass flex items-center gap-3 py-1">
                  <span className="w-14 font-mono text-[10px] uppercase tracking-wider text-pass">
                    ASSERT
                  </span>
                  <span>
                    Name is <span className="font-mono text-xs">John</span>
                  </span>
                </li>
              </ol>
            </div>

            {/* 3. Browser */}
            <div className="rounded-xl border border-ink-200 bg-white p-6">
              <div className="mb-5 flex items-center gap-2 text-xs text-ink-500">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-ink-200 font-medium text-ink-900">
                  3
                </span>
                <span className="font-medium uppercase tracking-wider">
                  Watch it run
                </span>
              </div>
              <div className="overflow-hidden rounded-lg border border-ink-200">
                <div className="flex items-center gap-1.5 border-b border-ink-200 bg-ink-50 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-ink-300" />
                  <span className="h-2 w-2 rounded-full bg-ink-300" />
                  <span className="h-2 w-2 rounded-full bg-ink-300" />
                  <div className="ml-2 flex-1 truncate font-mono text-xs text-ink-500">
                    yourapp.com/profile
                  </div>
                </div>
                <div className="space-y-3 bg-white p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-ink-100" />
                    <div>
                      <div className="text-sm font-semibold">John Doe</div>
                      <div className="text-xs text-ink-500">
                        john@example.com
                      </div>
                    </div>
                  </div>
                  <div className="h-1.5 w-3/4 rounded bg-ink-100" />
                  <div className="h-1.5 w-1/2 rounded bg-ink-100" />
                  <div className="mark-pass flex items-center gap-1.5 py-1 text-[11px] text-pass">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-3.5 w-3.5"
                    >
                      <path
                        d="m5 12 5 5 9-11"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="font-mono text-[10px] uppercase tracking-wider">
                      ASSERT
                    </span>
                    — name &quot;John&quot; found
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-ink-500">
                <span>Step 6 / 6</span>
                <span className="text-pass">Passed · 4.2s</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CAPABILITIES ============ */}
      <section id="features" className="border-b border-ink-200">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="mb-14 max-w-xl">
            <div className="select-none text-xs font-medium uppercase tracking-wider text-ink-500">
              Capabilities
            </div>
            <h2 className="mt-3 text-3xl tracking-tight sm:text-4xl">
              Three kinds of steps.{" "}
              <span className="text-accent">That&apos;s it.</span>
            </h2>
            <p className="mt-3 text-base text-ink-500">
              Do something. Check something. Remember something. Describe each
              in plain language — the panda handles the rest.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200 md:grid-cols-3">
            {/* Actions */}
            <div className="bg-white p-6">
              <div className="select-none text-xs font-medium uppercase tracking-wider text-ink-500">
                Do
              </div>
              <h3 className="mt-2 text-xl tracking-tight">Actions</h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-700">
                <li>Open any page</li>
                <li>Click buttons, links, elements by description</li>
                <li>Type text, press Enter / Escape / Tab</li>
                <li>Fill a whole form in one step</li>
                <li>Select dropdowns, check radios &amp; checkboxes</li>
                <li>Switch iframe, popup, new tab</li>
              </ul>
            </div>

            {/* Checks */}
            <div className="bg-white p-6">
              <div className="select-none text-xs font-medium uppercase tracking-wider text-ink-500">
                Check
              </div>
              <h3 className="mt-2 text-xl tracking-tight">Assertions</h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-700">
                <li>Element is visible / hidden / disabled</li>
                <li>Text matches exactly or contains</li>
                <li>URL is what you expect</li>
                <li>Count of items (cart, results, rows)</li>
                <li>
                  Number compare:{" "}
                  <span className="font-mono text-xs">price &lt; 100</span>
                </li>
                <li>AI semantic check: &quot;invoice looks correct&quot;</li>
              </ul>
            </div>

            {/* Remember */}
            <div className="bg-white p-6">
              <div className="select-none text-xs font-medium uppercase tracking-wider text-ink-500">
                Remember
              </div>
              <h3 className="mt-2 text-xl tracking-tight">Capture</h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-700">
                <li>Grab text from any element by intent</li>
                <li>Parse numbers with currency &amp; locale</li>
                <li>AI extraction for tricky selectors</li>
                <li>Label it: &quot;price before coupon&quot;</li>
                <li>
                  Reference later: &quot;lower than price before coupon&quot;
                </li>
                <li>Before/after compares without code</li>
              </ul>
            </div>
          </div>

          {/* Secondary capabilities */}
          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white p-6">
              <div className="font-semibold">Smart waiting</div>
              <p className="mt-1.5 text-sm text-ink-500">
                No &quot;sleep 3 seconds&quot;. Waits until the element is
                actually ready.
              </p>
            </div>
            <div className="bg-white p-6">
              <div className="font-semibold">Self-healing locators</div>
              <p className="mt-1.5 text-sm text-ink-500">
                Elements stored as intent — not fragile XPath.
              </p>
            </div>
            <div className="bg-white p-6">
              <div className="font-semibold">Files &amp; downloads</div>
              <p className="mt-1.5 text-sm text-ink-500">
                Verify PDF invoices: &quot;has a Total field&quot;, right
                filename.
              </p>
            </div>
            <div className="bg-white p-6">
              <div className="font-semibold">Data-driven runs</div>
              <p className="mt-1.5 text-sm text-ink-500">
                One test × a table of inputs. Re-run only failed rows.
              </p>
            </div>
            <div className="bg-white p-6">
              <div className="font-semibold">Reusable components</div>
              <p className="mt-1.5 text-sm text-ink-500">
                &quot;Login as role X&quot; — write once, call from every test.
              </p>
            </div>
            <div className="bg-white p-6">
              <div className="font-semibold">CAPTCHA &amp; Cloudflare</div>
              <p className="mt-1.5 text-sm text-ink-500">
                reCAPTCHA, Turnstile, hCaptcha. WAF bypass built in.
              </p>
            </div>
            <div className="bg-white p-6">
              <div className="font-semibold">Secrets stay secret</div>
              <p className="mt-1.5 text-sm text-ink-500">
                Passwords encrypted and masked in video, screenshots, trace.
              </p>
            </div>
            <div className="bg-white p-6">
              <div className="font-semibold">Suites &amp; schedules</div>
              <p className="mt-1.5 text-sm text-ink-500">
                Smoke every commit, regression nightly, critical-path 24/7.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TEMPLATES ============ */}
      <section id="templates" className="border-b border-ink-200">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="select-none text-xs font-medium uppercase tracking-wider text-ink-500">
                Templates
              </div>
              <h2 className="mt-3 text-3xl tracking-tight sm:text-4xl">
                Steal a scenario{" "}
                <span className="text-accent">that already works.</span>
              </h2>
              <p className="mt-3 text-base text-ink-500">
                Pick a template, fill in Site URL and Test user, get a passing
                suite before coffee is cold. Every template is a real project —
                fork it, edit it, extend it.
              </p>
            </div>
            <a
              href="#"
              className="text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Browse all →
            </a>
          </div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200 md:grid-cols-2 lg:grid-cols-3">
            <article className="flex flex-col justify-between bg-white p-6 transition hover:bg-ink-50">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                  Auth
                </div>
                <h3 className="mt-2">Sign in with email and password</h3>
                <p className="mt-2 text-sm text-ink-500">
                  Open login, submit credentials, land on profile, verify the
                  name. Handles wrong-password edge case too.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-ink-500">
                <span>6 steps · Desktop + Mobile</span>
                <a
                  href="#"
                  className="font-medium text-accent underline-offset-4 hover:underline"
                >
                  Use →
                </a>
              </div>
            </article>
            <article className="flex flex-col justify-between bg-white p-6 transition hover:bg-ink-50">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                  Auth
                </div>
                <h3 className="mt-2">Password reset → sign in with new</h3>
                <p className="mt-2 text-sm text-ink-500">
                  Request reset link, verify the email, set new password, log in
                  with it. Uses inline email capture — no external mailbox
                  needed.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-ink-500">
                <span>9 steps · Desktop</span>
                <a
                  href="#"
                  className="font-medium text-accent underline-offset-4 hover:underline"
                >
                  Use →
                </a>
              </div>
            </article>
            <article className="flex flex-col justify-between bg-white p-6 transition hover:bg-ink-50">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                  Catalog
                </div>
                <h3 className="mt-2">Product added — shows up in cart</h3>
                <p className="mt-2 text-sm text-ink-500">
                  Open a product, add to cart, capture name and price, open the
                  cart, verify both match exactly.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-ink-500">
                <span>7 steps · Desktop + Mobile</span>
                <a
                  href="#"
                  className="font-medium text-accent underline-offset-4 hover:underline"
                >
                  Use →
                </a>
              </div>
            </article>
            <article className="flex flex-col justify-between bg-white p-6 transition hover:bg-ink-50">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                  Checkout
                </div>
                <h3 className="mt-2">Checkout with coupon — price drops</h3>
                <p className="mt-2 text-sm text-ink-500">
                  Add items, capture pre-coupon total, apply the code, verify
                  new total is lower by exactly the discount. Stripe test cards
                  included.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-ink-500">
                <span>12 steps · Destructive ✓</span>
                <a
                  href="#"
                  className="font-medium text-accent underline-offset-4 hover:underline"
                >
                  Use →
                </a>
              </div>
            </article>
            <article className="flex flex-col justify-between bg-white p-6 transition hover:bg-ink-50">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                  Profile
                </div>
                <h3 className="mt-2">Profile update — name and avatar</h3>
                <p className="mt-2 text-sm text-ink-500">
                  Edit profile, upload new avatar, save, reload, verify both
                  changes persisted after a fresh page load.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-ink-500">
                <span>5 steps · Desktop</span>
                <a
                  href="#"
                  className="font-medium text-accent underline-offset-4 hover:underline"
                >
                  Use →
                </a>
              </div>
            </article>
            <article className="flex flex-col justify-between bg-white p-6 transition hover:bg-ink-50">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                  Search
                </div>
                <h3 className="mt-2">Search &amp; filter yields results</h3>
                <p className="mt-2 text-sm text-ink-500">
                  Enter a query, apply a filter, check at least one result
                  appears, every card matches, and &quot;no results&quot; is
                  handled for a bad query.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-ink-500">
                <span>6 steps · Desktop + Mobile</span>
                <a
                  href="#"
                  className="font-medium text-accent underline-offset-4 hover:underline"
                >
                  Use →
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============ REPORTS ============ */}
      <section id="reports" className="border-b border-ink-200">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="grid items-start gap-14 lg:grid-cols-2">
            <div>
              <div className="select-none text-xs font-medium uppercase tracking-wider text-ink-500">
                Reports &amp; debugging
              </div>
              <h2 className="mt-3 text-3xl tracking-tight sm:text-4xl">
                When a test fails,{" "}
                <span className="text-accent">you see exactly why.</span>
              </h2>
              <p className="mt-3 max-w-xl text-base text-ink-500">
                Every run ships a video, a step-by-step trace with DOM
                snapshots, network and console — plus an AI hypothesis of what
                broke and one-click next actions.
              </p>
              <ul className="mt-8 space-y-6">
                <li>
                  <div className="font-semibold">
                    Video + trace on every run
                  </div>
                  <div className="mt-1 text-sm text-ink-500">
                    Scrub through the run. Jump to any step. See what the panda
                    saw.
                  </div>
                </li>
                <li>
                  <div className="font-semibold">AI root cause</div>
                  <div className="mt-1 text-sm text-ink-500">
                    &quot;Button text changed&quot;, &quot;API returned
                    503&quot;, &quot;looks flaky&quot; — with fix actions.
                  </div>
                </li>
                <li>
                  <div className="font-semibold">Captured values column</div>
                  <div className="mt-1 text-sm text-ink-500">
                    &quot;price before coupon = $120&quot; — inspect every
                    remembered value.
                  </div>
                </li>
                <li>
                  <div className="font-semibold">Run diff</div>
                  <div className="mt-1 text-sm text-ink-500">
                    Compare two runs side-by-side: step diff, visual diff,
                    timing diff.
                  </div>
                </li>
                <li>
                  <div className="font-semibold">Pin important runs</div>
                  <div className="mt-1 text-sm text-ink-500">
                    Keep a reference green run (or that weird failure) out of
                    retention forever.
                  </div>
                </li>
              </ul>
            </div>

            {/* Report mockup */}
            <div className="select-none rounded-xl border border-ink-200 bg-white p-5">
              <div className="flex items-center justify-between pb-4">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-ink-500">
                    Run #3,412
                  </div>
                  <div className="text-sm font-semibold">
                    Checkout with coupon — price drops
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-2.5 py-0.5 text-[11px] font-medium text-fail">
                  <span className="ping-dot h-1.5 w-1.5" />
                  Failed
                </span>
              </div>
              <div className="flex aspect-video items-center justify-center rounded-lg border border-ink-200 bg-ink-50">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-10 w-10 text-ink-400"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path d="M10 9v6l5-3-5-3Z" fill="currentColor" />
                </svg>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="mark-pass flex items-center justify-between py-0.5">
                  <span>
                    <span className="font-mono text-[10px] text-ink-500">
                      1–7
                    </span>{" "}
                    · Setup, add items, capture price
                  </span>
                  <span className="text-xs text-pass">Pass</span>
                </div>
                <div className="mark-pass flex items-center justify-between py-0.5">
                  <span>
                    <span className="font-mono text-[10px] text-ink-500">
                      8
                    </span>{" "}
                    · Apply coupon SUMMER20
                  </span>
                  <span className="text-xs text-pass">Pass</span>
                </div>
                <div className="mark-fail flex items-center justify-between py-0.5">
                  <span>
                    <span className="font-mono text-[10px] text-ink-500">
                      9
                    </span>{" "}
                    · ASSERT total &lt; price before coupon
                  </span>
                  <span className="text-xs text-fail">Fail</span>
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-ink-200 bg-ink-50 p-4">
                <div className="text-[11px] font-medium uppercase tracking-wider text-ink-500">
                  AI hypothesis
                </div>
                <p className="mt-1.5 text-sm">
                  Coupon API returned{" "}
                  <span className="font-mono text-xs">
                    {'{ applied: false, reason: "expired" }'}
                  </span>
                  . Total was not reduced — test data likely needs a fresh
                  coupon code.
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <button className="rounded-md border border-ink-200 bg-white px-2.5 py-1 transition hover:border-ink-900">
                    Update test
                  </button>
                  <button className="rounded-md border border-ink-200 bg-white px-2.5 py-1 transition hover:border-ink-900">
                    Create bug
                  </button>
                  <button className="rounded-md border border-ink-200 bg-white px-2.5 py-1 transition hover:border-ink-900">
                    Mark flaky
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VIEWPORTS ============ */}
      <section className="border-b border-ink-200">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <div>
              <div className="select-none text-xs font-medium uppercase tracking-wider text-ink-500">
                Any viewport
              </div>
              <h2 className="mt-3 text-3xl tracking-tight sm:text-4xl">
                Desktop. Tablet. Mobile.{" "}
                <span className="text-accent">Same test.</span>
              </h2>
              <p className="mt-3 text-base text-ink-500">
                Toggle viewports per test. The panda emulates the right
                resolution, user-agent, and touch events. You see a separate run
                per viewport in the report.
              </p>
            </div>
            <div className="flex items-end justify-center gap-8 select-none">
              <div className="text-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mx-auto h-10 w-10 text-ink-700"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="12"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M9 21h6M12 17v4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="mt-2 text-sm font-medium">Desktop</div>
                <div className="text-xs text-ink-500">1440×900</div>
              </div>
              <div className="text-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mx-auto h-9 w-9 text-ink-700"
                >
                  <rect
                    x="5"
                    y="3"
                    width="14"
                    height="18"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                <div className="mt-2 text-sm font-medium">Tablet</div>
                <div className="text-xs text-ink-500">820×1180</div>
              </div>
              <div className="text-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mx-auto h-8 w-8 text-ink-700"
                >
                  <rect
                    x="7"
                    y="2"
                    width="10"
                    height="20"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M10 18h4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="mt-2 text-sm font-medium">Mobile</div>
                <div className="text-xs text-ink-500">390×844</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SCOPE ============ */}
      <section id="scope" className="border-b border-ink-200">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <div className="select-none text-xs font-medium uppercase tracking-wider text-ink-500">
                Focused scope
              </div>
              <h2 className="mt-3 text-3xl tracking-tight sm:text-4xl">
                We do one thing.{" "}
                <span className="text-accent">Really well.</span>
              </h2>
              <p className="mt-3 max-w-xl text-base text-ink-500">
                PandaQA is a web UI testing tool. That&apos;s it. If you need
                performance benchmarks, security scans, or accessibility audits
                — use a tool built for those. We won&apos;t bolt them on to feel
                bigger.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <div className="mb-3 text-sm font-medium text-pass">We do</div>
                <ul className="space-y-2 text-sm text-ink-700">
                  <li>Web UI scenarios</li>
                  <li>Flow pass / fail</li>
                  <li>Element &amp; text assertions</li>
                  <li>Numeric &amp; before/after compares</li>
                  <li>Semantic AI checks</li>
                  <li>Desktop / tablet / mobile viewports</li>
                </ul>
              </div>
              <div>
                <div className="mb-3 text-sm font-medium text-ink-400">
                  We don&apos;t
                </div>
                <ul className="space-y-2 text-sm text-ink-500 line-through decoration-ink-300">
                  <li>Native mobile apps</li>
                  <li>Load / performance testing</li>
                  <li>Security scans</li>
                  <li>Accessibility audits</li>
                  <li>Core Web Vitals, SEO</li>
                  <li>API testing as standalone</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section id="cta" className="border-b border-ink-200">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="text-3xl tracking-tight sm:text-4xl lg:text-5xl">
            Test your site today.{" "}
            <span className="text-accent">In plain English.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-ink-500">
            Spin up a project, pick a template or describe a scenario to the
            panda, and watch it run in a real browser. Free while in preview.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={APP_URL} className="btn btn-primary">
              Start free
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                <path
                  d="M5 12h14M13 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#templates" className="btn btn-ghost">
              Browse templates
            </a>
          </div>
          <div className="mt-6 flex select-none items-center justify-center gap-6 text-xs text-ink-500">
            <span>Free while in preview</span>
            <span>·</span>
            <span>No credit card</span>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer>
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 text-sm text-ink-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="" width={20} height={20} loading="lazy" />
            <span className="font-medium text-ink-900">PandaQA</span>
            <span className="select-none">© 2026</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#how" className="transition hover:text-ink-900">
              How it works
            </a>
            <a href="#features" className="transition hover:text-ink-900">
              Capabilities
            </a>
            <a href="#templates" className="transition hover:text-ink-900">
              Templates
            </a>
            <a href="#reports" className="transition hover:text-ink-900">
              Reports
            </a>
            <a href="#" className="transition hover:text-ink-900">
              Docs
            </a>
            <a href="#" className="transition hover:text-ink-900">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
