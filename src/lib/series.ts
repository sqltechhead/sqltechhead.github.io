// A post belongs to the first series whose `categories` it shares.
// Anything unmatched lands in "More posts".
export interface Series {
  slug: string;
  name: string;
  mark: string; // the letters on the series badge
  color: string;
  blurb: string;
  categories: string[];
}

export const SERIES: Series[] = [
  { slug: 'clickhouse', name: 'ClickHouse', mark: 'CH', color: '#FFC857', categories: ['Clickhouse'],
    blurb: 'Storage, indexing, projections, materialized views and joins in MergeTree.' },
  { slug: 'cosmosdb', name: 'CosmosDB', mark: 'C', color: '#8DB8FF', categories: ['CosmosDB'],
    blurb: 'Partitioning, request units, consistency levels and schema design.' },
  { slug: 'sql-server', name: 'SQL Server', mark: 'SQL', color: '#FF8A7A', categories: ['SQL'],
    blurb: 'Isolation levels, execution internals, join operators, paging and columnstore.' },
  { slug: 'bigquery', name: 'BigQuery', mark: 'BQ', color: '#86E3C4', categories: ['BigQuery'],
    blurb: 'Tables, routines, partitioned tables and query processing.' },
  { slug: 'python', name: 'Python', mark: 'Py', color: '#C9AEFF', categories: ['Python'],
    blurb: 'Syntax, data types, functions and source control.' },
  { slug: 'ai-at-home', name: 'AI at home', mark: 'AI', color: '#F59EC5', categories: ['AI'],
    blurb: 'Hands-on AI projects for data engineers: coding agents, RAG, MCP, evals and more.' },
  { slug: 'databricks', name: 'Databricks', mark: 'DB', color: '#FFAA6B', categories: ['Databricks'],
    blurb: 'Getting started with Databricks, deploying it with Terraform, and the REST API.' },
];

export const OTHER: Series = {
  slug: 'more', name: 'More posts', mark: '+', color: '#B9B3CF', categories: [],
  blurb: 'One-off posts on MongoDB, Postman, Azure DevOps pipelines and more.',
};
