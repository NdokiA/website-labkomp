---
title: Projects
nav:
 order: 2
 tooltip: Software, datasets, and more
---

# {% include icon.html icon="fa-solid fa-wrench" %}Projects

{% include section.html %}

## Featured

{% include list.html component="project" data="projects" filter="group == 'featured'" style="rich" rows="4" %}

{% include section.html %}

## More

{% include list.html component="project" data="projects" filter="!group" style="rich" rows="4" %}
