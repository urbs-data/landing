---
id: "understand-before-automating"
slug: "understand-before-you-automate"
title: "Before You Automate, Understand the Problem"
description: "Automating a process we don't understand only makes mistakes arrive faster. Why at Urbs Data we start every project with the problem, not the tool."
date: "2026-12-11"
author: "Martina Di Carlo, COO at Urbs Data"
readTime: "6 min"
tags:
  - Automation
  - Processes
  - AI
  - Data
---

Automating has never been easier. With the LLMs, agents and orchestration platforms available today, almost any repetitive task can become a flow that runs on its own within days. That's great news. But it also brings a risk we see more and more often: because automating is cheap, we skip the step that actually matters, which is understanding what we're automating and why.

A process we don't understand doesn't become a good process once it's automated. It becomes a bad process that runs faster, more often and with fewer people watching it. The mistake that used to show up once a week in a spreadsheet now shows up a hundred times a day in a system. That's why at Urbs Data we have a rule we try never to break: **before you automate, understand the problem**.

## The request is rarely the problem

Most projects start with a concrete request: "I want to automate the weekly sales report", "I need invoices to load themselves", "we want a bot that answers customer questions". These are reasonable requests, and they're often exactly what needs to be done. But a request is a solution someone has already imagined, not the problem itself.

So the first conversation isn't about tools, it's about questions. Who uses that report? What decision is made with it? What happens if it doesn't arrive one Monday? How long does it take to put together today, and how much of that time is actually building it versus fixing numbers that don't add up?

Those questions surface issues that shape the project. Sometimes the report someone wanted to automate is read by a single person who really needs one number. Sometimes the problem isn't how long it takes to build, but that sales and finance calculate revenue differently and nobody knows which one is right. In that case, automating the report would only have automated the argument.

## The processes nobody wrote down

In a previous post I wrote about something we see in almost every organization we work with: companies run very well without having their processes documented. Knowledge lives in people. Someone knows that a certain customer is invoiced differently, that one supplier always sends the file in a different format, that orders coming in after 6 p.m. are processed the next day.

While a person runs the process, those exceptions get handled on their own, with judgment and without anyone noticing. An automation doesn't have that luxury. Every decision that's made "by eye" today has to become explicit: a rule, a condition, an alternative path. And if we don't map it beforehand, we'll discover it afterwards, in production, when something breaks.

That's why discovery isn't a formality before development: it's a big part of the work. And it's, once again, a place where our analysts' work can't be replaced: sitting down with the person who does the task every day, watching how they actually do it (not how the manual says it should be done) and naming everything that was never formalized. Today, in a well-run project, this should take up 80% of the time.

## What we look at before automating

Over the years we've put together a set of questions that help us understand a process before touching it:

- **What triggers it.** A schedule, an event, an email, a person who decides.
- **What goes in and what comes out.** Where the data comes from, in what format, and who uses the result.
- **Who decides what.** Which steps are mechanical and which require judgment.
- **What the exceptions are.** How many there are, how often they show up and how they're handled today.
- **What happens when it fails.** Who finds out, how much the mistake costs and how it gets fixed.
- **What it costs today.** In hours, in errors, in decisions made too late.

The answers don't just define how to automate. Often they define whether it's worth doing at all.

## Not everything that can be automated should be

A task done twice a year, with rules that change every time, probably doesn't justify an automated flow. One done a hundred times a day with stable rules does. There's a lot of gray in between, and to navigate it we look at four things: frequency, volume, how stable the rules are and how much a mistake costs.

And sometimes the best solution isn't automation at all. Sometimes it's removing a step that adds nothing, simplifying an approval chain, or agreeing on a definition between two teams that were measuring the same thing in different ways. Those changes don't look as good in a demo, but they often have more impact than any bot.

## AI doesn't excuse you from understanding

With AI this matters even more. Traditional automations fail in fairly visible ways: if a rule doesn't cover a case, the flow breaks and someone finds out. An LLM, on the other hand, tolerates ambiguity. Give it a poorly defined problem and it will still return something, and that something will sound reasonable.

That's exactly the risk. To judge whether a model's answer is right, we need to know what a right answer looks like. So when we build AI solutions, the foundation is always the same: clear definitions, explicit business rules and a semantic model that says what each piece of data means. AI speeds up everything that comes after enormously, but it doesn't replace the work of understanding.

## The organization's know-how

Once the automation work is done, besides solving the specific problem, we've generated knowledge about a process. There's valuable information that didn't exist before, and that is an asset for the organization.

What we give our clients after this kind of work isn't only the solution to a problem that took hours and was prone to errors, but also know-how for the organization.

## Definitions

*Discovery*: *The work of understanding how a process works in practice: who does it, with what data, what decisions they make and what its exceptions are.*  
*Semantic model*: *The set of definitions, rules and relationships that describe what each piece of the organization's data means.*  
*Automation*: *A system running a process without manual intervention at each step.*
