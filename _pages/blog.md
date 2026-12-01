---
layout: page
title: Blog
permalink: /blog/
description: Stories from workshops, conferences, and our research community.
nav: true
nav_order: 5.5
blog_filters: true
---

{% capture blog_link_icon %}<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="8.25"/><path d="m8.5 6.5 3.5 3.5-3.5 3.5"/></svg>{% endcapture %}

<div class="scala-blog-browser" data-blog-browser data-blog-tag-aliases="{{ site.data.blog_tag_aliases | jsonify | escape }}">
  <form class="scala-blog-filters" role="search" aria-label="Blog posts" data-blog-filters hidden>
    <div class="scala-blog-filter-fields">
      <div class="scala-blog-query">
        <label for="blog-query">Search posts</label>
        <input id="blog-query" type="search" name="q" placeholder="Title, topic, person, or keyword" aria-controls="blog-posts" autocomplete="off">
      </div>
      <div>
        <label for="blog-category">Category</label>
        <select id="blog-category" name="category" aria-controls="blog-posts">
          <option value="">All categories</option>
          {% assign blog_categories = site.categories | sort %}
          {% for category in blog_categories %}<option value="{{ category[0] | escape }}">{{ category[0] | escape }}</option>{% endfor %}
        </select>
      </div>
      <div>
        <label for="blog-tag">Tag</label>
        <select id="blog-tag" name="tag" aria-controls="blog-posts">
          <option value="">All tags</option>
          {% assign blog_tags = site.tags | sort %}
          {% assign listed_tags = '|' %}
          {% for tag in blog_tags %}
            {% assign tag_key = tag[0] %}
            {% assign tag_key = site.data.blog_tag_aliases[tag_key] | default: tag_key %}
            {% assign tag_token = tag_key | prepend: '|' | append: '|' %}
            {% unless listed_tags contains tag_token %}<option value="{{ tag_key | escape }}">{{ site.data.tag_labels[tag_key] | default: tag_key | escape }}</option>{% endunless %}
            {% assign listed_tags = listed_tags | append: tag_key | append: '|' %}
          {% endfor %}
        </select>
      </div>
      <div>
        <label for="blog-year">Year</label>
        <select id="blog-year" name="year" aria-controls="blog-posts">
          <option value="">All years</option>
          {% assign previous_year = '' %}
          {% for post in site.posts %}
            {% assign post_year = post.date | date: '%Y' %}
            {% unless post_year == previous_year %}<option value="{{ post_year }}">{{ post_year }}</option>{% endunless %}
            {% assign previous_year = post_year %}
          {% endfor %}
        </select>
      </div>
    </div>
    <div class="scala-blog-filter-summary">
      <p data-blog-count role="status" aria-live="polite" aria-atomic="true"></p>
      <button type="button" data-blog-clear>Clear filters</button>
    </div>
  </form>
  <p class="scala-blog-empty" data-blog-empty hidden>No posts match your filters. Try another search or clear the filters.</p>
  <div id="blog-posts" class="scala-blog-grid">
  {% for post in site.posts %}
    {% capture blog_text %}{{ post.title }} {{ post.description }} {{ post.author }} {{ post.content | strip_html }} {{ post.categories | join: ' ' }} {% for tag in post.tags %}{{ tag }} {{ site.data.tag_labels[tag] }} {% endfor %}{{ post.date | date: '%Y' }}{% endcapture %}
    <article class="scala-blog-card" data-blog-post data-blog-text="{{ blog_text | normalize_whitespace | escape }}" data-blog-tags="{{ post.tags | jsonify | escape }}" data-blog-categories="{{ post.categories | jsonify | escape }}" data-blog-year="{{ post.date | date: '%Y' }}">
      {% if post.thumbnail %}
      <a href="{{ post.url | relative_url }}" tabindex="-1" aria-hidden="true"><img src="{{ post.thumbnail | relative_url }}" alt="" width="1181" height="786" loading="lazy" decoding="async"></a>
      {% endif %}
      <div class="scala-blog-card-body">
        <a class="scala-blog-card-arrow" href="{{ post.url | relative_url }}" aria-label="Read post: {{ post.title | escape }}">{{ blog_link_icon }}</a>
        <p class="scala-home-meta"><time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%B %-d, %Y' }}</time> · {{ post.categories | join: ', ' }}</p>
        <h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2>
        <p>{{ post.description }}</p>
        {% if post.tags.size > 0 %}
          <ul class="scala-blog-tags" aria-label="Post tags">
            {% for tag in post.tags %}
              {% assign display_tag = site.data.blog_tag_aliases[tag] | default: tag %}
              <li><a href="{{ tag | slugify | prepend: '/blog/tag/' | relative_url }}" data-blog-tag="{{ display_tag | escape }}">{{ site.data.tag_labels[display_tag] | default: display_tag | escape }}</a></li>
            {% endfor %}
          </ul>
        {% endif %}
      </div>
    </article>
  {% endfor %}
</div>

</div>
