---
layout: post
title: Group photo session on the TU Delft campus
date: 2026-11-23
last_modified_at: 2026-11-28
permalink: /blog/2026/group-photos/
description: We met for a group photo session on the TU Delft campus on November 23, 2026.
thumbnail: /assets/img/group/scala-group-tu-delft-2026-11-23.jpg
photo_reuse_basis: Use on the group website confirmed by Alexander Heinlein on November 29, 2026; no public license asserted
categories: Community
tags: community tudelft photos
author: Alexander Heinlein
published: true
giscus_comments: false
related_posts: false
---

On **November 23, 2026**, we took new group photos outside the Aula, by the TU Delft letters, and among the autumn trees on campus.

<div class="scala-group-photos scala-group-photo-story">
  <figure class="scala-group-photo-hero">
    <a href="{{ '/assets/img/group/originals/DSC00882-20261123.jpeg' | relative_url }}" aria-label="View full-size group photo by the TU Delft letters">
      <img src="{{ '/assets/img/group/scala-group-tu-delft-2026-11-23.jpg' | relative_url }}" width="1600" height="1095" alt="Group members gathered behind the TU Delft letters outside the Aula." loading="eager" decoding="async">
    </a>
    <figcaption>By the TU Delft letters outside the Aula.</figcaption>
  </figure>
  <div class="scala-group-photo-grid">
    {% for photo in site.data.group_photos %}
      <figure>
        <a href="{{ photo.original | relative_url }}" aria-label="View full-size photo: {{ photo.caption | escape }}">
          <img src="{{ photo.image | relative_url }}" width="{{ photo.width }}" height="{{ photo.height }}" alt="{{ photo.alt | escape }}" loading="lazy" decoding="async">
        </a>
        <figcaption>{{ photo.caption }}.</figcaption>
      </figure>
    {% endfor %}
  </div>
</div>

[Meet the group]({{ '/group/' | relative_url }}) and explore the projects our members are working on.
