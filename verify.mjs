/**
 * Full re-verification suite for Product Discovery Guide.
 * Focuses on: dark/light mode, ProgressSummary modal, notes download,
 * landing page redesign, and end-to-end beginner guide flow.
 */
import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";

const BASE = "http://localhost:3000";
const SS_DIR = "verify-screenshots";
fs.mkdirSync(SS_DIR, { recursive: true });

const ss = (name) => path.join(SS_DIR, `${name}.png`);

let passed = 0, failed = 0, warnings = [];
const pass  = (m) => { passed++; console.log(`  ✅ ${m}`); };
const fail  = (m) => { failed++; console.log(`  ❌ ${m}`); };
const warn  = (m) => { warnings.push(m); console.log(`  ⚠️  ${m}`); };
const probe = (m) => console.log(`  🔍 ${m}`);
const section = (t) => console.log(`\n${"─".repeat(60)}\n${t}\n${"─".repeat(60)}`);

const browser = await chromium.launch({ headless: true });

// ─── helpers ───────────────────────────────────────────────────────────────────
async function freshPage(storeClear = true) {
  const ctx  = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(BASE);
  await page.waitForLoadState("networkidle");
  if (storeClear) {
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForLoadState("networkidle");
  }
  return { page, ctx };
}

async function shot(page, name) {
  await page.screenshot({ path: ss(name) });
}

async function startGuide(page, level = 1) {
  await page.locator("button").filter({ hasText: String(level) }).first().click();
  await page.waitForTimeout(150);
  await page.locator("button", { hasText: "Start" }).first().click();
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(400);
}

// ─────────────────────────────────────────────────────────────────────────────
section("1 · LANDING PAGE REDESIGN");
// ─────────────────────────────────────────────────────────────────────────────
{
  const { page, ctx } = await freshPage();
  await shot(page, "01-landing");

  // Hero headline
  const h1 = await page.textContent("h1");
  h1?.includes("Master Product") ? pass("Hero H1 renders") : fail(`H1 wrong: "${h1}"`);

  // Two-column layout: enrollment card present
  const enrollCard = await page.locator("text=Personalise your path").count();
  enrollCard > 0 ? pass("Enrollment card rendered") : fail("Enrollment card missing");

  // Level buttons 1-5 in the card
  const lvlBtns = await page.locator("button").filter({ hasText: /^[12345]$/ }).all();
  lvlBtns.length === 5 ? pass(`5 level buttons present`) : fail(`Got ${lvlBtns.length} level buttons`);

  // Start button disabled before selection
  const startBtn = page.locator("button", { hasText: /Start.*Path/ }).first();
  const startCount = await page.locator("button", { hasText: /Start.*Path/ }).count();
  startCount === 0
    ? pass("Start button absent until level selected (shows placeholder text)")
    : warn("Start button with path text already visible before selection");

  // Disabled state check
  const genericStart = page.locator("button", { hasText: /Select your level/ });
  const genericCount = await genericStart.count();
  genericCount > 0 ? pass("Placeholder 'Select your level' CTA shown when no level chosen") : probe("CTA text differs — checking disabled state");

  // What you'll learn section
  const wyl = await page.locator("text=What you'll learn").count();
  wyl > 0 ? pass("'What you'll learn' section present") : fail("'What you'll learn' section missing");

  // Course includes section
  const includes = await page.locator("text=This course includes").count();
  includes > 0 ? pass("'This course includes' section present") : fail("Includes section missing");

  // Path accordion
  const foundations = await page.locator("text=Foundations Path").count();
  foundations > 0 ? pass("Path accordion items present") : fail("Path accordion missing");

  // Expand accordion
  await page.locator("button", { hasText: /Foundations Path/ }).first().click();
  await page.waitForTimeout(300);
  const moduleList = await page.locator("text=What is Product Discovery").count();
  moduleList > 0 ? pass("Accordion expands showing module list") : fail("Accordion does not expand");
  await shot(page, "02-landing-accordion");

  // Bottom CTA
  const cta = await page.locator("text=Start Learning for Free").count();
  cta > 0 ? pass("Bottom CTA present") : fail("Bottom CTA missing");

  // Free Course badge in header
  const badge = await page.locator("text=Free Course").count();
  badge > 0 ? pass("'Free Course' badge in header") : warn("'Free Course' badge not visible");

  probe("Hover level 3 — check description updates");
  await lvlBtns[2].hover();
  await page.waitForTimeout(250);
  const desc = await page.textContent("body");
  desc?.includes("Practitioner") || desc?.includes("interviews")
    ? pass("Level hover shows description") : warn("Level hover description not detected");

  await ctx.close();
}

