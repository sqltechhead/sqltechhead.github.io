---
title: Get Started with Python and Source Control
description: "Get your Python code into source control: Azure DevOps repos, Git, PyCharm, branches and your first pull request."
date: 2022-09-04 19:00:00 +0000
categories: [Python]
---
## Introduction
Source control in this day and age is necessary in all companies and all environments. Even if you are just coding on a personal level, ensuring all your code is source controlled will allow you to refer back to this code at any point.

The most popular free source control is Git. It's easy to use and free, so even better. In comes Microsoft Azure. Microsoft Azure uses Git for its source control, but provides you with a really feature-rich wrapper over the top to allow you to really make the most of it.

![PythonSourceControl](/assets/images/PythonSourceControl.png){: .dark .w-75 .normal }

Microsoft Azure DevOps provides a free version as well as a paid version. The free version is more than suitable for any personal user, so it is well worth using. This is the source control that I use at work as well as for personal use, and all my code gets saved in it.

When you use a source control tool, to really make it a seamless experience, you need to have a code IDE that you can write your code in and upload to your source control in turn. There are plenty of great IDEs for many languages. For Python there are fewer to choose from, and if I’m honest I haven’t used many. I went from the Python shell straight to PyCharm and I haven’t moved from it since.

PyCharm allows you to connect to Git source control and upload your code from the IDE. It provides a dark theme, which is obviously the most important thing to look for! It is also a simple-to-use IDE.

## Configure source control
Navigate to <http://dev.azure.com/> and set up an account to get started with your Azure DevOps account.

Fill in all your details when asked until you get to your source control screen.

With Azure DevOps you have a basic hierarchy of:

- Organization – As it sounds, your main organization. You can set all settings and security at an organization level
- Project – You can have multiple projects under an organization. You can also refine settings and security to a project level
- Repository – You can have multiple repositories under a project. This will be where your code is held.

You can either use the repo that was created for you or you can create extra repos, as in the below screenshot

![PythonSourceControl](/assets/images/PythonSourceControl1.png){: .dark .w-75 .normal }

Now that you have your Azure DevOps setup, you will need to install Git on your machine to carry out the next step. Navigate to the below link and install the latest version of Git.

Git – Downloads (git-scm.com)

There will be a lot of prompts during the setup phase. Take all the defaults, except when it asks you where you want to use Git from. Ensure you select to use it from the command line, as this makes it a lot easier to run Git.

Go back to Azure DevOps and find the Clone button

![PythonSourceControl](/assets/images/PythonSourceControl2.png){: .dark .w-75 .normal }

This will provide you with a URL that you can then clone onto your local machine.

Open up a command line window, navigate to (or create) a directory you want to store your projects in, and run the below code, replacing url with the URL from Azure DevOps.

```shell
git clone url
```

## Installing the IDE
PyCharm is my IDE of choice. It is easy to use, as well as having virtual environment functionality that keeps each project siloed off from the others.

To install, follow the below link and choose the Community edition.

Download PyCharm: Python IDE for Professional Developers by JetBrains

Once installed, this will be your welcome screen.

![PythonSourceControl](/assets/images/PythonSourceControl4.png){: .dark .w-75 .normal }

Click on New project to get started.

Ensure you create the new project in the folder you have just synced to your source control.

![PythonSourceControl](/assets/images/PythonSourceControl5.png){: .dark .w-75 .normal }

Then select Create.

This will be your project window.

![PythonSourceControl](/assets/images/PythonSourceControl6.png){: .dark .w-75 .normal }

In the bottom left, select Git to open your source control tab.

I won't give you a tutorial on source control, but the basics are that the master branch is your main branch. <mark>You should always create a new branch and merge into the master branch via a pull request.</mark>

So go ahead and create a new branch. I like to prefix mine with my initials.

![PythonSourceControl](/assets/images/PythonSourceControl7.png){: .dark .w-75 .normal }

Next, select the Commit tab to see the changes that have been made.

![PythonSourceControl](/assets/images/PythonSourceControl8.png){: .dark .w-75 .normal }

The main.py file is the file that we have created locally. To push to our source control, select the checkbox by the changes value, write a commit message, and select Commit and Push.

Enter the requested details for your source control and the push should be successful.

Head back to Azure DevOps and you should see your new branch in the portal.

![PythonSourceControl](/assets/images/PythonSourceControl9.png){: .dark .w-75 .normal }

Select Create a Pull Request, then select Create.

You’ll then see your changed file in source control. Easy peasy.

![PythonSourceControl](/assets/images/PythonSourceControl10.png){: .dark .w-75 .normal }