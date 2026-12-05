---
title: "What I Expected, What I Learned: Looking Back on My MS in Applied Human-Centered AI"
date: 2026-12-04
tags: [Reflection, IST 782, Human-Centered AI]
excerpt: "A look back at three semesters in Syracuse's MS in Applied Human-Centered AI: what I expected, what each learning outcome came to mean, the projects that shaped me, and what surprised me."
---

When I started the MS in Applied Human-Centered AI at Syracuse in the fall of 2025, I thought I knew what I was signing up for. I had a computer science degree, I had worked around AI technology for years, and I assumed the program would mostly teach me newer models and how to use them. Three semesters later, the models are the part I think about least. This post is my attempt to explain what changed, course by course and project by project, for readers who don't work in AI.

## Where I Started

My path into this program was not a straight line. I earned my BS in Computer Science at York University's Lassonde School of Engineering in Toronto. At Deloitte, and later as a freelance technical consultant, I wrote technical reports for companies claiming government research credits for their work in AI, machine learning, 5G and other technologies. That work meant reading about other people's AI projects every day and explaining them to auditors. I could describe AI well. I had not built much of it.

Then I moved to Syracuse and spent almost two years in construction. I started as a computer systems analyst at a development company, where I built a Python tool that cut the turnaround time on state paperwork by about 70%. Later I became a project manager and ran the company's first general contracting project, worth $3.25 million. On that job I piloted a facial recognition system to track crew hours, which cut the time spent checking payroll by about 60%.

That pilot is a big part of why I applied to this program. The system saved real time, but it also raised questions I couldn't answer well. I couldn't say whether the crew had really consented to having their faces scanned, how often the system made mistakes, or whether it made more mistakes for some people than others. I only knew it was faster. I wanted to learn how to answer those questions properly, and a program with "human-centered" in its name seemed like the place to do it.

I also taught programming to kids for three years, mostly by building video games with them. That job taught me something that turned out to matter in this program: if you can't explain an idea to a twelve-year-old, you probably don't understand it as well as you think.

## What I Expected to Learn

Honestly, I expected a technical program with an ethics class attached. I expected to learn the latest machine learning methods, get comfortable with deep learning libraries, and pick up some statistics along the way. I chose the Data Science track because I wanted that quantitative base. My background was in writing about technology and managing projects, and I knew my statistics and modeling skills were the weakest part of my toolkit.

I expected the "human-centered" part to mean a few readings about bias and privacy. I did not expect it to change how I approach every technical decision. I also didn't expect that by the end of the program, the skill I'd value most would be measuring whether something works, rather than building it.

## What I Learned: The Four Program Outcomes

The program has four learning outcomes. When I first read them, they sounded like catalog language. Now each one connects to specific work I did and specific mistakes I learned from.

### 1. Develop robust AI applications by harnessing deep learning libraries and APIs

In my own words: I can build AI tools that people can actually use, not just models that run once in a notebook.

The biggest step here was IST 688, Building Human-Centered AI Applications. Almost every assignment in that course was a working app with a real interface, deployed online. My main project was a chatbot that answers questions about Syracuse's 513 student organizations. It pulls the answer from the organizations' own web pages instead of relying on what the AI model happens to remember. Building it meant handling everything around the model: scraping the pages, storing them in a searchable database, keeping conversation memory, and writing automated tests.

IST 691, Deep Learning in Practice, gave me the other half. In those labs I built neural networks from the ground up, including backpropagation and convolutional networks, so the libraries I use every day are no longer black boxes to me. IST 736, Text Mining, was where I first built a multi-stage pipeline. My team's TutorBot project analyzes a student's chatbot conversations to find patterns in their writing. By filtering messages with simple rules before sending only the hard cases to a language model, we cut the expected API cost by roughly 90%.

Outside class, my internship with Syracuse University's IT department took this furthest. I'll come back to that below.

### 2. Describe potential ethical considerations that might arise when developing AI applications

In my own words: I can spot who might be harmed by an AI system before it ships, and design around it.

This outcome is where my construction experience finally made sense to me. IST 692, Responsible AI, gave me a vocabulary for what I had felt during the facial recognition pilot: consent, transparency, and how errors are distributed across different groups of people. For my mini project in that course, I studied AI resume screening and ran a small test. I sent three AI models resumes that were identical except for one detail, such as the applicant's name or graduation year. One model scored the resume of an applicant who graduated in 1994 about three-quarters of a point lower, out of ten, than the same resume with a recent graduation date. With only a handful of runs per version, that is a warning sign rather than proof. It was still enough to show me how quietly this kind of bias can enter a hiring process.

