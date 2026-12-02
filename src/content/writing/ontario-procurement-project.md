---
title: Ten Years of Ontario Tenders into IJF's procurement data
date: 2026-11-06
tags:
  - scraper
  - software
  - work
description: How I turned a portal with no API into 10,726 tenders and 7,062 awards in the IJF's procurement database
draft: false
---
Ontario is now live in the IJF's procurement database. You can explore it at [theijf.org/procurement](https://theijf.org/procurement).

## The gap

At the [Investigative Journalism Foundation (IJF)](https://theijf.org), we collect public procurement data: who the government buys from, what it buys, and for how much. The team had already built a pipeline that crawls, parses and cleans records from British Columbia, Vancouver and the federal government.

Ontario was the largest province we didn't cover. I took it on as the sole engineer for the source, from July to November 2026, working inside the team's crawl → parse → clean framework. Everything specific to Ontario is mine: the research, the crawler, the parser, the field mapping and the data decisions.

Ontario doesn't publish tenders and awards as open data. What it has is the Ontario Tenders Portal: about 10,500 opportunities since March 2014, each one a set of HTML pages. So the job was to read a website reliably, for a decade of history and every day after.

## Reading the site before writing code

I spent the first days probing the portal instead of writing a crawler. Three findings shaped everything after.

**It needs a session, but no login.** Plain HTTP is enough, but a request without a primed session fails, and sessions expire mid-crawl. The fetcher detects the expired page, primes a new session and retries.

**The rate limit counts requests, not speed.** I measured it instead of guessing. The site returned HTTP 429 after about 120 requests, whether I sent them flat out or one per second. I settled on 45 requests every 180 seconds and chose not to rotate sessions to get around it. A full history takes about 13 hours. That's slow, but it's a one-time cost, and it doesn't push against a public service.

**The site ignores a filter it can't read.** When I sent a date in the wrong format, the site didn't return an error. It returned all 10,631 rows. A daily crawl that silently became a full crawl would cost 13 hours and nobody would notice, so the crawler checks every row against the filter it asked for and stops if one falls outside it.

## The design

![Architecture of the Ontario pipeline](../assets/architecture.svg)

*The crawler stores raw pages and attachments in S3. The parser uses regex for every field and GPT for three kinds of free-text cell. The clean step loads the result into the shared tables in prod.*

**Dedup at crawl time.** Before a run, the crawler asks prod for the latest status of every Ontario tender. Anything already awarded or cancelled is skipped, because those don't change. That keeps a daily run to about 150–250 requests.

**Two passes, because awards are late.** My first plan was to crawl what was published in the last 90 days. Then I measured when awards appear: across 1,862 awards, 53% were posted more than 90 days after the tender. So the daily crawl makes a second pass by Award Date over the last 365 days.

**A strict mode.** Old pages come in ten different templates, handled separately. But a page published from 2023 on must match the current format, or its parse fails loudly. An unknown format means the site changed, and I'd rather find out than store something half-parsed.

## Regex where it works, an LLM where it doesn't

The supplier cell was the hardest part. The tidy format matched only 22 of 1,600 pages. The rest were numbered lists, address blocks and paragraphs. My best regex splitter got 94% of hand-labelled cells right, and every rule I added for the remaining cases risked breaking another.

So I used an LLM for exactly three things: award supplier cells, buyer addresses before 2023, and contact cells that hold more than a name. Everything else stays on regex.

This is data for journalism, and a model that invents a supplier or an amount is worse than one that returns nothing. So every answer goes through a check: each name, address and amount in it must appear in the original cell. If anything doesn't, the parser throws the answer away and uses the regex result.

![LLM check and cache](../assets/llm-check.svg)

*An answer is used only if every value in it appears in the cell. Answers are cached, so a second parse gives the same result as the first.*

The check earned its place. On one 2021 tender, the model divided a total among several suppliers on its own. That split wasn't in the cell, so the check rejected it.

## The result

10,726 tenders and 7,062 awards, with 21,424 contacts and 2,739 documents, from March 2014 to today. No award points to a missing tender, and there are no duplicate award IDs. The daily run keeps it current.

## What I'd do differently

**Sample randomly.** My data study used the first page of results from each year. It found the formats, but a random sample would have given fairer counts.

**Bring in the LLM earlier.** I spent a lot of time tuning regex for supplier cells before admitting the tail was too long. Checking every answer against the cell would have let me use a model safely from the start.

The parts I'm proudest of aren't the code. They're the measurements that came before it: counting requests until the rate limit showed its shape, noticing that a bad filter returned everything instead of failing, and finding that more than half the awards arrive after a 90-day window would have closed. Each one changed the design.
