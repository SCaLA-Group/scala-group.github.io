---
layout: page
title: "Domain-decomposed learning"
permalink: /research/topics/domain-decomposed-learning/
description: "We use domain decomposition to localize neural models and their training."
nav: false
math: true
bibliography_page: true
research_topic: true
publication_topic: domain-decomposed-learning
parent_title: Research
parent_url: /research/
---

{% capture topic_intro %}
We use domain decomposition to localize neural models and their training. Examples include finite basis physics-informed neural networks (FBPINNs), finite basis Kolmogorov–Arnold networks (FBKANs), and methods for training graph neural networks.

Implementations: [FBPINNs Python package](https://github.com/benmoseley/FBPINNs) · [FBKANs examples in Neuromancer](https://github.com/pnnl/neuromancer/tree/feature/fbkans/examples/KANs).
{% endcapture %}
{% include research_topic_intro.liquid content=topic_intro %}

{% include publication_topic.liquid %}