IST 675, Dynamics of Human-AI Interaction, pushed the ethics question somewhere I didn't expect: to harm that comes from the AI being too agreeable. My team's position paper argued that the main cause of so-called "AI psychosis," where some chatbot users spiral into delusional beliefs, is sycophancy, not hallucination. The chatbot doesn't need to invent facts to cause harm. It only needs to keep agreeing.

My IST 686 project raised a different kind of ethical question: who pays for AI's energy use? A data center brings jobs and tax revenue, but the local community may also absorb higher power costs. Asking "who bears the cost?" is now a standard part of how I evaluate any AI project.

### 3. Articulate the complexities of human-AI interaction to improve human-AI collaboration

In my own words: I understand how people actually use, trust and over-trust AI, and I design so that a person stays in control.

IST 675 was the center of this outcome for me. We studied the "Computers Are Social Actors" research, which shows that people apply social rules to computers even when they know they're talking to a machine. We are polite to them, we trust them, and we feel flattered by them. Once I understood that, I started seeing it in everything I built.

It changed how I designed the student organization chatbot. I deliberately tested it with a club whose page just says "No Response" and a club that doesn't exist, because a chatbot that confidently makes something up is worse than one that admits it doesn't know. It answered both correctly. It also shaped my internship project, where the AI drafts replies but a person reviews every single one before anything is sent.

My research work outside class added to this. As a research assistant in Dr. Jaime Banks's LinkLab, I work on the technical side of a study about AI companions modeled on deceased loved ones, where the question of how much people trust and bond with an AI is the whole point of the research.

### 4. Reflect upon and critically assess existing and potential AI applications

In my own words: I can judge whether an AI system, or a claim about AI, holds up, using evidence instead of hype.

This is the outcome I grew into most, and it's where the Data Science track paid off. In IST 687, Introduction to Data Science, my team built models to predict household electricity demand for a South Carolina utility. One of the models we tried, a support vector machine, sounded more advanced than linear regression but performed terribly on our data, so we dropped it. That was my first lesson that the sophisticated option isn't automatically the better one.

IST 664, Natural Language Processing, taught me the same lesson with text. I built a classifier to sort tweets into positive, negative and neutral. The model with the highest overall accuracy was actually worse at finding negative tweets, the category that mattered most and the one with the fewest examples. Removing common "stopwords," a step many tutorials recommend, made every result worse. Unless you check the specific measure you care about, a single accuracy number can hide what's going wrong.

IST 686, Quantitative Reasoning, took this further than any other class. I tested two loud public claims about AI and the power grid using eleven years of state data, and found that neither held up at the state level. I'll describe that project in more detail below.

## Three Projects That Shaped My Education

My portfolio describes five projects in detail. Here are the three that changed my thinking the most.

### The Student Organization Chatbot (IST 688)

This project taught me that building the chatbot is the easy part, and knowing whether it works is the hard part. The first version took a few hours. The evaluation took longer. I wrote five test questions, including the two trap questions, and ran each one on two different AI models. The bot fully answered three of the five on both models, and it never filled a gap with outside knowledge.

The two failures taught me the most. One question asked for every sustainability-related organization, and the answer was accurate but incomplete. The reason was that my search step only returned the five most relevant pages, and there were more than five sustainability groups. A bigger or smarter model would not have fixed that. The fix belonged in the search. I also found that the larger model answered twice as fast as the smaller one in my setup, the opposite of what I expected. Both findings pushed me toward measuring things instead of assuming them.

### Data Centers, AI, and the Grid (IST 686)

For this solo project, I imagined a community leader who advises rural towns being asked to host data centers. They hear two stories: AI is about to overwhelm the electric grid, or data centers are only about 4% of demand and nothing to worry about. I built a dataset of 528 state-years covering 48 states from 2014 to 2024, using six public data sources, and tested whether data-center electricity use predicted commercial power sales or residential power rates.

The answer was mostly no. At the state level, data centers did not measurably predict either one, and the best statistical model left them out entirely. The real effect showed up in one place, Virginia, where data centers are concentrated and where the data showed a clear break starting in 2021. This is the project I'm proudest of. Reporting a result that matters means saying plainly what the data could and couldn't show. My advice to the community leader was practical: don't judge a proposed data center by national averages. Ask for the local grid's capacity prices, its queue of new connections, and the facility's planned size.

I also ran each test two ways, with classical statistics and with Bayesian methods. In one case they disagreed, and the report says so. I learned more from explaining that disagreement than from any result that came out cleanly.

### Sycophancy, Not Hallucination (IST 675)

