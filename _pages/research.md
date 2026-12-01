---
layout: page
title: Research
display_title: Research directions
permalink: /research/
description: Numerical analysis, high-performance computing, and scientific machine
  learning.
nav: true
nav_order: 2
---

<div class="scala-research-themes" data-page-sections>
  {% for theme in site.data.research_themes %}
    {% assign visual = theme.visual %}
    <section class="scala-research-theme" aria-labelledby="{{ theme.id }}">
      <div>
        <h2 id="{{ theme.id }}"><a href="{{ site.data.publication_topics[theme.publication_topic].url | relative_url }}">{{ theme.title | escape }}</a></h2>
        <p>{{ theme.summary | escape }}</p>
        <nav class="scala-topic-links" aria-label="{{ theme.title | escape }} resources">
          {% for link in theme.links %}<a href="{{ link.url | relative_url }}">{{ link.label | escape }}</a>{% endfor %}
        </nav>
      </div>
      <figure>
        <a class="scala-research-visual" href="{{ visual.image | relative_url }}" aria-label="View full-size figure: {{ visual.caption | escape }}"><img src="{{ visual.image | relative_url }}" alt="{{ visual.alt | escape }}" width="{{ visual.width }}" height="{{ visual.height }}" loading="lazy" decoding="async"><span class="scala-research-zoom" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="5"/><path d="m12 12 5 5M8 5v6M5 8h6"/></svg></span></a>
        <figcaption><span class="scala-research-caption">{{ visual.caption | escape }}</span><span class="scala-research-credit"><a href="{% if visual.source contains '://' %}{{ visual.source }}{% else %}{{ visual.source | relative_url }}{% endif %}">{{ visual.credit | escape }}</a>{% if visual.reference_url %} · <a href="{% if visual.reference_url contains '://' %}{{ visual.reference_url }}{% else %}{{ visual.reference_url | relative_url }}{% endif %}">{{ visual.reference_label | escape }}</a>{% endif %}{% if visual.license %} · <a href="{{ visual.license_url }}">{{ visual.license }}</a>{% endif %}</span></figcaption>
      </figure>
    </section>
  {% endfor %}
  <section class="scala-research-initiatives" aria-labelledby="initiatives">
    <h2 id="initiatives">Initiatives and networks</h2>
    <ul class="scala-initiative-list">
      {% for initiative in site.data.research_initiatives %}
        <li>
          <h3><a href="{{ initiative.url }}">{{ initiative.name | escape }}</a></h3>
          <p>
            {% if initiative.links %}
              {% for link in initiative.links %}{% unless forloop.first %} · {% endunless %}<a href="{{ link.url }}" title="{{ link.title | escape }}">{{ link.label | escape }}</a>{% endfor %}
            {% else %}
              {{ initiative.description | escape }}
            {% endif %}
          </p>
        </li>
      {% endfor %}
    </ul>
  </section>
</div>

<nav class="scala-related-links" aria-label="More research">
  <a href="{{ '/software/' | relative_url }}">Software</a>
  <a href="{{ '/projects/' | relative_url }}">Research projects</a>
  <a href="{{ '/opportunities/' | relative_url }}">Opportunities</a>
</nav>
