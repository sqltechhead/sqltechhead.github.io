---
title: CosmosDB Schema Design
description: "Normalised vs denormalised documents in Cosmos DB, when to embed and when to split, and the read/write trade-offs behind each."
date: 2022-10-21 18:00:00 +0000
layout: post
categories: [Microsoft Azure, CosmosDB]
---
## Introduction
As a first point, NoSQL is known as a schema-free database technology. It allows for totally free unstructured data to be stored. CosmosDB is exactly the same; however, the concept of schema design still applies and is useful to think about if you want to get the most out of the performance of CosmosDB.

## Relational Databases
Commonly, relational databases will have their schema designs in a normalized format. By that I mean having multiple tables with related data, whereby to get a full picture of that data you would join all the tables together to get any information you want. Something similar to the below can be thought of as a normalized design. You have a Person table as your main table, then child tables which hold important information about that person siloed into their own dataset. This enables us to keep our tables narrow and have very specific detailed tables.

![CosmosSchemaDesign](/assets/images/SchemaDesign1.png){: .dark .w-75 .normal }

Denormalized data, when thinking about relational databases, would look something like the below, storing the first name and last name as columns and then storing multiple email addresses in a LOB column that can be ever increasing.

![CosmosSchemaDesign](/assets/images/SchemaDesign2.png){: .dark .w-75 .normal }

Below is a great blog which explains this in depth:

<https://techcommunity.microsoft.com/t5/sql-server-blog/simplify-data-access-using-de-normalized-models/ba-p/385813>

## NoSQL Databases
NoSQL databases will store their data as a document. Taking Cosmos as an example, a normalized version of the above scenario would look like the below: 4 different documents. You would then get your information by making multiple calls to different documents.

```json
//PersonDocument
{
    "BusinessEntityID": "",
    "PersonType": "",
    "NameStyle": "",
    "Title": "",
    "FirstName": "",   
    "MiddleName": "",
    "LastName": "",        
    "Suffix": "",
    "EmailAddressID": ""
}
//PersonPhoneDocument
{
    "BusinessEntityID": "",
    "PhoneNumber": "",
    "PhoneNumberTypeID": "",
    "ModifiedDate": ""
}
//PhoneNumberTypeDocument
{
    "PhoneNumberTypeID": "",
    "Name": "",
    "ModifiedDate": "" 
}
//EmailAddressDocument
{
    "BusinessEntityID": "",
    "EmailAddressID": "",
    "EmailAddress": "",
    "RowGUID": "",
    "ModifiedDate": ""  
}
```

<mark>Normalized data design isn't recommended for Cosmos, as it requires multiple reads as well as multiple writes to get your end result.</mark> It's fine for really small use cases, but it doesn't scale well in large environments.

Now the denormalized version of the above would look something like the below. See how you can have all your information in one document. If you want to find all personal details about 1 person, it's 1 read on 1 document. When you want to create or update details, it's 1 write to 1 document.

```json
{
    "BusinessEntityID": "",
    "FirstName": "",
    "MiddleName": "",
    "LastName": "", 
    "EmailAddresses": [
        {
            "EmailAddress":""
        },
        {
            "EmailAddress":""
        }
    ],
    "PhoneNumbers": [
                {
            "PhoneNumber":""
        },
        {
            "PhoneNumber":""
        }
    ]
}
```
The above example works quite well. However, you should be careful when creating documents where you embed child properties as an array. Doing this with things like PhoneNumber or EmailAddress is fine; there will never really be many of those for 1 person. If, however, this database is for Amazon and this person record was to have an orders property, then under the person's document they would have a list of all the orders they have ever placed.

```json
{
    "BusinessEntityID": "",
    "FirstName": "",
    "MiddleName": "",
    "LastName": "", 
    "EmailAddresses": [
        {
            "EmailAddress":""
        },
        {
            "EmailAddress":""
        }
    ],
    "PhoneNumbers": [
                {
            "PhoneNumber":""
        },
        {
            "PhoneNumber":""
        }
    ],
    "Orders": [
                {
            "Order":""
        },
        {
            "Order":""
        }
        {
            "Order":""
        }
        {
            "Order":""
        }
        {
            "Order":""
        }
        {
            "Order":""
        }
        {
            "Order":""
        }
 
    ]
}
```

If this 1 person has a big Amazon habit, the document would soon get so large that performance for reading would become slow and it could even exceed the document limit. This type of application should have a normalized format: a person document and an order document, linked together.

As with anything, <mark>there is a trade-off between read and write performance</mark>. When designing your schema you should keep in mind:

- What is the percentage of reads and writes?
- Will data frequently be updated?
- How easy will it be to update my data? Will I need to update it in multiple places?
- Will my design scale well? If something becomes really popular, will my design work?