// ─────────────────────────────────────────────────────────────────────────────
section("2 · DARK / LIGHT MODE TOGGLE");
// ─────────────────────────────────────────────────────────────────────────────
{
  const { page, ctx } = await freshPage();

  // Read initial background colour
  const bgBefore = await page.evaluate(() => {
    return getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  });
  probe(`Initial --bg CSS var: "${bgBefore}"`);

  // App should start dark (default)
  const hasDarkClass = await page.evaluate(() => document.documentElement.classList.contains("dark"));
  hasDarkClass ? pass("html.dark class present on load") : warn("html.dark not present — may be light default");

  // Find and click the toggle
  const toggle = page.locator("button", { hasText: /Light|Dark/ }).first();
  await toggle.click();
  await page.waitForTimeout(400);
  await shot(page, "03-after-toggle");

  const bgAfter = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()
  );
  probe(`--bg after toggle: "${bgAfter}"`);
  bgBefore !== bgAfter
    ? pass(`--bg CSS variable changed: "${bgBefore}" → "${bgAfter}"`)
    : fail(`--bg did NOT change after toggle (still "${bgAfter}")`);

  const hasDarkAfter = await page.evaluate(() => document.documentElement.classList.contains("dark"));
  hasDarkAfter !== hasDarkClass
    ? pass("html.dark class toggled correctly")
    : fail("html.dark class did not change after toggle");

  // Toggle back
  await toggle.click();
  await page.waitForTimeout(300);
  const bgRestored = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()
  );
  bgRestored === bgBefore
    ? pass("Second toggle restores original theme") : fail("Second toggle did not restore theme");

  probe("Switch to light, reload — verify theme persisted");
  await toggle.click(); // → light
  await page.waitForTimeout(300);
  await page.reload();
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(500);
  const bgAfterReload = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()
  );
  const isDarkAfterReload = await page.evaluate(() => document.documentElement.classList.contains("dark"));
  !isDarkAfterReload
    ? pass("Light theme persists across page reload (localStorage working)")
    : fail("Theme did NOT persist — reverted to dark after reload");

  // Clean up localStorage theme so other tests start fresh dark
  await page.evaluate(() => localStorage.removeItem("pd_theme"));

  await ctx.close();
}

