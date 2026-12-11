---
title: Introduction To BigQuery
description: "Google's serverless data warehouse from a SQL Server DBA's point of view: the hierarchy, jobs and what makes it fast."
date: 2022-07-21 19:00:00 +0000
categories: [Google Cloud, BigQuery]
---
## Introduction
![BigQuery](/assets/images/BigQuery.png){: .dark .w-75 .normal }

Google BigQuery is Google's serverless data warehouse offering.

- It has a built-in query engine that utilizes standard SQL to make it easier for administrators to query.
- It can query terabytes of data in seconds
- <mark>You do not have to manage/create indexes to ensure performance</mark>

BigQuery creates an easy stepping stone from an OLTP solution like SQL Server into an OLAP-type solution without the need to change much of your thinking. BigQuery stores its data and tables much like a relational database system; however, how it analyzes and uses that data in its serverless infrastructure gives you the performance to analyze data-warehouse-type data.

![BigQuery](/assets/images/BigQuery1.png){: .dark .w-75 .normal }

BigQuery allows you to create ETL processes to quickly transform data before presenting it to the end user, whatever that end user is.

BigQuery has a hierarchical structure. Much like any RDBMS, the main hierarchy is:

- Organization – The top level of your setup
- Projects – You can have multiple projects, whereby you can split your use cases. These can be loosely thought of as servers if you’re comparing to SQL Server
- Datasets – Datasets allow you to group and manage sets of tables beneath them. If you're comparing to an RDBMS, you can think of them as databases
- Tables – Tables are assigned to datasets and work like normal tables you’d find in an RDBMS system
- View – Views work on top of tables, allowing you to create tailored views for your data.
- Script/Functions – These allow you to group scripts into handy files/repeatable functions to reduce code usage.

BigQuery also allows the use of things called jobs. Jobs are actions that BigQuery runs for you. They allow you to carry out all the main ETL actions you would usually need to take.

For its ETL-type jobs it gives you the usual functionality needed to create these processes, including:

- Querying
- Loading
- Copying
- Exporting

![BigQuery](/assets/images/BigQuery2.png){: .dark .w-75 .normal }
