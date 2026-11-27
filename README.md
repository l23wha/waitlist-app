# Headline Test: Feature vs Benefit

A waitlist landing page for a (fictional) AI study planner, built to run one
real A/B test with **Flagsmith Experimentation**.

**Live demo:** https://vercel.com/l23whas-projects/waitlist-app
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

[Fill in after the final data: exposures and sign-up rate per variant for REAL
visitors only, the win probability if Flagsmith shows one, and a plain
statement of how much the sample can support.]

## What I learned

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
