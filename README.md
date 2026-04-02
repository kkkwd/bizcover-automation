# BizCover Automation Engine

## Overview

This project automates a real-world insurance quote workflow on BizCover Australia.

Target platform: https://www.bizcover.com.au

The core goal is commercialization-ready execution: convert repetitive manual quote operations into a scalable automation pipeline that can be measured, optimized, and connected to revenue loops.

## Business-Oriented Positioning

This is not a demo script. It is an execution foundation for:

- Lead-to-quote throughput automation
- Cost reduction in manual quote operations
- Structured quote capture for comparison and conversion analytics
- Fast iteration toward agent-driven execution and closed-loop optimization

In practical terms, the system is designed to evolve from task automation into an operating asset: higher quote volume, lower marginal execution cost, and better decision speed.

## Product Mindset

The engineering direction emphasizes outcomes over complexity:

1. Ship runnable flow first, then abstract for scale.
2. Keep step boundaries explicit for observability and recovery.
3. Use data mappings to absorb business variance.
4. Build long-term compounding value through reusable automation infrastructure.

## Tech Stack

- Node.js
- Playwright
- xlsx
- CommonJS modules

## Repository Structure

- main.js: Orchestrator that launches the browser, iterates clients, and runs workflow steps.
- scripts/read_clients.js: Loads Excel data and builds normalized client fields.
- scripts/fill_occupation.js: Opens occupation selection and proceeds to the next page.
- scripts/fill_details.js: Fills customer details and selects products.
- scripts/fill_business.js: Fills business details and insurer classifications.
- scripts/extract_quotes.js: Quote extraction module (currently empty / pending implementation).
- scripts/utils.js: Shared helpers for selection, normalization, and field operations.
- mappings/productFields.js: Product-level field mapping configuration.
- data/: Input files (Excel client datasets).
- output/: Output artifacts.

## Current Workflow Status

Current implemented sequence:

1. Read clients from data/client.xlsx.
2. Normalize Excel keys into client.normalized camelCase fields.
3. Open BizCover occupation page and submit occupation.
4. Fill contact and business summary fields on details page.
5. Fill business address and insurer classification section.

Current limitations in the live flow:

- Quote extraction is not yet wired into main.js.
- The business step currently includes a debug wait and does not click Next.

## Data Contract

Input fields from Excel are normalized into client.normalized.

Examples:

- First name -> firstName
- Annual Revenue -> annualRevenue

All mapping logic in mappings/productFields.js depends on stable normalized keys. When adding fields, keep naming consistent with the normalization rule.

## Getting Started

Install dependencies:

```bash
npm install
```

Prepare input data:

1. Put your source file at data/client.xlsx.
2. Ensure the first worksheet contains the client rows.

Run automation:

```bash
node main.js
```

## Operational KPIs (Recommended)

To commercialize this workflow, track these metrics:

- Success rate per client run
- Average time per quote attempt
- Retry rate by workflow step
- Valid quote output rate
- Cost per successful quote

These metrics provide the baseline for profitability and scaling decisions.

## Risks And Constraints

- Multiple waitForTimeout calls can cause flaky runs under variable latency.
- Browser defaults to headless: false, which is local-debug friendly but not production-ready.
- File and directory existence checks are minimal.
- XPath-dependent selectors may break when page structure changes.

## Compliance And Usage Boundaries

- Use this project only in authorized environments.
- Respect target website terms, rate limits, and legal constraints.
- Keep manual review and exception handling in the production process.

## Commercialization Roadmap

1. Implement scripts/extract_quotes.js and persist structured quote results.
2. Replace fixed waits with condition-based waits and robust retry policies.
3. Add execution logs, step-level tracing, and failure taxonomy.
4. Introduce workflow state management for resumable runs.
5. Connect outputs to a decision layer (ranking, routing, conversion analysis).
6. Build a feedback loop that continuously improves quote quality and execution ROI.
