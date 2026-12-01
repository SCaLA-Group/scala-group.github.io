---
layout: page
title: Opportunities
permalink: /opportunities/
nav: true
nav_order: 6
description: Research positions, visits, internships, and collaboration.
---

<div class="scala-opportunities" data-page-sections>
  {% assign opening = site.data.openings.structure_preserving_phd %}
  {% assign today = site.time | date: '%Y-%m-%d' %}
  {% if opening and today <= opening.application_deadline %}
  <section class="scala-featured-opening" aria-labelledby="featured-phd-position">
    <div>
      <p class="scala-eyebrow">Open PhD position · TU Delft</p>
      <h2 id="featured-phd-position"><a href="{{ opening.news_url | relative_url }}">{{ opening.title }}</a></h2>
      <p>{{ opening.summary }}</p>
      <p class="scala-opening-team">With <a href="https://www.linkedin.com/in/apalha/">Artur Palha</a>, <a href="https://www.linkedin.com/in/deepesh-t-84a380175/">Deepesh Toshniwal</a>, and <a href="{{ '/people/alexander-heinlein/' | relative_url }}">Alexander Heinlein</a>.</p>
    </div>
    <div class="scala-opening-application">
      <dl class="scala-opening-dates">
        <div><dt>Application deadline</dt><dd><time datetime="{{ opening.application_deadline }}">{{ opening.application_deadline | date: '%B %-d, %Y' }}</time></dd></div>
        <div><dt>Starting date</dt><dd><time datetime="{{ opening.starting_date }}">{{ opening.starting_date | date: '%B %-d, %Y' }}</time></dd></div>
      </dl>
      <a class="scala-button" href="{{ opening.application_url }}">Details &amp; apply</a>
    </div>
  </section>
  {% endif %}
  <div class="scala-opportunities-grid">
    <section aria-labelledby="student-opportunities">
      <h2 id="student-opportunities">Theses &amp; internships</h2>
      <div class="scala-opportunity-copy">
        <p>Our student projects cover numerical methods, scientific machine learning, and their applications.</p>
        <p>We generally do not offer funded in-person internships or master’s thesis projects. Funded opportunities are advertised as vacancies. We may also consider supervising projects remotely or hosting visiting students with external funding, such as an <a href="https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/traineeships-abroad-for-students">Erasmus+ traineeship grant</a>.</p>
        <p>When contacting us, include your degree program, relevant mathematics and programming experience, preferred dates, and research interests. These opportunities depend on a suitable project and available supervision.</p>
      </div>
      <ul class="scala-opportunity-links">
        <li><a href="{{ '/teaching/master-thesis-projects/' | relative_url }}">Master’s theses</a></li>
        <li><a href="{{ '/teaching/bachelor-thesis-projects/' | relative_url }}">Bachelor’s theses</a></li>
        <li><a href="{{ '/teaching/internships/' | relative_url }}">Internships</a></li>
      </ul>
    </section>

    <section aria-labelledby="research-positions">
      <h2 id="research-positions">PhD &amp; postdoctoral research</h2>
      <div class="scala-opportunity-copy">
        <p>Interested in developing scalable algorithms for scientific computing and machine learning?</p>
        <p>Explore advertised positions through TU Delft, or get in touch about research in SCaLA.</p>
      </div>
      <ul class="scala-opportunity-links">
        <li><a href="https://www.tudelft.nl/en/about-tu-delft/working-at-tu-delft">TU Delft vacancies</a></li>
        <li><a href="{{ '/research/' | relative_url }}">Our research</a></li>
      </ul>
    </section>

    <section aria-labelledby="visits-and-collaboration">
      <h2 id="visits-and-collaboration">Visits &amp; collaboration</h2>
      <div class="scala-opportunity-copy">
        <p>We welcome inquiries about research visits and collaborations across numerical analysis, scientific computing, high-performance computing, and machine learning.</p>
        <p>Contact us to discuss a visit or a joint research project.</p>
      </div>
      <ul class="scala-opportunity-links">
        <li><a href="{{ '/projects/' | relative_url }}">Collaborative projects</a></li>
        <li><a href="{{ '/group/' | relative_url }}">Meet the group</a></li>
      </ul>
    </section>

  </div>

  <section class="scala-opportunities-contact" aria-labelledby="contact">
    <div>
      <h2 id="contact">Get in touch</h2>
      <p>Contact <a href="{{ '/people/alexander-heinlein/' | relative_url }}">Alexander Heinlein</a> with a brief introduction, your research interests, and preferred timing.</p>
    </div>
    <a class="scala-button" href="mailto:a.heinlein@tudelft.nl">a.heinlein<wbr>@tudelft.nl</a>
  </section>
  <p class="scala-opportunities-location">Based at the Delft Institute of Applied Mathematics, TU Delft. <a href="{{ '/contact/#find-us' | relative_url }}">Location &amp; directions</a></p>
</div>