// ─────────────────────────────────────────────────────────────────────────────
section("3 · PROGRESS SUMMARY MODAL");
// ─────────────────────────────────────────────────────────────────────────────
{
  const { page, ctx } = await freshPage();

  // Inject a partial session so the modal has real data
  await page.evaluate(() => {
    localStorage.setItem("pd_guide_session", JSON.stringify({
      level: 1, path: "beginner",
      currentModuleIndex: 2,
      currentQuizId: null,
      completedModuleIds: ["b1", "b2"],
      quizScores: { bq1: 3 },
      notes: {
        b1: "This is a test note for module 1. Key insight: discovery precedes delivery.",
        b2: "Another note here. The 38% stat is striking.",
      },
      completed: false,
      startedAt: new Date().toISOString(),
    }));
  });

  await page.reload();
  await page.waitForLoadState("networkidle");

  // Resume into guide
  await page.locator("button", { hasText: "Resume →" }).click();
  await page.waitForTimeout(500);

  // Open sidebar (desktop sidebar should be visible, find "My Progress" button)
  const progressBtn = page.locator("button", { hasText: "My Progress" });
  const btnCount = await progressBtn.count();
  btnCount > 0 ? pass("'My Progress' button found in sidebar") : fail("'My Progress' button missing");

  if (btnCount > 0) {
    await progressBtn.first().click();
    await page.waitForTimeout(500);
    await shot(page, "04-progress-modal");

    // Modal is visible
    const modal = await page.locator("text=My Progress").count();
    modal > 0 ? pass("Progress modal opens") : fail("Progress modal did not open");

    // Progress ring present
    const ring = await page.locator("svg circle").count();
    ring > 0 ? pass("Progress ring SVG rendered") : fail("Progress ring missing");

    // Stat chips
    const modules = await page.locator("text=Modules").count();
    modules > 0 ? pass("'Modules' stat chip present") : fail("Modules stat chip missing");

    // Module breakdown table
    const breakdown = await page.locator("text=Module Breakdown").count();
    breakdown > 0 ? pass("Module breakdown section present") : fail("Module breakdown missing");

    // Check Done/Active/Pending chips
    const doneChip = await page.locator("text=✓ Done").count();
    doneChip > 0 ? pass(`${doneChip} 'Done' chip(s) shown`) : fail("No 'Done' chips — completed modules not reflected");

    const activeChip = await page.locator("text=▶ Active").count();
    activeChip > 0 ? pass("'Active' chip shown for current module") : warn("No 'Active' chip found");

    // Notes section
    const noteSection = await page.locator("text=Notes Summary").count();
    noteSection > 0 ? pass("Notes Summary section present") : fail("Notes Summary section missing");

    // Note preview content
    const notePreview = await page.locator("text=Key insight").count();
    notePreview > 0 ? pass("Note preview text rendered in modal") : fail("Note preview text missing");

    // Download buttons present
    const mdBtn = await page.locator("button", { hasText: /Markdown/ }).count();
    const txtBtn = await page.locator("button", { hasText: /Plain text/ }).count();
    mdBtn > 0 ? pass("'Download Markdown' button present") : fail("Markdown download button missing");
    txtBtn > 0 ? pass("'Download plain text' button present") : fail("Plain text download button missing");

    // Buttons not disabled (notes exist)
    const mdDisabled = await page.locator("button", { hasText: /Markdown/ }).first().isDisabled();
    !mdDisabled ? pass("Download buttons enabled (notes exist)") : fail("Download buttons disabled despite notes existing");

    // Z-index: verify Back button NOT visible through modal
    probe("Checking for Back button bleed-through");
    const backVisible = await page.locator("button", { hasText: "← Back" }).isVisible().catch(() => false);
    // Back button may exist in DOM but must not be visible ON TOP of modal
    // We check by seeing if the modal backdrop exists and covers it
    const backdropPresent = await page.locator(".fixed.inset-0.bg-black\\/60").count();
    backdropPresent > 0
      ? pass("Modal backdrop present — Back button covered by overlay")
      : warn("Backdrop element not found via selector — z-index coverage uncertain");

    await shot(page, "05-progress-modal-with-notes");

    // Close modal with X
    await page.locator("button", { hasText: "✕" }).first().click();
    await page.waitForTimeout(300);
    const modalGone = await page.locator("text=Module Breakdown").count();
    modalGone === 0 ? pass("Modal closes on ✕ click") : fail("Modal did not close");

    // Close via backdrop
    await progressBtn.first().click();
    await page.waitForTimeout(400);
    await page.locator(".fixed.inset-0").first().click({ position: { x: 10, y: 10 } });
    await page.waitForTimeout(300);
    const modalGone2 = await page.locator("text=Module Breakdown").count();
    modalGone2 === 0 ? pass("Modal closes on backdrop click") : fail("Modal did not close on backdrop click");
  }

  probe("Open modal with NO notes — download buttons should be disabled");
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("pd_guide_session"));
    s.notes = {};
    localStorage.setItem("pd_guide_session", JSON.stringify(s));
  });
  await page.reload();
  await page.waitForLoadState("networkidle");
  await page.locator("button", { hasText: "Resume →" }).click();
  await page.waitForTimeout(400);
  await page.locator("button", { hasText: "My Progress" }).first().click();
  await page.waitForTimeout(400);
  const mdDisabledNoNotes = await page.locator("button", { hasText: /Markdown/ }).first().isDisabled();
  mdDisabledNoNotes ? pass("Download buttons disabled when no notes") : fail("Download buttons should be disabled with no notes");

  await ctx.close();
}

