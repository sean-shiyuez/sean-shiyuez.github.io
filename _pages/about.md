---
layout: research
permalink: /
title: "Shiyue Zhao — Embodied Intelligence"
excerpt: "Shiyue Zhao at Huawei. Research in embodied intelligence, with a background in VLA systems, robot decision-making and control, and reinforcement learning."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---
<section class="hero" id="home" aria-labelledby="hero-name">
  <div class="hero-copy">
    <p class="eyebrow">Huawei · Embodied Intelligence</p>
    <div class="name-lockup">
      <h1 id="hero-name">Shiyue Zhao</h1>
      <span class="chinese-name" lang="zh">赵世越</span>
    </div>
    <p class="lead">Learning to act in the physical world.</p>
    <p class="bio">I am currently at <strong>Huawei</strong>, working on <strong>embodied intelligence</strong>. My research background connects vision-language-action (VLA) systems, robot decision-making and control, and reinforcement learning.</p>
    <p class="bio meta-bio">Ph.D., Tsinghua University (2026) · Former Visiting Scholar, University of Michigan, Ann Arbor.</p>
    <div class="links">
      <a class="button" href="#research">Explore research ↓</a>
      <a class="text-link" href="https://scholar.google.com.hk/citations?user=3OsNp5wAAAAJ&amp;hl=en" target="_blank" rel="noopener">Google Scholar ↗</a>
      <a class="text-link" href="https://github.com/sean-shiyuez" target="_blank" rel="noopener">GitHub ↗</a>
      <a class="text-link" href="https://www.researchgate.net/profile/Shiyue-Zhao" target="_blank" rel="noopener">ResearchGate ↗</a>
      <a class="text-link" href="mailto:Stary132@163.com">Email ↗</a>
    </div>
  </div>
  <figure class="portrait">
    <div class="portrait-frame">
      <img src="{{ '/images/Photo_Sean.png' | relative_url }}" alt="Portrait of Shiyue Zhao" width="270" height="338">
    </div>
    <figcaption>Research · Learning · Real-world systems</figcaption>
  </figure>
</section>

<section class="section" id="research" aria-labelledby="heading-research">
  <div class="section-head">
    <h2 id="heading-research">Research interests</h2>
    <span class="section-index">01 / Directions</span>
  </div>
  <p class="section-intro">My current focus is embodied intelligence, building on earlier work in autonomous driving, wheeled robots, and learning-based control.</p>
  <div class="research-grid">
    <article class="research-card">
      <span class="number">01 — CURRENT FOCUS</span>
      <h3>Embodied intelligence</h3>
      <p>Intelligent systems that connect perception and action through interaction with the physical world.</p>
    </article>
    <article class="research-card">
      <span class="number">02 — MODELS &amp; DATA</span>
      <h3>Vision, language &amp; action</h3>
      <p>VLA systems and multimodal driving data, connecting visual observations with decision-making and control.</p>
    </article>
    <article class="research-card">
      <span class="number">03 — LEARNING &amp; CONTROL</span>
      <h3>Reliable robot behavior</h3>
      <p>Reinforcement learning, safety-aware decisions, and control for wheeled robots and autonomous vehicles.</p>
    </article>
  </div>
</section>

<section class="section" id="selected-work" aria-labelledby="heading-selected">
  <div class="section-head">
    <h2 id="heading-selected">Selected work</h2>
    <span class="section-index">02 / From methods to real vehicles</span>
  </div>
  <div class="featured">
    <article class="feature">
      <span class="tag">Safety &amp; human–machine interaction · 2026</span>
      <h3>Shared driving for collision avoidance</h3>
      <p>Human–machine shared driving based on Hamilton–Jacobi reachability, published in <em>Accident Analysis &amp; Prevention</em>.</p>
      <div class="card-links">
        <a href="https://drive.google.com/file/d/1zrZ0ZPJS5UX9MVdQ6cAzYre4s9EQJ_jt/view" target="_blank" rel="noopener">Read the paper ↗</a>
      </div>
    </article>
    <article class="feature">
      <span class="tag">Learning &amp; vehicle control · 2025</span>
      <h3>Drift cornering in the real world</h3>
      <p>Drift cornering control and real-vehicle deployment for electric vehicles, published in <em>IEEE Transactions on Industrial Electronics</em>.</p>
      <div class="card-links">
        <a href="https://drive.google.com/file/d/1GrKSinggEeKKaEKbSS2YadCUwpVo8Nam/view" target="_blank" rel="noopener">Read the paper ↗</a>
        <a href="https://www.youtube.com/watch?v=5wp67FcpfL8" target="_blank" rel="noopener">Watch experiments ↗</a>
      </div>
    </article>
  </div>
