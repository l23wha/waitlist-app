# Headline Test: Feature vs Benefit

A waitlist landing page for a (fictional) AI study planner, built to run one
real A/B test with **Flagsmith Experimentation**.

**Live demo:** https://waitlist-app-orcin.vercel.app/
**Track:** 01 - Test Something Real

## Hypothesis

Changing the headline from a feature-focused one to a benefit-focused one will
increase waitlist sign-up rate by at least 20% within 2 days.

| Variant | Headline |
|---|---|
| Control | AI-powered study planner with smart reminders |
| benefit_headline | Stop cramming. Ace your exams with half the stress |

## How Flagsmith is used

- **Flag:** `hero_headline`, a multivariate flag holding both headlines.
  The app reads the headline from the flag, so changing or rolling out a
  version needs no code change.
- **Experiment:** 100% of visitors enter the test, split 50/50 between Control
  and benefit_headline. Each visitor has a stable ID, so they always see the
  same version.
- **Exposures:** recorded with the `useExperiment` hook when the headline renders.
- **Metric:** `waitlist_signup` (occurrence, higher is better), sent with
  `flagsmith.trackEvent` when someone joins the waitlist.
- **Analysis:** Flagsmith's Bayesian engine reports exposures, sign-up rate and
  win probability per variant.

## Traffic (read this before the results)

| Source | Visitors | Notes |
|---|---|---|
| Real visitors | [X] | Shared in college groups, LinkedIn, WhatsApp |
| Simulated visitors | [Y] | Pipeline test only (see below) |
| My own test visits | [Z] | Excluded from the real result |

`simulate.mjs` opens the deployed site in a headless browser (Playwright) with
fake visitor IDs starting with `sim_`. Both variants get the **same** sign-up
probability, so the script cannot favour either headline. It exists to check
that exposures and conversions flow correctly at a larger volume, not to
decide a winner.

 ## Results

*Snapshot taken on [date, time] from the Flagsmith experiment page.*

**Real visitors only** (my own test visits and simulated visitors excluded):

| Variant | Exposures | Sign-ups | Sign-up rate |
|---|---|---|---|
| Control (feature headline) | [ ] | [ ] | [ ]% |
| benefit_headline | [ ] | [ ] | [ ]% |

- Flagsmith win probability: [value, or "not shown yet, the sample is too small"]
- Observed difference: [Control / benefit_headline] had the higher sign-up rate
  by [ ] percentage points.

**What this does and does not show:** with only [N] real visitors per variant,
one person signing up or not moves the rate by about [ ] points. This is an
early trend, not a proven winner. [Choose one:]
- The result goes against my hypothesis: the benefit headline did not beat the feature headline in this sample.
- The result matches my hypothesis, but the sample is too small to be confident.
- The two headlines performed about the same.

**Simulated traffic (pipeline check only):** [Y] simulated visitors were sent
with the same sign-up probability for both variants. Any difference in that
traffic is random and was not used to pick a winner.

## What I learned

1. **Setting up the experiment is quick; getting enough traffic is the hard
   part.** The flag, metric and experiment took a few hours, but a few days
   only brought [N] real visitors.
2. **Sample size decides what you can claim.** [One sentence from your own
   data: e.g. an early gap of X points shrank / grew as more visitors arrived.]
3. **Stable visitor IDs matter.** Exposures and conversions are joined per
   visitor, so a visitor must be identified before the flag is read. My own
   test visits also had to be kept out of the real result.
4. **Flags make rollout safe.** The winner can be rolled out to everyone from
   the dashboard using the same flag, with no redeploy.
5. **With more time I would** run the test longer, get a larger audience, and
   test a second change (for example a shorter sign-up form).

[2 to 3 honest points. Example: what surprised you, what the sample size
allows you to claim, and what you would do with more traffic.]

## Reuse this as a starter

1. Create a multivariate flag in Flagsmith and add your variants.
2. Create a metric whose event name matches your `trackEvent` call.
3. Create an experiment on the flag with that metric as primary.
4. Copy the identity and `useExperiment` setup from `src/main.tsx` and
   `src/App.tsx`.

## Run locally

```bash
npm install
npm run dev
```

Set your own Flagsmith client-side environment key in `src/main.tsx`.
The client-side key is designed to be public. No server-side keys are
used or committed.

## Stack

React, Vite, TypeScript, Flagsmith JS/React SDK, Playwright (simulation only).
