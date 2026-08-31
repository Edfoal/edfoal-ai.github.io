// ═══════════════════════════════════════════════
//  EdFoal — Global Scripts
// ═══════════════════════════════════════════════

// ── Form submission handling ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    console.log('Form submitted');
  });
}

// ── Smooth scroll for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── Testimonial carousel (home page) ──
document.addEventListener('DOMContentLoaded', function () {
  const cardsContainer = document.querySelector('.testimonial-cards');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (cardsContainer && prevBtn && nextBtn) {
    const scrollAmount = 320;

    nextBtn.addEventListener('click', () => {
      cardsContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
      cardsContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    function autoScroll() {
      if (cardsContainer.scrollLeft + cardsContainer.clientWidth >= cardsContainer.scrollWidth) {
        cardsContainer.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        cardsContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }

    setInterval(autoScroll, 30000);
  }
});


// ═══════════════════════════════════════════════
//  Case Study Detail — Dynamic Content Loader
// ═══════════════════════════════════════════════

const caseStudiesData = {
  1: {
    num: '01',
    image: '../assets/image/casestudies/cs-ivr-automation.png',
    problemImage: '../assets/image/casestudies/verifying.png',
    industry: 'Mortgage & Loan Processing',
    geo: 'India',
    title: 'AI IVR Automation for Mortgage Verification',
    tagline: 'A leading mortgage servicer was spending 20–30 minutes per verification call. We cut that to under 5 minutes — with no human involvement.',
    stats: [
      { val: '80%', label: 'Faster per verification' },
      { val: '60%', label: 'Cost reduction' },
      { val: '3×', label: 'Processing capacity' }
    ],
    sections: [
      {
        heading: 'The Problem',
        text: 'Verifying mortgage accounts required human operators to call bank helplines, navigate complex IVR menus, wait for responses, and manually record data. At high volume, this was slow, expensive, and impossible to scale without hiring.',
        problemBox: {
          title: 'What was breaking',
          items: [
            '20–30 minutes per verification call, every call, every day',
            '100% human dependency — operators tied up on hold',
            '3–5% data entry error rate causing re-verifications',
            'Scaling meant hiring more operators — costs compounded'
          ]
        }
      },
      {
        heading: 'What We Built',
        text: 'An AI-powered IVR automation engine that handles the entire verification workflow autonomously — from dialing the bank helpline to extracting data and updating the mortgage system.',
        solutionBox: {
          title: 'The system',
          items: [
            'Automated call dialing with intelligent retry logic',
            'Hybrid DTMF + speech recognition to navigate any bank IVR',
            'NLP-powered data extraction — balance, status, due dates, account details',
            'Real-time validation and direct entry into the mortgage processing system',
            'Full audit logging — recordings, transcriptions, extracted data — for compliance',
            'Smart exception flagging when human review is genuinely needed'
          ]
        }
      },
      {
        heading: 'Results',
        resultsTable: {
          headers: ['Metric', 'Before', 'After'],
          rows: [
            ['Average verification time', '20–30 minutes', 'Under 5 minutes'],
            ['Human involvement', '100% manual', 'Less than 10%'],
            ['Data capture error rate', '3–5%', 'Below 1%'],
            ['Cost per verification', 'Baseline', '60% reduction'],
            ['Processing capacity', 'Limited by team size', '3× without new hires']
          ]
        }
      },
      {
        heading: 'Client Feedback',
        quote: {
          text: '"EdFoal\'s AI-IVR system transformed how we handle mortgage verifications. Our teams now focus on high-value tasks while the AI handles repetitive work with speed and accuracy."',
          attribution: '— Operations Lead, Leading Mortgage Services Provider (name withheld)'
        }
      }
    ],
    cta: {
      text: 'Running manual verification workflows?',
      sub: 'We can automate this in 4–6 weeks.',
      mailto: './contactus.html',
      btnText: 'Book a free audit →'
    }
  },

  2: {
    num: '02',
    image: '../assets/image/casestudies/cs-web-scraping.png',
    problemImage: '../assets/image/casestudies/Whatwasbreaking.png',
    industry: 'Mortgage & Foreclosure',
    geo: 'United States',
    title: 'AI Web Scraping for Foreclosure Lead Discovery',
    tagline: 'A US mortgage services company spent 4–6 hours every day manually checking government websites for foreclosure listings. We brought that down to 5 minutes.',
    stats: [
      { val: '98%', label: 'Less manual work' },
      { val: '99%', label: 'Data accuracy' },
      { val: '5 min', label: 'Daily processing time' }
    ],
    sections: [
      {
        heading: 'The Problem',
        text: 'Foreclosure notices are published daily across dozens of US government websites in unstructured formats. The client\'s team was spending half their day manually reading, filtering, and copying this data into spreadsheets — a process that was slow, error-prone, and impossible to scale.',
        problemBox: {
          title: 'What was breaking',
          items: [
            '4–6 hours of manual data collection every single day',
            '3–5 team members tied up on repetitive data entry',
            '~85% data accuracy — opportunities missed due to errors',
            'Slower than competitors who were getting to listings first'
          ]
        }
      },
      {
        heading: 'What We Built',
        text: 'A custom AI-powered scraping platform that monitors all relevant government websites in real time, identifies valid foreclosure notices, and delivers clean structured data — automatically, every day.',
        solutionBox: {
          title: 'The system',
          items: [
            'Continuous automated monitoring of multiple government websites',
            'AI filtering to identify only valid foreclosure and auction notices',
            'NLP-powered extraction — auction date, lender, property address, notice details',
            'Clean CSV and JSON output, ready for CRM or analytics integration',
            'Compliant scraping — rate limits, session management, CAPTCHA handling',
            'Runs on standard Mac or Windows — no infrastructure investment needed'
          ]
        }
      },
      {
        heading: 'Results',
        resultsTable: {
          headers: ['Metric', 'Before', 'After'],
          rows: [
            ['Daily processing time', '4–6 hours', '~5 minutes'],
            ['Team members required', '3–5 people', '1 person'],
            ['Data accuracy', '~85%', '99%'],
            ['Missed leads', 'Occasional', 'Zero'],
            ['Infrastructure cost', 'Significant', 'None']
          ]
        }
      },
      {
        heading: 'Built in 4 Weeks',
        text: 'From kick-off to deployment in four weeks. Two optimisation cycles using real foreclosure notice samples improved keyword recognition, filtering accuracy, and field-level extraction. The client was processing live data in their first week of operation.'
      }
    ],
    cta: {
      text: 'Spending hours on manual data collection?',
      sub: 'We can automate it in under 4 weeks.',
      mailto: './contactus.html',
      btnText: 'Book a free audit →'
    }
  },

  3: {
    num: '03',
    image: '../assets/image/casestudies/cs-ai-strategy.png',
    problemImage: '../assets/image/casestudies/exe.png',
    industry: 'Insurance',
    geo: 'United Kingdom',
    title: 'Enterprise AI Strategy for a UK Insurance Firm',
    tagline: 'A senior executive at a major UK insurer needed to cut through the AI noise and build a credible roadmap. We delivered a board-ready strategy in two months.',
    stats: [
      { val: '2 mo', label: 'Strategy engagement' },
      { val: '3', label: 'Horizon framework' },
      { val: 'Board', label: 'Ready presentation' }
    ],
    sections: [
      {
        heading: 'The Situation',
        text: 'The executive was facing pressure from the board to define an AI strategy — but was overwhelmed by conflicting advice from vendors, consultants, and internal stakeholders. They needed a practical, credible roadmap grounded in their actual operations, not vendor hype.',
        problemBox: {
          title: 'What they were dealing with',
          items: [
            'No clear AI adoption strategy despite board-level pressure',
            'Conflicting information from multiple AI vendors and consultants',
            'Difficulty identifying use cases with genuine, measurable ROI',
            'Uncertainty about AI\'s impact on existing teams and processes'
          ]
        }
      },
      {
        heading: 'Our Approach',
        text: 'We ran a two-month AI discovery and strategy engagement. This involved mapping business units and operational processes, analysing efficiency gaps, identifying AI opportunities across departments, and evaluating each for feasibility, cost, and business impact. Every opportunity was placed into one of three strategic horizons to make prioritisation clear and defensible at board level.',
        solutionBox: {
          title: 'Three-horizon framework',
          items: [
            'Immediate wins — process automation, data analysis, productivity improvements. Fast ROI, minimal disruption.',
            'Transformational initiatives — higher ROI, but requiring process redesign and change management.',
            'Future innovation — cutting-edge capabilities to build long-term competitive advantage.'
          ]
        }
      },
      {
        heading: 'The Outcome',
        text: 'The executive received a comprehensive AI adoption roadmap — short-term initiatives, mid-term transformation programmes, and a long-term innovation strategy — all supported by implementation timelines and ROI projections. The strategy was presented to senior management and approved. Following the strategy engagement, the company retained EdFoal to implement several of the immediate AI initiatives identified in the roadmap.'
      }
    ],
    cta: {
      text: 'Need a credible AI strategy for your organisation?',
      sub: 'We deliver board-ready roadmaps in 6–8 weeks.',
      mailto: './contactus.html',
      btnText: 'Start the conversation →'
    }
  },

  4: {
    num: '04',
    image: '../assets/image/casestudies/cs-product-strategy.png',
    problemImage: '../assets/image/casestudies/genai.png',


    industry: 'Technology Startups',
    geo: 'Global',
    title: 'AI Product Strategy for Gen AI Startups',
    tagline: 'Multiple early-stage founders came to us with promising Gen AI concepts but no clear path to product-market fit. We helped them validate, refine, and roadmap their ideas into fundable, buildable products.',
    stats: [
      { val: '100%', label: 'Concepts validated' },
      { val: '↓', label: 'Product risk reduced' },
      { val: 'GTM', label: 'Ready roadmaps' }
    ],
    sections: [
      {
        heading: 'The Challenge Startups Face',
        text: 'Building a Gen AI product is deceptively easy to start and deceptively hard to get right. Most early-stage founders are strong on the idea but uncertain about technical feasibility, real market demand, and where to draw the line on scope. Without clarity on these, they over-build in the wrong direction.',
        problemBox: {
          title: 'Common pitfalls',
          items: [
            'Building technically impressive products with no clear buyer',
            'Uncertainty about what current AI models can actually do reliably',
            'No structured roadmap — features added based on gut feel',
            'Lack of differentiation in an increasingly crowded AI product market'
          ]
        }
      },
      {
        heading: 'Our Process',
        text: 'We work closely with founders through a structured advisory process that covers technical feasibility, market validation, product refinement, and go-to-market planning — delivered over focused sessions rather than endless consultancy cycles.',
        solutionBox: {
          title: 'What we deliver',
          items: [
            'Technical feasibility analysis — what current AI can and cannot do reliably for your use case',
            'Market and competitive analysis — is this a real problem worth solving commercially?',
            'Product refinement — core functionality, target users, differentiated value proposition',
            'Full product roadmap — milestones, resource requirements, feature prioritisation, GTM timeline'
          ]
        }
      },
      {
        heading: 'The Outcome',
        text: 'Founders leave with a validated product concept, a clear understanding of where AI adds genuine value in their use case, and a structured development roadmap they can present to investors or use to guide an engineering team. Risk drops significantly before a single line of code is written.'
      }
    ],
    cta: {
      text: 'Building a Gen AI product and need a sounding board?',
      sub: 'We help founders move faster with less risk.',
      mailto: './contactus.html',
      btnText: 'Book a session →'
    }
  },

  5: {
    num: '05',
    image: '../assets/image/casestudies/cs-data-automation.png',
    industry: 'Enterprise Operations',
    geo: 'India',
    title: 'Automating Data Entry for a 200-Person Operations Team',
    tagline: 'A large Indian enterprise employed over 200 people on manual data entry. We identified which work AI could realistically automate — and saved them $1 million annually.',
    stats: [
      { val: '$1M', label: 'Annual cost savings' },
      { val: '50%', label: 'Of tasks automated' },
      { val: '200+', label: 'Staff redeployed' }
    ],
    sections: [
      {
        heading: 'The Situation',
        text: 'The company wanted to know how much of their manual data entry operation could be replaced by AI. They had over 200 employees dedicated to data entry and validation — a significant cost centre that was growing as the business scaled. Leadership needed an honest answer, not a sales pitch.'
      },
      {
        heading: 'What We Found',
        text: 'After a detailed workflow analysis, we identified that half the manual tasks were excellent candidates for immediate automation with strong ROI. The other half was technically automatable but economically unviable with current technology — automating it would have cost more than it saved. This honest assessment prevented the company from making a costly mistake. Many AI vendors would have said "automate everything" — we said "automate these 50%, and here\'s exactly why."'
      },
      {
        heading: 'Our Recommendation',
        solutionBox: {
          title: 'Phased approach',
          items: [
            'Phase 1: Automate the 50% with the best ROI — repetitive data entry and validation tasks where AI was fast, accurate, and cost-effective immediately',
            'Phase 2: Monitor AI technology advancement for the remaining 50% — delay investment until cost and capability curves made it viable'
          ]
        }
      },
      {
        heading: 'Results',
        resultsTable: {
          headers: ['Metric', 'Outcome'],
          rows: [
            ['Annual cost savings', '$1 million'],
            ['Manual workload reduced', '50% of total tasks automated'],
            ['Staff impact', 'Redeployed to higher-value work'],
            ['Unnecessary AI spend avoided', 'Significant — by not automating the unviable 50%']
          ]
        }
      },
      {
        heading: 'Our Philosophy',
        text: 'We focus on practical AI adoption over hype. Every engagement starts with an honest assessment of where AI genuinely creates value — and where it doesn\'t. This approach consistently delivers better ROI than "automate everything" strategies.'
      }
    ],
    cta: {
      text: 'Large manual ops team? Want to know what\'s actually worth automating?',
      sub: 'We\'ll tell you honestly — and build what makes sense.',
      mailto: './contactus.html',
      btnText: 'Book a free audit →'
    }
  },

  6: {
    num: '06',
    image: '../assets/image/casestudies/cs-lead-gen-bot.png',
    problemImage: '../assets/image/casestudies/tele.png',

    industry: 'Sales Automation',
    geo: 'Global',
    title: 'AI-Powered Lead Generation Bot on Telegram',
    tagline: 'A crypto startup\'s sales rep was manually sourcing leads on Telegram — effective but exhausting. We built an AI bot that did it 5× faster while sounding completely human.',
    stats: [
      { val: '5×', label: 'Outreach volume' },
      { val: '25%', label: 'Lead qualification rate' },
      { val: '90%', label: 'Time saved' }
    ],
    sections: [
      {
        heading: 'The Challenge',
        text: 'Telegram is one of the most active channels for crypto community engagement, but meaningful outreach requires human-feeling conversations — not obvious bot messages. The client needed to scale their outreach without losing the authenticity that made their manual approach work.',
        problemBox: {
          title: 'What was limiting growth',
          items: [
            'Manual outreach capped at ~30 conversations per day',
            'Inconsistent quality — dependent on energy and time available',
            'No structured lead tracking or qualification scoring',
            'Standard bots were too robotic and got flagged or ignored'
          ]
        }
      },
      {
        heading: 'What We Built',
        text: 'A Telegram-integrated AI chatbot trained on the client\'s own conversational style, background, and tone. The system initiates warm rapport-building conversations before qualifying leads — and does it in a way that feels genuinely human.',
        solutionBox: {
          title: 'Key capabilities',
          items: [
            'Persona training — custom prompts built from the client\'s real messaging style',
            'Typing animation — dynamic keystroke delays to mimic natural human behaviour',
            'Warm-up conversation flow — rapport first, qualification second, pitch last',
            'Automated lead tagging — warm, cold, qualified — with daily summary reports',
            'Fully compliant with Telegram API policies to avoid blocks'
          ]
        }
      },
      {
        heading: 'Results',
        resultsTable: {
          headers: ['Metric', 'Before', 'After'],
          rows: [
            ['Daily outreach volume', '~30 conversations', '150+ conversations'],
            ['Time spent on outreach', 'Hours per day', '90% reduction'],
            ['Lead qualification rate', '<10%', '~25%'],
            ['Build timeline', '—', '3 weeks to MVP']
          ]
        }
      },
      {
        heading: 'The Key Insight',
        text: 'The breakthrough wasn\'t automation for its own sake — it was humanised automation. By training the AI on the client\'s actual communication style and building in natural conversation flows, the bot maintained the trust and authenticity of human outreach at machine scale.'
      }
    ],
    cta: {
      text: 'Spending too much time on manual sales outreach?',
      sub: 'We build AI systems that scale it without losing the human touch.',
      mailto: './contactus.html',
      btnText: 'Book a free audit →'
    }
  }
};


// ── Render case study detail page ──
function renderCaseStudyDetail() {
  const contentEl = document.getElementById('cs-detail-content');
  const heroTitle = document.getElementById('hero-title');
  const heroSubtitle = document.getElementById('hero-subtitle');

  // Only run on detail page
  if (!contentEl) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'), 10);
  const cs = caseStudiesData[id];

  // Fallback for invalid ID
  if (!cs) {
    document.title = 'EdFoal — Case Study Not Found';
    if (heroTitle) heroTitle.textContent = 'Case Study Not Found';
    if (heroSubtitle) heroSubtitle.textContent = '';
    contentEl.innerHTML = `
      <div class="cs-detail-error">
        <h2>Case study not found</h2>
        <p>The case study you're looking for doesn't exist or may have been moved. Please go back and choose from our available case studies.</p>
        <a href="./casestudies.html">← View all case studies</a>
      </div>
    `;
    return;
  }

  // Update page title & hero
  document.title = 'EdFoal — ' + cs.title;
  if (heroTitle) heroTitle.textContent = cs.title;
  if (heroSubtitle) heroSubtitle.textContent = cs.tagline;

  // Build HTML
  let html = '';

  // Back link
  html += '<a href="./casestudies.html" class="cs-detail-back">← Back to all case studies</a>';

  // Hero image banner
  if (cs.image) {
    html += '<div class="cs-detail-hero-image">';
    html += '<img src="' + cs.image + '" alt="' + cs.title + '">';
    html += '<div class="cs-detail-hero-overlay"></div>';
    html += '</div>';
  }

  // Meta tags
  html += '<div class="cs-detail-meta">';
  html += '<span class="cs-detail-num">Case Study ' + cs.num + '</span>';
  html += '<span class="cs-detail-industry">' + cs.industry + '</span>';
  html += '<span class="cs-detail-geo">' + cs.geo + '</span>';
  html += '</div>';

  // Title & tagline
  html += '<h1 class="cs-detail-title">' + cs.title + '</h1>';
  html += '<p class="cs-detail-tagline">' + cs.tagline + '</p>';

  // Stats banner
  if (cs.stats && cs.stats.length > 0) {
    html += '<div class="cs-detail-stats">';
    cs.stats.forEach(function (stat) {
      html += '<div class="cs-detail-stat-item">';
      html += '<div class="cs-detail-stat-val">' + stat.val + '</div>';
      html += '<div class="cs-detail-stat-label">' + stat.label + '</div>';
      html += '</div>';
    });
    html += '</div>';
  }

  // Content sections
  var sectionIndex = 0;
  cs.sections.forEach(function (section) {
    html += '<div class="cs-detail-section">';
    html += '<h3>' + section.heading + '</h3>';

    if (section.text) {
      html += '<p>' + section.text + '</p>';
    }

    // Problem box with side image on first section
    if (section.problemBox) {
      html += '<div class="cs-detail-visual-row">';
      html += '<div class="cs-detail-visual-content">';
      html += '<div class="cs-detail-problem">';
      html += '<h4>' + section.problemBox.title + '</h4>';
      section.problemBox.items.forEach(function (item) {
        html += '<div class="cs-detail-problem-item">' + item + '</div>';
      });
      html += '</div>';
      html += '</div>';
      let sideImg = cs.problemImage || cs.image;
      if (sideImg && sectionIndex === 0) {
        html += '<div class="cs-detail-visual-image">';
        html += '<img src="' + sideImg + '" alt="' + section.heading + '">';
        html += '</div>';
      }
      html += '</div>';
    }

    // Solution box
    if (section.solutionBox) {
      html += '<div class="cs-detail-solution">';
      html += '<h4>' + section.solutionBox.title + '</h4>';
      section.solutionBox.items.forEach(function (item) {
        html += '<div class="cs-detail-solution-item">' + item + '</div>';
      });
      html += '</div>';
    }

    // Results table
    if (section.resultsTable) {
      html += '<table class="cs-detail-results-table">';
      html += '<thead><tr>';
      section.resultsTable.headers.forEach(function (h) {
        html += '<th>' + h + '</th>';
      });
      html += '</tr></thead><tbody>';
      section.resultsTable.rows.forEach(function (row) {
        html += '<tr>';
        row.forEach(function (cell, idx) {
          if (idx === row.length - 1 && section.resultsTable.headers.length > 1) {
            html += '<td class="after-val">' + cell + '</td>';
          } else {
            html += '<td>' + cell + '</td>';
          }
        });
        html += '</tr>';
      });
      html += '</tbody></table>';
    }

    // Quote
    if (section.quote) {
      html += '<div class="cs-detail-quote">';
      html += '<p>' + section.quote.text + '</p>';
      html += '<div class="attribution">' + section.quote.attribution + '</div>';
      html += '</div>';
    }

    html += '</div>';
    sectionIndex++;
  });

  // CTA banner
  if (cs.cta) {
    html += '<div class="cs-detail-cta">';
    html += '<div class="cs-detail-cta-text">' + cs.cta.text + '<span>' + cs.cta.sub + '</span></div>';
    html += '<a href="' + cs.cta.mailto + '" class="cs-detail-cta-btn">' + cs.cta.btnText + '</a>';
    html += '</div>';
  }

  contentEl.innerHTML = html;
}

// Run on page load
document.addEventListener('DOMContentLoaded', renderCaseStudyDetail);
