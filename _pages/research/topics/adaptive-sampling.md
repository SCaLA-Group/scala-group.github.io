---
layout: page
title: "Adaptive sampling"
permalink: /research/topics/adaptive-sampling/
description: "PACMANN adapts the collocation points used to train physics-informed neural networks."
nav: false
math: true
bibliography_page: true
research_topic: true
publication_topic: adaptive-sampling
parent_title: Research
parent_url: /research/
---

{% capture topic_intro %}
PACMANN adapts the collocation points used to train physics-informed neural networks. It uses gradients of the squared differential-equation residual to move points toward regions that need greater resolution.
{% endcapture %}
{% include research_topic_intro.liquid content=topic_intro %}

{% include publication_topic.liquid %}