</section>

<section class="section" id="projects" aria-labelledby="heading-projects">
  <div class="section-head">
    <h2 id="heading-projects">Open source &amp; datasets</h2>
    <span class="section-index">03 / Resources for research</span>
  </div>
  <article class="dataset">
    <div class="dataset-head">
      <div>
        <span class="tag">Featured dataset · Multimodal driving</span>
        <h3>Extreme Driving Dataset</h3>
        <p>Driving observations paired with rich chassis dynamics, including raw IMU and GPS heading, for limit-handling research and VLA model training. Six scenario categories span normal driving, complex traffic, critical situations, low light, rain, and snow.</p>
      </div>
      <div class="dataset-links">
        <a class="dataset-btn" href="https://sean-shiyuez.github.io/extreme-driving-dataset-web/" target="_blank" rel="noopener">Explore the project ↗</a>
        <a class="dataset-link" href="https://huggingface.co/datasets/Stary108/Extreme_Driving_Conditions_Dataset" target="_blank" rel="noopener">Dataset on Hugging Face ↗</a>
      </div>
    </div>
    <div class="video-grid">
      <figure>
        <video controls muted loop playsinline preload="none" aria-label="Complex traffic driving example">
          <source src="videos/Complex_Traffic_Driving1_h264.mp4" type="video/mp4">
        </video>
        <figcaption>01 / Complex traffic</figcaption>
      </figure>
      <figure>
        <video controls muted loop playsinline preload="none" aria-label="Critical driving example">
          <source src="videos/Critical_Driving2_h264.mp4" type="video/mp4">
        </video>
        <figcaption>02 / Critical driving</figcaption>
      </figure>
      <figure>
        <video controls muted loop playsinline preload="none" aria-label="Snow driving example">
          <source src="videos/snow_h264.mp4" type="video/mp4">
        </video>
        <figcaption>03 / Snow driving</figcaption>
      </figure>
    </div>
  </article>

  <div class="project-grid">
    <article class="project-card">
      <span class="tag">Simulation</span>
      <h3>Vehicle dynamics model</h3>
      <p>A Python model with validated high-fidelity tire simulation for conventional and drift driving.</p>
      <a href="https://github.com/sean-shiyuez/High-Accuracy-Vehicle-Dynamic-Model" target="_blank" rel="noopener">View repository ↗</a>
    </article>
    <article class="project-card">
      <span class="tag">Reinforcement learning</span>
      <h3>CarSim–Python co-simulation</h3>
      <p>A Simulink bridge connecting CarSim and Python for vehicle reinforcement learning research.</p>
      <a href="https://github.com/sean-shiyuez/Carsim_python_RL" target="_blank" rel="noopener">View repository ↗</a>
    </article>
    <article class="project-card">
      <span class="tag">Visual perception</span>
      <h3>Extreme Road Image Dataset</h3>
      <p>Road surface images for research on tire–road friction coefficient estimation.</p>
      <a href="https://github.com/sean-shiyuez/Extreme-Road-Image-Dataset" target="_blank" rel="noopener">Explore dataset ↗</a>
    </article>
  </div>
</section>

<section class="section" id="news" aria-labelledby="heading-news">
  <div class="section-head">
    <h2 id="heading-news">Research updates</h2>
    <span class="section-index">04 / News</span>
  </div>
  <p class="news-current"><strong>Current:</strong> I am at Huawei, working on embodied intelligence.</p>
  <details class="news-archive">
    <summary>Research news archive · 2024–2026</summary>
    <div class="news-list">
{% capture news %}{% include_relative includes/news.md %}{% endcapture %}{{ news | remove_first: '# 🔥 News' | markdownify }}
    </div>
  </details>
</section>

