---
title: Team
nav:
  order: 3
  tooltip: About our team
---

# {% include icon.html icon="fa-solid fa-users" %}Team

Proudly introducing the people behind our research: the current members and alumni of the Computational Materials Laboratory, past and present, who have shaped the lab into what it is today.
{: .intro}

{% include section.html %}

Management
{: .intro}

{% include list.html data="members" component="portrait" filter="group == 'principal'" %}
{% include list.html data="members" component="portrait" filter="group == 'management'" %}

{% include section.html %}

Active Members
{: .intro}


{% include list.html data="members" component="portrait" filter="group == 'active' and role == 'master'" %}
{% include list.html data="members" component="portrait" filter="group == 'active' and role == 'undergrad'" %}
{% include list.html data="members" component="portrait" filter="group == 'active' and role == 'intern'" %}

{% include section.html %}

Alumni
{: .intro}

{% assign alumni = site.members | where: "group", "alumni" %}
{% assign years = alumni | map: "year" | uniq | sort | reverse %}
{% assign roles = "postdoc,phd,master,undergrad,intern" | split: "," %}

{% for year in years %}
### Class of {{year}}

{% for role in roles %}
{% capture rolefilter %}group == 'alumni' and year == {{year}} and role == '{{role}}'{% endcapture %}
{% include list.html data="members" component="portrait" filter=rolefilter rows="1" %}
{% endfor %}
{% endfor %}

{% include section.html %}

