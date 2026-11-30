---
title: "What makes infrastructure embeddable?"
description: "Execution semantics, ownership, and optional infrastructure in CompileFlow."
publishedAt: 2026-11-30
tags: ["Architecture", "CompileFlow", "Execution"]
---

A process engine is often introduced by its workflow diagram. For an application developer, the more important question is where that engine lives, what it owns, and which dependencies it requires.

An embeddable engine should not require a control plane merely to execute a process. The application already owns its dependency injection, resources, business services, and lifecycle. An engine should add execution semantics without taking over those responsibilities.

## Start with the smallest useful contract

CompileFlow's direct execution path accepts a process definition, an input, and an execution configuration. The definition can come from the application classpath or another supported source. An application can create and reuse an engine, execute definitions, and receive results without a database or a separate service.

That does not mean every workflow should be stateless. It means persistence is a deliberate choice rather than an implicit prerequisite.

The same distinction matters in the public API. Process execution, version publication, and durable run management have different lifetimes and different ownership. Combining them into a single mandatory runtime may make a simple example look uniform while making real deployments harder to reason about.

## Add persistence when the process needs it

A process that waits for an external result across application restarts is different from an ordinary function call. It needs a committed continuation, a stable identity, a way to accept a result, and a recovery policy. Persisting a list of completed node IDs is not a complete answer: the engine must also define what happens when an external operation completes but recording its result fails.

The important boundary is the committed execution state, not merely the presence of a database. A durable execution API should make waiting and resuming explicit, and distinguish a known outcome from an uncertain one.

## Separate deployment from execution

A version is an immutable definition. An alias is a mutable routing decision. These are useful when an application needs to release processes independently of application deployments, but they should not be required to execute a definition supplied directly by the application.

This allows a team to start with a local flow, introduce managed versions later, and choose durable execution for long-lived work without adopting an entire platform up front.

## Keep the tooling honest

A browser designer can be useful without a backend: users can edit a model, save a local draft, inspect the protocol, and simulate supported paths. That is not the same as executing Java or recovering a durable run. A tool should state its execution boundary clearly rather than returning simulated server records as if they were real.

The goal is not to make every capability available everywhere. It is to keep the meaning of each capability consistent wherever it is offered.

## Further reading

The public [CompileFlow repository](https://github.com/alibaba/compileflow) contains the engine, deployment and durable execution modules, source examples, and architecture documentation. The [quick start](https://github.com/alibaba/compileflow/blob/master/docs/en/quick-start.md) is the starting point for testing the embedded execution path.