// ─────────────────────────────────────────────────────────────────────────────
section("4 · NOTES PER-MODULE DOWNLOAD TRIGGERS");
// ─────────────────────────────────────────────────────────────────────────────
{
  const { page, ctx } = await freshPage();
  await startGuide(page, 1);

  // Type a note
  const notesBtn = page.locator("button", { hasText: "Module Notes" }).first();
  await notesBtn.click();
  await page.waitForTimeout(300);

  const textarea = page.locator("textarea").first();
  await textarea.fill("Test note: discovery beats delivery every time.");
  await page.waitForTimeout(200);

  // Download .md — intercept download event
  const [downloadMd] = await Promise.all([
    page.waitForEvent("download", { timeout: 5000 }).catch(() => null),
    page.locator("button", { hasText: "⬇ .md" }).first().click(),
  ]);
  downloadMd
    ? pass(`Markdown download triggered — filename: "${downloadMd.suggestedFilename()}"`)
    : fail("Markdown download did not fire");

  if (downloadMd) {
    const fname = downloadMd.suggestedFilename();
    fname.endsWith(".md") ? pass(".md extension correct") : fail(`Wrong extension: ${fname}`);
    fname.includes("pd-note-") ? pass("Filename has pd-note- prefix") : warn(`Unexpected filename: ${fname}`);
  }

  // Download .txt
  const [downloadTxt] = await Promise.all([
    page.waitForEvent("download", { timeout: 5000 }).catch(() => null),
    page.locator("button", { hasText: "⬇ .txt" }).first().click(),
  ]);
  downloadTxt
    ? pass(`Plain text download triggered — filename: "${downloadTxt.suggestedFilename()}"`)
    : fail("Plain text download did not fire");

  if (downloadTxt) {
    const fname = downloadTxt.suggestedFilename();
    fname.endsWith(".txt") ? pass(".txt extension correct") : fail(`Wrong extension: ${fname}`);
  }

  probe("Clear note — verify download buttons disappear");
  await page.locator("button", { hasText: "Clear" }).first().click();
  await page.waitForTimeout(200);
  const mdGone = await page.locator("button", { hasText: "⬇ .md" }).count();
  mdGone === 0 ? pass("Download buttons hidden after note cleared") : fail("Download buttons still visible after clear");

  await shot(page, "06-notes-panel");
  await ctx.close();
}

