---
layout: research
permalink: /
title: "Shiyue Zhao — Autonomous Driving and Robotics"
excerpt: "Shiyue Zhao’s research on autonomous driving, collision avoidance and vehicle control. Explore the Extreme Driving Dataset, experiments, open-source tools and publications."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---
<section class="hero" id="home" aria-labelledby="hero-name">
  <div class="hero-copy">
    <p class="eyebrow">Huawei · Embodied Intelligence</p>
    <div class="name-lockup">
      <h1 id="hero-name">Shiyue <em>Zhao</em></h1>
      <span class="chinese-name" lang="zh">赵世越</span>
    </div>
    <p class="lead">Autonomous driving and robotics</p>
    <p class="bio">At Huawei, I work on <a href="#embodied-intelligence">embodied intelligence</a>, focusing on ultra-long-horizon task decomposition and long-term memory for robots.</p>
    <p class="bio">My research at Tsinghua focused on <a href="#shared-driving">human–machine collaboration for collision avoidance</a> and <a href="#drift-control">drift control</a> for autonomous electric vehicles.</p>
    <p class="bio meta-bio">Ph.D., Tsinghua University (2026) · Former visiting scholar, University of Michigan</p>
    <div class="links">
      <a class="button" href="#research">Selected projects ↓</a>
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
  </figure>
</section>

<section class="section" id="research" aria-labelledby="heading-research">
  <h2 id="heading-research" class="sr-only">Selected projects</h2>
  <article class="dataset" id="selected-work">
    <div class="dataset-copy">
      <span class="tag">01 / Tsinghua University</span>
      <h3>Extreme Driving Dataset</h3>
      <p>Our team recorded 589 episodes across six driving scenarios, including emergency maneuvers, rain and snow. Images, depth, LiDAR and vehicle dynamics are synchronized at 4 Hz.</p>
      <div class="dataset-links">
        <a class="dataset-btn" href="https://sean-shiyuez.github.io/extreme-driving-dataset-web/" target="_blank" rel="noopener">Project page ↗</a>
        <a class="dataset-link" href="https://huggingface.co/datasets/Stary108/Extreme_Driving_Conditions_Dataset" target="_blank" rel="noopener">Hugging Face ↗</a>
        <a class="dataset-link" href="#driving-demos">Demos ↓</a>
      </div>
    </div>
    <img src="{{ '/images/driving-platform.jpg' | relative_url }}" alt="Tsinghua University’s instrumented test vehicle on the track" width="1672" height="978">
  </article>

  <div class="section-head">
    <h2>Driving safety and control</h2>
    <span class="section-index">02 / Selected papers</span>
  </div>
  <div class="featured">
    <article class="feature" id="shared-driving">
      <span class="tag">Safety &amp; human–machine interaction · 2026</span>
      <h3>Shared driving for collision avoidance</h3>
      <p>When should a vehicle intervene to avoid a collision? We used Hamilton–Jacobi reachability to study how a driver and a vehicle can share control. <em>Accident Analysis &amp; Prevention</em>.</p>
      <div class="card-links">
        <a href="https://drive.google.com/file/d/1zrZ0ZPJS5UX9MVdQ6cAzYre4s9EQJ_jt/view" target="_blank" rel="noopener">Read the paper ↗</a>
      </div>
    </article>
    <article class="feature" id="drift-control">
      <span class="tag">Learning &amp; vehicle control · 2025</span>
      <h3>Drift cornering in the real world</h3>
      <p>We developed a controller for drift cornering and tested it on an electric vehicle. <em>IEEE Transactions on Industrial Electronics</em>.</p>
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
  <div class="demos" id="driving-demos">
    <div class="demo-copy">
      <h3>Trajectory prediction</h3>
      <p>Compare the predicted path in blue with the recorded path in green for three clips from the Extreme Driving Dataset.</p>
      <div class="demo-controls" role="group" aria-label="Select a driving clip" hidden></div>
    </div>
    <div class="demo-videos">
      <video controls muted loop playsinline preload="metadata" aria-label="Emergency avoidance" src="videos/Critical_Driving2_h264.mp4"></video>
      <video controls muted loop playsinline preload="metadata" aria-label="Right turn" src="videos/Complex_Traffic_Driving1_h264.mp4"></video>
      <video controls muted loop playsinline preload="metadata" aria-label="Snow" src="videos/snow_h264.mp4"></video>
    </div>
  </div>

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

<section class="embodied-note" id="embodied-intelligence" aria-labelledby="heading-embodied">
  <div>
    <span class="tag">Current research</span>
    <h2 id="heading-embodied">Embodied intelligence</h2>
    <p>I also studied task decomposition and long-term memory during my time at university.</p>
    <p><strong>Task decomposition.</strong> How can a robot break down a goal like tidying an entire home or cooking a meal into smaller steps and resume after an interruption?</p>
    <p><strong>Long-term memory.</strong> If you tell a robot where the keys belong today, how can it remember next week and adapt when you choose a new spot?</p>
  </div>
  <img src="{{ '/images/home-plan.svg' | relative_url }}" width="260" height="178" alt="">
</section>

<section class="section" id="news" aria-labelledby="heading-news">
  <div class="section-head">
    <h2 id="heading-news">Research updates</h2>
    <span class="section-index">04 / News</span>
  </div>
  <p class="news-current">In May 2026, our team released the <a href="#selected-work">Extreme Driving Dataset</a> for research on autonomous driving and vehicle dynamics.</p>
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
    <p>I welcome discussions about autonomous driving, vehicle dynamics, reinforcement learning and robotics.</p>
  </div>
  <a class="button" href="mailto:Stary132@163.com">Stary132@163.com ↗</a>
</section>
