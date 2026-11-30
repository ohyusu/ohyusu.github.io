---
title: "Execution and simulation are different capabilities"
description: "A small but important boundary in workflow tooling."
publishedAt: 2026-11-30
tags: ["Workbench", "Execution"]
---

A workflow designer should allow authoring a valid process even when its current environment cannot execute every node.

Browser simulation can teach execution paths and variable changes. Actual Java execution and durable recovery require their own runtime contracts. A successful simulation should never be presented as evidence that the full process can run in production.
