---
title: SQL Server Merge Join
description: "When a merge join is the fastest join in SQL Server, and why it needs both inputs sorted exactly the same way."
date: 2023-04-22 07:33:00 +0000
layout: post
categories: [SQL, SQLPerformance]
---

## Introduction
A Merge join is another physical join type SQL uses to join 2 datasets together. Within the SQL community it is a lot of the time thought of as the most efficient join type. This isn't always the case. It is true that the Merge Join is the fastest join type if you have the correct dataset for it to use. But if you don't, it can quickly become a very bad join type. As with all join types, there's no one-size-fits-all, which is why SQL has multiple for the optimizer to use but also for you as a DBA to use yourself if you know what you're doing. 

## Merge Joins
One thing to keep in mind: <mark>A merge join needs its data sorted exactly the same way to be used.</mark> This is either done by using an existing index, or SQL will add a sort operator to the plan and sort it the way it needs it. 

<div class="widget" data-widget="joins" data-algorithm="merge"></div>