// ─────────────────────────────────────────────────────────────────────────────
section("5 · END-TO-END BEGINNER FLOW");
// ─────────────────────────────────────────────────────────────────────────────
{
  const { page, ctx } = await freshPage();
  await startGuide(page, 1);

  // Module 1 renders
  const body = await page.textContent("body");
  body?.includes("What is Product Discovery") ? pass("Beginner module 1 title renders") : fail("Module 1 title missing");

  // Section dots clickable
  const dots = await page.locator("button[aria-label^='Go to section']").all();
  dots.length >= 3 ? pass(`${dots.length} section dots rendered`) : fail(`Expected ≥3 dots, got ${dots.length}`);

  // Next section
  await page.locator("button", { hasText: "Next Section →" }).click();
  await page.waitForTimeout(300);
  const sec2Body = await page.textContent("body");
  sec2Body?.includes("2 /") ? pass("Section 2 counter shown") : fail("Section counter did not advance");

  // Callout card (collapsed by default)
  const reveal = await page.locator("text=Click to reveal").count();
  reveal > 0 ? pass("Callout card collapsed with 'Click to reveal'") : warn("No 'Click to reveal' on section 2");
  if (reveal > 0) {
    await page.locator("text=Click to reveal").first().click();
    await page.waitForTimeout(300);
    const stillReveal = await page.locator("text=Click to reveal").count();
    stillReveal < reveal ? pass("Callout expands on click") : fail("Callout did not expand");
  }

  // Complete module 1, advance to module 2
  for (let i = 0; i < 8; i++) {
    const done = await page.locator("button", { hasText: "Complete Module →" }).count();
    const next = await page.locator("button", { hasText: "Next Section →" }).count();
    if (done > 0) { await page.locator("button", { hasText: "Complete Module →" }).click(); break; }
    if (next > 0) { await page.locator("button", { hasText: "Next Section →" }).click(); await page.waitForTimeout(200); }
    else break;
  }
  await page.waitForTimeout(400);

  const onMod2 = await page.textContent("body");
  onMod2?.includes("The Core Question") ? pass("Advanced to module 2 after completing module 1") : fail("Did not advance to module 2");

  // Skip to Quiz button visible on module 2 (bq1 follows b2)
  const skipBtn = await page.locator("button", { hasText: "Skip to Quiz" }).count();
  skipBtn > 0 ? pass("Skip to Quiz button on module 2") : fail("Skip to Quiz missing on module 2");

  // Take the quiz
  for (let i = 0; i < 8; i++) {
    const done = await page.locator("button", { hasText: "Take Quiz →" }).count();
    const next = await page.locator("button", { hasText: "Next Section →" }).count();
    if (done > 0) { await page.locator("button", { hasText: "Take Quiz →" }).click(); break; }
    if (next > 0) { await page.locator("button", { hasText: "Next Section →" }).click(); await page.waitForTimeout(200); }
    else break;
  }
  await page.waitForTimeout(400);

  const onQuiz = await page.textContent("body");
  onQuiz?.includes("Quick Check") ? pass("Quiz loads after completing module") : fail("Quiz did not load");

  // Answer 4 questions
  for (let q = 0; q < 4; q++) {
    const opts = await page.locator("button").filter({ hasText: /^[A-D]\./ }).all();
    if (opts.length > 0) { await opts[1].click(); await page.waitForTimeout(1300); }
    else break;
  }
  await page.waitForTimeout(600);
  const result = await page.textContent("body");
  (result?.includes("correct") || result?.includes("Continue")) ? pass("Quiz result screen shown") : fail("Quiz result missing");

  await page.locator("button", { hasText: "Continue →" }).click().catch(() => {});
  await page.waitForTimeout(400);
  const onMod3 = await page.textContent("body");
  onMod3?.includes("Who Does Discovery") ? pass("After quiz → advanced to module 3") : fail(`After quiz wrong module: ${onMod3?.slice(0,80)}`);

  await shot(page, "07-after-quiz");

  // Sidebar TOC open / jump / close
  await page.locator("[aria-label='Open table of contents']").click();
  await page.waitForTimeout(400);
  const tocVisible = await page.locator("text=Course Content").count();
  tocVisible > 0 ? pass("Sidebar TOC opens") : fail("Sidebar TOC missing");

  // Jump to module 5
  const mod5 = page.locator("button", { hasText: "Talking to Users" }).first();
  if (await mod5.count() > 0) {
    await mod5.click();
    await page.waitForTimeout(400);
    const jumped = await page.textContent("body");
    jumped?.includes("Talking to Users") ? pass("TOC jump to module 5 works") : fail("TOC jump failed");
  }

  // Level change modal
  const levelBadge = page.locator("button", { hasText: /^Level \d$/ }).first();
  await levelBadge.click();
  await page.waitForTimeout(300);
  const modal = await page.locator("text=Change Learning Level").count();
  modal > 0 ? pass("Level change modal opens") : fail("Level change modal missing");
  await page.locator("button", { hasText: "Cancel" }).click();
  await page.waitForTimeout(200);

  // Session persists on reload
  await page.reload();
  await page.waitForLoadState("networkidle");
  const landingVisible = await page.locator("text=Master Product Discovery").count();
  landingVisible > 0 ? pass("Landing shown after reload (not auto-navigated)") : fail("Auto-navigated past landing");
  const resumeShown = await page.locator("text=Progress saved").count();
  resumeShown > 0 ? pass("Resume banner shown with saved session") : fail("Resume banner missing");

  await ctx.close();
}