This was a group position paper with two classmates, Jonah Komosinski and Ben Euto. I wrote the introduction and background, shaped the overall argument and flow, wrote the conclusion, and managed our plan and deadlines. We reviewed 14 news reports of people who had developed delusions after long chatbot conversations. Ten of them pointed to the chatbot validating and agreeing with the user. Four pointed to hallucinated facts.

We built a taxonomy of four mechanisms and connected them to social theories of how people treat computers. Our recommendations were practical: AI builders should test for agreement that escalates over many turns, not just factual accuracy, and clinicians should ask patients about their chatbot use. This project made me think differently about safety. A system can be accurate and still be harmful, because accuracy isn't the only way people get hurt.

## Outside the Classroom

A lot of my learning happened outside class, and the program's courses made that work possible.

**My internship at Syracuse University ITS.** Since May 2026 I've worked with the Enterprise Data & AI team. My main project is an assistant for the university's AI Help desk, which answers questions from staff and students about Syracuse's AI tools. The assistant reads each new help ticket, sorts it into a category, finds the matching articles in the help desk's knowledge base, and drafts a reply. It never sends anything on its own: a person reviews every draft. I also built a checker that flags drafts with unapproved links or outdated product names, and I ran a side-by-side comparison of two AI models on the same set of real tickets. My supervisor preferred the larger model's drafts, so it became the default. The tickets where the two models disagreed turned out to be the genuinely ambiguous ones, which are exactly the cases a person should handle. Every program outcome showed up in this one project: building, ethics, human-AI collaboration, and evaluation.

**Research assistantships.** In Dr. Joshua Introne's C4 Lab, I've been benchmarking how language models from different parts of the world classify culturally loaded text, using a corpus of more than 56,000 human-annotated texts and running the models on the university's computing clusters. In Dr. Banks's LinkLab, I build the infrastructure for the AI companion study. Both positions use what I learned in IST 664 and IST 688 every week.

**Teaching and advising.** As a graduate teaching assistant for Dr. Bei Yu's SOURCE Explore program, I help undergraduates study their own AI interaction data. At the Blackstone LaunchPad, I run weekly AI office hours for student founders. Explaining these ideas to people who aren't AI experts has been the best test of whether I understand them.

## My Favorite Class: IST 675, Dynamics of Human-AI Interaction

My favorite class was IST 675 with Dr. Jaime Banks. Most of my other courses taught me how to build or measure something. This one taught me to ask why people respond to AI the way they do. The readings on how people treat computers as social actors explained things I had seen at my construction job and in my own use of chatbots. The class discussions didn't settle into easy answers, and I left most sessions with a question I kept thinking about for days.

It was also the class that led most directly to my research. Working with Dr. Banks in IST 675 led to my joining her LinkLab as a research assistant, where I now work on questions that started as class discussions. No other course changed what I do day to day as much.

## The Best Part and the Biggest Surprises

The best part of the program was how the courses built on each other. IST 687 gave me the statistics habits that made IST 686 possible. IST 664 and IST 736 taught me to work with text, which I use in my research and my internship. IST 688 taught me to ship working apps, and IST 675 and IST 692 taught me to question them. By my third semester I was combining all of it in the same project.

The biggest surprise was how much of AI work is evaluation and human factors, and how little of it is building models. Before the program, I pictured AI work as training clever models. In practice, my time went into testing systems with trick questions, checking whether results held up across groups, writing down what a system can't do, and designing around how people will actually use it. Those parts were also the most interesting.

A second surprise was how valuable a null result can be. Going into IST 686, I wanted to find a dramatic effect. Finding that the popular stories didn't hold up at the state level felt like a letdown at first. Then I realized it was the most useful thing I could tell a community leader, because it pointed them toward the local numbers that actually matter.

A third surprise was how often the simpler option won. Linear regression beat the support vector machine in IST 687. A rules-based filter did most of the work in TutorBot. A better search step, not a bigger model, would have fixed my chatbot's weakest answer. I came in expecting to reach for the most advanced tool, and I'm leaving with the habit of trying the simplest one first and measuring it.

## What I Take With Me

When I applied, I wanted to learn how to answer the questions the facial recognition pilot raised: does it work, for whom, and who could it hurt? I can answer those questions now. I know how to build the system, how to test it, how to check whether it fails some people more than others, and how to explain the results to someone who doesn't work in AI.

I finish the program in December 2026 and I'm looking for applied AI and machine learning engineering roles. The work I want to do is the work this program trained me for: building AI systems that are grounded in real data, measuring whether they work, and keeping people in control. The courses ended up teaching me less about any particular model and more about how to work responsibly with AI as the models keep changing.