<section class="section" id="publications" aria-labelledby="heading-publications">
  <div class="section-head">
    <h2 id="heading-publications">Publications</h2>
    <span class="section-index">05 / Journal &amp; conference papers</span>
  </div>
  <div class="publication-controls">
    <div class="publication-tools">
      <label class="sr-only" for="publication-search">Search publications</label>
      <input id="publication-search" type="search" placeholder="Search title, author, venue, or year…" autocomplete="off">
      <span id="publication-count" aria-live="polite"></span>
    </div>
    <div class="publication-filters" role="group" aria-label="Filter publications by category">
      <button type="button" class="filter-pill is-active" data-filter="all" aria-pressed="true">All</button>
      <button type="button" class="filter-pill" data-filter="journal" aria-pressed="false">Journal</button>
      <button type="button" class="filter-pill" data-filter="conference" aria-pressed="false">Conference</button>
    </div>
  </div>
  <p id="no-papers" class="empty-state" hidden>No matching papers. Try another title, author, venue, or year.</p>
  <div class="publication-list">
{% capture publications %}{% include_relative includes/pub.md %}{% endcapture %}{{ publications | remove_first: '# 📝 Publications' | markdownify }}
  </div>
</section>

<section class="section" id="background" aria-labelledby="heading-background">
  <div class="section-head">
    <h2 id="heading-background">Background &amp; community</h2>
    <span class="section-index">06 / Academic journey</span>
  </div>
  <div class="background-grid">
    <div>
      <h3>Experience &amp; education</h3>
      <ol class="timeline">
        <li>
          <time>Current</time>
          <strong>Huawei</strong>
          <span>Research in embodied intelligence</span>
        </li>
        <li>
          <time>2021.08 — 2026.06</time>
          <strong>Ph.D. · Tsinghua University</strong>
          <span>School of Vehicle and Mobility<br>Advisor: <a href="https://www.svm.tsinghua.edu.cn/essay/74/1858.html" target="_blank" rel="noopener">Prof. Junzhi Zhang</a></span>
        </li>
        <li>
          <time>2024.10 — 2025.09</time>
          <strong>Visiting Scholar · University of Michigan</strong>
          <span>Next Generation Mobility Systems Lab, Ann Arbor<br>Host: <a href="https://cee.engin.umich.edu/people/masoud-neda/" target="_blank" rel="noopener">Dr. Neda Masoud</a></span>
        </li>
        <li>
          <time>2017.08 — 2021.06</time>
          <strong>Bachelor of Engineering · Central South University</strong>
          <span>School of Traffic and Transportation Engineering</span>
        </li>
      </ol>
      <div class="services">
        <h3>Academic service</h3>
        <div class="service-group">
          <h4>Journal reviewer</h4>
          <ul>
            <li>ISA Transactions</li>
            <li>IEEE Transactions on Industrial Electronics</li>
            <li>Proceedings of the Institution of Mechanical Engineers, Part D: Journal of Automobile Engineering</li>
            <li>Scientific Reports</li>
          </ul>
        </div>
        <div class="service-group">
          <h4>Conference reviewer</h4>
          <ul>
            <li>Chinese Automation Congress</li>
            <li>IEEE International Conference on Unmanned Systems</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="honors">
      <h3>Honors &amp; awards</h3>
{% capture honors %}{% include_relative includes/honors.md %}{% endcapture %}{{ honors | remove_first: '# 🎖 Honors and Awards' | markdownify }}
    </div>
  </div>
</section>

<section class="section" id="playground" aria-labelledby="heading-playground">
  <div class="section-head">
    <h2 id="heading-playground">Beyond the papers</h2>
    <span class="section-index">07 / Creative experiments</span>
  </div>
  <p class="section-intro">Small explorations in interactive graphics and generative art.</p>
{% capture playground %}{% include_relative includes/playground.md %}{% endcapture %}{{ playground | remove_first: '# 🧪 AI Playground' | remove_first: 'Fun, interactive AI / generative-art experiments I built.' | markdownify }}
</section>

<section class="contact" id="contact" aria-labelledby="heading-contact">
  <div>
    <p class="eyebrow">Get in touch</p>
    <h2 id="heading-contact">Let’s exchange ideas.</h2>
    <p>I welcome academic discussions on embodied intelligence, VLA systems, robotics, and reinforcement learning.</p>
  </div>
  <a class="button" href="mailto:Stary132@163.com">Stary132@163.com ↗</a>
</section>
