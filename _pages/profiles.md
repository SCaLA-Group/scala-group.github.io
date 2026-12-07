---
layout: page
title: Group
permalink: /group/
nav: true
nav_order: 1
---

{% assign groups = 'faculty|postdoctoral researchers|phd candidates|master students|bachelor students|internship students|visitors|alumni' | split: '|' %}

<div class="scala-member-groups">
{% for group in groups %}
{% assign members = site.data.people | where: 'category', group %}
{% if members.size > 0 %}
<section class="scala-member-group" aria-labelledby="{{ group | slugify }}">
<h2 id="{{ group | slugify }}">{% case group %}{% when 'phd candidates' %}PhD candidates{% when 'master students' %}Master’s students{% when 'bachelor students' %}Bachelor’s students{% when 'internship students' %}Research interns{% else %}{{ group | capitalize }}{% endcase %}</h2>
<div class="scala-grid {% if group == 'alumni' %}scala-archive-grid{% else %}scala-people{% endif %}">
{% for member in members %}
{% assign member_project = site.data.member_projects[member.id] %}
{% assign teaching_project = site.data.teaching.projects | where: 'id', member_project.teaching_project_id | first %}
{% assign project_title = member_project.title | default: teaching_project.title %}
{% assign project_summary = member_project.summary | default: teaching_project.summary %}
{% if group == 'alumni' %}
<article class="scala-card scala-archive-card scala-alumni-card">
<h3><a href="{{ member.profile_url | relative_url }}">{{ member.name }}</a></h3>
<p class="scala-archive-meta">{{ member_project.kind | default: member.role | escape }}</p>
{% if project_title %}
<p class="scala-alumni-project"><a href="{{ member.profile_url | relative_url }}#project">{{ project_title | escape }}</a></p>
{% else %}
<a href="{{ member.profile_url | relative_url }}#project">Project details</a>
{% endif %}
</article>
{% else %}
<article class="scala-card" aria-labelledby="member-{{ member.id }}">
{% if member.photo %}
<img class="scala-portrait scala-portrait-card" data-portrait-initials="{{ member.initials | escape }}" src="{{ member.photo | relative_url }}" alt="{{ member.name }}" width="104" height="156" loading="lazy">
{% else %}
<div class="scala-avatar" aria-hidden="true">{{ member.initials }}</div>
{% endif %}
<div class="scala-member-details">
<div class="scala-member-heading">
<h3 id="member-{{ member.id }}"><a href="{{ member.profile_url | relative_url }}">{{ member.name }}</a></h3>
<p class="scala-role">{{ member.role }}</p>
{% if member.university %}<p class="scala-member-affiliation">{{ member.university }}</p>{% endif %}
</div>
<div class="scala-member-copy">
{% if project_title %}<p class="scala-member-topic">{{ project_title | escape }}</p>{% endif %}
{% assign normalized_project_title = project_title | downcase %}
{% assign normalized_member_note = member.note | downcase %}
{% if member.note %}{% unless normalized_project_title contains normalized_member_note %}<p class="scala-member-note">{% include linked_member_names.liquid names=member.note %}</p>{% endunless %}{% endif %}
</div>
<div class="scala-member-links">
<a href="{{ member.profile_url | relative_url }}#project">{{ member_project.link_label | default: 'Project' | escape }}</a>{% if member.website %}<a href="{{ member.website }}">External profile</a>{% endif %}
{% if member.email %}<a href="mailto:{{ member.email }}">Email</a>{% endif %}
</div>
</div>
</article>
{% endif %}
{% endfor %}

</div>

</section>
{% if group == 'faculty' %}
<aside class="scala-group-photos scala-group-photo-sidebar" id="group-photos" aria-label="Group photos">
<div class="scala-group-photo-grid">
{% for photo in site.data.group_photos %}
<figure>
<a href="{{ photo.original | relative_url }}" aria-label="View full-size photo: {{ photo.caption | escape }}">
<img src="{{ photo.image | relative_url }}" width="{{ photo.width }}" height="{{ photo.height }}" alt="{{ photo.alt | escape }}" loading="eager" decoding="async">
</a>
<figcaption>{{ photo.caption }} · November 2026</figcaption>
</figure>
{% endfor %}
</div>
</aside>
{% endif %}
{% endif %}
{% endfor %}
</div>
