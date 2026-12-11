---
title: Big Query Tables and Routines
description: "Managed and external tables, logical and materialized views, temp tables, CTEs, UDFs and procedures in BigQuery."
date: 2023-04-14 00:00:00 +0000
categories: [Google Cloud, BigQuery]
---
## Introduction
BigQuery allows you to store and access data using things called Tables and Routines.
- Table - Much like any relational database, stores your data in a columnar table format
- Routine - Think of the Programmability tab in SQL Server. Routines are user-defined functions and procedures in BigQuery

There are many different versions of tables and routines. They will be very familiar to you if you come from a SQL Server background. 

## Tables
### Managed Tables
These are your standard tables. They are backed and stored by the BigQuery Storage Engine and are the most common tables. Much like SQL Server, they allow you to partition your data as well as cluster your tables to order them how you like. One of the main benefits of Managed Tables that Google stress is the ability to use the Time Travel feature. This is a powerful feature that allows you to see your data at a specific point in time, while the actual real-time data has already moved on. This allows for really powerful analytics to be run on this data. There are a few different ways to create a table. Some are shown below:

#### Create standard table
```sql
CREATE TABLE mydataset.newtable (
  a STRING,
  b STRING,
  c STRUCT<
    x FLOAT64
    y ARRAY<STRING>
  >
)
```
#### Create table from existing table
```sql
CREATE TABLE mydataset.top_words
OPTIONS(
  description="Top ten words per Shakespeare corpus"
) AS
SELECT
  corpus,
  ARRAY_AGG(STRUCT(word, word_count) ORDER BY word_count DESC LIMIT 10) AS top_words
FROM bigquery-public-data.samples.shakespeare
GROUP BY corpus;
```
#### Create table if not exists
```sql
CREATE TABLE mydataset.top_words
OPTIONS(
  description="Top ten words per Shakespeare corpus"
) AS
SELECT
  corpus,
  ARRAY_AGG(STRUCT(word, word_count) ORDER BY word_count DESC LIMIT 10) AS top_words
FROM bigquery-public-data.samples.shakespeare
GROUP BY corpus;
```

#### Create or replace table
```sql
CREATE OR REPLACE TABLE mydataset.newtable (x INT64, y STRUCT<a ARRAY<STRING>, b BOOL>)
OPTIONS(
  expiration_timestamp=TIMESTAMP "2025-01-01 00:00:00 UTC",
  description="a table that expires in 2025",
  labels=[("org_unit", "development")]
)
```


### External Table
If you're familiar with technologies like Databricks or Azure Synapse then an external table will also be familiar to you. This allows you to query other types of data as if you were querying normal SQL data. What I mean by this is you can have various different file types, such as CSV, Avro and Parquet, all stored in:
- Cloud Storage
- BigTable
- Google Drive

You can create an external table which references that data. This then allows you to query the data in BigQuery as you would with your native BigQuery data. <mark>It's not as fast as querying data on native storage, but it really makes it flexible for you to work with all your data.</mark> 

```sql
CREATE EXTERNAL TABLE dataset.table 
OPTIONS (
  format = 'NEWLINE_DELIMITED_JSON',
  uris = ['gs://bucket/*.json']
);
```

### Views
#### Logical Views
Again, similar to SQL Server, views are a virtual table of sorts. Views can be created to group rerunnable performant code, whereby you only have to provide access to the view and not the underlying tables. This allows you to really secure objects if this is needed. Logical views will execute the SQL statement underneath at run time.

```sql

CREATE VIEW Test.TestView as (
    SELECT * 
    FROM Test.TestTable
    )
```

#### Materialized Views
Materialized views, in contrast to logical views, are computed in the background. This happens every time the data changes, meaning that the data is always available. BigQuery also aims to improve performance further: for any query that is run against the main table, BigQuery will check whether the materialized view can be used to bring data back faster and use that instead. There are limitations with these types of views, however, which can be found [here](https://cloud.google.com/bigquery/docs/materialized-views-intro#limitations)
```sql
CREATE MATERIALIZED VIEW project-id.my_dataset.my_mv_table AS
SELECT date, AVG(net_paid) AS avg_paid
FROM project-id.my_dataset.my_base_table
GROUP BY date
```

### Temporary Tables and CTEs
#### Temporary Tables
Temporary tables allow you to save results to a table. You can then use this table further down in your query as long as you keep it to the same session. They are sometimes preferred to CTEs, depending on your use case. Temporary tables are created once and then referenced, whereas CTEs are evaluated each time they are referenced.
```sql
-- Find the top 100 names from the year 2017.
CREATE TEMP TABLE top_names(name STRING)
AS
 SELECT name
 FROM `bigquery-public-data`.usa_names.usa_1910_current
 WHERE year = 2017
 ORDER BY number DESC LIMIT 100
;
-- Which names appear as words in Shakespeare's plays?
SELECT
 name AS shakespeare_name
FROM top_names
WHERE name IN (
 SELECT word
 FROM `bigquery-public-data`.samples.shakespeare
);
```
More information on Temporary tables can be found [here](https://cloud.google.com/bigquery/docs/multi-statement-queries#temporary_tables)

#### CTEs
CTEs, or Common Table Expressions, are heavily used within SQL Server and are much the same in BigQuery. In BigQuery you can have 2 types of CTE:
- Non-Recursive CTE
- Recursive CTE

A Non-Recursive CTE allows you to store a query and then call that query, as can be seen below:
```sql
WITH subQ1 AS (SELECT SchoolID FROM Roster),
     subQ2 AS (SELECT OpponentID FROM PlayerStats)
SELECT * FROM subQ1
UNION ALL
SELECT * FROM subQ2
```

A recursive CTE allows you to reference your subquery within your subquery. It is used for complex access patterns and is more of a programming technique, so it's really cool functionality to have.
```sql
WITH RECURSIVE
  T1 AS ( (SELECT 1 AS n) UNION ALL (SELECT n + 1 AS n FROM T1 WHERE n < 3) )
SELECT n FROM T1
```
You can find out more about recursive CTEs [here](https://cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax#recursive_cte)

To really make your head hurt, [this](https://www.geeksforgeeks.org/introduction-to-recursion-data-structure-and-algorithm-tutorials/) is a great page on recursion as a practice, which helps you to understand what it is a lot more. 

## Routines
### User Defined Function
User-defined functions in BigQuery are used to reuse code where it is needed. You can create a UDF in:
- SQL
- Javascript

They take inputs and provide a single output. They are usually used to run complicated logic behind the scenes, things like regexes, string concatenation and string splitting; any kind of cleaning task works well with a UDF.

```sql
 CREATE OR REPLACE FUNCTION
  my_dataset.cleanse_string_test (text STRING)
  RETURNS STRING
  AS (REGEXP_REPLACE(LOWER(TRIM(text)), '[^a-zA-Z0-9 ]+', ''));
```

Google also provide an open source repo holding lots of pre-created functions that you can use without writing them from scratch. These can be found below:

<https://github.com/GoogleCloudPlatform/bigquery-utils/tree/master/udfs>

### Procedures
Procedures are much like their SQL Server counterparts. They can run any SQL syntax (DDL, DML etc.) and allow you to condense your code and neaten it rather than having pages and pages of scripts.

```sql
CREATE PROCEDURE dataset_name.procedure_name()
BEGIN
-- statements here
END
```