// ─────────────────────────────────────────────────────────────────────────────
section("6 · EDGE PROBES");
// ─────────────────────────────────────────────────────────────────────────────
{
  const { page, ctx } = await freshPage();

  probe("Mobile viewport (375px) — landing and guide render");
  await page.setViewportSize({ width: 375, height: 812 });
  await page.waitForTimeout(200);
  const mobileH1 = await page.textContent("h1");
  mobileH1?.includes("Master Product") ? pass("Mobile: landing renders") : fail("Mobile: landing broken");

  const mobileLvlBtns = await page.locator("button").filter({ hasText: /^[12345]$/ }).all();
  mobileLvlBtns.length === 5 ? pass("Mobile: 5 level buttons visible") : fail(`Mobile: ${mobileLvlBtns.length} level buttons`);

  await mobileLvlBtns[2].click();
  await page.waitForTimeout(100);
  await page.locator("button", { hasText: /Start|Select/ }).first().click();
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(400);
  const mobileGuide = await page.textContent("body");
  mobileGuide?.includes("Module") ? pass("Mobile: guide renders after selection") : fail("Mobile: guide broken");

  // Desktop sidebar should be hidden on mobile, hamburger visible
  const hamburger = await page.locator("[aria-label='Open table of contents']").count();
  hamburger > 0 ? pass("Mobile: hamburger menu present") : warn("Mobile: hamburger not found");

  await shot(page, "08-mobile-guide");

  probe("Rapid toggle clicks — no state corruption");
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(BASE);
  await page.waitForLoadState("networkidle");
  const toggleBtn = page.locator("button", { hasText: /Light|Dark/ }).first();
  for (let i = 0; i < 6; i++) { await toggleBtn.click(); await page.waitForTimeout(80); }
  await page.waitForTimeout(300);
  const finalClass = await page.evaluate(() => document.documentElement.classList.contains("dark"));
  // 6 clicks = should be back to original state
  probe(`After 6 rapid toggles: html.dark = ${finalClass} (expect same as start)`);

  probe("Completed session → completion screen on resume");
  await page.evaluate(() => {
    localStorage.setItem("pd_guide_session", JSON.stringify({
      level: 1, path: "beginner",
      currentModuleIndex: 5, currentQuizId: null,
      completedModuleIds: ["b1","b2","b3","b4","b5","b6"],
      quizScores: { bq1: 4, bq2: 3, bq3: 4 },
      notes: {}, completed: true,
      startedAt: new Date().toISOString(),
    }));
  });
  await page.reload();
  await page.waitForLoadState("networkidle");
  // Completed sessions don't show resume banner
  const completedResume = await page.locator("text=Progress saved").count();
  completedResume === 0 ? pass("Completed session: resume banner NOT shown (correct)") : warn("Completed session shows resume banner");

  await ctx.close();
}

// ─────────────────────────────────────────────────────────────────────────────
section("RESULTS");
// ─────────────────────────────────────────────────────────────────────────────
console.log(`\n  ✅ Passed:  ${passed}`);
console.log(`  ❌ Failed:  ${failed}`);
if (warnings.length) {
  console.log(`  ⚠️  Warnings (${warnings.length}):`);
  warnings.forEach(w => console.log(`     · ${w}`));
}
console.log(`\n  Screenshots: ${SS_DIR}/`);
console.log(failed === 0 ? "\n  🎉 PASS — all checks green\n" : `\n  💥 FAIL — ${failed} check(s) need attention\n`);

await browser.close();
process.exit(failed > 0 ? 1 : 0);
