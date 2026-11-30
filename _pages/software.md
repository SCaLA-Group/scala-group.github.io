---
layout: page
title: Software
permalink: /software/
description: Open-source software and computational tools.
nav: false
---

<p class="scala-research-intro">Open-source software we develop with collaborators, contribute to, and use in our research.</p>
<div class="scala-software-grid" data-page-sections>
  {% for software in site.data.research_software %}
    <section class="scala-software-entry" id="{{ software.id }}" aria-labelledby="{{ software.id }}-title">
      <div class="scala-software-header{% unless software.image %} scala-software-header--text{% endunless %}">
        {% if software.image %}<div class="scala-software-identity"><a href="{{ software.links.first.url }}" aria-label="{{ software.name | escape }} project website"{% if software.id == 'trilinos' %} title="Trilinos™ · LF Projects, LLC"{% endif %}><img src="{{ software.image | relative_url }}" alt="{{ software.alt | escape }}" width="120" height="76" loading="lazy" decoding="async"></a></div>{% endif %}
        <h2 id="{{ software.id }}-title">{{ software.name | escape }}</h2>
      </div>
      <p class="scala-home-meta">{{ software.involvement | escape }}</p>
      <p>{{ software.description | escape }}</p>
      <nav class="scala-topic-links" aria-label="{{ software.name }} resources">
        {% for link in software.links %}<a href="{% if link.url contains '://' %}{{ link.url }}{% else %}{{ link.url | relative_url }}{% endif %}">{{ link.label | escape }}</a>{% endfor %}
      </nav>
    </section>
  {% endfor %}
</div>

<nav id="finite-basis-networks" class="scala-related-links" aria-label="Related research">
  <a href="{{ "/research/topics/domain-decomposed-learning/" | relative_url }}">FBPINNs and FBKANs: methods and implementations</a>
</nav>
