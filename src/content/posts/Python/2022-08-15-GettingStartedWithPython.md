---
title: Python Getting Started
description: "Install Python on Windows and on Linux (via WSL Ubuntu) and check your version, ready to start writing code."
date: 2022-08-15 19:00:00 +0000
layout: post
math: true
categories: [Python]
---
## Introduction

Python is a very powerful language, as well as a very interesting one to learn. When you research on the internet you will find so many cool applications of Python in some really cool projects. It's great to use for data analytics as well, so it is a really good language to have under your belt if you work with data.

You can use Python on both Windows and Linux, and this getting started page will outline how to install it on both. It will even show you how you can install a Linux instance on your Windows laptop so you can test with both!

## Windows
- The first step is to head over to the Python downloads page and install a version of Python. <mark>Starting out, it is always better to install the latest version.</mark> At the time of writing it is 3.10.6

<https://www.python.org/downloads/>

![PythonInstall](/assets/images/PythonGettingStarted.png){: .dark .w-75 .normal }

- Double-click your executable to start the installation process
- I always like to customize the installation, mainly so I can choose where Python installs; if you work with multiple versions, this can be handy to separate them easily.
- Keep all the optional features

![PythonInstall](/assets/images/PythonGettingStarted1.png){: .dark .w-75 .normal }

- I like to tick the additional “Add Python to environment variables” option, as it makes it easier when trying to run from the command line. I then choose a customized location. I have a Python folder on my C drive where I can download multiple versions. Then click Install.

![PythonInstall](/assets/images/PythonGettingStarted2.png){: .dark .w-75 .normal }

- Once installation has completed, open a command line or PowerShell window and run the below command to open a Python session

![PythonInstall](/assets/images/PythonGettingStarted3.png){: .dark .w-75 .normal }

## Linux
I’m not a huge Linux user, if I’m honest. What I’ve learned is from working with MongoDB. I am very much a Windows user through and through, but I understand the power and use of Linux, so it's always good to have your hands in both.

- Open up the Microsoft Store and search for Ubuntu, then select Get

![PythonInstall](/assets/images/PythonGettingStarted4.png){: .dark .w-75 .normal }

- Once downloaded, select Open and wait for the configuration screen to load
- You will be asked to create a username and password and then your Linux setup is complete

![PythonInstall](/assets/images/PythonGettingStarted5.png){: .dark .w-75 .normal }

Python will come already installed on Linux; however, we want to check what version we have. Run the below:

```shell
python3 --version
```

![PythonInstall](/assets/images/PythonGettingStarted6.png){: .dark .w-75 .normal }
