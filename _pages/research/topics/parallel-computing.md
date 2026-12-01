---
layout: page
title: "Parallel computing"
permalink: /research/topics/parallel-computing/
description: "We develop algorithms and software for solving large computational problems across many processors."
nav: false
math: true
bibliography_page: true
research_topic: true
publication_topic: parallel-computing
parent_title: Research
parent_url: /research/
---

{% capture topic_intro %}
We develop algorithms and software for solving large computational problems across many processors. Domain decomposition provides local work, while coarse spaces and communication strategies support efficient parallel solution.
{% endcapture %}
{% include research_topic_intro.liquid content=topic_intro %}

{% include publication_topic.liquid %}
