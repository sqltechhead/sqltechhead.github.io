---
title: Getting started with databricks and Terraform
description: "Set up Terraform with an Azure state backend, connect it to a Databricks workspace and deploy your first object as code."
date: 2023-05-16 19:00:00 +0000
layout: post
categories: [Azure, Databricks]
---
## Introduction
Databricks provides a really rich and functional API that can automate 99% of tasks. Coupled with being available on all major cloud platforms, this really puts it on the map for easy integration. That API has been extended by many third-party technologies to provide the experience people are used to. One example of this is Terraform, a leader in IaC (Infrastructure as Code). They provide a Databricks provider to enable admins to deploy their Databricks instance via Terraform code. 

Terraform also provides a provider for AzureRM, so it is possible to have your Azure objects created by Terraform too; however, sometimes you will use another technology such as ARM or Bicep for your Azure and then Terraform for your Databricks. This is the design we will be demoing in this blog post.

## Setting up your local machine
- Navigate to the below link and download Terraform for Windows
<https://developer.hashicorp.com/terraform/downloads>
- Extract the executable from the downloaded zip file
- Create a new folder on your C drive called Terraform and copy the executable into it. 
- Add C:\Terraform to your PATH environment variable. This will allow you to reference it without using the full path. 

## Setting up Azure Objects
### Databricks Instance
- In your Azure Dashboard, search for Azure Databricks, then select Create Azure Databricks Service.

![DatabricksTerraform](/assets/images/DatabricksTerraform.png){: .dark .w-75 .normal }

- Now, in the configuration page, create a new resource group called "databricksterraform" and, to keep things easy, name the instance the same.
- Ensure you select Premium Trial. Then select Create

![DatabricksTerraform1](/assets/images/DatabricksTerraform1.png){: .dark .w-75 .normal }

- Once done, go to the resource and then launch the workspace and have a look around

### Storage Account
- To store our Terraform state file we need a Storage Account. Search for Storage Accounts in your Azure Portal and select Create
- Select our databricksterraform resource group and call the storage account the same again. 
- We can just use a standard one here so as not to incur too much cost

![DatabricksTerraform2](/assets/images/DatabricksTerraform2.png){: .dark .w-75 .normal }

- Select Review and then create to complete
- Next, go to the resource and open up the storage account. 
- Create a container called terraformstate so your storage account looks like the below

![DatabricksTerraform3](/assets/images/DatabricksTerraform3.png){: .dark .w-75 .normal }

## Getting started with Terraform
I would recommend using Visual Studio Code to run and store your Terraform code. It's easy to write code and easy to run terminal sessions. 

- Create a new folder on your local machine and call it DatabricksTerraform and then open it in Visual Studio Code. 

### Create Azure backend and connect to Databricks instance
- Create a new file called Main.tf. This is the entry point for Terraform. This will usually be where you define what providers to use as well as the definition for your state file configuration.

```terraform
terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
    }
    databricks = {
      source = "databricks/databricks"
      version = "1.15.0"
    }
  }
  backend "azurerm" {
    resource_group_name  = "databricksterraform"
    storage_account_name = "databricksterraform"
    container_name       = "terraformstate"
    key                  = "terraform.tfstate"
    access_key           = ""
  }
}

provider "databricks" {
    host  = ""
    token = "" 
}
```

- In the above code we: 
   - Define the required providers, which in our case are Databricks and AzureRM. 
   - We then define a backend which will tell Terraform where to store its state file
   - We then define the Databricks provider config, which is how Terraform will connect to Databricks. As a note, <mark>in a production environment you would not be using a token to do this</mark>. You would most likely be using a service principal. But for demo purposes this is fine.

- Next we need to fill in the variables that are empty
   - access_key - Grab an access key from your Storage Account. In the storage account menu go to Security + Networking > Access Keys and grab one of the access keys provided. 
   - host - Open your Databricks instance; the host will be the URL when it opens, such as https://xxxxxx.azuredatabricks.net
   - token - In Databricks, click your email in the top right. Select User settings. Then under Access tokens select Generate token. Set a comment and then, when the token appears, copy it into your config

![DatabricksTerraform4](/assets/images/DatabricksTerraform4.png){: .dark .w-75 .normal }

- Now we are ready to initialize our Terraform. Open a terminal window within Visual Studio Code and run the below

```terraform
terraform init
```

- If successful, your output should look like the below

![DatabricksTerraform5](/assets/images/DatabricksTerraform5.png){: .dark .w-75 .normal }

- Congratulations, you have configured your Terraform to connect to Databricks and store its state in Azure. 

### Creating your first object
Let's finish off by creating our first object, just to prove it works. Let's create a workspace directory.

- Create a new file in your directory called Directories.tf.
- Put the below code into your file

```terraform
resource "databricks_directory" "MyFirstDatabricksDirectory" {
  path = "/MyFirstDatabricksDirectory"
}
```

- This code can be broken down into the below:
   - Resource - Maps to a resource in the Databricks provider
   - Resource Name - Can be anything you like to describe the specific resource, but must be unique within your project
   - Path - a property available to be set within the resource. This specific one allows the resource to create a specific folder in Databricks. 

- We're ready to deploy our first object. In your terminal, run the below to create a Terraform plan

```terraform
terraform plan
```

- You should see something similar to the below. This shows you exactly what is going to be created. 

![DatabricksTerraform6](/assets/images/DatabricksTerraform6.png){: .dark .w-75 .normal }

- Now, to finish off, run the below to apply the change to your instance. Ensure you confirm by typing yes when prompted

```terraform
terraform apply
```

- Have a look at the output; it will give you all the information you need to know it has succeeded

![DatabricksTerraform7](/assets/images/DatabricksTerraform7.png){: .dark .w-75 .normal }

- To verify, open up your Databricks workspace and select Workspace from the left menu. You will see your brand new folder. Hooray!

![DatabricksTerraform8](/assets/images/DatabricksTerraform8.png){: .dark .w-75 .normal }
