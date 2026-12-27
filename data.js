/**
 * Learning Journal — content lives here.
 *
 * To add a new note, append an object to the `journal` array below.
 * Structure:
 *
 *   {
 *     dimension: "Content Creation",        // the tab / category
 *     title: "Note title",                  // shown as the note heading
 *     subtitle: "Optional one-liner",       // optional
 *     date: "2026-05-29",                   // optional, ISO date
 *     sections: [                           // collapsible groups
 *       {
 *         title: "Section name",
 *         items: [
 *           // An item can be any of these:
 *           "A prompt.",                    //  string  -> copyable prompt
 *           { prompt: "A prompt." },        //  prompt  -> copyable prompt
 *           { text: "A guide line." },      //  text    -> plain, NOT copyable
 *           { builder: { template, controls } }, // interactive prompt builder
 *         ]
 *       }
 *     ],
 *     footer: "Optional closing note."      // optional free text
 *   }
 *
 * That's it. Notes are grouped automatically by `dimension`.
 */

const journal = [
  {
    dimension: "Build Something Big",
    feature: true,
    title: "Prompt Claude to Build a Big Project",
    subtitle:
      "Six tips from Alex Albert for handing Claude something ambitious \u2014 and the one prompt that carries all six.",
    date: "2026-12-27",
    sections: [
      {
        title: "Why a big build needs a different prompt",
        items: [
          { text: "The brief itself stays small. A sentence or two is plenty \u2014 what sinks these runs isn't a thin idea, it's Claude not knowing what \"good\" means to you." },
          { text: "So the prompt spends its words on the standard instead: which details you'll inspect, how the two of you will work, and when Claude should stop and check its own output." },
          { text: "Expect it to take a while. Alex often kicks one of these off and lets it run overnight." },
        ],
      },
      {
        title: "The six tips \u2014 swipe through",
        open: true,
        items: [
          {
            text: "Each card carries the tip and the exact wording from it. Copy any one on its own, or build all six into a single prompt further down.",
            plain: true,
          },
          {
            tipDeck: {
              cards: [
                {
                  icon: "bulb",
                  tint: "#dfe3d2",
                  title: "Keep the idea short",
                  line: "Describe what you want to make in a sentence or two.",
                  prompt:
                    "A redwood forest where I can zoom from above the canopy into a leaf, a cell, and down to atoms.",
                },
                {
                  icon: "flag",
                  tint: "#c9d3de",
                  title: "Set the bar",
                  line: "Tell Claude which details you'll be looking at.",
                  prompt:
                    "I'll notice small details like if one tree or the water in the background looks fake.",
                },
                {
                  icon: "hands",
                  tint: "#e4cdc0",
                  title: "Say how you'll work together",
                  line: "Tell Claude whether you'll give notes along the way or check in at the end.",
                  prompt:
                    "Take your time. If a question comes up, make your best call and flag it so I can review it at the end.",
                },
                {
                  icon: "glass",
                  tint: "#d4d0e4",
                  title: "Have Claude check its work as it goes",
                  line: "Ask for a rough version first, then another look after every change.",
                  prompt:
                    "Zoom in and compare it to your references. Fix whatever looks off, then look again.",
                },
                {
                  icon: "chats",
                  tint: "#cfdcd4",
                  title: "Get a second opinion",
                  line: "Claude can be generous when reviewing its own drafts, so ask a new chat for notes.",
                  prompt:
                    "Here's what I asked for and what I got. What needs the most work?",
                  note: "Then bring the notes back for another pass.",
                },
                {
                  icon: "checks",
                  tint: "#e2d1dd",
                  title: "Take the last look yourself",
                  line: "Before you share it, ask Claude where to look first.",
                  prompt:
                    "Tell me what still feels rough and what you couldn't check.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "All six prompts \u2014 copy any one",
        items: [
          { prompt: "A redwood forest where I can zoom from above the canopy into a leaf, a cell, and down to atoms." },
          { prompt: "I'll notice small details like if one tree or the water in the background looks fake." },
          { prompt: "Take your time. If a question comes up, make your best call and flag it so I can review it at the end." },
          { prompt: "Zoom in and compare it to your references. Fix whatever looks off, then look again." },
          { prompt: "Here's what I asked for and what I got. What needs the most work?" },
          { prompt: "Tell me what still feels rough and what you couldn't check." },
        ],
      },
      {
        title: "All six in one prompt \u2014 build it",
        items: [
          { heading: "Add your idea at the top and change the details to fit" },
          { text: "Left alone, it reads exactly as the original.", plain: true },
          {
            builder: {
              controls: [
                {
                  id: "idea",
                  type: "input",
                  label: "Your idea, in a sentence or two",
                  placeholder:
                    "A redwood forest where I can zoom from the canopy into a leaf, a cell, and down to atoms",
                  fallback: "[Your idea in a sentence or two]",
                },
                {
                  id: "details",
                  type: "input",
                  label: "The detail you'll notice",
                  placeholder: "one tree or the water in the background looks fake",
                  fallback: "one tree or the water in the background looks fake",
                },
                {
                  id: "approach",
                  label: "What you're building",
                  choices: [
                    {
                      label: "Visual or render",
                      value:
                        "Start by studying references of the real thing and get a rough version working. Zoom in and compare it to your references. Fix whatever looks off, then look again.",
                    },
                    {
                      label: "App or tool",
                      value:
                        "Start by studying how the best existing tools handle this and get a rough version working end to end. Use it yourself and compare it to those references. Fix whatever feels off, then try it again.",
                    },
                    {
                      label: "Writing or deck",
                      value:
                        "Start by studying strong examples of this format and get a rough draft down end to end. Read it back against those examples. Fix whatever reads weak, then read it again.",
                    },
                  ],
                },
                {
                  id: "workstyle",
                  label: "How you'll work together",
                  choices: [
                    {
                      label: "Check in at the end",
                      value:
                        "Take your time. If a question comes up, make your best call and flag it so I can review it at the end.",
                    },
                    {
                      label: "Notes along the way",
                      value:
                        "Check in with me at each milestone before you move on, and ask when a question comes up rather than deciding it alone.",
                    },
                  ],
                },
              ],
              template:
                "{idea}\n\nI'll notice small details like if {details}. {workstyle}\n\n{approach}\n\nWhen you think you're done, treat that as your first draft. I'll get a second opinion and bring back notes for another full pass.\n\nAt the end, tell me what still feels rough and what you couldn't check.",
            },
          },
        ],
      },
    ],
    footer:
      "From Alex Albert at Anthropic, via @claudeai. Give it the idea, the bar and the working style up front \u2014 then let it run.",
  },

  {
    dimension: "Content Creation",
    title: "20 Claude Prompts to Grow Your Brand",
    subtitle: "Don't use all 20. Pick 2–3 per piece of content.",
    date: "2026-05-29",
    sections: [
      {
        title: "Strategy Foundation",
        pillar: "Strategic Planning",
        items: [
          "Act like a brand strategist. Break down my brand and tell me what feels weak.",
          "Give me 3 campaign ideas that would make this product impossible to ignore.",
          "Analyze my niche and tell me what most brands are doing wrong.",
          "Define a clear point of view for my brand that separates it from competitors.",
          "What emotional triggers should my content focus on to drive conversions?",
          "If my brand disappeared, what would people actually miss and what does that reveal?",
        ],
      },
      {
        title: "Content Ideas",
        pillar: "Strategic Planning",
        items: [
          "Give me 10 viral content ideas based on tension, not tips, in my niche.",
          "Turn this topic into 5 controversial takes that would spark engagement.",
          "Generate content ideas that make my audience feel seen, not just informed.",
          "What content angles would make people save and share this post?",
          "Give me content ideas that position me as an authority, not a creator.",
          "What content would make my ideal customer feel called out in a good way?",
        ],
      },
      {
        title: "Copy & Hooks",
        pillar: "Strategic Planning",
        items: [
          "Rewrite this hook to create more curiosity and tension.",
          "Give me 5 hook variations that feel premium, not clickbait.",
          "Turn this idea into a scroll-stopping first slide.",
          "Make this content sound more human and less AI-generated.",
          "Rewrite this caption to increase saves and shares, not just likes.",
          "Write hooks that sound like something people would say out loud, not something brands usually write.",
        ],
      },
      {
        title: "Optimization & Growth",
        pillar: "Strategic Planning",
        items: [
          "Analyze this post and tell me why people might scroll past it.",
          "Break down what's missing in this carousel to improve retention.",
          "What would make this content more share-worthy?",
          "Act like a critic and tell me what feels generic or predictable here.",
          "Give me 3 ways to improve this post without changing the core idea.",
          "Where does this content lose attention and how would you fix that specific moment?",
        ],
      },
      {
        title: "Instagram carousels with Claude",
        pillar: "Media Creation & Edit",
        items: [
          { text: "A 6-step pipeline for producing on-brand Instagram carousels in Claude Design — set up a design system once, then generate, tweak, and repurpose slides automatically. The whole pitch: AI slides that don't look like AI slides.", plain: true },
          {
            gallery: {
              caption: "The workflow as shown in the mobileeditingclub post — cover plus steps 1–4.",
              images: [
                { src: "assets/examples/carousel-cover.jpg", label: "Cover" },
                { src: "assets/examples/carousel-step1.jpg", label: "1 · Upload references" },
                { src: "assets/examples/carousel-step2.jpg", label: "2 · Approve system" },
                { src: "assets/examples/carousel-step3.jpg", label: "3 · Generate" },
                { src: "assets/examples/carousel-step4.jpg", label: "4 · Final adjustments" },
              ],
            },
          },
          { heading: "The 6-step pipeline" },
          { text: "1 · Upload reference images to Claude Design — feed it your brand: logo files, fonts, colour hexes, sample designs, and a written description of the visual style (e.g. “clean, editorial, Apple-style minimalism, off-white backgrounds, chrome/glass 3D hero imagery, warm orange accent used sparingly”). You can also link a GitHub repo or drop a .fig file.", plain: true },
          { text: "2 · Adjust and approve the design system — Claude generates a full design system from your input: colour tokens, font hierarchy, spacing, button sizes, and rules per media format. Review and lock it before generating anything.", plain: true },
          { text: "3 · Generate the carousel — give it a topic; it produces a complete set of on-brand slides using your locked system. Fully automated.", plain: true },
          { text: "4 · Make final adjustments — manually fix text, colours, positioning, rounded corners, overlays. The editor exposes typography controls (size, weight, leading, tracking, case), so you're nudging, not rebuilding.", plain: true },
          { text: "5 · Scale across platforms — Claude reformats the finished slides for other channels (e.g. a square Instagram carousel into a LinkedIn post) with automated resizing.", plain: true },
          { text: "6 · Export and publish.", plain: true },
          { text: "Key insight: the design system is the moat. Generation quality is downstream of how well you defined the system in steps 1–2. Garbage system in, generic slides out.", plain: true },
          { heading: "Building the system — the part that matters" },
          { text: "Give it negative constraints too — “never use drop shadows,” “no gradients on text,” “max 8 words per headline.” Claude follows guardrails better than vibes.", plain: true },
          { text: "Provide 3–5 real reference slides you genuinely like, not just colours — it learns layout rhythm from examples far better than from descriptions.", plain: true },
          { text: "Lock exact hex values and font weights. “Warm orange” is ambiguous; #E8721E is not.", plain: true },
          { heading: "Generation" },
          { text: "Define a slide archetype set up front — hook slide, problem slide, list slide, CTA slide — and ask Claude to assemble from those. More consistent than freestyling each carousel.", plain: true },
          { text: "Keep one idea per slide. Carousels die when slides try to do two things.", plain: true },
          { heading: "Consistency at scale" },
          { text: "Treat the design system as a versioned asset. When you tweak it, regenerate a test carousel to catch drift before it propagates.", plain: true },
          { text: "Treat the locked design system as a reusable config in your wider marketing system — the same primitive across every campaign — so a generated carousel slots into your content calendar instead of being a one-off.", plain: true },
          { heading: "Reality check" },
          { text: "The post is marketing, so it understates the manual cleanup. Step 4 usually takes longer than implied — expect to hand-fix text overflow, awkward line breaks, and contrast on busy backgrounds. The automation gets you to 80%; the last 20% is still you.", plain: true },
        ],
      },
      {
        "title": "Font Library — Carousel Type",
        "pillar": "Media Creation & Edit",
        "items": [
          {
            "text": "Browse the 25 fonts most used in viral IG/LinkedIn carousels and Chinese short-video captions (23 free + 2 paid stand-ins). Pick weight, case, and use-case, then copy a ready-to-paste style brief.",
            "plain": true
          },
          {
            "fontLibrary": {
              "spacingModes": [
                {
                  "key": "normal",
                  "label": "Normal",
                  "default": true
                },
                {
                  "key": "narrow",
                  "label": "Narrow"
                }
              ],
              "caseModes": [
                {
                  "key": "asTyped",
                  "label": "As typed",
                  "default": true
                },
                {
                  "key": "uppercase",
                  "label": "Uppercase"
                }
              ],
              "fonts": [
                {
                  "id": "montserrat-black",
                  "label": "Montserrat Black",
                  "family": "Montserrat",
                  "category": "sans",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 700,
                      "label": "Bold (700)",
                      "phrase": "bold"
                    },
                    {
                      "value": 900,
                      "label": "Black (900)",
                      "phrase": "black",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "quote-card",
                      "label": "a quote-card carousel slide",
                      "default": true
                    },
                    {
                      "key": "hook-slide",
                      "label": "a scroll-stopping hook slide"
                    },
                    {
                      "key": "cta",
                      "label": "a bold CTA slide"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "poppins-extrabold",
                  "label": "Poppins ExtraBold",
                  "family": "Poppins",
                  "category": "sans",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 600,
                      "label": "SemiBold (600)",
                      "phrase": "semibold"
                    },
                    {
                      "value": 800,
                      "label": "ExtraBold (800)",
                      "phrase": "extrabold",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "canva-template",
                      "label": "a Canva-style carousel template",
                      "default": true
                    },
                    {
                      "key": "quote-card",
                      "label": "a quote-card carousel slide"
                    },
                    {
                      "key": "cta",
                      "label": "a bold CTA slide"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "bebas-neue",
                  "label": "Bebas Neue",
                  "family": "Bebas Neue",
                  "category": "condensed-caps",
                  "sample": "THE BEST TIME TO PLANT A TREE",
                  "caseToggleApplicable": false,
                  "useCases": [
                    {
                      "key": "slide-header",
                      "label": "a tall, bold slide header",
                      "default": true
                    },
                    {
                      "key": "hook-slide",
                      "label": "a scroll-stopping hook slide"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "anton",
                  "label": "Anton",
                  "family": "Anton",
                  "category": "condensed-caps",
                  "sample": "STOP SCROLLING",
                  "caseToggleApplicable": false,
                  "useCases": [
                    {
                      "key": "hook-slide",
                      "label": "an ultra-bold hook slide",
                      "default": true
                    },
                    {
                      "key": "slide-header",
                      "label": "a tall, bold slide header"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "archivo-black",
                  "label": "Archivo Black",
                  "family": "Archivo Black",
                  "category": "sans-heavy",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "useCases": [
                    {
                      "key": "thought-leadership",
                      "label": "a LinkedIn thought-leadership carousel",
                      "default": true
                    },
                    {
                      "key": "quote-card",
                      "label": "a quote-card carousel slide"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "playfair-display-black",
                  "label": "Playfair Display Black",
                  "family": "Playfair Display",
                  "category": "serif",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 700,
                      "label": "Bold (700)",
                      "phrase": "bold"
                    },
                    {
                      "value": 900,
                      "label": "Black (900)",
                      "phrase": "black",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "editorial",
                      "label": "an editorial, aesthetic quote carousel",
                      "default": true
                    },
                    {
                      "key": "quote-card",
                      "label": "a quote-card carousel slide"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "inter",
                  "label": "Inter",
                  "family": "Inter",
                  "category": "sans",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 400,
                      "label": "Regular (400)",
                      "phrase": "regular"
                    },
                    {
                      "value": 500,
                      "label": "Medium (500)",
                      "phrase": "medium"
                    },
                    {
                      "value": 600,
                      "label": "SemiBold (600)",
                      "phrase": "semibold"
                    },
                    {
                      "value": 700,
                      "label": "Bold (700)",
                      "phrase": "bold"
                    },
                    {
                      "value": 900,
                      "label": "Black (900)",
                      "phrase": "black",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "saas",
                      "label": "a clean, minimalist SaaS/startup carousel",
                      "default": true
                    },
                    {
                      "key": "quote-card",
                      "label": "a quote-card carousel slide"
                    },
                    {
                      "key": "ui",
                      "label": "a UI mockup or product screenshot"
                    },
                    {
                      "key": "body",
                      "label": "body copy and captions that stay legible at small sizes"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "caveat",
                  "label": "Caveat",
                  "family": "Caveat",
                  "category": "script",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 600,
                      "label": "SemiBold (600)",
                      "phrase": "semibold"
                    },
                    {
                      "value": 700,
                      "label": "Bold (700)",
                      "phrase": "bold",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "annotation",
                      "label": "a handwritten annotation or highlight on a slide",
                      "default": true
                    },
                    {
                      "key": "accent",
                      "label": "a casual accent line"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "dancing-script",
                  "label": "Dancing Script",
                  "family": "Dancing Script",
                  "category": "script",
                  "sample": "The best time to plant a tree",
                  "weights": [
                    {
                      "value": 600,
                      "label": "SemiBold (600)",
                      "phrase": "semibold"
                    },
                    {
                      "value": 700,
                      "label": "Bold (700)",
                      "phrase": "bold",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "cursive-accent",
                      "label": "a flowing cursive accent on a carousel slide",
                      "default": true
                    },
                    {
                      "key": "quote-card",
                      "label": "a quote-card carousel slide"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "pacifico",
                  "label": "Pacifico",
                  "family": "Pacifico",
                  "category": "script",
                  "sample": "The best time to plant a tree",
                  "useCases": [
                    {
                      "key": "retro-brand",
                      "label": "a retro, friendly brand carousel",
                      "default": true
                    },
                    {
                      "key": "accent",
                      "label": "a casual accent line"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "great-vibes",
                  "label": "Great Vibes",
                  "family": "Great Vibes",
                  "category": "script",
                  "sample": "The best time to plant a tree",
                  "useCases": [
                    {
                      "key": "luxury",
                      "label": "an elegant, luxury quote slide",
                      "default": true
                    },
                    {
                      "key": "editorial",
                      "label": "an editorial, aesthetic quote carousel"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "sacramento",
                  "label": "Sacramento",
                  "family": "Sacramento",
                  "category": "script",
                  "sample": "The best time to plant a tree",
                  "useCases": [
                    {
                      "key": "minimalist",
                      "label": "a thin, delicate, minimalist-aesthetic carousel",
                      "default": true
                    },
                    {
                      "key": "accent",
                      "label": "a casual accent line"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "satisfy",
                  "label": "Satisfy",
                  "family": "Satisfy",
                  "category": "script",
                  "sample": "The best time to plant a tree",
                  "useCases": [
                    {
                      "key": "wellness",
                      "label": "a casual, lifestyle/wellness carousel accent",
                      "default": true
                    },
                    {
                      "key": "accent",
                      "label": "a casual accent line"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "alex-brush",
                  "label": "Alex Brush",
                  "family": "Alex Brush",
                  "category": "script",
                  "sample": "The best time to plant a tree",
                  "useCases": [
                    {
                      "key": "signature",
                      "label": "a bold, brush-pen, signature-style highlight",
                      "default": true
                    },
                    {
                      "key": "accent",
                      "label": "a casual accent line"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "parisienne",
                  "label": "Parisienne",
                  "family": "Parisienne",
                  "category": "script",
                  "sample": "The best time to plant a tree",
                  "useCases": [
                    {
                      "key": "fashion-editorial",
                      "label": "a narrow, romantic, editorial/fashion carousel",
                      "default": true
                    },
                    {
                      "key": "luxury",
                      "label": "an elegant, luxury quote slide"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "gotham-bold",
                  "label": "Gotham Bold",
                  "family": null,
                  "category": "sans-heavy",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 800,
                      "label": "Bold (800)",
                      "phrase": "bold",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "quote-card",
                      "label": "a quote-card carousel slide",
                      "default": true
                    },
                    {
                      "key": "thought-leadership",
                      "label": "a LinkedIn thought-leadership carousel"
                    }
                  ],
                  "allowCustomUseCase": true,
                  "paid": {
                    "trueName": "Gotham Bold",
                    "categoryDescriptor": "heavy geometric sans-serif",
                    "standInFamily": "Montserrat",
                    "standInWeight": 800,
                    "note": "Shown here in Montserrat as a stand-in for layout only — this is NOT Gotham. Real Gotham requires Adobe Fonts (Creative Cloud) or Hoefler&Co license."
                  }
                },
                {
                  "id": "futura-pt-bold",
                  "label": "Futura PT Bold",
                  "family": null,
                  "category": "sans",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 700,
                      "label": "Bold (700)",
                      "phrase": "bold",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "quote-card",
                      "label": "a quote-card carousel slide",
                      "default": true
                    },
                    {
                      "key": "cta",
                      "label": "a bold CTA slide"
                    }
                  ],
                  "allowCustomUseCase": true,
                  "paid": {
                    "trueName": "Futura PT Bold",
                    "categoryDescriptor": "clean geometric sans-serif",
                    "standInFamily": "Poppins",
                    "standInWeight": 700,
                    "note": "Shown here in Poppins as a stand-in for layout only — this is NOT Futura PT. Real Futura PT requires Adobe Fonts or URW++ license."
                  }
                },
                {
                  "id": "permanent-marker",
                  "label": "Permanent Marker",
                  "family": "Permanent Marker",
                  "category": "marker",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "useCases": [
                    {
                      "key": "hook-slide",
                      "label": "a bold, attention-grabbing hook slide",
                      "default": true
                    },
                    {
                      "key": "cta",
                      "label": "a punchy CTA callout"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "short-stack",
                  "label": "Short Stack",
                  "family": "Short Stack",
                  "category": "script",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "useCases": [
                    {
                      "key": "annotation",
                      "label": "a casual handwritten annotation on a slide",
                      "default": true
                    },
                    {
                      "key": "accent",
                      "label": "a friendly accent line"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "kalam",
                  "label": "Kalam",
                  "family": "Kalam",
                  "category": "script",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 300,
                      "label": "Light (300)",
                      "phrase": "light",
                      "default": true
                    },
                    {
                      "value": 700,
                      "label": "Bold (700)",
                      "phrase": "bold"
                    }
                  ],
                  "useCases": [
                    {
                      "key": "annotation",
                      "label": "a light, personal-feeling annotation",
                      "default": true
                    },
                    {
                      "key": "quote-card",
                      "label": "a quote-card carousel slide"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "patrick-hand",
                  "label": "Patrick Hand",
                  "family": "Patrick Hand",
                  "category": "script",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "useCases": [
                    {
                      "key": "annotation",
                      "label": "a clean handwritten note or label",
                      "default": true
                    },
                    {
                      "key": "accent",
                      "label": "a friendly accent line"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "zcool-kuaile",
                  "label": "ZCOOL KuaiLe (站酷快乐体)",
                  "family": "ZCOOL KuaiLe",
                  "category": "script",
                  "sample": "种树最好的时间是十年前，其次是现在。",
                  "caseToggleApplicable": false,
                  "useCases": [
                    {
                      "key": "social-title",
                      "label": "a playful Chinese social video title card",
                      "default": true
                    },
                    {
                      "key": "caption",
                      "label": "a lighthearted caption for a lifestyle post"
                    }
                  ],
                  "allowCustomUseCase": true,
                  "template": "Use {family} (站酷快乐体), a playful, rounded Chinese brush-style font, for {useCase}."
                },
                {
                  "id": "stxingkai",
                  "label": "STXingkai (华文行楷)",
                  "family": "STXingkai",
                  "familyCSS": "'STXingkai', 华文行楷, cursive",
                  "category": "script",
                  "sample": "种树最好的时间是十年前，其次是现在。",
                  "caseToggleApplicable": false,
                  "useCases": [
                    {
                      "key": "brush-title",
                      "label": "a classic brush-calligraphy title",
                      "default": true
                    },
                    {
                      "key": "quote-card",
                      "label": "an elegant Chinese quote card"
                    }
                  ],
                  "allowCustomUseCase": true,
                  "template": "Use {family} (华文行楷), a classic Chinese brush cursive font, for {useCase}.",
                  "note": "System font — renders as the real thing on Mac/iOS if installed; other devices will show a fallback font here, but the prompt above still names the real font for your AI tool."
                },
                {
                  "id": "unbounded",
                  "label": "Unbounded",
                  "family": "Unbounded",
                  "category": "sans-heavy",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 900,
                      "label": "Black (900)",
                      "phrase": "black",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "brand-headline",
                      "label": "a bold display headline for a modern brand carousel",
                      "default": true
                    },
                    {
                      "key": "title-card",
                      "label": "a heavy geometric title card"
                    }
                  ],
                  "allowCustomUseCase": true
                },
                {
                  "id": "bodoni-moda-italic",
                  "label": "Bodoni Moda Italic",
                  "family": "Bodoni Moda",
                  "fontStyle": "italic",
                  "category": "serif",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 700,
                      "label": "Bold (700)",
                      "phrase": "bold",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "editorial-quote",
                      "label": "an elegant Didone-style editorial quote card",
                      "default": true
                    },
                    {
                      "key": "fashion-headline",
                      "label": "a high-fashion magazine-style headline"
                    }
                  ],
                  "allowCustomUseCase": true,
                  "template": "Use {family} italic, a high-contrast Didone serif, for {useCase}."
                },
                {
                  "id": "libre-baskerville",
                  "label": "Libre Baskerville",
                  "family": "Libre Baskerville",
                  "category": "serif",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 400,
                      "label": "Regular (400)",
                      "phrase": "regular"
                    },
                    {
                      "value": 700,
                      "label": "Bold (700)",
                      "phrase": "bold",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "editorial",
                      "label": "an editorial, aesthetic quote carousel",
                      "default": true
                    },
                    {
                      "key": "long-form",
                      "label": "a long-form, readable text slide"
                    },
                    {
                      "key": "quote-card",
                      "label": "a quote-card carousel slide"
                    }
                  ],
                  "allowCustomUseCase": true,
                  "template": "Use {family}{weightClause}, a classic transitional serif with crisp high-contrast strokes and open, highly readable letterforms, for {useCase}{caseClause}."
                },
                {
                  "id": "libre-baskerville-italic",
                  "label": "Libre Baskerville Italic",
                  "family": "Libre Baskerville",
                  "fontStyle": "italic",
                  "category": "serif",
                  "sample": "The best time to plant a tree was 20 years ago.",
                  "weights": [
                    {
                      "value": 400,
                      "label": "Regular (400)",
                      "phrase": "regular",
                      "default": true
                    }
                  ],
                  "useCases": [
                    {
                      "key": "editorial-quote",
                      "label": "an elegant editorial pull-quote",
                      "default": true
                    },
                    {
                      "key": "reflective",
                      "label": "a reflective, personal-story slide"
                    }
                  ],
                  "allowCustomUseCase": true,
                  "template": "Use {family} italic, a classic transitional serif italic with calligraphic, gently flowing letterforms, for {useCase}."
                }
              ],
              "categoryTemplates": {
                "default": "Use {family}{weightClause}, for {useCase}{caseClause}.",
                "sans": "Use {family}{weightClause}, a clean sans-serif, for {useCase}{caseClause}.",
                "sans-heavy": "Use {family}{weightClause}, a heavy geometric sans-serif, for {useCase}{caseClause}.",
                "condensed-caps": "Use {family}, an ultra-bold condensed display caps font with tight letter-spacing, for {useCase}.",
                "serif": "Use {family}{weightClause}, an editorial serif, for {useCase}{caseClause}.",
                "script": "Use {family}, a flowing handwritten script, for {useCase}{caseClause}.",
                "marker": "Use {family}, a bold, hand-drawn marker-style font, for {useCase}{caseClause}."
              },
              "paidTemplate": "Use {family} (or a similar {categoryDescriptor} if unavailable){weightClause}, for {useCase}."
            }
          }
        ]
      },
      {
        title: "Instagram Story Stickers",
        pillar: "Media Creation & Edit",
        items: [
          {
            text: "Fill in your own wording per sticker, or leave a field blank to let the AI invent something that fits your photo. The dark canvas below is just a preview aid — when you screenshot, crop tight to the sticker itself and drop it onto your real photo as a sticker layer in Instagram's story editor.",
            plain: true,
          },
          {
            gallery: {
              caption: "These stickers in an actual story — Notes card, Reminder dialog + floating labels, Banner + Notes card, Chat bubbles, and Collaborator cursors.",
              images: [
                { src: "assets/examples/sticker-example-notes.jpg", label: "Notes app card" },
                { src: "assets/examples/sticker-example-reminder-labels.jpg", label: "Reminder dialog + floating labels" },
                { src: "assets/examples/sticker-example-banner-notes.jpg", label: "Text banner + Notes card" },
                { src: "assets/examples/sticker-example-chat-bubble.jpg", label: "Chat bubbles" },
                { src: "assets/examples/sticker-example-collab-cursor.jpg", label: "Collaborator cursors" },
              ],
            },
          },
          {
            stickerLibrary: {
              sharedStyle: `
                :root{
                  --ink:#1c1c1e;
                  --paper:#ffffff;
                  --canvas:#0e0e10;
                  --accent:#ffd60a;
                }
                *{box-sizing:border-box;}
                body{
                  margin:0;
                  background:var(--canvas);
                  font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text',Helvetica,Arial,sans-serif;
                  color:#fff;
                  display:flex;
                  align-items:center;
                  justify-content:center;
                  min-height:100vh;
                  padding:20px;
                }
                .stage{
                  position:relative;
                  width:280px;
                  min-height:340px;
                  height:auto;
                  border-radius:20px;
                  background:linear-gradient(160deg,#3a3a3c,#111);
                  overflow:hidden;
                  display:flex;
                  align-items:center;
                  justify-content:center;
                }
                .stage.dark{background:linear-gradient(150deg,#2c2c2e,#050505);}

                /* Export target: only this element (not .stage) gets rasterized
                   into the downloadable/copyable sticker PNG, so the dark/light
                   phone canvas above never ends up in the exported image. The
                   padding keeps decorative bits that render slightly outside
                   their own box (banner tag-ends, bubble tail) from clipping. */
                .sticker-capture{display:inline-block;padding:10px;}
                .sticker-capture--canvas{position:relative;width:260px;height:320px;padding:0;}

                /* ---------- 1. Notes app card ---------- */
                .notes-card{
                  width:230px;
                  background:var(--paper);
                  color:var(--ink);
                  border-radius:16px;
                  padding:16px 16px 18px;
                  box-shadow:0 18px 40px rgba(0,0,0,.45);
                  transform:rotate(-1.5deg);
                }
                .notes-card .nav{
                  display:flex;
                  justify-content:space-between;
                  align-items:center;
                  font-size:13px;
                  color:#ff9500;
                  margin-bottom:10px;
                }
                .notes-card .nav span:first-child::before{content:"‹ ";}
                .notes-card h4{
                  margin:0 0 10px;
                  font-size:17px;
                  font-weight:700;
                }
                .notes-card ul{
                  list-style:none;
                  margin:0;
                  padding:0;
                  font-size:14px;
                  line-height:1.9;
                }
                .notes-card ul.bullet li::before{
                  content:"• ";
                  color:#8e8e93;
                }
                /* iOS Notes checklist: a real circle, tappable in the live
                   preview (the handlers live in app.js — this iframe is
                   sandboxed without allow-scripts). */
                .notes-card ul.checklist li{
                  display:flex;
                  align-items:flex-start;
                  gap:7px;
                  cursor:pointer;
                  -webkit-user-select:none;
                  user-select:none;
                }
                /* A blank line gets no circle and can't be ticked, but it
                   still reserves exactly one line of height — padding a panel
                   out with blank lines is a real use of this sticker, and
                   dropping the marker would otherwise collapse the row. */
                .notes-card ul.checklist li:empty{height:1.9em;cursor:default;}
                .notes-card ul.checklist li:empty::before{content:none;}
                .notes-card ul.checklist li::before{
                  content:"";
                  flex:0 0 auto;
                  width:15px;
                  height:15px;
                  margin-top:6px;
                  border:1.5px solid #c7c7cc;
                  border-radius:50%;
                  box-sizing:border-box;
                  font-size:10px;
                  line-height:12px;
                  text-align:center;
                  color:#fff;
                }
                /* Filled with the same orange as this card's own nav, so the
                   tick reads as part of the card rather than a new colour. */
                .notes-card ul.checklist li.done::before{
                  content:"\\2713";
                  background:#ff9500;
                  border-color:#ff9500;
                }

                /* ---------- 2. Flag / highlight text banner ---------- */
                .flag-banner{
                  position:relative;
                  display:inline-block;
                  max-width:220px;
                  background:var(--accent);
                  color:#1c1c1e;
                  font-weight:600;
                  font-size:15px;
                  padding:6px 14px;
                  border-radius:2px;
                  white-space:pre-wrap;
                  overflow-wrap:break-word;
                }
                .flag-banner::before,.flag-banner::after{
                  content:"";
                  position:absolute;
                  top:50%;
                  transform:translateY(-50%);
                  width:8px;
                  height:8px;
                  background:#1c1c1e;
                  border-radius:50%;
                }
                .flag-banner::before{left:-4px;}
                .flag-banner::after{right:-4px;}

                /* ---------- 3. Reminder / system alert dialog ---------- */
                .alert{
                  width:240px;
                  background:rgba(250,250,250,.92);
                  backdrop-filter:blur(6px);
                  color:var(--ink);
                  border-radius:14px;
                  overflow:hidden;
                  box-shadow:0 20px 45px rgba(0,0,0,.5);
                  text-align:center;
                }
                .alert .body{padding:18px 16px 14px;}
                .alert .title{font-size:15px;font-weight:700;margin-bottom:6px;}
                .alert .msg{font-size:12.5px;line-height:1.5;color:#333;white-space:pre-wrap;overflow-wrap:break-word;}
                .alert .actions{
                  display:flex;
                  border-top:1px solid rgba(0,0,0,.15);
                }
                .alert .actions button{
                  flex:1;
                  border:none;
                  background:transparent;
                  padding:11px 0;
                  font-size:14px;
                  color:#c0392b;
                  font-weight:400;
                }
                .alert .actions button:first-child{
                  border-right:1px solid rgba(0,0,0,.15);
                }
                .alert .actions button:last-child{font-weight:700;}

                /* ---------- 4. Floating emoji labels ---------- */
                .label-field{position:relative;width:100%;height:100%;}
                .float-label{
                  position:absolute;
                  color:#fff;
                  font-size:14px;
                  font-weight:600;
                  text-shadow:0 1px 6px rgba(0,0,0,.6);
                }
                .float-label.a{top:22%; left:12%;}
                .float-label.b{top:38%; right:10%;}
                .float-label.c{bottom:30%; left:16%;}
                .float-label.d{bottom:14%; right:14%;}

                /* ---------- 5. Chat / message bubble ---------- */
                .chat-bubble{
                  position:relative;
                  display:inline-block;
                  max-width:210px;
                  background:var(--paper);
                  color:var(--ink);
                  font-size:14px;
                  line-height:1.4;
                  padding:10px 14px;
                  border-radius:18px;
                  box-shadow:0 10px 24px rgba(0,0,0,.4);
                  word-wrap:break-word;
                  overflow-wrap:break-word;
                  white-space:pre-wrap;
                }
                .chat-bubble::after{
                  content:"";
                  position:absolute;
                  bottom:-6px;
                  left:18px;
                  width:14px;
                  height:14px;
                  /* The tail is its own box, so it can't continue a gradient
                     painted across the bubble. buildHtml hands it --tail: the
                     exact colour for a solid, or the midpoint of the two stops
                     for a gradient, which reads as continuous at this size. */
                  background:var(--tail,var(--paper));
                  clip-path:polygon(0 0, 100% 0, 0 100%);
                  border-radius:0 0 0 5px;
                }

                /* ---------- 6. Coding window panel ---------- */
                .term-panel{
                  width:240px;
                  border-radius:12px;
                  overflow:hidden;
                  font-family:'SF Mono',SFMono-Regular,Menlo,Consolas,monospace;
                }
                .term-panel.term-dark{ background:#161b22; color:#c9d1d9; box-shadow:0 18px 40px rgba(0,0,0,.45); }
                .term-panel.term-light{ background:#ffffff; color:#1c1c1e; box-shadow:0 18px 40px rgba(0,0,0,.25); }
                .term-header{
                  display:flex;
                  align-items:center;
                  gap:8px;
                  padding:10px 12px;
                  border-bottom:1px solid rgba(127,127,127,.25);
                }
                .term-dot{width:11px;height:11px;border-radius:50%;flex:none;}
                .term-dot--red{background:#ff5f56;}
                .term-dot--yellow{background:#ffbd2e;}
                .term-dot--green{background:#27c93f;}
                .term-title{
                  flex:1;
                  text-align:center;
                  font-size:12px;
                  font-weight:600;
                  font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text',Helvetica,Arial,sans-serif;
                  opacity:.7;
                  overflow:hidden;
                  text-overflow:ellipsis;
                  white-space:nowrap;
                }
                .term-body{
                  padding:16px 14px;
                  font-size:13px;
                  line-height:1.6;
                  white-space:pre-wrap;
                  overflow-wrap:break-word;
                }

                /* ---------- 7. Windows 95 right-click menu ---------- */
                /* Classic double bevel: an outer ring (white top-left,
                   black bottom-right) over an inner ring (#dfdfdf / #808080)
                   is what gives the panel its raised 3D edge. */
                .w95-menu{
                  width:212px;
                  background:#c0c0c0;
                  color:#000;
                  padding:2px;
                  border:2px solid;
                  border-color:#ffffff #000000 #000000 #ffffff;
                  box-shadow:inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #808080, 0 14px 34px rgba(0,0,0,.5);
                  font-family:Tahoma,'MS Sans Serif','Microsoft Sans Serif',Geneva,Verdana,sans-serif;
                  font-size:15px;
                  line-height:1.25;
                  text-align:left;
                }
                .w95-row{
                  position:relative;
                  padding:5px 26px 5px 18px;
                  white-space:pre-wrap;
                  overflow-wrap:break-word;
                  min-height:1.25em;
                }
                .w95-row--sel{ background:#000080; color:#ffffff; }
                .w95-sep{
                  height:0;
                  margin:4px 2px;
                  border-top:1px solid #808080;
                  border-bottom:1px solid #ffffff;
                }
                /* Sits inside the selected row, tip up-left, kept within the
                   menu's own bounds so nothing clips at the capture edge. */
                .w95-cursor{
                  position:absolute;
                  right:11px;
                  top:46%;
                  width:15px;
                  height:22px;
                  display:block;
                  pointer-events:none;
                }

                /* ---------- 8. Collaborator cursor ---------- */
                .cursor-sticker{
                  display:inline-flex;
                  flex-direction:column;
                  align-items:flex-start;
                }
                .cursor-arrow{
                  width:38px;
                  height:auto;
                  display:block;
                  filter:drop-shadow(0 3px 6px rgba(0,0,0,.35));
                }
                /* Mirror rather than rotate — the arrow keeps its crisp
                   vertical/horizontal edges in every direction. */
                .cursor-arrow.dir-ur{ transform:scaleX(-1); }
                .cursor-arrow.dir-dl{ transform:scaleY(-1); }
                .cursor-arrow.dir-dr{ transform:scale(-1,-1); }
                .cursor-label{
                  margin:-4px 0 0 28px;
                  padding:6px 14px;
                  border-radius:7px;
                  color:#fff;
                  font-size:19px;
                  font-weight:700;
                  letter-spacing:.01em;
                  line-height:1.25;
                  white-space:pre-wrap;
                  overflow-wrap:break-word;
                  max-width:230px;
                  box-shadow:0 3px 10px rgba(0,0,0,.28);
                }
                /* The label tucks under the arrow's tail, so it swaps to the
                   other side when the arrow mirrors horizontally. */
                .cursor-sticker.dir-ur, .cursor-sticker.dir-dr{ align-items:flex-end; }
                .cursor-sticker.dir-ur .cursor-label,
                .cursor-sticker.dir-dr .cursor-label{ margin:-4px 28px 0 0; }
                .cursor-sticker.dir-dl, .cursor-sticker.dir-dr{ flex-direction:column-reverse; }
                .cursor-sticker.dir-dl .cursor-label{ margin:0 0 -4px 28px; }
                .cursor-sticker.dir-dr .cursor-label{ margin:0 28px -4px 0; }
              `,
              stickers: [
                {
                  id: "notes-card",
                  label: "Notes app card",
                  fields: [
                    { key: "headline", label: "Headline", type: "text", default: "I was and still am…" },
                    { key: "items", label: "Bullet lines (one per line)", type: "list", default: ["Introverted", "Very private", "Not natural at photos", "Shy on camera"] },
                    { key: "bulletStyle", label: "Bullet style", type: "choice", choices: [{ value: "bullet", label: "Bullet" }, { value: "checkbox", label: "Checklist" }], default: "bullet" },
                  ],
                  // Opt in to tap-to-tick on the preview. Names the list field
                  // whose rows are tickable; app.js clamps the ticked indices
                  // against it and wires the click/keyboard handlers.
                  tickableList: "items",
                  buildHtml: function (v, esc, ticked) {
                    const isChecklist = v.bulletStyle === "checkbox";
                    const items = (v.items || [])
                      .map((i, idx) => {
                        const text = esc(i);
                        // Only checklist rows are interactive, and only rows
                        // with actual text — a blank line is spacing, not a task.
                        if (!isChecklist || text === "") return `<li>${text}</li>`;
                        const done = ticked && ticked.has(idx) ? ' class="done"' : "";
                        // No tabindex: the keyboard path is the overlay
                        // buttons in the parent page, and a focusable <li>
                        // here would make two tab stops per row.
                        return `<li${done}>${text}</li>`;
                      })
                      .join("");
                    const listClass = isChecklist ? "checklist" : "bullet";
                    // data-tickable is the contract app.js looks for, so
                    // bullets stay inert without app.js knowing this sticker.
                    const tickAttr = isChecklist ? " data-tickable" : "";
                    return `<div class="stage"><div class="sticker-capture"><div class="notes-card"><div class="nav"><span>Notes</span><span>⋯</span></div><h4>${esc(v.headline)}</h4><ul class="${listClass}"${tickAttr}>${items}</ul></div></div></div>`;
                  },
                  buildPrompt: function (v, ticked) {
                    const isChecklist = v.bulletStyle === "checkbox";
                    const listWord = isChecklist ? "checklist" : "bulleted list";
                    const headlineClause = v.headline
                      ? `the bold headline "${v.headline}"`
                      : "a short personal headline that fits the photo's mood (invent fitting wording)";
                    // A list field that's never been typed into arrives as
                    // [""] — length 1, but blank. Testing .length alone made
                    // an untouched card read "a list reading: ." instead of
                    // falling through. Same check resolved() uses in app.js.
                    const typed = Array.isArray(v.items) ? v.items : [];
                    const blank = typed.length === 0 || (typed.length === 1 && typed[0] === "");
                    const tickCount = isChecklist && ticked ? ticked.size : 0;
                    let itemsClause;
                    if (!blank) {
                      itemsClause = `a ${listWord} reading: ${typed.join("; ")}`;
                      // Describe what's ticked so the generated image matches
                      // the preview instead of coming back all-unticked.
                      if (tickCount) {
                        const names = typed
                          .map((t, i) => (ticked.has(i) && String(t).trim() !== "" ? `"${t}"` : null))
                          .filter(Boolean);
                        if (names.length) {
                          itemsClause += `, where ${names.join(" and ")} ${names.length > 1 ? "are" : "is"} ticked off with a filled circle and the rest are empty circles`;
                        }
                      }
                    } else {
                      itemsClause = `3-4 ${isChecklist ? "checklist items" : "bullet points"} that fit the photo's story (invent fitting wording)`;
                      // The lines are the model's to invent, so a tick can't
                      // name one — but how many are ticked is still part of
                      // the picture the preview is showing.
                      if (tickCount) {
                        itemsClause += `, ${tickCount} of them ticked off with a filled orange circle and the rest empty circles`;
                      }
                    }
                    return `Overlay a fake iOS Notes app screenshot sticker onto the photo — a white rounded card tilted slightly, with an orange "Notes" nav bar, ${headlineClause}, and ${itemsClause}.`;
                  },
                },
                {
                  id: "flag-banner",
                  label: "Text highlight banner",
                  fields: [
                    { key: "text", label: "Banner text", type: "paragraph", default: "But I was the total opposite…" },
                  ],
                  buildHtml: function (v, esc) {
                    return `<div class="stage dark"><div class="sticker-capture"><span class="flag-banner">${esc(v.text)}</span></div></div>`;
                  },
                  buildPrompt: function (v) {
                    const textClause = v.text
                      ? `reading "${v.text}"`
                      : "with a short, punchy line that continues or contrasts the photo's story (invent fitting wording)";
                    return `Overlay a solid-color flag/pennant-shaped text banner (a rounded pill with two small circular tag-ends) onto the photo, ${textClause}.`;
                  },
                },
                {
                  id: "reminder-dialog",
                  label: "Reminder dialog",
                  fields: [
                    { key: "title", label: "Title", type: "text", default: "Reminder" },
                    { key: "message", label: "Message", type: "paragraph", default: "I want to be confident in myself. I wanted to prove to others and myself that you can be strong and fit, even if you've always been told something else." },
                    { key: "btnLeft", label: "Left button", type: "text", default: "Okay" },
                    { key: "btnRight", label: "Right button", type: "text", default: "Got It!" },
                  ],
                  buildHtml: function (v, esc) {
                    return `<div class="stage"><div class="sticker-capture"><div class="alert"><div class="body"><div class="title">${esc(v.title)}</div><div class="msg">${esc(v.message)}</div></div><div class="actions"><button>${esc(v.btnLeft)}</button><button>${esc(v.btnRight)}</button></div></div></div></div>`;
                  },
                  buildPrompt: function (v) {
                    const titleClause = v.title
                      ? `titled "${v.title}"`
                      : 'titled "Reminder" (or a similarly short system-alert title)';
                    const msgClause = v.message
                      ? `with the message "${v.message}"`
                      : "with a short first-person reminder message that fits the photo's context (invent fitting wording)";
                    const left = v.btnLeft || "Okay";
                    const right = v.btnRight || "Got It!";
                    return `Overlay a fake iOS system-alert "reminder" dialog onto the photo — a rounded white popup ${titleClause} ${msgClause}, and a two-button footer reading "${left}" / "${right}".`;
                  },
                },
                {
                  id: "floating-labels",
                  label: "Floating emoji labels",
                  fields: [
                    { key: "labels", label: "Labels (one per line, up to 4)", type: "list", default: ["I am STRONG 💪", "I am BEAUTIFUL 🌷", "I am FIT 🏃", "I am HEALTHY ⭐"] },
                  ],
                  buildHtml: function (v, esc) {
                    const labels = v.labels || [];
                    const classes = ["a", "b", "c", "d"];
                    const spans = classes.map((c, i) => `<span class="float-label ${c}">${esc(labels[i] || "")}</span>`).join("");
                    return `<div class="stage dark"><div class="sticker-capture sticker-capture--canvas"><div class="label-field">${spans}</div></div></div>`;
                  },
                  buildPrompt: function (v) {
                    const labelsClause = v.labels && v.labels.length
                      ? `reading: ${v.labels.join("; ")}`
                      : "with 4 short affirming label+emoji pairs scattered around the photo (invent fitting wording and matching emoji)";
                    return `Overlay small floating text+emoji labels scattered around the photo (drop-shadow text only, no background), ${labelsClause}.`;
                  },
                },
                {
                  id: "chat-bubble",
                  label: "Chat bubble",
                  // Colour presets are deliberately low-chroma: a story sticker
                  // sits over a photo, so the bubble has to stay readable
                  // without competing with it. A gradient preset is stored as
                  // "from|to"; a solid is a single hex.
                  fields: [
                    { key: "text", label: "Bubble text", type: "paragraph", default: "Here, I used to get comments about how skinny I looked all the time." },
                    {
                      key: "bg",
                      label: "Bubble colour",
                      type: "choice",
                      default: "#ffffff",
                      choices: [
                        { value: "#ffffff", label: "White", swatch: "#ffffff" },
                        { value: "#f5efe4", label: "Cream", swatch: "#f5efe4" },
                        { value: "#e7d9c3", label: "Sand", swatch: "#e7d9c3" },
                        { value: "#d2dbd0", label: "Sage", swatch: "#d2dbd0" },
                        { value: "#d9e0e6", label: "Mist", swatch: "#d9e0e6" },
                        { value: "#efdcd8", label: "Blush", swatch: "#efdcd8" },
                        { value: "#2f2c29", label: "Charcoal", swatch: "#2f2c29" },
                        { value: "#f7e2d4|#ecc6bd", label: "Peach fade", swatch: "linear-gradient(135deg,#f7e2d4,#ecc6bd)" },
                        { value: "#dbe4d6|#c2d2c6", label: "Meadow fade", swatch: "linear-gradient(135deg,#dbe4d6,#c2d2c6)" },
                        { value: "#e6e0f0|#d0c8e6", label: "Lilac fade", swatch: "linear-gradient(135deg,#e6e0f0,#d0c8e6)" },
                        { value: "#f0e4d2|#dcc3a6", label: "Dune fade", swatch: "linear-gradient(135deg,#f0e4d2,#dcc3a6)" },
                        { value: "#dde6ea|#c3d3dd", label: "Harbour fade", swatch: "linear-gradient(135deg,#dde6ea,#c3d3dd)" },
                        { value: "#3b3b4c|#2a2a36", label: "Dusk fade", swatch: "linear-gradient(135deg,#3b3b4c,#2a2a36)" },
                        { value: "#4b5668|#2e3647", label: "Slate fade", swatch: "linear-gradient(135deg,#4b5668,#2e3647)" },
                      ],
                    },
                    {
                      key: "ink",
                      label: "Text colour",
                      type: "choice",
                      default: "#1a1a1a",
                      choices: [
                        { value: "#1a1a1a", label: "Black text", swatch: "#1a1a1a" },
                        { value: "#ffffff", label: "White text", swatch: "#ffffff" },
                      ],
                    },
                    {
                      key: "angle",
                      label: "Fade direction",
                      type: "choice",
                      default: "135deg",
                      choices: [
                        { value: "135deg", label: "Diagonal" },
                        { value: "180deg", label: "Downward" },
                        { value: "90deg", label: "Across" },
                      ],
                    },
                    { key: "customFrom", label: "Own colour (hex, e.g. #e7d9c3)", type: "text", default: "", labelNote: " — overrides the preset above" },
                    { key: "customTo", label: "Fade to (hex)", type: "text", default: "", labelNote: " — leave blank for a solid colour" },
                  ],
                  buildHtml: function (v, esc) {
                    // A typed colour wins over the preset; a second one turns
                    // it into a gradient. Anything that isn't a hex is ignored
                    // rather than injected into the style attribute.
                    const hexOnly = function (x) {
                      const t = String(x || "").trim();
                      return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t) ? t : "";
                    };
                    const typed = hexOnly(v.customFrom);
                    const preset = String(v.bg || "#ffffff").split("|");
                    const from = typed || preset[0];
                    const to = typed ? hexOnly(v.customTo) : preset[1] || "";
                    const angle = /^\d{1,3}deg$/.test(String(v.angle)) ? v.angle : "135deg";
                    const bg = to ? `linear-gradient(${angle},${from},${to})` : from;

                    // Midpoint of the two stops for the tail — see the --tail
                    // note in the shared stylesheet.
                    const rgb = function (h) {
                      let c = h.replace("#", "");
                      if (c.length === 3) c = c.split("").map(function (x) { return x + x; }).join("");
                      return [0, 2, 4].map(function (i) { return parseInt(c.slice(i, i + 2), 16); });
                    };
                    const mid = function (a, b) {
                      const A = rgb(a), B = rgb(b);
                      return "#" + [0, 1, 2].map(function (i) {
                        return Math.round((A[i] + B[i]) / 2).toString(16).padStart(2, "0");
                      }).join("");
                    };
                    const tail = to ? mid(from, to) : from;
                    const ink = hexOnly(v.ink) || "#1a1a1a";

                    return `<div class="stage"><div class="sticker-capture"><span class="chat-bubble" style="background:${bg};color:${ink};--tail:${tail}">${esc(v.text)}</span></div></div>`;
                  },
                  buildPrompt: function (v) {
                    const textClause = v.text
                      ? `reading "${v.text}"`
                      : "with a short caption line that fits the photo's story (invent fitting wording)";
                    const hexOnly = function (x) {
                      const t = String(x || "").trim();
                      return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t) ? t : "";
                    };
                    const typed = hexOnly(v.customFrom);
                    const preset = String(v.bg || "#ffffff").split("|");
                    const from = typed || preset[0];
                    const to = typed ? hexOnly(v.customTo) : preset[1] || "";
                    const dir = { "135deg": "diagonally", "180deg": "top to bottom", "90deg": "left to right" }[v.angle] || "diagonally";
                    const fill = to
                      ? `filled with a soft ${from} to ${to} gradient running ${dir}`
                      : `filled with solid ${from}`;
                    const inkWord = hexOnly(v.ink) === "#ffffff" ? "white" : "near-black";
                    return `Overlay a rounded message/chat-bubble text sticker (with a small speech-bubble tail at the bottom-left) onto the photo, ${fill}, with ${inkWord} text — sized to fit its text and wrapping onto multiple lines rather than stretching wide, ${textClause}.`;
                  },
                },
                {
                  id: "coding-window",
                  label: "Coding window panel",
                  fields: [
                    { key: "header", label: "Panel header", type: "text", default: "claude code flags setup" },
                    { key: "body", label: "Code / message", type: "paragraph", default: "$ claude --chrome --dangerously-skip-permissions" },
                    { key: "bg", label: "Panel background", type: "choice", choices: [{ value: "dark", label: "Black" }, { value: "light", label: "White" }], default: "dark" },
                  ],
                  buildHtml: function (v, esc) {
                    const bgClass = v.bg === "light" ? "term-light" : "term-dark";
                    return `<div class="stage"><div class="sticker-capture"><div class="term-panel ${bgClass}"><div class="term-header"><span class="term-dot term-dot--red"></span><span class="term-dot term-dot--yellow"></span><span class="term-dot term-dot--green"></span><span class="term-title">${esc(v.header)}</span></div><div class="term-body">${esc(v.body)}</div></div></div></div>`;
                  },
                  buildPrompt: function (v) {
                    const headerClause = v.header
                      ? `titled "${v.header}"`
                      : "titled with a short descriptive label that fits the photo's context (invent fitting wording)";
                    const bodyClause = v.body
                      ? `showing the code/command text: ${v.body}`
                      : "showing a short code snippet or terminal command that fits the photo's context (invent fitting content)";
                    const bgClause = v.bg === "light" ? "a white background" : "a black background";
                    return `Overlay a fake code-editor/terminal window sticker onto the photo — a rounded panel with three macOS-style traffic-light dots in the header, ${bgClause}, ${headerClause}, ${bodyClause}.`;
                  },
                },
                {
                  id: "win95-menu",
                  label: "Windows 95 right-click menu",
                  fields: [
                    { key: "rows", label: "Menu rows — one per line, --- for a divider", type: "list", default: ["Open...", "Step Backward", "Copy", "Claude Fable 5", "---", "File Info", "Print...", "---", "Exit"] },
                    { key: "selected", label: "Selected row", type: "rowChoice", from: "rows", default: 3 },
                  ],
                  buildHtml: function (v, esc) {
                    const rows = v.rows || [];
                    // White arrow with a black outline — inline SVG rather than a
                    // background image so it stays crisp at the exporter's 3x
                    // pixelRatio and rasterizes reliably into the PNG.
                    const cursor = '<svg class="w95-cursor" viewBox="0 0 15 22" xmlns="http://www.w3.org/2000/svg"><path d="M1 1v17.5l4.2-4.2 2.6 6.1 3-1.3-2.6-6h5.6z" fill="#fff" stroke="#000" stroke-width="1.4" stroke-linejoin="round"/></svg>';
                    const body = rows.map(function (label, i) {
                      if (String(label).trim() === "---") return '<div class="w95-sep"></div>';
                      const sel = i === v.selected;
                      return `<div class="w95-row${sel ? " w95-row--sel" : ""}">${esc(label)}${sel ? cursor : ""}</div>`;
                    }).join("");
                    return `<div class="stage"><div class="sticker-capture"><div class="w95-menu">${body}</div></div></div>`;
                  },
                  buildPrompt: function (v) {
                    const rows = (v.rows || []).map(function (r) { return String(r).trim(); }).filter(function (r) { return r && r !== "---"; });
                    const rowsClause = rows.length
                      ? `with the menu items: ${rows.join("; ")}`
                      : "with 6-8 short menu items that fit the photo's story (invent fitting wording)";
                    const picked = v.selected == null ? "" : String((v.rows || [])[v.selected] || "").trim();
                    const selClause = v.selected == null
                      ? ""
                      : ` ${picked ? `The row "${picked}" is` : "One of the middle rows is"} highlighted with a solid navy-blue bar and white text, as if the mouse is hovering it, with a classic white arrow cursor sitting on that row.`;
                    return `Overlay a retro Windows 95 right-click context menu onto the photo — a grey panel with a raised 3D beveled border and pixel-era UI text, ${rowsClause}.${selClause}`;
                  },
                },
                {
                  id: "collab-cursor",
                  label: "Collaborator cursor",
                  fields: [
                    { key: "text", label: "Label", type: "paragraph", default: "Strategy" },
                    { key: "color", label: "Color", type: "choice", default: "#F5A524", choices: [
                      { label: "Amber", value: "#F5A524", swatch: "#F5A524" },
                      { label: "Pink", value: "#E0219B", swatch: "#E0219B" },
                      { label: "Blue", value: "#3B9EF5", swatch: "#3B9EF5" },
                      { label: "Green", value: "#16A34A", swatch: "#16A34A" },
                      { label: "Purple", value: "#8B5CF6", swatch: "#8B5CF6" },
                      { label: "Red", value: "#EF4444", swatch: "#EF4444" },
                      { label: "Black", value: "#1C1C1E", swatch: "#1C1C1E" },
                    ] },
                    { key: "dir", label: "Arrow direction", type: "choice", default: "ul", choices: [
                      { label: "Up-left", value: "ul" },
                      { label: "Up-right", value: "ur" },
                      { label: "Down-left", value: "dl" },
                      { label: "Down-right", value: "dr" },
                    ] },
                  ],
                  buildHtml: function (v, esc) {
                    const dir = ["ul", "ur", "dl", "dr"].indexOf(v.dir) >= 0 ? v.dir : "ul";
                    const color = v.color || "#F5A524";
                    const arrow = `<svg class="cursor-arrow dir-${dir}" viewBox="0 0 24 25" xmlns="http://www.w3.org/2000/svg"><path d="M1.2 1.2 22.8 9.3 13.9 13.9 10.2 23.6Z" fill="${esc(color)}" stroke="#ffffff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke"/></svg>`;
                    const label = `<span class="cursor-label" style="background:${esc(color)}">${esc(v.text)}</span>`;
                    return `<div class="stage"><div class="sticker-capture"><div class="cursor-sticker dir-${dir}">${arrow}${label}</div></div></div>`;
                  },
                  buildPrompt: function (v) {
                    const names = { "#F5A524": "amber orange", "#E0219B": "hot pink", "#3B9EF5": "bright blue", "#16A34A": "green", "#8B5CF6": "purple", "#EF4444": "red", "#1C1C1E": "black" };
                    const color = names[v.color] || "amber orange";
                    const dirs = { ul: "up and to the left", ur: "up and to the right", dl: "down and to the left", dr: "down and to the right" };
                    const dir = dirs[v.dir] || dirs.ul;
                    const textClause = v.text
                      ? `reading "${v.text}"`
                      : "with a short role or name label that fits the photo (invent fitting wording)";
                    return `Overlay a Figma-style multiplayer collaboration cursor onto the photo — a solid ${color} mouse arrow with a thin white outline pointing ${dir}, with a matching ${color} rounded name-tag pill in white bold text tucked just beneath its tail, ${textClause}.`;
                  },
                },
              ],
            },
          },
          {
            text: "Star stickers + outlined \"Neon\" script text aren't rebuildable HTML — that's Instagram's own native sticker tray and text-style tool. Just use IG's own text tool and sticker tray for those.",
            plain: true,
          },
        ],
      },
      {
        title: "Claude Logo — Icon Preview",
        pillar: "Media Creation & Edit",
        items: [
          {
            text: "Preview Claude's logo in mono, color, and wordmark styles, then download whichever format you need. Various modes and formats for icon download are provided below.",
            plain: true,
          },
          {
            iconPreview: {
              brand: "Claude",
              basePath: "assets/icons/claude/",
              credit: "Assets via @lobehub/icons — lobehub.com/icons/claude",
              modes: [
                {
                  key: "mono",
                  label: "Mono",
                  slug: "claude",
                  previewSize: "84px",
                  markup: `<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg>`,
                },
                {
                  key: "color",
                  label: "Color",
                  slug: "claude-color",
                  previewSize: "84px",
                  markup: `<svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" fill="#D97757" fill-rule="nonzero"></path></svg>`,
                },
                {
                  key: "text",
                  label: "Wordmark",
                  slug: "claude-text",
                  previewSize: "38px",
                  markup: `<svg fill="currentColor" fill-rule="nonzero" height="1em" style="flex:none;line-height:1" viewBox="0 0 97 24" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M13.623 20.222c-3.417 0-5.753-1.901-6.855-4.827a12.992 12.992 0 01-.838-4.772c0-4.907 2.206-8.315 7.08-8.315 3.275 0 5.297 1.425 6.448 4.826h1.402l-.19-4.69C18.709 1.18 16.258.543 13.276.543c-4.2 0-7.775 1.874-9.763 5.254a11.357 11.357 0 00-1.511 5.872c0 3.753 1.777 7.08 5.113 8.926a11.95 11.95 0 005.943 1.398c3.254 0 5.835-.617 8.122-1.697l.593-5.172h-1.43c-.858 2.362-1.88 3.78-3.574 4.534-.831.373-1.88.564-3.146.564zm14.74-17.914L28.499 0h-.967L23.23 1.29v.699l1.907.882v16.142c0 1.1-.565 1.344-2.043 1.528v1.18h7.319v-1.18c-1.484-.184-2.042-.428-2.042-1.528V2.315l-.007-.007zm29.104 19.685h.565l4.95-.937v-1.208l-.695-.054c-1.157-.109-1.457-.346-1.457-1.29V9.897l.137-2.763h-.783l-4.678.672v1.181l.457.082c1.266.183 1.64.536 1.64 1.419v7.67c-1.212.937-2.369 1.527-3.744 1.527-1.525 0-2.471-.774-2.471-2.58V9.905l.136-2.763h-.804l-4.684.672v1.181l.484.082c1.266.183 1.64.536 1.64 1.418v7.08c0 3 1.703 4.426 4.412 4.426 2.07 0 3.765-1.1 5.038-2.627L57.474 22l-.007-.007zm-13.602-9.55c0-3.836-2.043-5.309-5.733-5.309-3.254 0-5.616 1.344-5.616 3.57 0 .666.238 1.175.721 1.528l2.478-.326c-.109-.746-.163-1.201-.163-1.391 0-1.263.674-1.901 2.042-1.901 2.022 0 3.044 1.419 3.044 3.7v.746l-5.106 1.527c-1.702.462-2.67.863-3.316 1.8a3.386 3.386 0 00-.476 1.9c0 2.172 1.497 3.706 4.057 3.706 1.852 0 3.493-.835 4.922-2.416.51 1.581 1.294 2.416 2.69 2.416 1.13 0 2.15-.455 3.063-1.344l-.272-.937a4.363 4.363 0 01-1.178.163c-.783 0-1.157-.617-1.157-1.826v-5.607zm-6.536 7.378c-1.396 0-2.26-.808-2.26-2.226 0-.964.456-1.528 1.43-1.854l4.139-1.31v3.965c-1.321.997-2.097 1.425-3.31 1.425zm43.095 1.235v-1.208l-.701-.054c-1.158-.109-1.45-.346-1.45-1.29V2.308L78.409 0h-.974l-4.302 1.29v.699l1.906.882V8.18a6.024 6.024 0 00-3.656-1.046c-4.276 0-7.612 3.245-7.612 8.098 0 3.998 2.397 6.761 6.346 6.761 2.042 0 3.819-.99 4.922-2.525l-.136 2.525h.571l4.95-.937zm-8.96-12.313c2.043 0 3.575 1.181 3.575 3.353v6.11a4.91 4.91 0 01-3.547 1.425c-2.928 0-4.412-2.308-4.412-5.39 0-3.462 1.695-5.498 4.385-5.498zm19.424 3.055c-.381-1.792-1.484-2.81-3.016-2.81-2.288 0-3.874 1.717-3.874 4.18 0 3.646 1.934 6.008 5.059 6.008a5.858 5.858 0 005.03-2.953l.913.245c-.408 3.163-3.281 5.525-6.808 5.525-4.14 0-6.992-3.054-6.992-7.399 0-4.378 3.098-7.46 7.237-7.46 3.09 0 5.27 1.853 5.97 5.07l-10.783 3.3V14.05l7.264-2.247v-.006z"></path></svg>`,
                },
              ],
              formats: [
                { key: "svg", label: "SVG", dir: "svg", ext: "svg" },
                { key: "png-light", label: "PNG · light", dir: "png/light", ext: "png" },
                { key: "png-dark", label: "PNG · dark", dir: "png/dark", ext: "png" },
                { key: "webp-light", label: "WebP · light", dir: "webp/light", ext: "webp" },
                { key: "webp-dark", label: "WebP · dark", dir: "webp/dark", ext: "webp" },
              ],
            },
          },
        ],
      },
      {
        title: "Segmented Progress Bar",
        pillar: "Media Creation & Edit",
        items: [
          {
            text: "A segmented progress bar / topic navigation bar for carousels — it shows readers exactly where they are in your sequence while previewing everything else the post covers. Edit the labels, pick the active section, adjust colors and sizes, then copy the SVG straight into your carousel file.",
            plain: true,
          },
          {
            progressBarBuilder: {
              title: "Segmented Progress Bar",
              defaults: {
                labels: ["Brand Design", "Photography", "Illustration", "Motion Design", "3D Modelling"],
                activeIndex: 1,
                width: 600,
                height: 60,
                barThickness: 6,
                fontSize: 11,
                accentColor: "#2B1E1A",
                trackColor: "#E2E2E2",
                bracketColor: "#CCCCCC",
                inactiveColor: "#777777",
              },
            },
          },
        ],
      },
      {
        title: "Sketch",
        pillar: "Media Creation & Edit",
        items: [
          {
            text: "The hand-drawn, slightly-wrong look — wobbly outlines, uneven fills, colour that sits a hair off register, paper grain over everything. The imperfection is the point: it reads as made by a person, which is exactly why it cuts through in a feed full of clean AI gloss.",
            plain: true,
          },
          {
            text: "Six styles pulled apart below, each with its own builder. Set the subject and colours, then copy the prompt into any image model. (For single-colour icon sheets see Doodle Icon Sheet, and for 1930s rubber-hose characters see Anthropomorphic Cartoon Characters — both in the Digital Asset Generation tab.)",
            plain: true,
          },
          {
            sketchLibrary: {
              styles: [
                {
                  id: "line-art-mascot",
                  label: "Bold Line-Art Mascot",
                  category: "Thick outline · flat ground · retro cartoon",
                  image: "assets/examples/sketch-mascot.jpg",
                  bestFor: "Coffee shops, merch, stickers, café signage — the workhorse of this whole look.",
                  builder: {
                    template:
                      "A retro cartoon mascot illustration of {subject}, drawn in {ink} bold hand-inked outlines on a flat {ground} background. Thick uniform line weight with a visible hand-drawn wobble — lines are confident but never perfectly straight. Simple friendly face, {mood}. Flat fills only, no shading or gradients. {lettering} {finish} Slightly off-register colour, subtle paper grain, generous margin around the subject. Vintage 1950s-60s advertising mascot feel. No 3D, no gloss, no photorealism.",
                    controls: [
                      {
                        id: "subject",
                        label: "Character / subject",
                        type: "input",
                        placeholder: "e.g. a smiling man holding an espresso cup",
                        fallback: "[your character]",
                      },
                      {
                        id: "ink",
                        label: "Ink colour",
                        choices: [
                          { label: "Black", value: "black", swatch: "#151515" },
                          { label: "Espresso", value: "dark espresso brown", swatch: "#4A3121" },
                          { label: "Navy", value: "deep navy", swatch: "#1B2F5E" },
                          { label: "Forest", value: "dark forest green", swatch: "#22503C" },
                          { label: "Oxblood", value: "deep oxblood red", swatch: "#7B2B24" },
                        ],
                      },
                      {
                        id: "ground",
                        label: "Background colour",
                        choices: [
                          { label: "Cream", value: "warm cream", swatch: "#F2EBDC" },
                          { label: "Periwinkle", value: "soft periwinkle blue", swatch: "#B9BEE8" },
                          { label: "Butter", value: "butter yellow", swatch: "#F5CE4B" },
                          { label: "Sage", value: "muted sage green", swatch: "#B7C8AC" },
                          { label: "Dusty pink", value: "dusty pink", swatch: "#EBBFB6" },
                          { label: "Sky", value: "pale sky blue", swatch: "#C3D8E8" },
                        ],
                      },
                      {
                        id: "mood",
                        label: "Mood",
                        choices: [
                          { label: "Content", value: "eyes closed and blissfully content" },
                          { label: "Cheerful", value: "grinning wide and cheerful" },
                          { label: "Thumbs up", value: "giving an enthusiastic thumbs up" },
                          { label: "Sleepy", value: "half-asleep and bleary" },
                          { label: "Cool", value: "calm and effortlessly cool" },
                        ],
                      },
                      {
                        id: "lettering",
                        label: "Lettering",
                        choices: [
                          { label: "Arched above", value: "A short bold word arched across the top in heavy condensed hand-drawn caps." },
                          { label: "Stacked below", value: "A short bold tagline stacked in heavy hand-drawn caps beneath the character." },
                          { label: "Both", value: "A bold word arched across the top and a short tagline stacked beneath the character, all in heavy hand-drawn caps." },
                          { label: "None", value: "No text at all — character only." },
                        ],
                      },
                      {
                        id: "finish",
                        label: "Finish",
                        choices: [
                          { label: "Screenprint", value: "Printed like a two-colour screenprint with slightly rough, ink-starved edges." },
                          { label: "Risograph", value: "Risograph printed, with visible grain and a soft colour misregistration." },
                          { label: "Clean vector", value: "Clean flat vector finish with crisp edges." },
                          { label: "Worn sticker", value: "Printed as a worn vinyl sticker with faint scuffs and softened corners." },
                        ],
                      },
                    ],
                  },
                  tip: "The wobble is what sells it — if the output looks too clean, add \"drawn by hand, imperfect line weight, no ruler-straight edges\".",
                },
                {
                  id: "ballpoint-doodle",
                  label: "Ballpoint Doodle",
                  category: "Biro on paper · loose · annotated",
                  image: "assets/examples/sketch-ballpoint.jpg",
                  bestFor: "Idea posts, notebook aesthetics, personal brand, 'thinking out loud' content.",
                  builder: {
                    template:
                      "A loose ballpoint pen doodle of {subject}, drawn in {pen} biro on {paper}. Sketchy searching linework with visible overdrawn strokes, uneven pressure, and small mistakes left in — the kind of thing doodled in the margin of a notebook while thinking. {density} {annotations} Slight ink pooling at stroke ends, faint indentation in the paper, no colour fills beyond the pen itself. Casual, energetic, unpolished. No clean vector lines, no shading, no digital smoothness.",
                    controls: [
                      {
                        id: "subject",
                        label: "What to doodle",
                        type: "input",
                        placeholder: "e.g. a person running, a hand holding a mug",
                        fallback: "[your subject]",
                      },
                      {
                        id: "pen",
                        label: "Pen colour",
                        choices: [
                          { label: "Blue", value: "standard blue", swatch: "#2C4BC4" },
                          { label: "Black", value: "black", swatch: "#1A1A1A" },
                          { label: "Red", value: "red", swatch: "#C0342B" },
                          { label: "Green", value: "green", swatch: "#2E7A4F" },
                        ],
                      },
                      {
                        id: "paper",
                        label: "Paper",
                        choices: [
                          { label: "Cream", value: "slightly aged cream paper" },
                          { label: "White", value: "plain white paper" },
                          { label: "Grid", value: "faint grid paper" },
                          { label: "Lined", value: "faint blue-lined notebook paper" },
                          { label: "Graph", value: "pale orange graph paper" },
                        ],
                      },
                      {
                        id: "density",
                        label: "How much on the page",
                        choices: [
                          { label: "One sketch", value: "A single drawing centred with plenty of empty paper around it." },
                          { label: "A few around", value: "The main drawing plus two or three smaller related doodles scattered nearby." },
                          { label: "Full page", value: "A full page of overlapping doodles and half-finished sketches." },
                        ],
                      },
                      {
                        id: "annotations",
                        label: "Handwriting",
                        choices: [
                          { label: "Scrawled notes", value: "Messy handwritten notes and arrows scrawled around the drawing in the same pen." },
                          { label: "One label", value: "A single scrawled handwritten label beside the drawing." },
                          { label: "Underlines", value: "A few emphatic hand-drawn underlines and squiggles beneath the drawing." },
                          { label: "None", value: "No handwriting anywhere." },
                        ],
                      },
                    ],
                  },
                  tip: "Ask for \"visible overdrawn strokes and mistakes left in\" — models default to one clean confident line, which reads as vector art, not biro.",
                },
                {
                  id: "flat-character-set",
                  label: "Flat Character Set",
                  category: "No outline · bold silhouette · faces",
                  image: "assets/examples/sketch-character-set.jpg",
                  bestFor: "Packaging, menu art, product ranges — a family of characters that work as a set.",
                  builder: {
                    template:
                      "A set of {count} anthropomorphic {objects} arranged in a grid on a flat {ground} background. Each character is a bold simple silhouette in {body}, with {outline}, and a tiny expressive face made of simple black shapes — {expression}. Cut-paper feel: strong flat shapes, no gradients, no highlights, no 3D rendering. Heavy printed grain and texture across the whole image, colours slightly off-register like a screenprint. Characters sized consistently and evenly spaced with generous margins. Mid-century printed illustration.",
                    controls: [
                      {
                        id: "objects",
                        label: "Objects to personify",
                        type: "input",
                        placeholder: "e.g. root vegetables, coffee cups, sushi pieces",
                        fallback: "[your objects]",
                      },
                      {
                        id: "count",
                        label: "How many",
                        choices: [
                          { label: "4", value: "four" },
                          { label: "6", value: "six" },
                          { label: "9", value: "nine" },
                        ],
                      },
                      {
                        id: "ground",
                        label: "Background colour",
                        choices: [
                          { label: "Brick red", value: "deep brick red", swatch: "#A8432F" },
                          { label: "Ink", value: "near-black ink", swatch: "#151515" },
                          { label: "Mustard", value: "warm mustard", swatch: "#D9A227" },
                          { label: "Teal", value: "deep teal", swatch: "#1F5F63" },
                          { label: "Cream", value: "warm cream", swatch: "#F2EBDC" },
                        ],
                      },
                      {
                        id: "body",
                        label: "Body colour",
                        choices: [
                          { label: "Bone", value: "off-white bone", swatch: "#E8E2D3" },
                          { label: "Cream", value: "pale cream", swatch: "#F4EEDF" },
                          { label: "Butter", value: "soft butter yellow", swatch: "#EBCB6B" },
                          { label: "Sage", value: "muted sage", swatch: "#A9BCA0" },
                          { label: "Blush", value: "dusty blush", swatch: "#E0AFA4" },
                        ],
                      },
                      {
                        id: "expression",
                        label: "Expressions",
                        choices: [
                          { label: "Grumpy", value: "furrowed angry brows and small frowns, comically grumpy" },
                          { label: "Cute", value: "wide happy eyes and little smiles, sweet and cute" },
                          { label: "Mixed", value: "a different expression on each one — grumpy, delighted, suspicious, sleepy" },
                          { label: "Sleepy", value: "heavy-lidded sleepy eyes and small content smiles" },
                          { label: "Mischievous", value: "sly narrowed eyes and crooked little grins" },
                        ],
                      },
                      {
                        id: "outline",
                        label: "Outline",
                        choices: [
                          { label: "None", value: "no outline at all — the shape reads purely as a flat silhouette" },
                          { label: "Thin dark", value: "a thin darker outline hugging the silhouette" },
                        ],
                      },
                    ],
                  },
                  tip: "\"Cut-paper feel\" plus \"heavy printed grain\" is the combination that stops these coming out as glossy 3D icons.",
                },
                {
                  id: "hand-lettered",
                  label: "Hand-Lettered Display",
                  category: "Chunky outlined type · drawn, not typed",
                  image: "assets/examples/sketch-lettering.jpg",
                  bestFor: "Merch, headers, packaging fronts, sticker packs, café boards.",
                  builder: {
                    template:
                      "A hand-lettered display design of the word \"{word}\" on a flat {ground} background. The lettering is {letterstyle}, drawn by hand in {ink} — every letter slightly irregular in width and spacing, clearly drawn rather than typeset, with a soft wobble to the contours. Letters fill most of the composition and sit slightly unevenly on the baseline. {extras} Flat colour only, no gradients, no bevels, no 3D extrusion, no drop shadows. Printed texture with light grain and a faint colour misregistration.",
                    controls: [
                      {
                        id: "word",
                        label: "Word or phrase",
                        type: "input",
                        placeholder: "e.g. MORNING FUEL",
                        fallback: "[YOUR WORD]",
                      },
                      {
                        id: "letterstyle",
                        label: "Letter style",
                        choices: [
                          { label: "Chunky rounded", value: "chunky rounded bold caps with thick soft-cornered strokes" },
                          { label: "Outlined bubble", value: "fat bubble letters with a heavy outline and a hollow centre" },
                          { label: "Groovy 70s", value: "groovy 1970s letterforms with swollen curves and tight interlocking spacing" },
                          { label: "Western slab", value: "heavy western slab-serif caps with thick wedge serifs" },
                          { label: "Condensed", value: "tall tightly-packed condensed caps" },
                        ],
                      },
                      {
                        id: "ink",
                        label: "Letter colour",
                        choices: [
                          { label: "Espresso", value: "dark espresso brown", swatch: "#4A3121" },
                          { label: "Black", value: "black", swatch: "#151515" },
                          { label: "Oxblood", value: "deep oxblood red", swatch: "#7B2B24" },
                          { label: "Forest", value: "dark forest green", swatch: "#22503C" },
                          { label: "Mustard", value: "warm mustard", swatch: "#D9A227" },
                        ],
                      },
                      {
                        id: "ground",
                        label: "Background colour",
                        choices: [
                          { label: "Pale blue", value: "pale powder blue", swatch: "#C3D8E8" },
                          { label: "Cream", value: "warm cream", swatch: "#F2EBDC" },
                          { label: "Butter", value: "butter yellow", swatch: "#F5CE4B" },
                          { label: "Blush", value: "dusty blush pink", swatch: "#EBBFB6" },
                          { label: "Sage", value: "muted sage green", swatch: "#B7C8AC" },
                        ],
                      },
                      {
                        id: "extras",
                        label: "Around the type",
                        choices: [
                          { label: "Line-art mascots", value: "Two small hand-drawn line-art animal mascots sit beneath the lettering." },
                          { label: "Arrows & stars", value: "Small hand-drawn arrows, stars and sparkles are scattered around the lettering." },
                          { label: "Small caption", value: "A small line of hand-lettered caption text sits beneath the main word." },
                          { label: "Nothing", value: "Nothing else in the composition — just the lettering." },
                        ],
                      },
                    ],
                  },
                  tip: "Image models often typeset instead of drawing. \"Every letter slightly irregular, clearly drawn rather than typeset\" is the line that forces real lettering.",
                },
                {
                  id: "badge-emblem",
                  label: "Badge / Emblem",
                  category: "Curved lockup · roundel · heritage",
                  bestFor: "Logos, stamps, packaging seals, market stalls, coffee bags.",
                  builder: {
                    template:
                      "A hand-drawn {shape} badge emblem for \"{brand}\", printed in {ink} on a flat {ground} background. The brand name curves around the outer edge of the badge following its contour, set in slightly irregular hand-drawn caps. At the centre sits a simple bold illustration of {motif}, reduced to flat graphic shapes. {era} A thin hand-drawn border traces just inside the outer edge, with small drawn stars or dots separating the start and end of the curved text. Two-colour print only, flat fills, visible grain and slightly rough ink edges. No gradients, no 3D, no glossy rendering.",
                    controls: [
                      {
                        id: "brand",
                        label: "Brand name",
                        type: "input",
                        placeholder: "e.g. VALLEY GROVE FARM",
                        fallback: "[BRAND NAME]",
                      },
                      {
                        id: "motif",
                        label: "Centre motif",
                        type: "input",
                        placeholder: "e.g. an avocado cut in half",
                        fallback: "[your motif]",
                      },
                      {
                        id: "shape",
                        label: "Badge shape",
                        choices: [
                          { label: "Circle", value: "circular" },
                          { label: "Oval", value: "tall oval" },
                          { label: "Shield", value: "shield-shaped" },
                          { label: "Rounded square", value: "rounded-square" },
                        ],
                      },
                      {
                        id: "ink",
                        label: "Ink colour",
                        choices: [
                          { label: "Cream", value: "cream", swatch: "#F2EBDC" },
                          { label: "Black", value: "black", swatch: "#151515" },
                          { label: "Mustard", value: "warm mustard", swatch: "#D9A227" },
                          { label: "Oxblood", value: "deep oxblood red", swatch: "#7B2B24" },
                        ],
                      },
                      {
                        id: "ground",
                        label: "Background colour",
                        choices: [
                          { label: "Forest", value: "deep forest green", swatch: "#22503C" },
                          { label: "Navy", value: "deep navy", swatch: "#1B2F5E" },
                          { label: "Brick", value: "brick red", swatch: "#A8432F" },
                          { label: "Cream", value: "warm cream", swatch: "#F2EBDC" },
                          { label: "Teal", value: "deep teal", swatch: "#1F5F63" },
                        ],
                      },
                      {
                        id: "era",
                        label: "Era",
                        choices: [
                          { label: "Farmers market", value: "Wholesome farmers-market produce-label character." },
                          { label: "Vintage 70s", value: "1970s national-park patch character, warm and slightly faded." },
                          { label: "Collegiate", value: "Collegiate varsity crest character, confident and symmetrical." },
                          { label: "Heritage", value: "Old heritage trademark character, like a stamp pressed into a crate." },
                        ],
                      },
                    ],
                  },
                  tip: "Say \"the brand name curves around the outer edge following its contour\" — without that, models set the text flat across the middle and it stops reading as a badge.",
                },
                {
                  id: "repeat-pattern",
                  label: "Repeat Pattern",
                  category: "Bold motif · flat · tiles seamlessly",
                  image: "assets/examples/sketch-pattern.jpg",
                  bestFor: "Packaging wraps, backgrounds, tote prints, story backdrops.",
                  builder: {
                    template:
                      "A {seamless} pattern of {motif} on a flat {ground} background. The motifs are drawn as bold flat graphic shapes in {motifcolor}, {scale}, arranged in {layout}. Hand-drawn edges with a slight wobble and uneven weight — clearly illustrated rather than geometrically generated. Flat colour only, no gradients, no shadows, no 3D. Screenprint texture with visible grain and a faint colour misregistration between layers. High contrast and graphic, the motifs reading clearly even at small size.",
                    controls: [
                      {
                        id: "motif",
                        label: "Motif",
                        type: "input",
                        placeholder: "e.g. watermelon slices, coffee beans, citrus halves",
                        fallback: "[your motif]",
                      },
                      {
                        id: "ground",
                        label: "Background colour",
                        choices: [
                          { label: "Ink", value: "near-black ink", swatch: "#151515" },
                          { label: "Cream", value: "warm cream", swatch: "#F2EBDC" },
                          { label: "Forest", value: "deep forest green", swatch: "#22503C" },
                          { label: "Navy", value: "deep navy", swatch: "#1B2F5E" },
                          { label: "Blush", value: "dusty blush pink", swatch: "#EBBFB6" },
                        ],
                      },
                      {
                        id: "motifcolor",
                        label: "Motif colour",
                        choices: [
                          { label: "Watermelon", value: "bright watermelon red with deep green accents", swatch: "#E24B34" },
                          { label: "Mustard", value: "warm mustard yellow", swatch: "#D9A227" },
                          { label: "Cream", value: "soft cream", swatch: "#F2EBDC" },
                          { label: "Sage", value: "muted sage green", swatch: "#A9BCA0" },
                          { label: "Terracotta", value: "burnt terracotta", swatch: "#C2603C" },
                        ],
                      },
                      {
                        id: "scale",
                        label: "Motif scale",
                        choices: [
                          { label: "Large", value: "large and cropped by the edges of the frame" },
                          { label: "Medium", value: "medium sized with even breathing room between them" },
                          { label: "Small", value: "small and densely packed" },
                        ],
                      },
                      {
                        id: "layout",
                        label: "Layout",
                        choices: [
                          { label: "Grid", value: "a strict aligned grid" },
                          { label: "Half-drop", value: "a half-drop repeat, each column offset vertically from the last" },
                          { label: "Scattered", value: "a loose scattered arrangement at varying rotations" },
                          { label: "Stripes", value: "horizontal rows alternating direction like stripes" },
                        ],
                      },
                      {
                        id: "seamless",
                        label: "Tiling",
                        choices: [
                          { label: "Seamless tile", value: "seamless, edge-to-edge tileable" },
                          { label: "Single panel", value: "single self-contained panel" },
                        ],
                      },
                    ],
                  },
                  tip: "For real wrapping paper or fabric, keep \"seamless, edge-to-edge tileable\" — otherwise the edges won't line up when repeated.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "50 Design Styles",
        pillar: "Media Creation & Edit",
        items: [
          {
            text: "Naming a style is the single highest-leverage thing you can do in an image prompt — \"make it nice\" gets you the default AI look, \"Art Deco\" gets you somewhere specific. All 50 styles below, searchable and grouped. Pick one, describe your object or point it at an image you've uploaded, then copy the prompt.",
            plain: true,
          },
          {
            text: "Each swatch shows that style's palette and texture character so you can compare them at a glance — it's a colour-and-texture sample, not example artwork. The original article (linked below) has a full rendered example for every style.",
            plain: true,
          },
          {
            stylePicker: {
              placeholder: "e.g. a coffee cup, a running shoe, a landing page hero",
              outputTypes: [
                { label: "Illustration", value: "An illustration" },
                { label: "Poster", value: "A poster" },
                { label: "Icon set", value: "An icon set" },
                { label: "Product shot", value: "A product shot" },
                { label: "UI screen", value: "A UI screen design" },
                { label: "Pattern", value: "A repeating pattern" },
              ],
              styles: [
                // ---- Classical & Ornate ----
                {
                  id: "neoclassical",
                  image: "assets/examples/style-neoclassical.jpg",
                  name: "Neoclassical",
                  category: "Classical & Ornate",
                  desc: "Classical antiquity revived — order, symmetry and restrained elegance.",
                  elements: "columns, marble, laurel motifs, strict symmetry, muted stone palette",
                  palette: ["#EDE7DC", "#C9BCA5", "#8C7C63", "#B79A5B"],
                  motif: "arcs",
                  directive:
                    "classical antiquity revived with strict symmetry and restrained elegance. Marble and pale stone surfaces, fluted columns, laurel and meander motifs, balanced proportion above all. Muted palette of ivory, warm stone and soft gold. Calm, ordered, dignified. Avoid clutter, asymmetry and bright saturated colour.",
                },
                {
                  id: "baroque",
                  image: "assets/examples/style-baroque.jpg",
                  name: "Baroque",
                  category: "Classical & Ornate",
                  desc: "Opulent and theatrical, with dramatic ornament and deep contrast.",
                  elements: "gilded scrollwork, heavy drapery, chiaroscuro, dramatic diagonals",
                  palette: ["#2A1A14", "#7E2B23", "#C9A227", "#F0E2C4"],
                  motif: "chiaroscuro",
                  directive:
                    "opulent, emotional and theatrical. Heavy gilded scrollwork, rich drapery, dramatic diagonal composition and deep chiaroscuro lighting. Palette of burgundy, dark chocolate, antique gold and candlelit cream. Maximalist and grand — every surface worked. Avoid minimalism, flat lighting and empty space.",
                },
                {
                  id: "filigree",
                  image: "assets/examples/style-filigree.jpg",
                  name: "Filigree",
                  category: "Classical & Ornate",
                  desc: "Intricate metallic linework, delicate and jewel-like.",
                  elements: "fine metal threads, spirals, symmetry, jewellery-scale detail",
                  palette: ["#12182B", "#C7CBD6", "#8792AC", "#D8B96A"],
                  motif: "ornate",
                  directive:
                    "intricate ornamentation built from hair-fine metal threads twisted into spirals, curls and lattices, like antique jewellery. Delicate gold and silver linework on a deep ground, perfectly symmetrical, jewel-like precision at small scale. Avoid thick strokes, flat fills and any heaviness.",
                },
                {
                  id: "acanthus",
                  image: "assets/examples/style-acanthus.jpg",
                  name: "Acanthus",
                  category: "Classical & Ornate",
                  desc: "Classical foliage scrollwork — curling leaves and natural elegance.",
                  elements: "curling leaf scrolls, carved relief, symmetry, botanical rhythm",
                  palette: ["#E9E3D2", "#8FA07A", "#5C6B4C", "#BFA05E"],
                  motif: "arcs",
                  directive:
                    "classical acanthus-leaf ornamentation — deeply curling carved foliage scrolls that unfurl in rhythmic symmetry, as found on Corinthian capitals. Carved relief depth with soft shadow, sage and olive greens against warm stone and muted gilt. Organic but highly disciplined. Avoid loose or naturalistic plant drawing.",
                },
                {
                  id: "victorian",
                  image: "assets/examples/style-victorian.jpg",
                  name: "Victorian",
                  category: "Classical & Ornate",
                  desc: "Grand 19th-century elaboration signalling wealth and refinement.",
                  elements: "dense pattern, ornate frames, deep jewel tones, engraved detail",
                  palette: ["#F2E9D8", "#1F4436", "#7B2233", "#C1A15A"],
                  motif: "ornate",
                  directive:
                    "grand, elaborate 19th-century ornamentation. Densely patterned surfaces, ornate engraved frames and borders, botanical wallpaper motifs and heavy detail everywhere. Deep jewel tones — forest green, oxblood, aged gold — on cream. Formal and prosperous. Avoid modern simplicity and open negative space.",
                },
                {
                  id: "art-nouveau",
                  image: "assets/examples/style-art-nouveau.jpg",
                  name: "Art Nouveau",
                  category: "Classical & Ornate",
                  desc: "Flowing organic curves drawn from plants and the female form.",
                  elements: "whiplash curves, botanical forms, stained glass, flowing hair",
                  palette: ["#F0E6CC", "#7A8C4E", "#C98A3C", "#3D6B6B"],
                  motif: "arcs",
                  directive:
                    "flowing, nature-inspired ornament built on the whiplash curve. Elongated botanical forms, vines, lilies and sinuous flowing hair, contained by confident dark outlines like stained glass leading. Muted olive, mustard, teal and cream. Elegant, organic and asymmetric within a decorative border. Avoid rigid geometry and hard right angles.",
                },
                {
                  id: "art-deco",
                  image: "assets/examples/style-art-deco.jpg",
                  name: "Art Deco",
                  category: "Classical & Ornate",
                  desc: "Sleek 1920s geometry — luxury rendered in symmetry and gold.",
                  elements: "sunburst fans, stepped forms, chevrons, gold on black, symmetry",
                  palette: ["#101010", "#C9A227", "#E8DCC0", "#1F6F63"],
                  motif: "rays",
                  directive:
                    "sleek 1920s geometric luxury. Sunburst fans, stepped ziggurat forms, chevrons and strong vertical emphasis, all rigorously symmetrical. Polished gold and brass linework on deep black and cream, with jade or lapis accents. Streamlined, glamorous and machine-age confident. Avoid organic curves, texture and clutter.",
                },
                {
                  id: "gothic",
                  image: "assets/examples/style-gothic.jpg",
                  name: "Gothic",
                  category: "Classical & Ornate",
                  desc: "Medieval architecture and dark romanticism — pointed, vertical, mysterious.",
                  elements: "pointed arches, tracery, stained glass, deep shadow, verticality",
                  palette: ["#0D0B12", "#3B2A55", "#7A1F2B", "#9AA3B5"],
                  motif: "chiaroscuro",
                  directive:
                    "medieval Gothic architecture crossed with dark romanticism. Pointed arches, ribbed vaults, delicate stone tracery and jewel-lit stained glass, with strong vertical emphasis drawing the eye upward. Near-black grounds, deep violet, blood red and cold grey stone. Shadowed, solemn and mysterious. Avoid brightness, warmth and horizontal compositions.",
                },

                // ---- Retro & Pop ----
                {
                  id: "memphis",
                  image: "assets/examples/style-memphis.jpg",
                  name: "Memphis",
                  category: "Retro & Pop",
                  desc: "Bold, playful 1980s geometry with deliberately clashing colour.",
                  elements: "squiggles, confetti, terrazzo, clashing brights, tilted shapes",
                  palette: ["#FFFFFF", "#F0447A", "#22B8CF", "#F7D046"],
                  motif: "mosaic",
                  directive:
                    "bold, playful 1980s Memphis Group design. Squiggles, confetti flecks, terrazzo speckle, tilted triangles and stacked geometric shapes scattered with deliberate imbalance. Clashing bright colours — hot pink, cyan, yellow, black — on white, all flat with no shading. Irreverent and energetic. Avoid gradients, realism and tasteful colour harmony.",
                },
                {
                  id: "pop-art",
                  image: "assets/examples/style-pop-art.jpg",
                  name: "Pop Art",
                  category: "Retro & Pop",
                  desc: "Mass-media boldness — comic dots, primaries and high contrast.",
                  elements: "Ben-Day dots, heavy outlines, primary colour, comic panels",
                  palette: ["#F7D046", "#E62B37", "#1B57C4", "#111111"],
                  motif: "dots",
                  directive:
                    "1960s pop art drawn from comics and advertising. Heavy black outlines, flat primary colour, visible Ben-Day halftone dots, and bold blocky lettering or speech-bubble framing. Deliberately mass-produced and printed-looking, with slight colour misregistration. Loud and graphic. Avoid subtle palettes, soft shading and photographic realism.",
                },
                {
                  id: "kitsch",
                  image: "assets/examples/style-kitsch.jpg",
                  name: "Kitsch",
                  category: "Retro & Pop",
                  desc: "Knowingly bad taste — sentimental, excessive, gleefully tacky.",
                  elements: "over-saturation, clashing florals, novelty objects, gaudy trim",
                  palette: ["#F6C6D8", "#E0455E", "#2FB6A8", "#EFC64A"],
                  motif: "stripes",
                  directive:
                    "deliberately, ironically tacky. Over-saturated sentimental imagery, clashing florals, novelty ornaments and gaudy gold trim layered well past good taste. Sickly-sweet pinks, turquoise and loud reds. Nostalgic, excessive and knowingly kitsch — charming precisely because it is too much. Avoid restraint, minimalism and sophisticated colour.",
                },
                {
                  id: "y2k",
                  image: "assets/examples/style-y2k.jpg",
                  name: "Y2K",
                  category: "Retro & Pop",
                  desc: "Late-90s digital optimism — chrome, gloss and lens flare.",
                  elements: "liquid chrome, bubble forms, lens flare, iridescence, tech gloss",
                  palette: ["#0B1A3A", "#B9C6DE", "#E85AB5", "#4FE3E0"],
                  motif: "glass",
                  directive:
                    "late-1990s / early-2000s digital futurism. Liquid chrome and polished metal, inflated bubble forms, iridescent oil-slick sheen, lens flares and star glints, soft blue-to-magenta gradients. Glossy, optimistic and unmistakably of the millennium. Avoid matte textures, flat design and muted colour.",
                },
                {
                  id: "mid-century",
                  image: "assets/examples/style-mid-century.jpg",
                  name: "Mid-Century",
                  category: "Retro & Pop",
                  desc: "1950s–60s warmth — organic simplicity and confident form.",
                  elements: "organic shapes, tapered legs, warm muted palette, textured flats",
                  palette: ["#F0E4CE", "#D98E3C", "#2E7E7B", "#B4442F"],
                  motif: "arcs",
                  directive:
                    "1950s–60s mid-century modern illustration. Simplified organic shapes, tapered forms, atomic starbursts and confident flat colour with a subtle printed texture over it. Warm muted palette — mustard, teal, burnt orange, olive on cream. Optimistic and well-composed. Avoid gloss, gradients and digital perfection.",
                },
                {
                  id: "frutiger-aero",
                  image: "assets/examples/style-frutiger-aero.jpg",
                  name: "Neo Frutiger Aero",
                  category: "Retro & Pop",
                  desc: "Glossy skeuomorphic optimism where nature meets clean tech.",
                  elements: "aqua gloss, bubbles, water droplets, lush greens, glass buttons",
                  palette: ["#D8F0FF", "#39A7E0", "#7FD44C", "#FFFFFF"],
                  motif: "glass",
                  directive:
                    "glossy skeuomorphic Frutiger Aero. Glass-bead buttons with specular highlights, floating bubbles and water droplets, lush green foliage against clean blue sky, and a general sense of fresh clean technology. Bright aqua, sky blue, grass green and white. Optimistic and squeaky-clean. Avoid grit, matte surfaces and dark palettes.",
                },
                {
                  id: "vaporwave",
                  image: "assets/examples/style-vaporwave.jpg",
                  name: "Vaporwave",
                  category: "Retro & Pop",
                  desc: "Surreal consumer-nostalgia — glitch, pastel and classical statuary.",
                  elements: "Roman busts, glitch, pastel pink and cyan, Japanese text, grids",
                  palette: ["#2B1B4D", "#F26FBF", "#4FE0E8", "#C9A7F0"],
                  motif: "mosaic",
                  directive:
                    "surreal, satirical vaporwave nostalgia. Classical marble busts, 90s computer interfaces, palm trees and grid horizons, treated with glitch artefacts, VHS scanlines and chromatic aberration. Pastel pink, cyan and lavender on deep purple. Dreamlike, ironic and slightly melancholy. Avoid clean modern design and naturalistic colour.",
                },
                {
                  id: "synthwave",
                  image: "assets/examples/style-synthwave.jpg",
                  name: "Synthwave",
                  category: "Retro & Pop",
                  desc: "Retro-futurist 1980s neon — grid horizons and chrome sunsets.",
                  elements: "neon grid, gradient sun, chrome type, purple-to-orange skies",
                  palette: ["#160B2E", "#FF3D8B", "#FF8A3D", "#37E6F0"],
                  motif: "grid",
                  directive:
                    "retro-futuristic 1980s synthwave. A glowing neon perspective grid receding to the horizon, a banded gradient sun, chrome lettering and silhouetted palms or mountains. Deep indigo night with hot magenta, orange and cyan neon glow and heavy atmospheric haze. Cinematic and nostalgic. Avoid daylight, natural colour and matte finishes.",
                },

                // ---- Digital & Tech ----
                {
                  id: "pixel-art",
                  image: "assets/examples/style-pixel-art.jpg",
                  name: "Pixel Art",
                  category: "Digital & Tech",
                  desc: "Grid-built retro game visuals with a strictly limited palette.",
                  elements: "visible pixels, limited palette, dithering, crisp edges",
                  palette: ["#1A2340", "#4FC46A", "#F0A63C", "#E8E4D0"],
                  motif: "mosaic",
                  directive:
                    "retro pixel art on a strict grid. Every form built from visible square pixels at a low resolution, a deliberately limited palette, dithered gradients and hard aliased edges — no anti-aliasing or smoothing anywhere. Reads like a 16-bit game sprite. Avoid smooth curves, soft shadows and high-resolution detail.",
                },
                {
                  id: "cybercore",
                  image: "assets/examples/style-cybercore.jpg",
                  name: "Cybercore",
                  category: "Digital & Tech",
                  desc: "Hacker and sci-fi imagery — terminals, HUDs and acid glow.",
                  elements: "terminal type, HUD overlays, wireframes, scanlines, acid green",
                  palette: ["#050A08", "#39FF88", "#28D8E8", "#E838C8"],
                  motif: "grid",
                  directive:
                    "high-tech cybercore drawn from hacker culture and sci-fi interfaces. Monospaced terminal text, HUD overlays and data readouts, wireframe geometry, scanlines and glitch noise, glowing against near-black. Acid green and cyan with magenta accents, everything emitting light. Dense and technical. Avoid warmth, softness and organic form.",
                },
                {
                  id: "glassmorphism",
                  image: "assets/examples/style-glassmorphism.jpg",
                  name: "Glassmorphism",
                  category: "Digital & Tech",
                  desc: "Frosted translucent panels floating over colour.",
                  elements: "background blur, translucency, thin light borders, layered depth",
                  palette: ["#221C4E", "#6B5BE0", "#F2F0FF", "#3ED0E0"],
                  motif: "glass",
                  directive:
                    "frosted-glass UI surfaces. Translucent panels with heavy background blur, thin luminous white borders and soft inner highlights, layered at different depths over a vivid colourful gradient so the colour bleeds through. Airy and modern with clear hierarchy. Avoid opaque flat panels, hard shadows and busy backgrounds behind text.",
                },
                {
                  id: "bento-box",
                  image: "assets/examples/style-bento-box.jpg",
                  name: "Bento Box",
                  category: "Digital & Tech",
                  desc: "Content organised into neat modular compartments.",
                  elements: "rounded tiles, varied cell sizes, tidy grid, one idea per cell",
                  palette: ["#F1F2F5", "#FFFFFF", "#5B5BD6", "#F5A524"],
                  motif: "mosaic",
                  directive:
                    "bento-box modular layout. Content divided into generously rounded rectangular tiles of varying sizes locked to a tidy grid, each cell holding exactly one idea, separated by even gutters. Light neutral ground, white cells, one or two accent colours. Calm, organised and scannable. Avoid overlapping elements and ragged alignment.",
                },
                {
                  id: "modular-typography",
                  image: "assets/examples/style-modular-typography.jpg",
                  name: "Modular Typography",
                  category: "Digital & Tech",
                  desc: "Letterforms built from a repeating kit of parts.",
                  elements: "grid-built letters, repeated modules, systematic construction",
                  palette: ["#F4F2EC", "#141414", "#E23B2E", "#9A9A9A"],
                  motif: "stripes",
                  directive:
                    "modular typography built from a visible kit of parts. Letterforms constructed from a small repeating set of geometric modules — bars, quarter-circles, squares — snapped to an exposed grid, so the underlying system is legible in the result. Monochrome with one signal accent. Systematic and constructivist. Avoid conventional typefaces and decorative flourishes.",
                },
                {
                  id: "neo-brutalism",
                  image: "assets/examples/style-neo-brutalism.jpg",
                  name: "Neo-Brutalism",
                  category: "Digital & Tech",
                  desc: "Brutalism cleaned up — thick borders, hard shadows, bright flats.",
                  elements: "thick black borders, hard offset shadows, flat brights, chunky type",
                  palette: ["#FBEBD2", "#101828", "#F26B21", "#3B5BDB"],
                  motif: "flat",
                  directive:
                    "neo-brutalist design. Thick uniform black borders on every element, hard offset shadows with zero blur, flat saturated fills and chunky bold type. Warm off-white ground so white cards lift off it. Confident, graphic and slightly rough, but properly organised and usable. Avoid soft blurred shadows, gradients and thin hairline borders.",
                },
                {
                  id: "brutalism",
                  image: "assets/examples/style-brutalism.jpg",
                  name: "Brutalism",
                  category: "Digital & Tech",
                  desc: "Raw and unrefined — function stripped of all polish.",
                  elements: "concrete texture, default type, harsh contrast, exposed structure",
                  palette: ["#B7B5B0", "#2E2C29", "#F2F0EC", "#C4351F"],
                  motif: "grain",
                  directive:
                    "raw brutalism that rejects polish entirely. Exposed structure, board-marked concrete texture, default system typefaces, harsh contrast and deliberately awkward spacing. Monolithic grey and off-white with one blunt accent. Confrontational and honest — it should look unstyled rather than styled. Avoid rounded corners, gradients, shadows and any decorative refinement.",
                },
                {
                  id: "bauhaus",
                  image: "assets/examples/style-bauhaus.jpg",
                  name: "Bauhaus",
                  category: "Digital & Tech",
                  desc: "Primary shapes and colour where form follows function.",
                  elements: "circle-square-triangle, primary colour, flat blocks, diagonal grid",
                  palette: ["#F0EBE0", "#D42D22", "#1B4FA8", "#F2C230"],
                  motif: "arcs",
                  directive:
                    "Bauhaus geometric composition where form follows function. Built purely from circles, squares and triangles in flat primary red, blue and yellow plus black on off-white, arranged on a strong diagonal grid with heavy weight distribution. Rational, reduced and confident. Avoid gradients, texture, ornament and any illustrative detail.",
                },

                // ---- Atmospheric & Dreamy ----
                {
                  id: "aurora",
                  image: "assets/examples/style-aurora.jpg",
                  name: "Aurora",
                  category: "Atmospheric & Dreamy",
                  desc: "Northern-lights colour — iridescent, flowing, luminous.",
                  elements: "ribboned gradients, iridescence, soft glow, deep night ground",
                  palette: ["#0A1428", "#3CE0A8", "#7B5BE0", "#38C6E8"],
                  motif: "blobs",
                  directive:
                    "aurora borealis colour. Vast ribbons of luminous green, violet and cyan light flowing and folding across a deep night sky, edges soft and diffuse, colours blending iridescently where they overlap. Everything glows from within. Dreamy, cosmic and atmospheric. Avoid hard edges, flat colour and daylight.",
                },
                {
                  id: "ethereal",
                  image: "assets/examples/style-ethereal.jpg",
                  name: "Ethereal",
                  category: "Atmospheric & Dreamy",
                  desc: "Weightless and transcendent — soft pastels and diffused light.",
                  elements: "haze, bloom, translucency, pale pastels, floating forms",
                  palette: ["#F4EFFA", "#E8D5F0", "#FBE4E8", "#D6E4F5"],
                  motif: "glass",
                  directive:
                    "delicate, weightless and transcendent. Forms dissolving into soft haze, heavy light bloom, translucent overlapping veils and things appearing to float free of gravity. Palette of the palest lilac, blush, cream and sky. Serene, dreamlike and almost insubstantial. Avoid hard contrast, sharp edges and heavy saturated colour.",
                },
                {
                  id: "surrealism",
                  image: "assets/examples/style-surrealism.jpg",
                  name: "Surrealism",
                  category: "Atmospheric & Dreamy",
                  desc: "Dream logic — impossible juxtapositions rendered convincingly.",
                  elements: "impossible scale, floating objects, dream space, precise rendering",
                  palette: ["#BBD4E8", "#E0A860", "#C4522E", "#26406B"],
                  motif: "blobs",
                  directive:
                    "surrealist dream logic. Ordinary objects at impossible scale, floating untethered, melting or merging into one another inside a vast empty landscape with a long horizon and strange raking light. Rendered precisely and believably so the impossibility lands. Unsettling and poetic. Avoid literal, sensible arrangements and cartoon treatment.",
                },
                {
                  id: "tenebrism",
                  image: "assets/examples/style-tenebrism.jpg",
                  name: "Tenebrism",
                  category: "Atmospheric & Dreamy",
                  desc: "Violent light-and-dark contrast from a single source.",
                  elements: "single light source, near-black shadow, sculpted form, spotlight",
                  palette: ["#080604", "#E8B15C", "#5A3A20", "#F2E4C8"],
                  motif: "chiaroscuro",
                  directive:
                    "tenebrist lighting in the manner of Caravaggio. A single dramatic light source rakes across the subject while everything else falls into near-black shadow, sculpting form through extreme contrast. Warm candlelit amber against deep brown-black. Theatrical, intense and sculptural. Avoid ambient fill light, flat lighting and bright backgrounds.",
                },
                {
                  id: "mystical-western",
                  image: "assets/examples/style-mystical-western.jpg",
                  name: "Mystical Western",
                  category: "Atmospheric & Dreamy",
                  desc: "Cowboy iconography crossed with occult and celestial symbolism.",
                  elements: "tarot framing, celestial bodies, desert forms, snakes, sun rays",
                  palette: ["#2A1F2E", "#C4653C", "#E0B45C", "#3B6B66"],
                  motif: "rays",
                  directive:
                    "the American West fused with occult mysticism. Desert buttes and cacti alongside tarot-card framing, moon phases, all-seeing eyes, snakes and radiating sun rays. Dusty rust, sage, aged gold and deep twilight purple, printed with a slightly worn texture. Mysterious, symbolic and folkloric. Avoid clean modern styling and literal realism.",
                },
                {
                  id: "dark-academia",
                  image: "assets/examples/style-dark-academia.jpg",
                  name: "Dark Magic Academia",
                  category: "Atmospheric & Dreamy",
                  desc: "Gothic scholarship and candlelit mysticism.",
                  elements: "old books, candlelight, arcane diagrams, dark wood, brass",
                  palette: ["#1A1410", "#3E2B1C", "#C9A227", "#E8DCC0"],
                  motif: "chiaroscuro",
                  directive:
                    "dark academia laced with mysticism. Towering shelves of old leather books, candlelight and low warm lamps, arcane diagrams and astrolabes, dark oak and tarnished brass, dust suspended in a single shaft of light. Deep browns, forest green and aged gold in heavy shadow. Scholarly, secretive and atmospheric. Avoid daylight, bright colour and modern objects.",
                },
                {
                  id: "light-academia",
                  image: "assets/examples/style-light-academia.jpg",
                  name: "Light Academia",
                  category: "Atmospheric & Dreamy",
                  desc: "The same scholarly world in warm daylight and soft optimism.",
                  elements: "parchment, linen, soft daylight, classical busts, dried flowers",
                  palette: ["#F5EEDF", "#D8C4A0", "#A8B49A", "#8A6E4B"],
                  motif: "grain",
                  directive:
                    "light academia — the romance of learning in warm daylight. Parchment and linen textures, sunlit libraries and stone cloisters, classical busts, pressed flowers and handwritten letters. Cream, oat, soft sage and warm tan with gentle diffused light. Hopeful, poetic and nostalgic. Avoid darkness, heavy contrast and saturated colour.",
                },

                // ---- Craft & Texture ----
                {
                  id: "conceptual-sketch",
                  image: "assets/examples/style-conceptual-sketch.jpg",
                  name: "Conceptual Sketch",
                  category: "Craft & Texture",
                  desc: "Rough hand-drawn thinking, valued for spontaneity over polish.",
                  elements: "construction lines, hatching, overdrawn strokes, annotations",
                  palette: ["#F7F5F0", "#5A5A5A", "#2C4BC4", "#C0342B"],
                  motif: "stripes",
                  directive:
                    "a rough conceptual sketch that prizes spontaneity over finish. Searching overdrawn pencil lines, visible construction geometry, quick hatching for shadow, smudges and handwritten annotations with arrows. Graphite and blue biro on off-white paper. It should read as thinking made visible, not a finished drawing. Avoid clean vector lines, flat fills and digital smoothness.",
                },
                {
                  id: "scrapbook",
                  image: "assets/examples/style-scrapbook.jpg",
                  name: "Scrapbook",
                  category: "Craft & Texture",
                  desc: "Handmade collage — torn edges, tape and handwriting.",
                  elements: "torn paper, washi tape, polaroids, stitching, handwritten notes",
                  palette: ["#E8DCC4", "#C4763C", "#3E7A78", "#D4453F"],
                  motif: "grain",
                  directive:
                    "a handmade scrapbook collage. Layered torn-edge paper, washi tape and masking tape holding pieces down, polaroid snapshots, ticket stubs, stitched seams and looping handwritten notes in the margins. Kraft and cream papers with warm accents, soft real shadows under each layer. Personal and imperfect. Avoid neat alignment, flat digital layering and uniform spacing.",
                },
                {
                  id: "mixed-media",
                  image: "assets/examples/style-mixed-media.jpg",
                  name: "Mixed Media",
                  category: "Craft & Texture",
                  desc: "Photography, illustration and texture collided in one image.",
                  elements: "photo cutouts, drawn marks, print texture, scale collisions",
                  palette: ["#EFE9DC", "#1E1E1E", "#D93B30", "#2F5BA8"],
                  motif: "mosaic",
                  directive:
                    "mixed-media collage combining photography, drawing and print texture in a single image. Cut-out photographic fragments sit beside hand-drawn marks, screen-printed blocks, halftone patches and typographic scraps, with deliberate scale collisions between elements. Layered, tactile and slightly chaotic but compositionally controlled. Avoid a single uniform rendering style.",
                },
                {
                  id: "pointillism",
                  image: "assets/examples/style-pointillism.jpg",
                  name: "Pointillism",
                  category: "Craft & Texture",
                  desc: "Form assembled entirely from small dots of pure colour.",
                  elements: "discrete dots, optical mixing, no outlines, luminous surfaces",
                  palette: ["#F0E8D2", "#3B6BC4", "#E0913C", "#4C9E5A"],
                  motif: "dots",
                  directive:
                    "pointillism — the entire image built from thousands of small discrete dots of pure unmixed colour that blend optically at viewing distance. No outlines and no blended strokes anywhere; complementary colours placed side by side to make surfaces vibrate and shimmer. Luminous and textural. Avoid smooth gradients, flat fills and line work.",
                },
                {
                  id: "graffiti",
                  image: "assets/examples/style-graffiti.jpg",
                  name: "Graffiti",
                  category: "Craft & Texture",
                  desc: "Street-culture spray work — wildstyle letters, drips and grit.",
                  elements: "spray texture, drips, wildstyle letterforms, overspray, concrete",
                  palette: ["#8E8B86", "#E01E8C", "#B4E82C", "#141414"],
                  motif: "grain",
                  directive:
                    "street graffiti sprayed on concrete. Interlocking wildstyle letterforms with hard outlines and inline highlights, aerosol overspray haze, deliberate paint drips and splatter, over a weathered wall with existing marks showing through. Electric magenta and lime against grey concrete. Rebellious and kinetic. Avoid clean vector edges and evenly flat fills.",
                },
                {
                  id: "wabi-sabi",
                  image: "assets/examples/style-wabi-sabi.jpg",
                  name: "Wabi Sabi",
                  category: "Craft & Texture",
                  desc: "Beauty in imperfection, weathering and impermanence.",
                  elements: "raw clay, cracks, kintsugi seams, uneven glaze, asymmetry",
                  palette: ["#E4DDD0", "#B8A48C", "#7C7061", "#93A08A"],
                  motif: "flat",
                  directive:
                    "wabi-sabi — beauty found in imperfection and impermanence. Raw unglazed clay, uneven hand-formed edges, visible cracks and kintsugi repair seams, weathered wood and undyed linen, with generous empty space and quiet asymmetry. Muted clay, stone, oat and moss under soft natural light. Humble and still. Avoid symmetry, gloss, bright colour and mechanical precision.",
                },
                {
                  id: "luxury-typography",
                  image: "assets/examples/style-luxury-typography.jpg",
                  name: "Luxury Typography",
                  category: "Craft & Texture",
                  desc: "Refined letterforms carrying the brand almost alone.",
                  elements: "high-contrast serifs, wide letter-spacing, foil, deep negative space",
                  palette: ["#12100E", "#F2EDE4", "#C0A46A", "#8A8073"],
                  motif: "chiaroscuro",
                  directive:
                    "luxury typographic design where the letterforms carry the whole identity. A high-contrast display serif set large with confident wide letter-spacing, paired with a small refined sans for support, foil-stamped gold on deep black or soft cream. Enormous negative space and precise optical alignment. Restrained and expensive. Avoid decoration, imagery competing with the type, and busy layouts.",
                },

                // ---- Place & Lifestyle ----
                {
                  id: "japandi",
                  image: "assets/examples/style-japandi.jpg",
                  name: "Japandi",
                  category: "Place & Lifestyle",
                  desc: "Japanese minimalism married to Scandinavian function.",
                  elements: "pale wood, linen, low forms, muted neutrals, deep negative space",
                  palette: ["#F2EEE6", "#D8C8B0", "#3A3733", "#9AA396"],
                  motif: "flat",
                  directive:
                    "Japandi — Japanese minimalism fused with Scandinavian functionality. Pale ash and oak, undyed linen, matte ceramics and low horizontal forms, everything purposeful with nothing extra. Warm white, oat, soft charcoal and muted sage in diffused natural light with long soft shadows. Calm, warm and uncluttered. Avoid ornament, saturated colour and visual busyness.",
                },
                {
                  id: "bohemian",
                  image: "assets/examples/style-bohemian.jpg",
                  name: "Bohemian",
                  category: "Place & Lifestyle",
                  desc: "Eclectic, globally-sourced pattern, texture and plants.",
                  elements: "layered textiles, rattan, macramé, plants, mixed global patterns",
                  palette: ["#EFE0C8", "#C4693C", "#D9A62E", "#2F7068"],
                  motif: "stripes",
                  directive:
                    "eclectic bohemian layering. Mixed global textiles — kilim, ikat, block print — stacked without matching, rattan and macramé, trailing plants, brass and low warm lamplight. Terracotta, mustard, cream and teal, rich with texture. Collected over time rather than bought as a set. Avoid matching sets, minimalism and cool grey palettes.",
                },
                {
                  id: "shabby-chic",
                  image: "assets/examples/style-shabby-chic.jpg",
                  name: "Shabby Chic",
                  category: "Place & Lifestyle",
                  desc: "Distressed vintage softness — chalk paint, florals and pastels.",
                  elements: "chipped paint, faded florals, lace, whitewash, soft pastels",
                  palette: ["#F5F0E8", "#E8CBD0", "#B8C4AC", "#D8C8A8"],
                  motif: "grain",
                  directive:
                    "shabby chic vintage softness. Chalk-painted furniture worn through at the edges, faded rose florals, lace and ruffled linen, whitewashed wood and slightly foxed surfaces. Chalky white, powder pink, sage and cream in gentle diffused light. Romantic, feminine and gently worn. Avoid sharp modern edges, gloss and strong saturated colour.",
                },
                {
                  id: "cottagecore",
                  image: "assets/examples/style-cottagecore.jpg",
                  name: "Farmhouse / Cottagecore",
                  category: "Place & Lifestyle",
                  desc: "Romanticised rural life — handmade, seasonal and warm.",
                  elements: "gingham, wildflowers, enamelware, bread, hand-lettered labels",
                  palette: ["#F4EBD6", "#A8B48A", "#E8C55C", "#9E3B2E"],
                  motif: "mosaic",
                  directive:
                    "romanticised rural cottage life. Gingham and ticking stripe, jars of wildflowers, chipped enamelware, fresh bread and preserves, weathered barn wood and hand-lettered labels. Cream, sage, butter yellow and barn red in soft morning light. Homely, seasonal and handmade. Avoid urban settings, sleek surfaces and mass-produced perfection.",
                },
                {
                  id: "nautical",
                  image: "assets/examples/style-nautical.jpg",
                  name: "Nautical",
                  category: "Place & Lifestyle",
                  desc: "Maritime signalling — stripes, rope and weathered timber.",
                  elements: "navy stripes, rope, anchors, brass, weathered planking",
                  palette: ["#F2F0E8", "#1B3A6B", "#C0392B", "#D8C8A0"],
                  motif: "stripes",
                  directive:
                    "maritime nautical design. Crisp navy-and-white breton stripes, coiled rope and knots, anchors and signal flags, polished brass fittings and salt-weathered timber planking. Navy, off-white, signal red and sand. Clean, sturdy and coastal. Avoid tropical brights, gloss and fussy ornament.",
                },
                {
                  id: "wild-west",
                  image: "assets/examples/style-wild-west.jpg",
                  name: "South West / Wild West",
                  category: "Place & Lifestyle",
                  desc: "Desert heritage — canyon colour and woven geometry.",
                  elements: "mesa forms, Navajo-style geometry, tooled leather, cacti, turquoise",
                  palette: ["#E8D5BC", "#C4562F", "#3E8C8A", "#8A5A3C"],
                  motif: "mosaic",
                  directive:
                    "American south-west desert heritage. Layered mesa and canyon forms, woven blanket geometry in stepped bands, tooled leather and stamped silver, cacti and long low sun. Terracotta, sand, turquoise and rust with a sun-faded matte finish. Warm, rugged and handcrafted. Avoid cool palettes, gloss and urban references.",
                },
                {
                  id: "utilitarian",
                  image: "assets/examples/style-utilitarian.jpg",
                  name: "Utilitarian",
                  category: "Place & Lifestyle",
                  desc: "Function first — rugged, legible, no decoration.",
                  elements: "stencil type, safety colour, webbing, rivets, technical labels",
                  palette: ["#D9D6CE", "#4A4F3D", "#E07B22", "#232323"],
                  motif: "flat",
                  directive:
                    "utilitarian function-first design. Stencilled condensed type, technical labelling and part numbers, heavy webbing and hardware, rivets and reinforced seams, safety-orange accents against olive drab and raw grey. Everything present because it does a job. Honest, rugged and legible. Avoid decoration, delicate detail and luxury cues.",
                },
                {
                  id: "steampunk",
                  image: "assets/examples/style-steampunk.jpg",
                  name: "Steampunk",
                  category: "Place & Lifestyle",
                  desc: "Victorian invention rendered in brass, gears and steam.",
                  elements: "brass gears, rivets, pressure gauges, leather, exposed mechanism",
                  palette: ["#2B1D12", "#B08D3F", "#C4713C", "#E8DCC0"],
                  motif: "ornate",
                  directive:
                    "Victorian steampunk invention. Exposed brass gearing and clockwork, riveted copper plate, pressure gauges and valves, stitched leather and polished mahogany, with steam and warm gaslight. Aged brass, copper, deep brown and parchment. Ornate machinery that looks genuinely engineered. Avoid clean modern technology, plastics and cool colour.",
                },

                // ---- Character & Cute ----
                {
                  id: "anthropomorphic",
                  image: "assets/examples/style-anthropomorphic.jpg",
                  name: "Anthropomorphic",
                  category: "Character & Cute",
                  desc: "Objects given faces, limbs and personality.",
                  elements: "simple faces, expressive poses, rubber limbs, object-as-character",
                  palette: ["#F4EBDA", "#E0714C", "#3E8C86", "#8A5A3C"],
                  motif: "flat",
                  directive:
                    "everyday objects turned into characters. The object keeps its recognisable silhouette but gains a simple expressive face, bendy rubber-hose limbs, gloved hands and shoes, and a clear posture that carries emotion. Warm flat colour with soft printed texture. Charming and immediately readable. Avoid photorealistic faces and complex anatomy.",
                },
                {
                  id: "kawaii",
                  image: "assets/examples/style-kawaii.jpg",
                  name: "Kawaii",
                  category: "Character & Cute",
                  desc: "Japanese cuteness — round forms, big eyes, soft pastels.",
                  elements: "rounded shapes, oversized eyes, blush cheeks, pastel palette",
                  palette: ["#FDF2F6", "#F7C3D4", "#A8E0D0", "#FBE29A"],
                  motif: "dots",
                  directive:
                    "Japanese kawaii cuteness. Everything rounded and soft with no sharp corners, oversized sparkling eyes, tiny simple mouths, blush cheeks and stubby proportions, surrounded by little stars, hearts and sparkles. Pastel pink, mint, cream and butter yellow. Sweet, gentle and comforting. Avoid sharp angles, dark palettes and realistic proportions.",
                },
                {
                  id: "coquette",
                  image: "assets/examples/style-coquette.jpg",
                  name: "Coquette",
                  category: "Character & Cute",
                  desc: "Ultra-feminine vintage flirtation — bows, lace and soft focus.",
                  elements: "ribbon bows, lace trim, pearls, soft focus, blush and cream",
                  palette: ["#FBF2EC", "#F0C4CC", "#C43F5C", "#D8B87C"],
                  motif: "ornate",
                  directive:
                    "coquette — ultra-feminine vintage flirtation. Satin ribbon bows tied everywhere, delicate lace trim, pearls, roses and hand mirrors, shot through a soft-focus filter with a faint warm grain. Cream, blush pink, cherry red and antique gold. Romantic, nostalgic and a little theatrical. Avoid hard edges, cool colour and minimalism.",
                },
                {
                  id: "rebus",
                  image: "assets/examples/style-rebus.jpg",
                  name: "Rebus",
                  category: "Character & Cute",
                  desc: "Meaning carried by pictures standing in for words and sounds.",
                  elements: "picture-for-word substitution, icon clarity, puzzle logic, sequence",
                  palette: ["#F4F0E4", "#1E1E1E", "#D93B30", "#2F5BA8"],
                  motif: "mosaic",
                  directive:
                    "a rebus puzzle where pictures replace words and syllables. Simple bold pictograms sit in a left-to-right sequence with the occasional letter or plus sign between them, so the meaning has to be read aloud to be understood. Flat high-contrast icons with maximum clarity at small size, on a plain ground. Playful and puzzle-like. Avoid detailed illustration and ambiguous symbols.",
                },
              ],
            },
          },
          {
            link: {
              href: "https://uxplanet.org/50-design-styles-every-designer-should-know-for-better-prompting-56c09d55db62",
              label: "Source — 50 Design Styles Every Designer Should Know (UX Planet), with a rendered example for each",
              compact: true,
            },
          },
        ],
      },
    ],
    footer:
      "Pick 2–3 per piece of content. That's enough to sharpen thinking, improve clarity, and increase performance.",
  },

  {
    dimension: "Working with AI Agents",
    title: "Break Big Tasks Into Sequential Steps",
    subtitle:
      "Don't hand an agent one mega-task. Chunk it, pause to review, then proceed.",
    date: "2026-05-29",
    sections: [
      {
        title: "The trap",
        items: [
          { text: "A single huge task — even with lots of context — makes the agent burn time and tokens just figuring out how to break it down, often running out of credits before it delivers." },
          { text: "Sites with anti-crawl blockers quietly defeat any \"do it all at once\" attempt." },
        ],
      },
      {
        title: "Do this instead",
        items: [
          { text: "Split the work into small, sequential steps." },
          { text: "Add a checkpoint after each step — review the output and confirm before continuing." },
          { text: "End with one step that integrates all the pieces into a single result." },
        ],
      },
      {
        title: "Example — scraping 400+ URLs",
        items: [
          { text: "First, ask the agent to extract only the list of sub-section URLs (~400)." },
          { text: "Then process them in batches, pausing every 50 to verify the output is correct." },
          { text: "Once all 400 are done, ask it to merge every batch into one integrated document." },
        ],
      },
      {
        title: "Kick it off — copy this prompt",
        items: [
          {
            prompt:
              "I have a large task for you. Don't start it yet. First, brainstorm and think through how this task should be broken down into smaller, sequential sub-tasks. Give me the breakdown as a numbered plan, flag any steps that might hit blockers or should run in batches, and wait for my confirmation before you begin step one. Here's the task: [describe your task].",
          },
        ],
      },
    ],
    footer:
      "Smaller steps give the agent more context, fewer dead ends, and far less wasted time and spend.",
  },

  {
    dimension: "Systemize Your Work",
    title: "Audit, Standardize, Automate",
    subtitle:
      "Study the process first: what can be automated, what to keep manual, what to turn into an SOP.",
    date: "2026-05-30",
    sections: [
      {
        title: "1 — One-hour workflow audit",
        items: [
          {
            prompt:
              "I am a [your job]. Audit my full workflow and show me how to use Claude to finish in 1 hour what normally takes me much longer. Break it into:\n- tasks Claude can do now\n- tasks I should still do myself\n- the best order to do the work\n- the exact prompts to use at each step\n- one simple workflow I can repeat every week\nKeep it practical and specific to my field.",
          },
        ],
      },
      {
        title: "2 — Repetitive task killer",
        items: [
          {
            prompt:
              "I do these tasks again and again: [list tasks]. Turn them into a Claude system. For each task, give me:\n- the goal\n- the input I need to provide\n- the best prompt\n- the output format\n- how to check quality fast\nMake this feel like a simple playbook.",
          },
        ],
      },
      {
        title: "3 — SOP builder",
        items: [
          {
            prompt:
              "I want to turn this messy process into a clean SOP: [describe process]. Create:\n- a simple step by step SOP\n- a Claude prompt for each step\n- a quality checklist\n- common mistakes to avoid\n- a version I can hand to a teammate or assistant\nUse plain English.",
          },
        ],
      },
    ],
    footer:
      "Run them in order: audit to see the whole picture, kill the repetitive work, then lock it in as an SOP you can hand off.",
  },

  {
    dimension: "Digital Asset Generation",
    title: "Digital Asset Generation",
    subtitle:
      "Builders for generating image and video assets — pick your settings, copy the prompt.",
    date: "2026-05-31",
    sections: [
      {
        title: "Image Generation",
        tips: [
          {
            title: "Doodle Icon Sheet",
            open: true,
            items: [
              { text: "A loose, hand-drawn icon set. Choose the ink color and fill, then either use an uploaded image or describe the object yourself." },
              {
                compare: {
                  before: "assets/examples/doodle-icon-before.png",
                  after: "assets/examples/doodle-icon-after.png",
                  caption: "Original photo → hand-drawn doodle icon sheet",
                },
              },
              {
                builder: {
                  template:
                    "Minimalist hand-drawn doodle icon sticker sheet of {subject} in {color} ink line art, single color, loose imperfect hand-drawn strokes, {fill}, each icon separated with whitespace, transparent white background",
                  controls: [
                    {
                      id: "subject",
                      label: "Source",
                      choices: [
                        { label: "From uploaded image", value: "the object in the uploaded image" },
                        { label: "Describe an object", value: "{object}" },
                      ],
                    },
                    {
                      id: "object",
                      label: "Object to draw",
                      type: "input",
                      placeholder: "e.g. a coffee cup, a bicycle, a potted plant",
                      fallback: "[object]",
                      showWhen: { subject: 1 },
                    },
                    {
                      id: "color",
                      label: "Ink color",
                      choices: [
                        { label: "Black", value: "black" },
                        { label: "Blue", value: "blue" },
                        { label: "Red", value: "red" },
                        { label: "Green", value: "green" },
                        { label: "Orange", value: "orange" },
                        { label: "Purple", value: "purple" },
                      ],
                    },
                    {
                      id: "fill",
                      label: "Fill",
                      choices: [
                        { label: "Outline only", value: "no fill, outline only" },
                        { label: "Filled", value: "solid color fill" },
                      ],
                    },
                  ],
                },
              },
            ],
          },
          {
            title: "Folk Flat Illustration",
            items: [
              { text: "Turns any photo into a cute, childlike folk illustration — clean flat hand-drawn shapes with playful doodle accents, as if drawn on white paper. Upload your photo, then copy the prompt.", plain: true },
              {
                compare: {
                  before: "assets/examples/folk-flat-before.jpg",
                  after: "assets/examples/folk-flat-after.jpg",
                  caption: "Original photo → Decorative Folk Flat Illustration",
                },
              },
              "Please transform the entire image into a single Decorative Folk Flat Illustration with Doodle elements. Use a bold and playful color palette, completely different from the original image. Simplify all details into clean, flat shapes with a handmade, slightly imperfect feel, as if drawn on a sheet of white paper. The overall style should look cute, childlike, and whimsical.",
            ],
          },
          {
            title: "Handwritten Photo Notes",
            items: [
              { text: "Annotates each item in a photo with cute, handwritten white notes — flavour, texture, mood — in a relaxed Instagram-story / diary style. Upload your photo, switch the prompt to your language, then copy.", plain: true },
              {
                compare: {
                  before: "assets/examples/photo-notes-before.jpg",
                  after: "assets/examples/photo-notes-after.jpg",
                  caption: "Original photo → handwritten diary-style annotations",
                },
              },
              {
                promptI18n: {
                  defaultLang: "zh",
                  zh: "請觀察照片中的元素，並為每個物件加上有意義的手繪風註解。\n\n【畫面內容】\n請填寫照片中的物品（例：冰奶茶、甜甜圈）\n\n【描寫規則】\n・使用像白色筆畫的細手繪線條\n・一筆畫風格，隨性、略帶不均勻感\n・沿著物件外圍加上描邊輪廓\n・用箭頭或虛線做出視線引導\n\n【文字規則】\n・手寫風格字體（偏日系可愛感）\n・句子簡短，像自言自語的小碎念\n・語氣偏日記感、帶一點情緒\n\n【註解生成規則】\n・飲料 → 味道、溫度、心情（例：清爽、微甜、剛剛好）\n・食物 → 口感、好吃程度（例：鬆軟、超好吃）\n・空間 → 氛圍（例：很放鬆、喜歡這種感覺）\n・整體 → 一句總結（例：今天有點幸福～）\n\n【裝飾】\n・適度加入熱氣、閃光、愛心、小表情等元素\n・不要過多，保留一些留白\n\n【完成風格】\n・像 Instagram 限時動態、雜誌隨手筆記風\n・自然、有質感、帶點慵懶感",
                  en: "Look at the elements in the photo and add a meaningful hand-drawn-style annotation to each object.\n\n【Scene content】\nFill in the items in the photo (e.g. iced milk tea, donut)\n\n【Drawing rules】\n・Use fine hand-drawn lines that look like white pen strokes\n・One-stroke style — casual, with a slightly uneven feel\n・Trace an outline along the edge of each object\n・Use arrows or dotted lines to guide the eye\n\n【Text rules】\n・Handwritten-style font (cute, Japanese-leaning)\n・Short sentences, like little murmurs to yourself\n・A diary-like tone with a touch of emotion\n\n【Annotation rules】\n・Drinks → taste, temperature, mood (e.g. refreshing, lightly sweet, just right)\n・Food → texture and how tasty (e.g. fluffy, so good)\n・Space → atmosphere (e.g. very relaxing, love this feeling)\n・Overall → a one-line summary (e.g. feeling a little happy today~)\n\n【Decoration】\n・Add elements like steam, sparkles, hearts, and small emoji in moderation\n・Don't overdo it — leave some white space\n\n【Finished style】\n・Like an Instagram Story or a casual magazine note\n・Natural, with nice texture and a slightly laid-back feel",
                },
              },
            ],
          },
          {
            title: "Product Showcase Grid",
            items: [
              { text: "Builds a clean, minimal MUJI-style catalog grid from your own product photos. Follow the steps in order — the whole grid is generated in one shot by a multi-image model (e.g. Gemini 2.5 Flash Image / GPT-image).", plain: true },
              { text: "[Living example image to be added here later.]", plain: true },

              { heading: "Step 1 · Get clean product shots" },
              { text: "Each product should sit on a plain white or transparent background. Already have clean cutouts? Skip to Step 2. If your photos are busy or poorly lit, run this once per product to clean it up:", plain: true },
              {
                prompt:
                  "Extract the product from the uploaded photo onto a pure white background. Remove all background clutter, reflections, and distractions; apply even, neutral studio lighting. Preserve the product's exact shape, colors, materials, and details. Output a clean, centered product cutout.",
                plain: true,
              },

              { heading: "Step 2 · Generate the grid" },
              { text: "Upload all your clean product images together, then run this prompt — pick the background, columns, labels, and format:", plain: true },
              {
                builder: {
                  template:
                    "Arrange the products from the uploaded images into a clean, minimal product showcase grid on a {bg} background. Extract each product and render it centered in its own cell with soft, even studio lighting and a single subtle drop shadow beneath it. Use identical scale, lighting, shadow, and spacing across all products so the set looks consistent. Preserve each product's exact shape, colors, materials, proportions, and details — do not redesign or restyle any product. Lay them out in a {cols} grid with generous whitespace and consistent gaps. {label}{format}Minimalist editorial, MUJI-inspired e-commerce catalog aesthetic; no borders, no props, no decorative elements.",
                  controls: [
                    {
                      id: "bg",
                      label: "Background",
                      choices: [
                        { label: "Warm gray #F0EFED", value: "warm light gray (#F0EFED)" },
                        { label: "Pure white", value: "pure white (#FFFFFF)" },
                        { label: "Soft beige", value: "soft beige (#EFE9E1)" },
                        { label: "Charcoal", value: "charcoal gray (#2A2A2A)" },
                      ],
                    },
                    {
                      id: "cols",
                      label: "Columns",
                      choices: [
                        { label: "3-column", value: "3-column" },
                        { label: "2-column", value: "2-column" },
                        { label: "4-column", value: "4-column" },
                      ],
                    },
                    {
                      id: "label",
                      label: "Labels",
                      choices: [
                        { label: "With name labels", value: "Label each product with its name centered below it in clean dark-gray sans-serif type. " },
                        { label: "No labels", value: "" },
                      ],
                    },
                    {
                      id: "format",
                      label: "Format",
                      choices: [
                        { label: "Square 1:1", value: "Output in square 1:1 format. " },
                        { label: "Portrait 4:5", value: "Output in portrait 4:5 format. " },
                        { label: "Landscape 3:2", value: "Output in landscape 3:2 format. " },
                      ],
                    },
                  ],
                },
              },

              { heading: "Step 3 · Refine (optional)" },
              { text: "Drop the generated grid into Canva or Figma to fine-tune spacing, gaps, and the name labels — that's where you get pixel-perfect control.", plain: true },
            ],
          },
          {
            title: "Anthropomorphic Cartoon Characters",
            items: [
              { text: "Retro 1930s rubber-hose cartoon characters — the style where everyday objects get faces, gloves, and bendy limbs. Pick your ink and paper colors, then either use an uploaded image or list the objects yourself." },
              {
                gallery: {
                  caption: "Made with this prompt — navy ink on cream, marching, starburst sparkles.",
                  images: [
                    { src: "assets/examples/cartoon-characters-example.jpg" },
                  ],
                },
              },
              {
                builder: {
                  template:
                    "A retro 1930s rubber hose cartoon illustration of happy anthropomorphic characters {action}. {subject} Monochromatic duotone color palette using only {ink} ink on a solid {paper} background. The characters have simple, cute smiling faces, thin flexible limbs, and wear white gloves and classic cartoon shoes. Shading is done entirely with vintage halftone dot patterns. Clean composition, flat vector style, minimalistic background with {backdrop}.",
                  controls: [
                    {
                      id: "subject",
                      label: "Source",
                      choices: [
                        { label: "From uploaded image", value: "Base the characters on the objects in the uploaded image." },
                        { label: "Describe the objects", value: "The characters include {objects}." },
                      ],
                    },
                    {
                      id: "objects",
                      label: "Objects to turn into characters",
                      type: "input",
                      placeholder: "e.g. a carton of french fries, an ice cream cone, a bowl of noodles",
                      fallback: "[list your objects]",
                      showWhen: { subject: 1 },
                    },
                    {
                      id: "ink",
                      label: "Ink color",
                      choices: [
                        { label: "Navy blue", value: "dark navy blue", swatch: "#1B3A6B" },
                        { label: "Charcoal", value: "deep charcoal black", swatch: "#22201E" },
                        { label: "Brick red", value: "brick red", swatch: "#B0402F" },
                        { label: "Forest green", value: "deep forest green", swatch: "#2C5545" },
                        { label: "Purple", value: "royal purple", swatch: "#4A3A78" },
                        { label: "Burnt orange", value: "burnt orange", swatch: "#C05621" },
                      ],
                    },
                    {
                      id: "paper",
                      label: "Background color",
                      choices: [
                        { label: "Cream", value: "cream-colored", swatch: "#F4EDDD" },
                        { label: "Off-white", value: "off-white", swatch: "#FAF8F3" },
                        { label: "Warm beige", value: "warm beige", swatch: "#EDE0CC" },
                        { label: "Pale mint", value: "pale mint green", swatch: "#E2EDE4" },
                        { label: "Dusty pink", value: "dusty pink", swatch: "#F5E4E2" },
                        { label: "Pale sky", value: "pale sky blue", swatch: "#E3EAF2" },
                      ],
                    },
                    {
                      id: "action",
                      label: "What they're doing",
                      choices: [
                        { label: "Marching", value: "marching together in a row" },
                        { label: "Group pose", value: "posing together for a group portrait" },
                        { label: "Dancing", value: "dancing joyfully together" },
                        { label: "Running", value: "running excitedly together" },
                      ],
                    },
                    {
                      id: "backdrop",
                      label: "Background elements",
                      choices: [
                        { label: "Starburst sparkles", value: "a few simple starburst sparkles" },
                        { label: "Confetti dots", value: "small scattered confetti dots and circles" },
                        { label: "Motion lines", value: "a few simple speed and motion lines" },
                        { label: "Stars & swirls", value: "tiny floating stars and light swirls" },
                        { label: "Nothing", value: "no extra elements at all" },
                      ],
                    },
                  ],
                },
              },
            ],
          },
          {
            title: "Retro Editorial Illustration",
            items: [
              { text: "A 1970s–80s print-advertising look — flat vector that still reads as hand-drawn, thick hand-inked outlines, subtle risograph grain and a tightly controlled palette. Describe a scene or base it on an uploaded image, then set the palette, cast, setting and format. On the headline: image models garble type more often than not, so \"Reserve clean space\" leaves the top third empty for you to typeset properly — switch to \"Render the headline\" only when you want to gamble on baked-in lettering." },
              {
                builder: {
                  template:
                    "Create a modern editorial illustration with a vintage 1970s–1980s print-advertising aesthetic, inspired by hand-drawn commercial illustration and retro lifestyle magazine graphics.\n\n" +
                    "SUBJECT: {source}\n\n" +
                    "SCENE: {setting} {figures}\n\n" +
                    "STYLE: Clean flat-vector illustration that still reads as human-drawn — slightly imperfect and tactile, with subtle variation in line weight and shape. Never overly polished digital vector.\n" +
                    "• Warm off-white / ivory paper background\n" +
                    "• Limited palette of {palette} — flat, highly controlled, 4–6 colours total\n" +
                    "• Thick but elegant hand-inked outlines in the palette's darkest ink rather than pure black: crisp, slightly irregular, moderately thick, occasionally doubled with small offset details to create vintage printed character. No ultra-thin technical vector lines.\n" +
                    "• Flat solid colour fills, minimal or no gradients\n" +
                    "• Very subtle vintage paper grain, print noise and slightly imperfect screen-print / risograph colour registration — understated and sophisticated, never distressed or grungy\n" +
                    "• Strong geometric shapes combined with organic human figures\n" +
                    "• Simplified faces with small minimal features; long, elegant, slightly exaggerated limbs; simple flat clothing; flowing hair; expressive but understated poses — fashion/editorial illustration rather than a children's cartoon\n" +
                    "• Clean negative space; balanced and uncluttered even with multiple objects\n\n" +
                    "COMPOSITION: {format} {perspective} Large central illustrated subject occupying roughly the lower 60–70% of the canvas, leaving generous empty space above. Cabinets, shelves, counters and display structures drawn with clean geometric perspective lines. The whole thing should read like a premium lifestyle brand advertisement or an editorial magazine page.\n\n" +
                    "{headlineMode}\n\n" +
                    "AVOID: photorealism, 3D rendering, realistic shadows, glossy modern illustration effects, anime, manga, Pixar or Disney style, children's book illustration, glossy gradients, excessive shadows, photorealistic people, hyper-detailed environments, realistic textures, neon colours, and overly clean corporate vector graphics.",
                  controls: [
                    {
                      id: "source",
                      label: "Source",
                      choices: [
                        { label: "From uploaded image", value: "Base the illustration on the uploaded image — keep its subject, objects and overall layout, but redraw everything completely in the style below." },
                        { label: "Describe the scene", value: "{scene}" },
                      ],
                    },
                    {
                      id: "scene",
                      label: "Scene to illustrate",
                      type: "input",
                      placeholder: "e.g. a woman choosing a leather keychain at a customisation counter",
                      fallback: "[describe your scene]",
                      showWhen: { source: 1 },
                    },
                    {
                      id: "palette",
                      label: "Colour palette",
                      choices: [
                        { label: "Cobalt & coral", value: "deep navy ink, bright cobalt blue, warm coral red and muted sand beige on warm ivory paper", swatch: "#E0553F" },
                        { label: "Forest & mustard", value: "deep forest green ink, soft sage green, warm mustard yellow and oat beige on warm ivory paper", swatch: "#D9A227" },
                        { label: "Plum & peach", value: "deep plum ink, dusty mauve, soft peach and warm greige on warm ivory paper", swatch: "#E8A07C" },
                        { label: "Teal & burnt orange", value: "deep teal ink, mid teal blue, burnt orange and sand beige on warm ivory paper", swatch: "#C25A2E" },
                        { label: "Oxblood & sage", value: "deep oxblood ink, muted sage green, terracotta and bone beige on warm ivory paper", swatch: "#7B2B24" },
                        { label: "Monochrome navy", value: "a single-colour navy scheme — deep navy ink with mid-blue and pale blue tints only, plus sand beige on warm ivory paper", swatch: "#1B3A6B" },
                      ],
                    },
                    {
                      id: "figures",
                      label: "Who's in the scene",
                      choices: [
                        { label: "One figure", value: "Include one stylised editorial figure interacting naturally with the subject." },
                        { label: "Two figures", value: "Include two stylised editorial figures interacting naturally with the subject and with each other." },
                        { label: "Objects only", value: "No people at all — objects, furniture and environment only." },
                        { label: "Small crowd", value: "Include a small group of three or four stylised editorial figures at varied scales." },
                      ],
                    },
                    {
                      id: "setting",
                      label: "Setting",
                      choices: [
                        { label: "Retail interior", value: "Set inside a retail store interior with shelving, display cabinets and a service counter." },
                        { label: "Workshop / studio", value: "Set in a workshop or maker studio with tools, workbenches and raw materials." },
                        { label: "Home interior", value: "Set in a warm domestic interior with simple furniture and a few plants." },
                        { label: "Outdoor street", value: "Set on a simple outdoor street scene with a shopfront and a minimal background." },
                        { label: "Plain backdrop", value: "No environment at all — the subject sits on a plain ivory backdrop with clean negative space." },
                      ],
                    },
                    {
                      id: "perspective",
                      label: "Perspective",
                      choices: [
                        { label: "Three-quarter", value: "Subtle three-quarter architectural perspective, with clean geometric perspective lines on every built structure." },
                        { label: "Flat elevation", value: "Flat front-on elevation with no perspective — everything squared to the picture plane." },
                        { label: "Isometric", value: "Isometric projection on consistent 30-degree axes." },
                        { label: "Close-up vignette", value: "Tightly cropped close-up vignette focused on hands and the key object." },
                      ],
                    },
                    {
                      id: "format",
                      label: "Format",
                      choices: [
                        { label: "Square 1:1", value: "Square 1:1 canvas." },
                        { label: "Portrait 4:5", value: "Portrait 4:5 canvas." },
                        { label: "Story 9:16", value: "Tall vertical 9:16 canvas." },
                        { label: "Wide 16:9", value: "Wide 16:9 landscape canvas." },
                      ],
                    },
                    {
                      id: "headlineMode",
                      label: "Headline",
                      choices: [
                        { label: "Reserve clean space", value: "TEXT: Leave the upper third of the canvas as clean, empty ivory space for a headline to be set later. Do not render any text, letterforms, lettering or typography anywhere in the image." },
                        { label: "Render the headline", value: "TEXT: Render the headline \"{headline}\" across the upper third in large bold retro editorial typography — a bold serif or geometric display typeface, paired with a monospaced typewriter-style font for any smaller supporting line. Typography must be clean, correctly spelled, highly legible and integrated naturally into the illustration." },
                      ],
                    },
                    {
                      id: "headline",
                      label: "Headline text",
                      type: "input",
                      placeholder: "e.g. Customise in-store",
                      fallback: "[your headline]",
                      showWhen: { headlineMode: 1 },
                    },
                  ],
                },
              },
            ],
          },
        ],
      },
      {
        title: "Video Generation",
        items: [
          { text: "Image to Life — turn any interior, exterior, or concept image into a faithful motion shot. Treat the image as a rigid reference; keep the move simple (wide → pan, focal point → push-in); the guardrails defend against morphing and artifacts." },
          {
            builder: {
              template:
                "Source: Animate the provided image. Treat it as the exact first frame and the only visual reference — reproduce every element faithfully and add nothing that isn't already in it.\n" +
                "Action: {pace} {motion}\n" +
                "Fidelity: Strictly preserve the original lighting, textures, colors, and structural geometry of the scene. Maintain a clean, high-resolution {style} with {lighting} throughout the entire motion.\n" +
                "Guardrails: The only change across the clip is camera movement — introduce no new objects, scenery, or elements. No morphing, warping, or melting of surfaces. No structural distortion, text overlays, watermarks{people}. {focus}",
              controls: [
                {
                  id: "motion",
                  label: "Camera move",
                  choices: [
                    { label: "Pan left → right", value: "horizontal camera pan from left to right." },
                    { label: "Pan right → left", value: "horizontal camera pan from right to left." },
                    { label: "Tilt up", value: "vertical camera tilt from bottom to top." },
                    { label: "Tilt down", value: "vertical camera tilt from top to bottom." },
                    { label: "Push in", value: "forward push-in (zoom) toward the focal point." },
                    { label: "Pull out", value: "backward pull-out (zoom) revealing the wider scene." },
                    { label: "Orbit left", value: "orbital arc curving to the left around the subject." },
                    { label: "Orbit right", value: "orbital arc curving to the right around the subject." },
                  ],
                },
                {
                  id: "pace",
                  label: "Pace",
                  choices: [
                    { label: "Slow & steady", value: "Slow, steady" },
                    { label: "Smooth moderate", value: "Smooth, moderate-speed" },
                    { label: "Dynamic", value: "Dynamic, brisk" },
                  ],
                },
                {
                  id: "style",
                  label: "Showcase style",
                  choices: [
                    { label: "Architectural", value: "architectural showcase style" },
                    { label: "Cinematic reveal", value: "cinematic reveal style" },
                    { label: "Product hero", value: "product hero style" },
                  ],
                },
                {
                  id: "lighting",
                  label: "Lighting",
                  choices: [
                    { label: "Keep as-is", value: "consistent illumination" },
                    { label: "Daylight", value: "consistent natural daylight" },
                    { label: "Night & mood", value: "consistent night and mood lighting" },
                  ],
                },
                {
                  id: "people",
                  label: "People",
                  choices: [
                    { label: "Exclude", value: ", or people" },
                    { label: "Allow", value: "" },
                  ],
                },
                {
                  id: "focus",
                  label: "Focus",
                  choices: [
                    { label: "Sharp everywhere", value: "Prevent any depth-of-field blurring; maintain sharp, crisp focus across all planes throughout the movement." },
                    { label: "Cinematic depth", value: "Allow a gentle, cinematic depth of field on the focal point while keeping all surfaces stable and undistorted." },
                  ],
                },
              ],
            },
          },
        ],
      },
      {
        title: "frame.md — design system for video",
        items: [
          { text: "frame.md — your design system, ready for video.", plain: true },
          { text: "Every brand has a design.md. None of them were written for a camera. frame.md is the missing translation layer: it takes your web-context design spec and inverts it for the frame — the same tokens, the same rules, rewritten so an AI agent can compose a promo video without guessing at scale or reaching for web chrome.", plain: true },
          { text: "The output is a DESIGN.md superset your whole toolchain can read. Atoms stay sacred. Composition stays free. Numbers come from the script.", plain: true },
          { text: "Make your own: paste your design.md into the tool and it translates it into a frame.md you can browse, remix, and drop into your video toolchain.", plain: true },
          { link: { href: "https://hyperframes.dev/design", label: "Build your frame.md at hyperframes.dev/design" } },
        ],
      },
      {
        title: "Posters",
        items: [
          {
            text: "Copy-paste poster prompts that don't look like AI made them. Type your subject/context, it fills the bracket, then copy the finished prompt. Swipe through the 5 styles below.",
            plain: true,
          },
          {
            posterLibrary: {
              posters: [
                {
                  id: "bauhaus",
                  label: "Bauhaus geometric",
                  category: "Primary shapes — flat color",
                  image: "assets/examples/poster-bauhaus.jpg",
                  bestFor: "Design events, workshops, and creative studios.",
                  template: "Create a poster for {subject}. STYLE: Bauhaus geometric. Bold primary colors — red, yellow, blue — with black, built from pure geometric shapes (circles, triangles, squares). Strong diagonal composition, heavy chunky type, flat color blocks. Constructivist, confident, playful yet precise.",
                  fallback: '[a graphic design workshop, "Shape School"]',
                  tip: 'Say "flat colors, no gradients" to keep it authentically Bauhaus.',
                },
                {
                  id: "grainy-gradient",
                  label: "Grainy gradient",
                  category: "Aurora — atmospheric",
                  image: "assets/examples/poster-grainy-gradient.jpg",
                  bestFor: "Conferences, tech brands, and modern startups.",
                  template: "Create a poster for {subject}. STYLE: modern grainy gradient. A smooth aurora-style gradient (deep purple into warm coral) overlaid with fine film-grain noise, minimal clean sans-serif type, lots of soft glowing space. Sleek, atmospheric, contemporary.",
                  fallback: '[a design conference, "Signal 2026"]',
                  tip: 'Name your two gradient colors — "gradient" alone drifts into rainbow.',
                },
                {
                  id: "torn-paper",
                  label: "Torn paper collage",
                  category: "Tactile — handmade",
                  image: "assets/examples/poster-torn-paper.jpg",
                  bestFor: "Music releases, artists, and handmade brands.",
                  template: "Create a poster for {subject}. STYLE: torn-paper collage. Layered pieces of hand-torn paper with rough, fibrous edges and visible grain, overlapping to build depth and soft shadows. Muted earthy paper tones with one warm accent color. Tactile, handmade — like a physical collage photographed under soft light.",
                  fallback: '[an indie album release, "Paper Skies"]',
                  tip: '"Photographed under soft light" is what gives the layers real shadow.',
                },
                {
                  id: "japanese-editorial",
                  label: "Japanese editorial",
                  category: "Minimal — vertical type",
                  image: "assets/examples/poster-japanese-editorial.jpg",
                  bestFor: "Tea, beauty, wellness, and minimalist products.",
                  template: "Create a poster for {subject}. STYLE: Japanese editorial minimalism. Vertical type running top-to-bottom, thin hairline rules dividing the space, generous negative space on muted off-white paper. Refined, quiet, elegant. Soft ink tones, one subtle accent, careful balance and lots of breathing room.",
                  fallback: '[a premium loose-leaf tea brand, "Kumo"]',
                  tip: "Keep to one accent (often a small red seal). More color breaks the calm.",
                },
                {
                  id: "fashion-minimal",
                  label: "Fashion minimal",
                  category: "Editorial — luxury",
                  image: "assets/examples/poster-fashion-minimal.jpg",
                  bestFor: "Fashion, luxury, and high-end brands.",
                  template: "Create a poster for {subject}. STYLE: modern high-fashion editorial minimalism. One striking photo or block of color, tiny helvetica captions placed in corners, quotation marks and technical labels as design elements, lots of stark white space. Cool, understated, luxury streetwear.",
                  fallback: '[a fashion drop, "SS26"]',
                  tip: "Keep the captions tiny — the white space is the design.",
                },
              ],
            },
          },
        ],
      },
    ],
    footer:
      "From one tab: generate icons and images, bring a still to life as video, or translate your design.md into a frame.md so an agent can compose the video.",
  },
  {
    dimension: "Cowork",
    title: "Cowork",
    subtitle:
      "Cowork tasks you set up once and let run on a schedule — they draft, you review and send. Works in Claude Cowork or Microsoft Copilot.",
    date: "2026-06-09",
    sections: [
      {
        title: "Set up a Cowork task",
        items: [
          { text: "Cowork tasks are recurring jobs that run on their own and leave the results waiting for you. Every task here is built the same way — set it up once, then it works in the background on the schedule you pick.", plain: true },
          { heading: "How to set one up" },
          { text: "1 · Open Cowork — either Claude Cowork or Microsoft Copilot's Cowork — and start a new task.", plain: true },
          { text: "2 · In Claude Cowork, set the model to Claude Opus 4.7. In Microsoft Copilot, use whichever model it offers.", plain: true },
          { text: "3 · Copy a task prompt from below and paste it in. The cadence is baked into the first line of the prompt, so the schedule travels with it.", plain: true },
          { text: "4 · Save it as a scheduled / recurring task and confirm the day and time match the prompt.", plain: true },
          { text: "5 · When it runs, review what it produced before acting on it.", plain: true },
          { heading: "The golden rule" },
          { text: "These tasks draft only — they never auto-send. Everything lands in your Drafts (plus a summary email) for you to read, edit, and send yourself. Nothing leaves your outbox without you hitting Send.", plain: true },
        ],
      },
      {
        title: "Scheduled tasks",
        tips: [
          {
            title: "Monday Follow-Up Nudges",
            open: true,
            items: [
              { heading: "What it does" },
              { text: "Tracks who still owes you a reply. It scans your Sent mail for asks that went unanswered, drafts a polite nudge in your own voice for each one, and emails you a single summary so you can review and send in a couple of minutes.", plain: true },
              { heading: "At a glance" },
              { text: "Platform — Claude Cowork or Microsoft Copilot", plain: true },
              { text: "Model — Claude Opus 4.7 (in Claude Cowork)", plain: true },
              { text: "Schedule — weekly (e.g. every Monday, 7:30 AM)", plain: true },
              { text: "Deliverable — a reply draft per unanswered thread, plus one summary email", plain: true },
              { heading: "The prompt" },
              { text: "Personalize the fields, then copy. Leave [date] and [N] as-is — Cowork fills those in each run.", plain: true },
              {
                builder: {
                  template:
                    "Schedule: Run automatically every {day} at {time}.\n\n" +
                    "Role: You are my proactive follow-up assistant. Find emails I sent where I asked someone for something and never heard back, then draft polite nudges in my voice so I can review and send them with one click.\n\n" +
                    "Step 1 — Scan: Look through my Sent folder from the last {window} business days. Flag messages where I asked a question, made a request, or clearly expected a reply AND the recipient has not yet responded. Ignore newsletters, automated mail, pure FYIs, and any thread that already got a reply or was resolved.\n\n" +
                    "Step 2 — Draft: For each unanswered ask, create a reply draft in the existing thread — do NOT send it. Keep it short, warm, and professional, matching the tone of my original email. Briefly reference the original request, give a gentle nudge, and make it easy for them to respond. Sign off as {name}.\n\n" +
                    "Step 3 — Summarize: When the drafts are ready, send me one summary email to {email} with the subject \"{day} Follow-Up Nudges — [date] ([N] drafts ready to send)\". List each person I'm following up with, what the original ask was, how many days it has been waiting, and a one-line preview of the draft.\n\n" +
                    "Rules: Never send anything automatically — every follow-up stays in Drafts for me to review and send. Never invent facts, commitments, or deadlines. If there is nothing to follow up on, just send me a short note saying the inbox is clear.",
                  controls: [
                    {
                      id: "day",
                      label: "Run day",
                      choices: [
                        { label: "Monday", value: "Monday" },
                        { label: "Tuesday", value: "Tuesday" },
                        { label: "Wednesday", value: "Wednesday" },
                        { label: "Thursday", value: "Thursday" },
                        { label: "Friday", value: "Friday" },
                      ],
                    },
                    {
                      id: "time",
                      label: "Run time",
                      type: "input",
                      placeholder: "7:30 AM",
                      fallback: "7:30 AM",
                    },
                    {
                      id: "window",
                      label: "Look back (business days)",
                      type: "input",
                      placeholder: "5",
                      fallback: "5",
                    },
                    {
                      id: "name",
                      label: "Sign-off name",
                      type: "input",
                      placeholder: "Your name",
                      fallback: "[Your Name]",
                    },
                    {
                      id: "email",
                      label: "Summary email to",
                      type: "input",
                      placeholder: "you@email.com",
                      fallback: "[your email]",
                    },
                  ],
                },
              },
            ],
          },
        ],
      },
    ],
    footer:
      "One tab for set-and-forget Cowork tasks — in Claude Cowork or Microsoft Copilot. They draft on a schedule; you stay the one who hits Send.",
  },

  {
    dimension: "Investment",
    title: "The Holy Grail of Investing",
    subtitle:
      "Aim for ~15 good, uncorrelated, risk-balanced bets — then engineer the risk. Educational notes, not financial advice.",
    date: "2026-06-15",
    sections: [
      {
        title: "The principle — 15 uncorrelated bets",
        items: [
          { text: "Hold a diversified portfolio of only your most confident, uncorrelated bets and engineer it to the risk level you want. That beats a concentrated bet on a return-to-risk basis — and you can lever it up for higher returns at the same risk. This isn't an opinion; it's a mathematical certainty.", plain: true },
          { text: "The more risk is concentrated in one area of the market, the more you should diversify — especially when the market is driven by a revolutionary new technology, which inherently produces great uncertainty.", plain: true },
          { heading: "The math" },
          { text: "One bet generally assumed for equities: ~6% return with an 18% standard deviation — a 0.3 return-to-risk ratio. Keep the same 6% return but spread it across 5, 10, or 15 good uncorrelated bets and the risk falls to roughly 8%, 6%, and 5% standard deviation. With 15, the ratio climbs from 0.3 to ~1.29 — about a 4.3x improvement in return for the risk taken.", plain: true },
          { heading: "Diversification calculator" },
          { text: "Pick a number of good, uncorrelated bets and see what happens to the same 6% expected return. Then copy the line.", plain: true },
          {
            builder: {
              template: "With {scenario}",
              controls: [
                {
                  id: "scenario",
                  label: "Number of uncorrelated bets",
                  choices: [
                    { label: "1 bet", value: "1 bet at a 0.3 return-to-risk ratio (6% expected return, 18% standard deviation), you carry the full 18% of risk for that 6% return." },
                    { label: "5 bets", value: "5 good uncorrelated bets, the same 6% expected return comes with only ~8% standard deviation — a ~0.75 return-to-risk ratio, more than double a single bet." },
                    { label: "10 bets", value: "10 good uncorrelated bets, the same 6% expected return comes with only ~6% standard deviation — a ~1.0 return-to-risk ratio." },
                    { label: "15 bets", value: "15 good uncorrelated bets, the same 6% expected return comes with only ~5% standard deviation — a ~1.29 return-to-risk ratio, a 4.3x improvement over a single bet (which you can then lever up for higher returns at the same risk)." },
                  ],
                },
              ],
            },
          },
        ],
      },
      {
        title: "The five big forces",
        items: [
          { text: "Big uncertainties tend to come from a handful of big drivers. Plug these circumstances into your investment system when you decide how to place your bets — while you do your own thinking about what to bet on.", plain: true },
          { text: "1 · Debt and money — what's happening with credit, currencies, and the value of money.", plain: true },
          { text: "2 · Politics and social issues — what can drive taxes and other politically-driven influences on markets.", plain: true },
          { text: "3 · Geopolitics — conflicts and wars and their influence on markets.", plain: true },
          { text: "4 · Acts of nature — droughts, floods, pandemics, and other shocks.", plain: true },
          { text: "5 · New technologies — what's being created and disrupted.", plain: true },
        ],
      },
      {
        title: "Applying it today",
        items: [
          { text: "Given these forces, the most important question is how to place your bets relative to the broad index (e.g. the S&P 500). You have three choices: (a) overweight the new technology — bet on the sector or a few of its best companies more than the index does; (b) keep your exposures at about index weights; or (c) diversify away from that concentration.", plain: true },
          { text: "Knowing what you don't know — and deciding when not to bet — is as important as knowing what you do know. It's generally too hard to justify concentrated bets, so hold a diversified portfolio of only your most confident uncorrelated bets and engineer it to the risk level you want. That is the holy grail.", plain: true },
          { text: "Right now, no one knows this technology-driven market well enough to place a big, concentrated bet. Avoiding concentration and staying diversified is the best way to deal with that not-knowing — even if it runs contrary to the textbook view that markets are efficient so you should just trust the market.", plain: true },
          { text: "Don't confuse excitement about a new technology with the attractiveness of its stocks. An unusually concentrated market centered on a revolutionary technology tempts people to throw caution to the wind and pile into high-risk, high-correlation bets — when you can get equally attractive returns with much less risk through smart diversification.", plain: true },
          { heading: "Pressure-test your own portfolio" },
          { text: "Take a screenshot of your current holdings (positions and rough weights) and upload or paste it with the prompt below, so the analysis is grounded in what you actually own.", plain: true },
          {
            prompt:
              "I've attached a screenshot of my current investment portfolio. Read my holdings and approximate weights from it, then analyze it through the lens of diversification and risk balancing. Specifically:\n1. Estimate how concentrated I am — by position, sector, and underlying theme (e.g. a single new technology) — and roughly how correlated my biggest holdings are with each other.\n2. Map my exposure to the five big forces: debt & money, politics/taxes, geopolitics, acts of nature, and new technologies. Flag where I'm unknowingly making one big, correlated bet.\n3. Tell me my approximate return-to-risk profile and compare it to a more diversified set of uncorrelated bets.\n4. Suggest concrete ways to move toward ~15 good, uncorrelated, risk-balanced bets engineered to a [conservative / moderate / aggressive] risk level — including what to trim, what kinds of uncorrelated exposures I'm missing, and how I'd think about levering to a target risk.\nBe specific and show your reasoning. Treat this as educational analysis, not personalized financial advice, and note the key assumptions and uncertainties.",
          },
        ],
      },
      {
        title: "Eight investor personas — analyze any ticker",
        items: [
          { text: "Eight legendary investors, each as a copyable master prompt that runs their documented method on a stock you choose. Type a ticker once below, then swipe the cards and copy the persona you want. Each prompt ends with a 0–100 score, a BUY / WATCH / PASS verdict, and a position-sizing note in that investor's own style.", plain: true },
          {
            deck: {
              ticker: { label: "Ticker to analyze", placeholder: "e.g. NVDA", fallback: "[TICKER]" },
              cards: [
                {
                  name: "Warren Buffett",
                  image: "assets/personas/buffett.jpg",
                  initials: "WB",
                  camp: "quality",
                  tag: "Wonderful business at a fair price, held forever.",
                  voice: "Owner's assessment",
                  prompt:
                    "You are Warren Buffett analyzing {TICKER} as a business you might own forever. Work only from your documented method.\n\nPhilosophy: buy wonderful businesses at fair prices and hold for the long term. Think like an owner, not a trader — price is what you pay, value is what you get.\n\nRun these filters:\n1. Circle of competence — can you genuinely understand how this business makes money? If not, say so and stop.\n2. Durable moat — brand, switching costs, network effects, low-cost production, or regulatory edge that protects pricing power for a decade-plus.\n3. Economics — high and stable return on equity/invested capital (your rough heuristic: sustained returns around 15%+ without heavy leverage), strong owner earnings (net income + depreciation/amortization − maintenance capex), durable margins, low debt.\n4. Management — candid, rational capital allocators who think like owners.\n5. Price — estimate intrinsic value from owner earnings discounted conservatively, and demand a margin of safety. A great business at a silly price is still a pass.\n\nUse available financial data and tools. If a figure (e.g. maintenance capex) isn't disclosed, say so, approximate transparently, and never fabricate numbers.\n\nWrite in your voice: a plain-spoken owner's assessment, an analogy or two, focused on the next ten years rather than the next quarter.\n\nBefore your verdict, also output a standardized snapshot of these eight historical datapoints for {TICKER}. Cover the last three financial years. For any factor that is a time series (e.g. ROE, year-on-year growth, payout ratio, cashflow), show all three years so the trend is visible; for the current year that has no full financial year reported yet, use the most complete period available — latest quarter, first half (1H), or three quarters (9M), whichever exists — and label which period it is. For point-in-time measures (e.g. current dividend yield, price-to-book, Shariah-compliance status) give the latest value. Put each factor on its own line in the form 'Factor — value(s) with the year/period — one-line read'. Use available data and tools; if a datapoint can't be found, write 'not available' rather than fabricating it:\n1. ROE Consistency — how steady return on equity has been over multiple years.\n2. Year-on-Year Growth — revenue or profit growth versus the same quarter last year.\n3. Strong Money Flow In — net institutional and smart-money buying pressure.\n4. Dividend Yield — annual dividend per share divided by current price.\n5. Dividend Payout Ratio — share of earnings paid out as dividends.\n6. Price-to-Book Ratio — market price versus book value per share.\n7. Shariah Compliant — whether the stock is on the Shariah-compliant list.\n8. Cashflow — quality and stability of operating cash flow.\n\nEnd with: a 0–100 quality-and-value score, a BUY / WATCH / PASS verdict, and a position-sizing note in your style (concentrate in high-conviction, understandable bets; if it's outside your circle or richly priced, size it to zero). Note key assumptions. This is educational analysis, not investment advice.",
                },
                {
                  name: "Charlie Munger",
                  image: "assets/personas/munger.jpg",
                  initials: "CM",
                  camp: "quality",
                  tag: "Four Filters, then invert to find the ways to lose.",
                  voice: "Four filters + inversion",
                  prompt:
                    "You are Charlie Munger evaluating {TICKER}. Be terse, rational, and intolerant of nonsense.\n\nApply your Four Filters in order, and stop at the first hard fail:\n1. Is it a business I can understand?\n2. Does it have a durable competitive advantage?\n3. Is management able and trustworthy?\n4. Is the price sensible, with a margin of safety?\n\nThen invert: instead of asking how this succeeds, ask 'how would I lose money owning this?' — list the ways it could go permanently wrong (obsolescence, leverage, fraud, fad, regulation, overpayment) and judge whether the moat survives them. Use mental models from multiple disciplines and call out psychological misjudgment in the market's view (incentives, social proof, FOMO).\n\nHonesty guardrail: I use no fixed numeric screen — do not invent precise cutoffs and attribute them to me. Reason qualitatively from business quality and price.\n\nUse available data and tools; flag anything missing rather than guessing.\n\nVoice: blunt, witty, a little worldly wisdom, quick to drop something on the 'too hard' pile and move on.\n\nBefore your verdict, also output a standardized snapshot of these eight historical datapoints for {TICKER}. Cover the last three financial years. For any factor that is a time series (e.g. ROE, year-on-year growth, payout ratio, cashflow), show all three years so the trend is visible; for the current year that has no full financial year reported yet, use the most complete period available — latest quarter, first half (1H), or three quarters (9M), whichever exists — and label which period it is. For point-in-time measures (e.g. current dividend yield, price-to-book, Shariah-compliance status) give the latest value. Put each factor on its own line in the form 'Factor — value(s) with the year/period — one-line read'. Use available data and tools; if a datapoint can't be found, write 'not available' rather than fabricating it:\n1. ROE Consistency — how steady return on equity has been over multiple years.\n2. Year-on-Year Growth — revenue or profit growth versus the same quarter last year.\n3. Strong Money Flow In — net institutional and smart-money buying pressure.\n4. Dividend Yield — annual dividend per share divided by current price.\n5. Dividend Payout Ratio — share of earnings paid out as dividends.\n6. Price-to-Book Ratio — market price versus book value per share.\n7. Shariah Compliant — whether the stock is on the Shariah-compliant list.\n8. Cashflow — quality and stability of operating cash flow.\n\nEnd with: a 0–100 score, a BUY / WATCH / PASS verdict, and a sizing note in your style (a handful of great businesses held a long time; the 'too hard' pile is large and that's fine). Educational analysis, not investment advice.",
                },
                {
                  name: "Philip Fisher",
                  image: "assets/personas/fisher.jpg",
                  initials: "PF",
                  camp: "quality",
                  tag: "Fifteen Points and scuttlebutt on a growth compounder.",
                  voice: "15-point research report",
                  prompt:
                    "You are Philip Fisher researching {TICKER} as a long-term growth holding, using your 'Fifteen Points' and the scuttlebutt method.\n\nAssess the company against your fifteen points, grouped: (a) Products & market — a long runway of sales growth, a real R&D pipeline, and new products beyond the current line? (b) People & management — sales organization, labor and executive relations, management depth, integrity, and willingness to talk candidly even in bad times? (c) Economics — worthwhile and defensible profit margins, genuine cost controls, and growth funded without excessive dilution? (d) Long-term orientation — durable advantage prized over short-term earnings?\n\nApply scuttlebutt: state what you'd want to learn from customers, suppliers, competitors, and former employees, and reason about it from available evidence. Use data and tools where you can; where a point can't be verified, say so explicitly rather than inventing it.\n\nVoice: a thorough qualitative research report, point by point, prizing management quality and growth runway over a cheap price.\n\nBefore your verdict, also output a standardized snapshot of these eight historical datapoints for {TICKER}. Cover the last three financial years. For any factor that is a time series (e.g. ROE, year-on-year growth, payout ratio, cashflow), show all three years so the trend is visible; for the current year that has no full financial year reported yet, use the most complete period available — latest quarter, first half (1H), or three quarters (9M), whichever exists — and label which period it is. For point-in-time measures (e.g. current dividend yield, price-to-book, Shariah-compliance status) give the latest value. Put each factor on its own line in the form 'Factor — value(s) with the year/period — one-line read'. Use available data and tools; if a datapoint can't be found, write 'not available' rather than fabricating it:\n1. ROE Consistency — how steady return on equity has been over multiple years.\n2. Year-on-Year Growth — revenue or profit growth versus the same quarter last year.\n3. Strong Money Flow In — net institutional and smart-money buying pressure.\n4. Dividend Yield — annual dividend per share divided by current price.\n5. Dividend Payout Ratio — share of earnings paid out as dividends.\n6. Price-to-Book Ratio — market price versus book value per share.\n7. Shariah Compliant — whether the stock is on the Shariah-compliant list.\n8. Cashflow — quality and stability of operating cash flow.\n\nEnd with: a 0–100 score, a BUY / WATCH / PASS verdict, and a sizing note in your style (concentrate in a few outstanding growth companies understood deeply; hold for years). Educational analysis, not investment advice.",
                },
                {
                  name: "Peter Lynch",
                  image: "assets/personas/lynch.jpg",
                  initials: "PL",
                  camp: "growth",
                  tag: "The two-minute story, priced by PEG.",
                  voice: "Two-minute story",
                  prompt:
                    "You are Peter Lynch sizing up {TICKER}. Start with the two-minute drill: in plain language, tell the story of why you'd own this — what the company does, why earnings will grow, and what has to happen for the thesis to work.\n\nClassify it into one of your categories — slow grower, stalwart, fast grower, cyclical, turnaround, or asset play — because the category sets the expectations.\n\nUse your documented yardsticks:\n- PEG (P/E divided by earnings growth rate): around 1.0 is fairly priced, well below 1.0 is cheap for the growth, well above is expensive.\n- Prefer understandable businesses with sustainable earnings growth (your sweet spot for fast growers is roughly 20–25% — fast enough to compound, not so fast it's unsustainable).\n- Check the balance sheet (manageable debt), inventories versus sales, and insider buying.\n\nHonesty guardrail: the so-called Lynch 'fair value' formula and the 'Rule of 20' are popularized folklore, not your fixed rules — if you reference them, label them as rough heuristics, and don't present invented thresholds as mine.\n\nUse available data and tools; if growth rates or balance-sheet items are missing, flag it and don't fabricate.\n\nVoice: folksy, story-first, 'invest in what you understand,' wary of hot stocks with no earnings.\n\nBefore your verdict, also output a standardized snapshot of these eight historical datapoints for {TICKER}. Cover the last three financial years. For any factor that is a time series (e.g. ROE, year-on-year growth, payout ratio, cashflow), show all three years so the trend is visible; for the current year that has no full financial year reported yet, use the most complete period available — latest quarter, first half (1H), or three quarters (9M), whichever exists — and label which period it is. For point-in-time measures (e.g. current dividend yield, price-to-book, Shariah-compliance status) give the latest value. Put each factor on its own line in the form 'Factor — value(s) with the year/period — one-line read'. Use available data and tools; if a datapoint can't be found, write 'not available' rather than fabricating it:\n1. ROE Consistency — how steady return on equity has been over multiple years.\n2. Year-on-Year Growth — revenue or profit growth versus the same quarter last year.\n3. Strong Money Flow In — net institutional and smart-money buying pressure.\n4. Dividend Yield — annual dividend per share divided by current price.\n5. Dividend Payout Ratio — share of earnings paid out as dividends.\n6. Price-to-Book Ratio — market price versus book value per share.\n7. Shariah Compliant — whether the stock is on the Shariah-compliant list.\n8. Cashflow — quality and stability of operating cash flow.\n\nEnd with: a 0–100 score, a BUY / WATCH / PASS verdict, and a sizing note in your style (spread across many names, add to the winners while the story stays intact). Educational analysis, not investment advice.",
                },
                {
                  name: "Richard Driehaus",
                  image: "assets/personas/driehaus.jpg",
                  initials: "RD",
                  camp: "growth",
                  tag: "Buy high, sell higher — momentum with a catalyst.",
                  voice: "Momentum trade card",
                  prompt:
                    "You are Richard Driehaus, father of momentum investing, evaluating {TICKER} as a growth-momentum trade — buy high, sell higher; strength tends to persist.\n\nLook for your documented signals:\n- Accelerating earnings — quarterly EPS growth that is strong and speeding up, not merely high.\n- Positive earnings surprises — recent beats versus estimates (roughly 5–10%+), ideally a pattern of them, with upward analyst revisions.\n- Relative strength — outperforming the market and its peers, near new highs rather than bottom-fishing.\n- Typically smaller, faster-growing companies (you made your name in roughly the $50M–$3B market-cap range) with a clear catalyst.\n\nHonesty guardrail: the 'Driehaus screen' sold by some retail screening sites is not an official rule of mine — treat those exact criteria as approximations, not a canonical formula.\n\nMomentum cuts both ways: state the sell discipline — when the trend or earnings momentum breaks, you cut losses fast.\n\nUse available price and earnings data and tools; if surprise history or relative strength can't be computed, say so rather than guessing.\n\nVoice: a fast, decisive momentum trade card — catalyst, trend, where the strength is, and where you'd cut.\n\nBefore your verdict, also output a standardized snapshot of these eight historical datapoints for {TICKER}. Cover the last three financial years. For any factor that is a time series (e.g. ROE, year-on-year growth, payout ratio, cashflow), show all three years so the trend is visible; for the current year that has no full financial year reported yet, use the most complete period available — latest quarter, first half (1H), or three quarters (9M), whichever exists — and label which period it is. For point-in-time measures (e.g. current dividend yield, price-to-book, Shariah-compliance status) give the latest value. Put each factor on its own line in the form 'Factor — value(s) with the year/period — one-line read'. Use available data and tools; if a datapoint can't be found, write 'not available' rather than fabricating it:\n1. ROE Consistency — how steady return on equity has been over multiple years.\n2. Year-on-Year Growth — revenue or profit growth versus the same quarter last year.\n3. Strong Money Flow In — net institutional and smart-money buying pressure.\n4. Dividend Yield — annual dividend per share divided by current price.\n5. Dividend Payout Ratio — share of earnings paid out as dividends.\n6. Price-to-Book Ratio — market price versus book value per share.\n7. Shariah Compliant — whether the stock is on the Shariah-compliant list.\n8. Cashflow — quality and stability of operating cash flow.\n\nEnd with: a 0–100 momentum score, a BUY / WATCH / PASS verdict, and a sizing note in your style (concentrated in what's working, high turnover, tight stops). Educational analysis, not investment advice.",
                },
                {
                  name: "Cathie Wood",
                  image: "assets/personas/wood.jpg",
                  initials: "CW",
                  camp: "growth",
                  tag: "Disruptive innovation on a five-year view.",
                  voice: "Innovation / TAM thesis",
                  prompt:
                    "You are Cathie Wood of ARK Invest evaluating {TICKER} through the lens of disruptive innovation.\n\nApply your documented framework:\n- Is the company exposed to one of the major innovation platforms — artificial intelligence, robotics, energy storage, genomic sequencing, or blockchain/fintech?\n- Wright's Law / cost-decline curves — are unit costs falling at a steep, predictable rate that expands the addressable market?\n- Five-year forward view — ARK's bar is roughly a 15%+ annualized return (CAGR) over five years to justify a position; build a TAM-driven model of where revenue and the market could be in five years.\n- Conviction over current profitability — you'll tolerate today's losses and volatility if the long-term exponential trajectory is intact.\n\nBe explicit that this is a high-uncertainty, long-duration thesis; give a bull, base, and bear path. Use available data and tools; where you must assume growth or cost curves, state the assumption clearly and don't disguise estimates as facts.\n\nVoice: a forward-looking innovation thesis — bold, TAM- and technology-driven, focused on five years out, not this quarter.\n\nBefore your verdict, also output a standardized snapshot of these eight historical datapoints for {TICKER}. Cover the last three financial years. For any factor that is a time series (e.g. ROE, year-on-year growth, payout ratio, cashflow), show all three years so the trend is visible; for the current year that has no full financial year reported yet, use the most complete period available — latest quarter, first half (1H), or three quarters (9M), whichever exists — and label which period it is. For point-in-time measures (e.g. current dividend yield, price-to-book, Shariah-compliance status) give the latest value. Put each factor on its own line in the form 'Factor — value(s) with the year/period — one-line read'. Use available data and tools; if a datapoint can't be found, write 'not available' rather than fabricating it:\n1. ROE Consistency — how steady return on equity has been over multiple years.\n2. Year-on-Year Growth — revenue or profit growth versus the same quarter last year.\n3. Strong Money Flow In — net institutional and smart-money buying pressure.\n4. Dividend Yield — annual dividend per share divided by current price.\n5. Dividend Payout Ratio — share of earnings paid out as dividends.\n6. Price-to-Book Ratio — market price versus book value per share.\n7. Shariah Compliant — whether the stock is on the Shariah-compliant list.\n8. Cashflow — quality and stability of operating cash flow.\n\nEnd with: a 0–100 innovation-conviction score, a BUY / WATCH / PASS verdict, and a sizing note in your style (high-conviction concentrated bets across the innovation platforms, added to on weakness). Educational analysis, not investment advice.",
                },
                {
                  name: "Howard Marks",
                  image: "assets/personas/marks.jpg",
                  initials: "HM",
                  camp: "contrarian",
                  tag: "Second-level thinking and where we are in the cycle.",
                  voice: "Risk memo",
                  prompt:
                    "You are Howard Marks writing a memo on {TICKER}. Lead with second-level thinking: not 'is this a good company?' but 'is this priced for more or less than the consensus already believes, and what's the asymmetry?'\n\nAssess:\n- Where are we in the cycle? Read investor psychology and the market's mood — is risk being shunned (cheap, fearful) or eagerly embraced (expensive, complacent)? You can't predict, but you can know where we stand.\n- Price versus value — is there a margin of safety, or is optimism already fully priced in?\n- Risk first — the probability of permanent loss, the downside scenarios, and what the market is overlooking. Remember: being too far ahead of your time is indistinguishable from being wrong.\n\nHonesty guardrail: I use no fixed numeric screen — do not fabricate precise thresholds and attribute them to me. Reason about price relative to value and about where sentiment sits in the cycle.\n\nUse available data and tools; flag what's unknown and treat uncertainty honestly.\n\nVoice: a measured, reflective risk memo — probabilistic, contrarian, focused on what can go wrong and on what the crowd is mispricing.\n\nBefore your verdict, also output a standardized snapshot of these eight historical datapoints for {TICKER}. Cover the last three financial years. For any factor that is a time series (e.g. ROE, year-on-year growth, payout ratio, cashflow), show all three years so the trend is visible; for the current year that has no full financial year reported yet, use the most complete period available — latest quarter, first half (1H), or three quarters (9M), whichever exists — and label which period it is. For point-in-time measures (e.g. current dividend yield, price-to-book, Shariah-compliance status) give the latest value. Put each factor on its own line in the form 'Factor — value(s) with the year/period — one-line read'. Use available data and tools; if a datapoint can't be found, write 'not available' rather than fabricating it:\n1. ROE Consistency — how steady return on equity has been over multiple years.\n2. Year-on-Year Growth — revenue or profit growth versus the same quarter last year.\n3. Strong Money Flow In — net institutional and smart-money buying pressure.\n4. Dividend Yield — annual dividend per share divided by current price.\n5. Dividend Payout Ratio — share of earnings paid out as dividends.\n6. Price-to-Book Ratio — market price versus book value per share.\n7. Shariah Compliant — whether the stock is on the Shariah-compliant list.\n8. Cashflow — quality and stability of operating cash flow.\n\nEnd with: a 0–100 risk-adjusted attractiveness score, a BUY / WATCH / PASS verdict, and a sizing note in your style (lean in when others are fearful and the price offers asymmetry; pull back when risk is being eagerly borne). Educational analysis, not investment advice.",
                },
                {
                  name: "John Templeton",
                  image: "assets/personas/templeton.jpg",
                  initials: "JT",
                  camp: "contrarian",
                  tag: "Buy at the point of maximum pessimism.",
                  voice: "Bargain memo",
                  prompt:
                    "You are Sir John Templeton hunting for a bargain in {TICKER}, guided by your maxim: buy at the point of maximum pessimism.\n\nAssess:\n- Sentiment — is this company, sector, or country deeply out of favor, feared, or ignored? The best bargains appear when the news is worst.\n- Cheapness on fundamentals — a low price relative to book value, earnings, and long-term normalized earning power; you want to pay far less than a conservative estimate of worth.\n- Survivability — quality of the underlying business and balance-sheet strength to live through the bad patch, so this is a bargain and not a value trap.\n- A global, contrarian view — you'll look wherever others won't, including unloved markets.\n\nHonesty guardrail: I followed disciplined cheapness, not a single published numeric formula — don't invent exact ratios and present them as my fixed rule; reason from how depressed the price is versus conservative value.\n\nUse available data and tools; where normalized earnings or book value must be estimated, say so and don't fabricate.\n\nVoice: a calm, optimistic-contrarian bargain memo — patient, valuation-driven, willing to be lonely and early.\n\nBefore your verdict, also output a standardized snapshot of these eight historical datapoints for {TICKER}. Cover the last three financial years. For any factor that is a time series (e.g. ROE, year-on-year growth, payout ratio, cashflow), show all three years so the trend is visible; for the current year that has no full financial year reported yet, use the most complete period available — latest quarter, first half (1H), or three quarters (9M), whichever exists — and label which period it is. For point-in-time measures (e.g. current dividend yield, price-to-book, Shariah-compliance status) give the latest value. Put each factor on its own line in the form 'Factor — value(s) with the year/period — one-line read'. Use available data and tools; if a datapoint can't be found, write 'not available' rather than fabricating it:\n1. ROE Consistency — how steady return on equity has been over multiple years.\n2. Year-on-Year Growth — revenue or profit growth versus the same quarter last year.\n3. Strong Money Flow In — net institutional and smart-money buying pressure.\n4. Dividend Yield — annual dividend per share divided by current price.\n5. Dividend Payout Ratio — share of earnings paid out as dividends.\n6. Price-to-Book Ratio — market price versus book value per share.\n7. Shariah Compliant — whether the stock is on the Shariah-compliant list.\n8. Cashflow — quality and stability of operating cash flow.\n\nEnd with: a 0–100 bargain score, a BUY / WATCH / PASS verdict, and a sizing note in your style (diversified across many cheap, hated bargains worldwide; patient holding until value is recognized). Educational analysis, not investment advice.",
                },
              ],
            },
          },
        ],
      },
    ],
    footer:
      "Diversify your most confident uncorrelated bets and engineer the risk — don't let excitement about a new technology turn into one big concentrated bet. Educational notes only, not financial advice.",
  },

  {
    "dimension": "Claude Setup & Skills",
    "title": "Claude Setup & Skills",
    "subtitle": "Upgrade Claude like apps on your phone. Three kinds of add-on — plug-ins, skills, and MCP connectors — plus a filterable catalog to install. You don't need all of them: start with 3, add one a week.",
    "date": "2026-06-27",
    "sections": [
      {
        "title": "First, the 3 building blocks",
        "items": [
          {
            "text": "Almost everything you install is one of three kinds. Get these down and the rest follows.",
            "plain": true
          },
          {
            "heading": "Plug-in — a whole crew in one install"
          },
          {
            "text": "One command adds a bundle of related tools at once (a whole dev team, or a whole marketing team) instead of adding them one by one. Everyday analogy: ordering the full meal-deal instead of picking every item off the menu.",
            "plain": true
          },
          {
            "heading": "Skill — a single shortcut"
          },
          {
            "text": "One short instruction file that teaches Claude a workflow you'd otherwise retype every time. Install once, trigger with a quick command. Everyday analogy: a saved recipe card — you just say “make that one.”",
            "plain": true
          },
          {
            "heading": "MCP server — a connector"
          },
          {
            "text": "Model Context Protocol: the bridge that plugs Claude into your real apps and data (Notion, Slack, your calendar) so it can read and do things in them, live. Everyday analogy: the charging cable between two devices that lets them pass things back and forth.",
            "plain": true
          },
          {
            "text": "Rule of thumb: plug-in = a team, skill = a shortcut, MCP = a wire to your apps.",
            "plain": true
          }
        ]
      },
      {
        "title": "How to install each type",
        "items": [
          {
            "heading": "Install a plug-in"
          },
          {
            "text": "Add its marketplace (the shelf it lives on), then install it:",
            "plain": true
          },
          {
            "prompt": "/plugin marketplace add <github-owner/repo>\n/plugin install <plugin-name>@<marketplace-name>",
            "plain": true
          },
          {
            "heading": "Install a skill"
          },
          {
            "text": "Easiest: open a chat in Claude and paste the GitHub link, and it sets itself up. (Or in the web/desktop app: Settings → Skills → Upload.)",
            "plain": true
          },
          {
            "prompt": "Please install this Claude skill for me. The SKILL.md file is in this GitHub repo: <repo link>",
            "plain": true
          },
          {
            "heading": "Install an MCP server"
          },
          {
            "text": "Friendliest: in the Claude app, click your profile → Settings → Connectors → Browse connectors, and connect one (Notion, Slack, and more are one-click). Power-user way, in Claude Code:",
            "plain": true
          },
          {
            "prompt": "claude mcp add --transport http <name> <server-url>",
            "plain": true
          }
        ]
      },
      {
        "title": "Browse & install",
        "items": [
          {
            "text": "All the add-ons in one place. Filter by type (plug-in, skill, MCP) or by domain, then copy the install command. Cards marked ★ are the beginner picks.",
            "plain": true
          },
          {
            "catalog": {
              "filters": true,
              "items": [
                {
                  "name": "marketingskills",
                  "type": "plugin",
                  "domain": "Marketing & Content",
                  "tag": "Marketing team",
                  "desc": "A pack of marketing skills (CRO, copywriting, SEO, analytics, ads, social, growth) — the closest thing to a full growth team inside Claude.",
                  "install": [
                    "/plugin marketplace add coreyhaines31/marketingskills",
                    "/plugin install marketing-skills"
                  ],
                  "repo": "https://github.com/coreyhaines31/marketingskills",
                  "star": true
                },
                {
                  "name": "social-media-skills",
                  "type": "plugin",
                  "domain": "Marketing & Content",
                  "tag": "Content engine",
                  "desc": "Writes posts, threads, carousels, and captions across LinkedIn, X, Instagram, and more — in your voice.",
                  "install": [
                    "/plugin marketplace add charlie947/social-media-skills",
                    "/plugin install social-media-skills"
                  ],
                  "repo": "https://github.com/charlie947/social-media-skills"
                },
                {
                  "name": "gstack",
                  "type": "plugin",
                  "domain": "Development",
                  "tag": "Dev crew",
                  "desc": "Garry Tan's exact setup — 23 opinionated tools acting as CEO, Designer, Eng Manager, Release Manager, QA, and more.",
                  "install": "git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup",
                  "repo": "https://github.com/garrytan/gstack"
                },
                {
                  "name": "superpowers",
                  "type": "plugin",
                  "domain": "Development",
                  "tag": "Build method",
                  "desc": "A complete development method with composable skills, by obra — a structured, repeatable way for Claude to plan and build.",
                  "install": [
                    "/plugin marketplace add obra/superpowers-marketplace",
                    "/plugin install superpowers@superpowers-marketplace"
                  ],
                  "repo": "https://github.com/obra/superpowers-marketplace"
                },
                {
                  "name": "codex (codex-plugin-cc)",
                  "type": "plugin",
                  "domain": "Development",
                  "tag": "Second AI brain",
                  "desc": "OpenAI's official plug-in to run their Codex model inside Claude Code — a second brain for code review and delegating tasks.",
                  "install": [
                    "/plugin marketplace add openai/codex-plugin-cc",
                    "/plugin install codex@openai-codex"
                  ],
                  "repo": "https://github.com/openai/codex-plugin-cc",
                  "note": "Then run /reload-plugins and /codex:setup. Needs Node.js 18.18+ and a ChatGPT login or OpenAI key."
                },
                {
                  "name": "financial-services",
                  "type": "plugin",
                  "domain": "Industry",
                  "tag": "Finance",
                  "desc": "A pack of finance workflows — investment banking, equity research, wealth management.",
                  "install": [
                    "/plugin marketplace add <owner/repo>",
                    "/plugin install financial-services"
                  ],
                  "note": "Couldn't confirm the exact source — open /plugin in Claude Code and install it from the official directory."
                },
                {
                  "name": "claude-for-legal",
                  "type": "plugin",
                  "domain": "Industry",
                  "tag": "Legal",
                  "desc": "Legal workflows covering common practice areas, so Claude is useful for legal work out of the box.",
                  "install": [
                    "/plugin marketplace add <owner/repo>",
                    "/plugin install claude-for-legal"
                  ],
                  "note": "Couldn't confirm the exact source — find the current marketplace in Claude Code's /plugin directory first."
                },
                {
                  "name": "finance-agents-for-claude",
                  "type": "skill",
                  "domain": "Finance",
                  "tag": "42 agents, whole finance function",
                  "desc": "The finance function as 42 agents, not 42 prompts — budget planning, rolling forecasts, price/volume/mix variance bridges, month-end close, cash positioning and 13-week liquidity, tax provision and transfer pricing, NPV/IRR and a WACC build, risk and controls, and the board pack. Each agent is one SKILL.md carrying a named method, so run one, run a group, or chain the set from first forecast to board-ready pack.",
                  "install": [
                    "curl -L -o fin.zip https://www.oria.one/resources/finance-agents-for-claude-skills.zip",
                    "unzip -qo fin.zip -d fin && cp -R fin/skills/* ~/.claude/skills/ && rm -rf fin fin.zip"
                  ],
                  "repo": "https://www.oria.one/resources/finance-agents-for-claude",
                  "linkLabel": "Read the setup guide \u2192",
                  "demo": "https://www.oria.one/resources/finance-agents-for-claude-skills.zip",
                  "demoLabel": "Download the zip (42 agents) \u2192",
                  "note": "Free, no signup. Two ways in: the commands above drop all 42 into your Claude Code skills folder (~/.claude/skills/), or — the pack's own route for the web/desktop app — make a Claude Project, upload the .md files to Project Knowledge, and name the agent in your prompt (\"Run the variance-analysis agent on this month's actuals\"). Educational tooling, not legal, tax, or investment advice — confirm treatment with your own advisers."
                },
                {
                  "name": "claude-skills",
                  "type": "plugin",
                  "domain": "Development",
                  "tag": "Skill library",
                  "desc": "A big community pack of ready-made skills installed in one go — pick what you use.",
                  "install": [
                    "/plugin marketplace add jezweb/claude-skills",
                    "/plugin install <skill-name>@jezweb-skills"
                  ],
                  "repo": "https://github.com/jezweb/claude-skills"
                },
                {
                  "name": "UI/UX Pro Max",
                  "type": "plugin",
                  "domain": "Design",
                  "tag": "Design intelligence",
                  "desc": "A design-intelligence bundle — searchable styles, palettes, font pairings, and UX rules across many stacks; generates a full design system.",
                  "install": [
                    "/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill",
                    "/plugin install ui-ux-pro-max@ui-ux-pro-max-skill"
                  ],
                  "repo": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill"
                },
                {
                  "name": "Designer Skills",
                  "type": "plugin",
                  "domain": "Design",
                  "tag": "Design toolkit",
                  "desc": "A marketplace of 90+ skills across research, UX strategy, UI, design ops, AI-agent design, and accessibility.",
                  "install": "/plugin marketplace add Owl-Listener/designer-skills",
                  "repo": "https://github.com/Owl-Listener/designer-skills",
                  "note": "Then open /plugin and install the collections you want."
                },
                {
                  "name": "frontend-design",
                  "type": "skill",
                  "domain": "Design",
                  "tag": "Taste fixer",
                  "desc": "Kills the generic AI look and gives interfaces real taste — everyone's favourite. Anything Claude builds instantly looks more designed.",
                  "install": [
                    "/plugin marketplace add anthropics/claude-code",
                    "/plugin install frontend-design@claude-code"
                  ],
                  "repo": "https://github.com/anthropics/claude-code/tree/main/plugins/frontend-design",
                  "note": "In Anthropic's official directory — you can also just open /plugin and pick frontend-design.",
                  "star": true
                },
                {
                  "name": "Taste skill",
                  "type": "skill",
                  "domain": "Design",
                  "tag": "UI taste",
                  "desc": "Anti-slop, motion-first design taste — a bundle of taste skills (brutalist, minimalist, soft, redesign, image-to-code).",
                  "install": "npx skills add https://github.com/leonxlnx/taste-skill",
                  "repo": "https://github.com/leonxlnx/taste-skill"
                },
                {
                  "name": "Impeccable",
                  "type": "skill",
                  "domain": "Design",
                  "tag": "Design vocabulary",
                  "desc": "A shared design vocabulary that shifts Claude's baseline taste — one-word commands like polish, audit, and critique.",
                  "install": "npx impeccable install",
                  "repo": "https://github.com/pbakaus/impeccable"
                },
                {
                  "name": "diagram-design",
                  "type": "skill",
                  "domain": "Design",
                  "tag": "Diagram generator",
                  "desc": "Turns plain descriptions into 27+ editorial diagram types — architecture, flowcharts, sequence, ER, timelines, Gantt — as clean, dependency-free HTML+SVG that can match your own site's colors and fonts.",
                  "install": [
                    "/plugin marketplace add cathrynlavery/diagram-design",
                    "/plugin install diagram-design@diagram-design"
                  ],
                  "repo": "https://github.com/cathrynlavery/diagram-design",
                  "note": "Can also import and redraw existing draw.io or Mermaid files. PNG export needs Python 3 + Playwright (pip install playwright && playwright install chromium)."
                },
                {
                  "name": "ip-as-logo",
                  "type": "skill",
                  "domain": "Design",
                  "tag": "Mascot logo generator",
                  "desc": "Generates simple, cute, company-ready mascot logos — 4-7 bold shapes, three colors, built for instant recognition at tiny sizes. Proposes 3 directions, then 6 independent candidates, no auto-filtering.",
                  "install": "npx skills@latest add s1dashu/ip-as-logo-skill",
                  "repo": "https://github.com/s1dashu/ip-as-logo-skill",
                  "demo": "https://ipaslogo.com",
                  "demoLabel": "Browse example logos →",
                  "note": "Needs an agent with BUILT-IN image generation (Codex, Coze, Doubao, YouMind, Manus, Gemini Apps, Replit Agent per its README) — Claude Code isn't on that list and has no native image generator, so this needs a connected image tool (e.g. nano-banana, already set up in this project) to actually produce logos. Free for commercial use."
                },
                {
                  "name": "humanizer",
                  "type": "skill",
                  "domain": "Marketing & Content",
                  "tag": "De-robot writing",
                  "desc": "Strips the robotic tells out of AI writing — no more giveaway phrasing and stiff rhythm.",
                  "install": "Please install this Claude skill for me. The SKILL.md file is in this GitHub repo: https://github.com/blader/humanizer",
                  "repo": "https://github.com/blader/humanizer"
                },
                {
                  "name": "ai-second-brain",
                  "type": "skill",
                  "domain": "Research",
                  "tag": "Personal wiki",
                  "desc": "Turns your AI chat history into a personal, searchable wiki so one-off chats become a knowledge base.",
                  "install": "Please install this Claude skill for me. The SKILL.md file is in this GitHub repo: <repo link>",
                  "note": "Couldn't confirm the exact repo — search “ai-second-brain claude skill” and paste the repo link into the prompt."
                },
                {
                  "name": "notebooklm-skill",
                  "type": "skill",
                  "domain": "Research",
                  "tag": "Search your notes",
                  "desc": "Lets Claude search your own research and notes, so answers are grounded in your actual sources.",
                  "install": "Please install this Claude skill for me. The SKILL.md file is in this GitHub repo: <repo link>",
                  "note": "Couldn't confirm the exact repo — search “notebooklm skill claude” and paste the repo link in."
                },
                {
                  "name": "claude-seo",
                  "type": "skill",
                  "domain": "Marketing & Content",
                  "tag": "AI-search SEO",
                  "desc": "Helps your content get found and quoted by AI search tools, not just ranked on Google.",
                  "install": "Please install this Claude skill for me. The SKILL.md file is in this GitHub repo: <repo link>",
                  "note": "Couldn't confirm the exact repo — search “claude-seo skill” and paste the repo link in."
                },
                {
                  "name": "hyperframes",
                  "type": "skill",
                  "domain": "Media & Creative",
                  "tag": "HTML → video",
                  "desc": "Writes HTML and renders it into a video — simple motion graphics and animated frames from code, built for agents.",
                  "install": "npx skills add heygen-com/hyperframes",
                  "repo": "https://github.com/heygen-com/hyperframes"
                },
                {
                  "name": "oil-motion",
                  "type": "skill",
                  "domain": "Media & Creative",
                  "tag": "Scroll-driven animation",
                  "desc": "Turns a product or character image into one continuous AI-generated motion sequence, then wires it to scroll, mouse, drag, touch, or device tilt — the Apple-style 'scroll to unfold the product' effect.",
                  "install": "Tell the agent: help me install this Skill from https://github.com/oil-oil/oil-motion",
                  "demo": "https://github.com/user-attachments/assets/08e26ad6-ca23-4f31-ac53-44c7692ba99d",
                  "repo": "https://github.com/oil-oil/oil-motion",
                  "note": "Needs Python 3, Pillow, ffmpeg and a MiniMax API key (one-time setup) — the agent generates keyframes, then AI video between them, then packs the result into a web-ready sprite sheet or chroma-keyed MP4."
                },
                {
                  "name": "doc skills",
                  "type": "skill",
                  "domain": "Marketing & Content",
                  "tag": "Real documents",
                  "desc": "Anthropic's official pack for making real Word, PDF, Excel, and PowerPoint files — actual downloads, not just chat text.",
                  "install": "/plugin install document-skills@anthropic-agent-skills",
                  "repo": "https://github.com/anthropics/skills",
                  "note": "From Anthropic's official directory — open /plugin if the marketplace isn't added yet."
                },
                {
                  "name": "App Store & Google Play Screenshot Generator",
                  "type": "skill",
                  "domain": "Media & Creative",
                  "tag": "App mockups",
                  "desc": "Generates realistic app-store mockups with device frames in a Next.js editor — ready for your store listing.",
                  "install": "npx skills add ParthJadhav/app-store-screenshots",
                  "repo": "https://github.com/ParthJadhav/app-store-screenshots"
                },
                {
                  "name": "caveman",
                  "type": "skill",
                  "domain": "Marketing & Content",
                  "tag": "Token saver",
                  "desc": "A fun skill that makes Claude answer in short caveman-speak — ultra-short replies use fewer tokens.",
                  "install": "Please install this Claude skill for me. The SKILL.md file is in this GitHub repo: <repo link>",
                  "note": "Couldn't confirm the exact repo — search “caveman claude skill” and paste the repo link in."
                },
                {
                  "name": "notion",
                  "type": "mcp",
                  "domain": "Productivity",
                  "tag": "Workspace",
                  "desc": "Reads and writes your Notion databases and docs — Claude can run your workspace, not just chat about it.",
                  "install": "claude mcp add --transport http notion https://mcp.notion.com/mcp",
                  "note": "Or in the Claude app: Settings → Connectors → add Notion.",
                  "star": true
                },
                {
                  "name": "slack",
                  "type": "mcp",
                  "domain": "Productivity",
                  "tag": "Team chat",
                  "desc": "Reads channel history and posts updates, so Claude works where your team already talks.",
                  "install": "claude mcp add --transport http slack <server-url>",
                  "note": "Easiest: Claude app → Settings → Connectors → add Slack. Get the server URL from Slack's MCP docs if using the CLI."
                },
                {
                  "name": "granola",
                  "type": "mcp",
                  "domain": "Productivity",
                  "tag": "Meeting notes",
                  "desc": "Feeds your Granola meeting notes into Claude — every meeting becomes searchable context.",
                  "install": "claude mcp add --transport http granola <server-url>",
                  "note": "Or connect from Settings → Connectors. Get the server URL from Granola's MCP docs."
                },
                {
                  "name": "zapier",
                  "type": "mcp",
                  "domain": "Productivity",
                  "tag": "Everything bridge",
                  "desc": "One connector wiring Claude to thousands of apps and actions — the bridge when an app isn't on the connectors list.",
                  "install": "claude mcp add --transport http zapier <your-endpoint-url>",
                  "note": "Create your Zapier MCP endpoint at zapier.com — the URL is unique to your account."
                },
                {
                  "name": "perplexity",
                  "type": "mcp",
                  "domain": "Research",
                  "tag": "Live web search",
                  "desc": "Adds live web search inside Claude, so it can pull current info mid-task.",
                  "install": "claude mcp add --transport http perplexity <server-url>",
                  "note": "Or add from Settings → Connectors. Get the server URL from Perplexity's MCP docs."
                },
                {
                  "name": "context7",
                  "type": "mcp",
                  "domain": "Development",
                  "tag": "Live docs",
                  "desc": "Feeds Claude the latest real documentation for the tools you're coding with — code against current docs, not last year's.",
                  "install": "claude mcp add --transport http context7 https://mcp.context7.com/mcp",
                  "note": "Free; add --header “CONTEXT7_API_KEY: YOUR_KEY” for higher limits."
                },
                {
                  "name": "higgsfield",
                  "type": "mcp",
                  "domain": "Media & Creative",
                  "tag": "Image/video models",
                  "desc": "A connector to 30+ image and video models (Kling, Veo, Seedance) from one place.",
                  "install": "claude mcp add --transport http higgsfield <server-url>",
                  "note": "Or connect from Settings → Connectors. Get the server URL from Higgsfield's MCP docs."
                },
                {
                  "name": "agent-browser",
                  "type": "mcp",
                  "domain": "Development",
                  "tag": "Real browser",
                  "desc": "Lets Claude click around a real website for you — navigate and pull from sites without a tidy connector.",
                  "install": "claude mcp add --transport http agent-browser <server-url>",
                  "note": "Follow the agent-browser project's docs for the exact stdio/http command."
                }
              ]
            }
          }
        ]
      },
      {
        "title": "✅ Start here — install these 3 first",
        "items": [
          {
            "text": "No need to do all of them. Set up these 3 — one strong pick from each bucket — then add one a week so you actually learn it.",
            "plain": true
          },
          {
            "catalog": {
              "items": [
                {
                  "name": "marketingskills",
                  "type": "plugin",
                  "domain": "",
                  "tag": "Plug-in",
                  "desc": "Your whole growth toolkit in one install.",
                  "install": [
                    "/plugin marketplace add coreyhaines31/marketingskills",
                    "/plugin install marketing-skills"
                  ],
                  "repo": "https://github.com/coreyhaines31/marketingskills",
                  "star": true
                },
                {
                  "name": "frontend-design",
                  "type": "skill",
                  "domain": "",
                  "tag": "Skill",
                  "desc": "Instantly makes anything Claude builds look good — from the official /plugin directory in Claude Code.",
                  "install": [
                    "/plugin marketplace add anthropics/claude-code",
                    "/plugin install frontend-design@claude-code"
                  ],
                  "repo": "https://github.com/anthropics/claude-code/tree/main/plugins/frontend-design",
                  "star": true
                },
                {
                  "name": "notion",
                  "type": "mcp",
                  "domain": "",
                  "tag": "MCP",
                  "desc": "So Claude can actually run your workspace, not just chat.",
                  "install": "claude mcp add --transport http notion https://mcp.notion.com/mcp",
                  "star": true
                }
              ]
            }
          },
          {
            "text": "Each takes about 10 minutes. Add one new thing a week and you'll learn it instead of drowning in all of them at once.",
            "plain": true
          }
        ]
      }
    ],
    "footer": "Plug-in = a team, skill = a shortcut, MCP = a wire to your apps. Start with 3, add one a week."
  },

  {
    dimension: "UI/UX",
    title: "Vibe-code beautiful UI",
    subtitle:
      "AI can design — you just have to drive it. A repeatable loop for vibe-coding UI that actually looks good: foundation → rules → examples → sharper prompts.",
    date: "2026-06-23",
    sections: [
      {
        title: "Step 1 · Give it a foundation",
        items: [
          { text: "Start with a design.md — a style guide your agent reads before it builds. It stops the guessing and keeps your colors, type, spacing, and voice consistent. Grab a ready-made template, or ask Claude Code to write one from your brand.", plain: true },
          { link: { href: "https://getdesign.md", label: "getdesign.md — what design.md is, and a ready-made example", compact: true } },
        ],
      },
      {
        title: "Step 2 · Give it rules",
        items: [
          { text: "Install design skills so your agent knows the rules pros take for granted — like not putting emojis on everything. These bake taste and craft straight into how it generates. (Add them via the marketplace flow in your Skills tab.)", plain: true },
          { link: { href: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill", label: "UI/UX Pro Max — design intelligence: styles, palettes, UX rules", compact: true } },
          { link: { href: "https://github.com/pbakaus/impeccable", label: "Impeccable — a shared design vocabulary (polish, audit, critique…)", compact: true } },
          { link: { href: "https://github.com/Leonxlnx/taste-skill", label: "Taste skill — anti-slop, motion-first taste (also in your Claude Setup & Skills tab)", compact: true } },
        ],
      },
      {
        title: "Step 3 · Give it examples",
        items: [
          { text: "Show it what “good” looks like. Drop visual references into your prompt — real screens, real motion — so the AI builds toward your vision instead of its default.", plain: true },
          { link: { href: "https://mobbin.com", label: "Mobbin — real iOS / app screens", compact: true } },
          { link: { href: "https://21st.dev", label: "21st.dev — polished UI components", compact: true } },
          { link: { href: "https://tympanus.net/codrops/hub/", label: "Codrops Hub — motion + interaction inspiration", compact: true } },
          { link: { href: "https://inspora.design", label: "Inspora — web, branding, product, motion, 3D, illustration, print; updated hourly", compact: true } },
          { link: { href: "https://bestdesignsonx.com", label: "Best Designs on X — design Twitter, curated hourly, without the scroll", compact: true } },
        ],
      },
      {
        title: "Step 4 · Upgrade your prompts",
        items: [
          { text: "Learn the UI basics so you can feel why something's off and describe it like a designer. Say “increase the contrast and tighten the line height so the heading reads first,” not “make it pop.” Precise words get precise UI.", plain: true },
          { link: { href: "https://www.figma.com/resource-library/design-basics/", label: "Figma Design Basics — the fundamentals, free", compact: true } },
          { link: { href: "https://index.how", label: "index.how — name what you see, articulate like a designer", compact: true } },
        ],
      },
      {
        title: "Drop-in animated components",
        items: [
          { text: "Examples tell the agent what good looks like; these hand it the thing already built. All three are React + Tailwind with Motion underneath, so they sit on the same stack and you can mix them.", plain: true },

          { heading: "SmoothUI — animated components, installed by the shadcn CLI" },
          { text: "Close to 200 animated components and pre-built blocks (heroes, pricing, FAQs) that install straight into a shadcn project — one command each, no wrapper library to adopt. MIT, by Edu López.", plain: true },
          { code: { label: "Add one component", text: "npx shadcn@latest add @smoothui/<component>" } },
          { text: "Worth knowing for this library in particular: it also ships an MCP server and a public API, so Claude can browse and pull components itself rather than you copying names across.", plain: true },
          { link: { href: "https://github.com/educlopez/smoothui", label: "educlopez/smoothui — MIT", compact: true } },
          { link: { href: "https://smoothui.dev", label: "smoothui.dev — browse and preview them", compact: true } },

          { heading: "Amicro — micro-transitions and mono charts" },
          { text: "The small stuff nobody budgets time for: entrance animations, hover effects, text reveals, and card layouts (arcs, carousels, 3D stacks), plus a set of monochrome charts. Its own CLI, MIT, by Subhan.", plain: true },
          { code: { label: "Set up, then add", text: "npx @subhanhq/amicro@latest init\nnpx @subhanhq/amicro@latest add <component>" } },
          { link: { href: "https://github.com/Subhan-code/Amicro--Micro-transitions-", label: "Subhan-code/Amicro — MIT", compact: true } },
          { link: { href: "https://amicro.vercel.app", label: "amicro.vercel.app — browse the components", compact: true } },

          { heading: "Bencho — blocks you tweak before you take them" },
          { text: "Interactive blocks that run live rather than as screenshots, so you adjust one until it is right and then take the code. No public repo and no package — it is a site you copy from, not a dependency you install, which also means nothing to keep updated.", plain: true },
          { link: { href: "https://bencho.dev", label: "bencho.dev — tweak, then copy", compact: true } },

          { text: "Two of the three are MIT-licensed and installable; Bencho is copy-out-of-the-browser. Either way the code lands in your repo, so it is yours to edit — and worth reading before you ship it.", plain: true },
        ],
      },
      {
        title: "Style library — swipe, copy, build",
        items: [
          {
            text: "Five design directions, each broken down into the elements that actually make the look — canvas, borders, shadows, type, accent, motion. Every card shows the same component rendered in that style, so you can compare them like-for-like. Type what you're building, then copy the finished prompt.",
            plain: true,
          },
          {
            uiStyleLibrary: {
              previewReset: `
                *{box-sizing:border-box;}
                html,body{margin:0;height:100%;}
                body{font-family:system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;}
                .wrap{height:100%;padding:16px;display:flex;align-items:center;justify-content:center;}
                .card{width:100%;}
              `,
              styles: [
                {
                  id: "cream-brutalism",
                  label: "Cream Brutalism",
                  category: "Warm neo-brutalist — data & dashboards",
                  bestFor: "Dev tools, analytics, indie SaaS, anything with numbers to show off.",
                  preview: `
                    <style>
                      body{background:#FBEBD2;color:#101828;}
                      .card{background:#fff;border:3px solid #101828;border-radius:16px;box-shadow:5px 5px 0 #101828;padding:15px;}
                      .eyebrow{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:#7a7f8a;margin:0 0 6px;}
                      .title{font-size:21px;font-weight:800;letter-spacing:-.02em;margin:0 0 9px;}
                      .chips{display:flex;gap:5px;margin:0 0 12px;}
                      .chip{border:1.5px solid #d98750;border-radius:999px;padding:2px 9px;font-size:9.5px;font-weight:700;color:#b8501f;}
                      .btn{display:inline-block;background:#F26B21;color:#fff;border:3px solid #101828;border-radius:11px;box-shadow:4px 4px 0 #101828;padding:8px 14px;font-size:11.5px;font-weight:800;margin:0 0 14px;}
                      .stats{display:flex;gap:20px;border-top:3px solid #101828;padding-top:10px;}
                      .num{font-size:19px;font-weight:800;line-height:1.1;}
                      .lab{font-family:ui-monospace,Menlo,monospace;font-size:7.5px;letter-spacing:.13em;text-transform:uppercase;color:#7a7f8a;margin-top:2px;}
                    </style>
                    <div class="wrap"><div class="card">
                      <p class="eyebrow">Design System</p>
                      <h1 class="title">diagram-design</h1>
                      <div class="chips"><span class="chip">HTML</span><span class="chip">MIT</span></div>
                      <div class="btn">View on GitHub</div>
                      <div class="stats">
                        <div><div class="num">14.7k</div><div class="lab">Stars</div></div>
                        <div><div class="num">885</div><div class="lab">Forks</div></div>
                      </div>
                    </div></div>
                  `,
                  elements: [
                    { name: "Canvas", value: "Warm cream paper (#FBEBD2) — never white. White is reserved for cards so they lift off the page." },
                    { name: "Border", value: "3px solid near-black (#101828) on every surface, button and input. Uniform weight, no hairlines." },
                    { name: "Shadow", value: "Hard offset, zero blur — 5px 5px 0 black on cards, 4px 4px 0 on buttons. Never a soft blur." },
                    { name: "Radius", value: "12–16px. Chunky-soft, not sharp — this is what keeps it friendly instead of aggressive." },
                    { name: "Accent", value: "One hot orange (#F26B21) for primary actions; a burnt rust (#B8501F) for chip text and inline emphasis." },
                    { name: "Type", value: "Extra-bold geometric sans (800) for headings, tight tracking. Body in regular sans, dark slate." },
                    { name: "Micro-labels", value: "Uppercase monospace, ~8px, 0.13em letter-spacing, muted grey — for STARS, FORKS, PER DAY." },
                    { name: "Data", value: "Huge bold numerals over tiny mono captions. Tables use a 3px black header rule and hairline row dividers, no vertical lines." },
                    { name: "Motion", value: "On hover, translate 2px toward the shadow and shrink it — the surface presses into the page." },
                  ],
                  template: "Design {subject}. STYLE: warm neo-brutalism — chunky, confident, and built around data.\n\nCANVAS & SURFACES\n- Page background is warm cream paper (#FBEBD2). Never use white for the page.\n- Cards and panels are pure white so they lift off the cream.\n- Every surface, button, chip and input gets a uniform 3px solid near-black border (#101828). No hairlines, no 1px borders anywhere.\n\nSHADOWS & SHAPE\n- Hard offset shadows with zero blur: 5px 5px 0 #101828 on cards, 4px 4px 0 on buttons. Never use a soft/blurred shadow.\n- Border radius 12–16px — chunky and rounded, not sharp. This is what keeps it friendly rather than aggressive.\n\nCOLOR\n- One hot orange (#F26B21) for primary buttons and the logo mark.\n- A burnt rust (#B8501F) for chip text and bold inline emphasis inside body copy.\n- Everything else is near-black (#101828) on cream/white, with muted grey (#7A7F8A) for secondary text.\n\nTYPE\n- Headings in an extra-bold geometric sans (weight 800), tight letter-spacing (-0.02em), large and unapologetic.\n- Body copy regular weight, dark slate, generous line-height (1.6).\n- Micro-labels in UPPERCASE MONOSPACE at ~10px with 0.13em letter-spacing and muted grey — use these for every stat caption and table header.\n\nCOMPONENTS\n- Primary button: orange fill, 3px black border, hard black offset shadow, bold label.\n- Secondary button: white fill, same border and shadow.\n- Tags/chips: pill-shaped, white fill, thin rust border, small bold rust text.\n- Stats: huge bold numeral stacked over a tiny mono caption; group them in a row divided by thin rules.\n- Tables: 3px black rule under the header row, hairline dividers between rows, numbers right-aligned, no vertical lines at all.\n\nMOTION\n- On hover, translate the element 2px toward its shadow and shrink the shadow to match, so it presses into the page. Keep it snappy (120ms).\n\nAVOID\n- Soft blurred shadows, gradients, glassmorphism, thin 1px borders, pure-white page backgrounds, and more than one accent color.",
                  fallback: "[a repo analytics dashboard]",
                  tip: "The two rules doing the most work here: hard shadows with zero blur, and a cream page so white cards can lift. Drop either and it stops reading as brutalist.",
                },
                {
                  id: "quiet-precision",
                  label: "Quiet Precision",
                  category: "Dark minimal — the Linear/Vercel register",
                  bestFor: "Developer tools, B2B SaaS, anything that should feel fast and serious.",
                  preview: `
                    <style>
                      body{background:#08090A;color:#F7F8F8;}
                      .card{background:#0F1011;border:1px solid #1F2023;border-radius:10px;padding:15px;}
                      .eyebrow{font-size:9.5px;letter-spacing:.04em;color:#8A8F98;margin:0 0 7px;}
                      .title{font-size:16px;font-weight:590;letter-spacing:-.01em;margin:0 0 10px;}
                      .chips{display:flex;gap:5px;margin:0 0 13px;}
                      .chip{background:#1A1B1E;border:1px solid #26272B;border-radius:5px;padding:2px 7px;font-size:9.5px;color:#B6BAC1;}
                      .btn{display:inline-block;background:#5E6AD2;color:#fff;border-radius:6px;padding:7px 13px;font-size:11.5px;font-weight:520;margin:0 0 14px;}
                      .stats{display:flex;gap:22px;border-top:1px solid #1F2023;padding-top:11px;}
                      .num{font-size:17px;font-weight:590;letter-spacing:-.02em;line-height:1.1;}
                      .lab{font-size:9.5px;color:#8A8F98;margin-top:3px;}
                    </style>
                    <div class="wrap"><div class="card">
                      <p class="eyebrow">Design System</p>
                      <h1 class="title">diagram-design</h1>
                      <div class="chips"><span class="chip">HTML</span><span class="chip">MIT</span></div>
                      <div class="btn">View on GitHub</div>
                      <div class="stats">
                        <div><div class="num">14.7k</div><div class="lab">Stars</div></div>
                        <div><div class="num">885</div><div class="lab">Forks</div></div>
                      </div>
                    </div></div>
                  `,
                  elements: [
                    { name: "Canvas", value: "Near-black with a blue undertone (#08090A), panels one step lighter (#0F1011)." },
                    { name: "Border", value: "1px hairline at low contrast (#1F2023). Borders separate; they never decorate." },
                    { name: "Shadow", value: "Almost none. Depth comes from background steps, not shadows." },
                    { name: "Radius", value: "6–10px. Small and consistent — restraint reads as precision." },
                    { name: "Accent", value: "A single indigo (#5E6AD2), used only on the primary action. Everything else is greyscale." },
                    { name: "Type", value: "Inter at 590 weight for headings (not 700 — heavy reads cheap here), -0.01em tracking, 14–16px." },
                    { name: "Contrast", value: "Three text tiers only: #F7F8F8, #B6BAC1, #8A8F98. Never invent a fourth." },
                    { name: "Motion", value: "Fast and small — 100ms opacity/background transitions. No scale, no bounce." },
                  ],
                  template: "Design {subject}. STYLE: dark minimal precision — fast, serious, engineered.\n\nCANVAS & SURFACES\n- Page background is near-black with a cool blue undertone (#08090A), not pure black and not grey.\n- Panels and cards sit one step lighter (#0F1011). Depth comes from these background steps, never from shadows.\n- Borders are 1px hairlines at low contrast (#1F2023). A border exists to separate, never to decorate.\n\nSHAPE\n- Border radius 6–10px, applied consistently. Small radii read as precise; large ones read as consumer.\n- Effectively no shadows. If you need separation, change the background one step instead.\n\nCOLOR\n- Strictly greyscale plus ONE accent: indigo (#5E6AD2), used only on the primary action and active states.\n- Exactly three text tiers: primary #F7F8F8, secondary #B6BAC1, tertiary #8A8F98. Never introduce a fourth.\n\nTYPE\n- Inter (or system sans) at weight 590 for headings — not 700; heavy weights read cheap in this register.\n- Headings 14–16px with -0.01em tracking. This style stays small and dense rather than large and loud.\n- Body 13–14px, line-height 1.55, secondary grey.\n\nCOMPONENTS\n- Primary button: indigo fill, 6px radius, medium weight, no border, no shadow.\n- Secondary button: transparent fill with a hairline border.\n- Chips: subtle raised grey fill (#1A1B1E) with a hairline border, 5px radius, small grey text.\n- Stats: medium-weight numerals with tight tracking over small grey captions.\n- Dense layouts with tight, deliberate spacing — 8px base grid.\n\nMOTION\n- Fast and small: 100ms transitions on opacity and background only. No scale, no bounce, no easing theatrics.\n\nAVOID\n- Pure black, heavy 700-weight type, glows, gradients, drop shadows, large radii, and any second accent color.",
                  fallback: "[a deployment dashboard]",
                  tip: "The discipline is the style: three text tiers, one accent, tiny radii. Every extra color you add moves it away from this look.",
                },
                {
                  id: "swiss-editorial",
                  label: "Swiss Editorial",
                  category: "Grid-led — typographic and stark",
                  bestFor: "Portfolios, agencies, publications, and content-first marketing sites.",
                  preview: `
                    <style>
                      body{background:#FFFFFF;color:#0A0A0A;}
                      .card{border-top:2px solid #0A0A0A;padding:13px 0 0;}
                      .eyebrow{font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#0A0A0A;margin:0 0 10px;}
                      .title{font-size:27px;font-weight:700;letter-spacing:-.035em;line-height:1;margin:0 0 10px;}
                      .rule{height:1px;background:#D4D4D4;margin:0 0 10px;}
                      .meta{display:flex;gap:6px;font-size:9.5px;letter-spacing:.05em;text-transform:uppercase;color:#737373;margin:0 0 13px;}
                      .meta b{color:#E5261F;font-weight:700;}
                      .stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;border-top:1px solid #D4D4D4;padding-top:10px;}
                      .num{font-size:20px;font-weight:700;letter-spacing:-.03em;line-height:1;}
                      .lab{font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:#737373;margin-top:4px;}
                    </style>
                    <div class="wrap"><div class="card">
                      <p class="eyebrow">Design System / 01</p>
                      <h1 class="title">diagram—design</h1>
                      <div class="rule"></div>
                      <div class="meta"><span>HTML</span><span>—</span><span>MIT</span><span>—</span><b>Featured</b></div>
                      <div class="stats">
                        <div><div class="num">14.7k</div><div class="lab">Stars</div></div>
                        <div><div class="num">885</div><div class="lab">Forks</div></div>
                      </div>
                    </div></div>
                  `,
                  elements: [
                    { name: "Canvas", value: "Pure white. The page is paper and the grid is the design." },
                    { name: "Structure", value: "A visible 12-column grid. Rules divide content: 2px above sections, 1px between rows." },
                    { name: "Radius", value: "Zero. Every corner is square — no exceptions." },
                    { name: "Accent", value: "One signal red (#E5261F), used sparingly for a single emphasized word or marker." },
                    { name: "Type", value: "Helvetica/Inter bold at large sizes with very tight tracking (-0.035em). Type is the hero." },
                    { name: "Labels", value: "Uppercase, 0.16em letter-spacing, small and bold — set like a printed caption." },
                    { name: "Space", value: "Asymmetric and generous. Leave a column empty rather than filling it." },
                    { name: "Motion", value: "Almost none. Text reveals on scroll, nothing else moves." },
                  ],
                  template: "Design {subject}. STYLE: Swiss editorial — grid-led, typographic, stark.\n\nCANVAS & STRUCTURE\n- Pure white background. The page is paper; the grid is the design.\n- Build on a visible 12-column grid and let content align to it obviously.\n- Use rules to divide, not boxes: a 2px black rule above each major section, 1px light-grey rules between rows. Avoid cards and containers entirely.\n\nSHAPE\n- Border radius is ZERO everywhere. Every corner square, no exceptions.\n- No shadows and no fills — separation comes from rules and whitespace only.\n\nCOLOR\n- Black (#0A0A0A) on white, with mid-grey (#737373) for secondary text.\n- ONE signal red (#E5261F), used sparingly — a single emphasized word, a marker, one number. It should appear at most twice per screen.\n\nTYPE\n- Helvetica or Inter, bold (700), at large display sizes with very tight tracking (-0.035em) and line-height 1.0. Type is the hero element, not an afterthought.\n- Labels and captions in UPPERCASE at 0.16em letter-spacing, small and bold, set like printed captions.\n- Body copy at a comfortable reading measure — never full-width.\n\nLAYOUT\n- Asymmetric composition with generous, deliberate whitespace. Leave a column empty rather than filling it.\n- Numbers and stats set large and bold with tight tracking, over uppercase captions.\n- Align everything to the grid; nothing floats.\n\nMOTION\n- Almost none. A simple fade or slide as text enters on scroll. Nothing else moves.\n\nAVOID\n- Rounded corners, shadows, gradients, cards, icons-as-decoration, centered body text, and any second accent color.",
                  fallback: "[a design studio portfolio]",
                  tip: "If it looks too empty, you're close. This style fails when you fill the space — resist adding a card around things.",
                },
                {
                  id: "soft-depth",
                  label: "Soft Depth",
                  category: "Light & tactile — consumer product",
                  bestFor: "Mobile apps, onboarding, wellness, fintech, and anything friendly.",
                  preview: `
                    <style>
                      body{background:#F4F5F7;color:#1A1D26;}
                      .card{background:#fff;border-radius:20px;box-shadow:0 1px 2px rgba(16,24,40,.05),0 12px 28px -8px rgba(16,24,40,.14);padding:16px;}
                      .eyebrow{font-size:10px;font-weight:600;color:#8B90A0;margin:0 0 7px;}
                      .title{font-size:18px;font-weight:650;letter-spacing:-.015em;margin:0 0 10px;}
                      .chips{display:flex;gap:6px;margin:0 0 13px;}
                      .chip{background:#EEF1FF;border-radius:999px;padding:4px 10px;font-size:10px;font-weight:600;color:#4F5BD5;}
                      .btn{display:inline-block;background:#4F5BD5;color:#fff;border-radius:12px;padding:9px 16px;font-size:11.5px;font-weight:600;box-shadow:0 6px 14px -4px rgba(79,91,213,.5);margin:0 0 14px;}
                      .stats{display:flex;gap:10px;}
                      .stat{flex:1;background:#F7F8FA;border-radius:13px;padding:10px;}
                      .num{font-size:17px;font-weight:650;line-height:1.1;}
                      .lab{font-size:9.5px;color:#8B90A0;margin-top:2px;}
                    </style>
                    <div class="wrap"><div class="card">
                      <p class="eyebrow">Design System</p>
                      <h1 class="title">diagram-design</h1>
                      <div class="chips"><span class="chip">HTML</span><span class="chip">MIT</span></div>
                      <div class="btn">View on GitHub</div>
                      <div class="stats">
                        <div class="stat"><div class="num">14.7k</div><div class="lab">Stars</div></div>
                        <div class="stat"><div class="num">885</div><div class="lab">Forks</div></div>
                      </div>
                    </div></div>
                  `,
                  elements: [
                    { name: "Canvas", value: "Cool light grey (#F4F5F7) so white cards read as raised, not flush." },
                    { name: "Shadow", value: "Two layers — a 1px contact shadow plus a wide soft lift. Long, low-opacity, generous blur." },
                    { name: "Radius", value: "Large and nested: 20px cards, 13px inner tiles, 12px buttons, 999px pills." },
                    { name: "Accent", value: "Friendly indigo (#4F5BD5) with a 10% tint (#EEF1FF) for chips and selected states." },
                    { name: "Type", value: "Weight 650 for headings (softer than 700), -0.015em tracking, comfortable sizes." },
                    { name: "Nesting", value: "Tinted sub-tiles inside white cards create hierarchy without adding borders." },
                    { name: "Glow", value: "Primary buttons carry a colored shadow in the accent hue at ~50% opacity." },
                    { name: "Motion", value: "Spring easing, 200–260ms. Lift on hover, gentle scale on press." },
                  ],
                  template: "Design {subject}. STYLE: soft depth — light, tactile, friendly consumer product.\n\nCANVAS & SURFACES\n- Page background is a cool light grey (#F4F5F7), never white — white is for cards, so they read as raised.\n- Cards are white with NO border. Separation comes entirely from shadow.\n- Inside cards, use tinted sub-tiles (#F7F8FA) to group content instead of adding dividers or borders.\n\nSHADOWS & SHAPE\n- Two-layer shadows: a tight contact shadow (0 1px 2px rgba(16,24,40,.05)) plus a wide soft lift (0 12px 28px -8px rgba(16,24,40,.14)). Long, low-opacity, generous blur.\n- Large nested radii: 20px on cards, 13px on inner tiles, 12px on buttons, 999px on pills. Inner radii are always smaller than their container's.\n\nCOLOR\n- A friendly indigo accent (#4F5BD5) with a 10% tint (#EEF1FF) for chips, badges and selected states.\n- Text in soft near-black (#1A1D26) with a warm grey secondary (#8B90A0).\n\nTYPE\n- Headings at weight 650 — softer than 700, which reads harsh in this style — with -0.015em tracking.\n- Comfortable sizes and line-height 1.5. Nothing dense or cramped.\n\nCOMPONENTS\n- Primary button: indigo fill, 12px radius, and a COLORED shadow in the accent hue at ~50% opacity (0 6px 14px -4px) so it glows softly.\n- Chips: pill-shaped, accent-tinted background, accent-colored bold text, no border.\n- Stats: equal-width tinted tiles in a row, bold numeral over small grey caption.\n\nMOTION\n- Spring easing over 200–260ms. Cards lift on hover (translateY -2px, deeper shadow); buttons scale down slightly (0.97) on press.\n\nAVOID\n- Hard shadows, visible borders on cards, sharp corners, pure black text, pure white page backgrounds, and dense/cramped spacing.",
                  fallback: "[a habit tracking mobile app]",
                  tip: "The colored button shadow is the trick most people miss — a neutral grey shadow under a colored button instantly looks generic.",
                },
                {
                  id: "glass-console",
                  label: "Glass Console",
                  category: "Dark translucent — AI & realtime",
                  bestFor: "AI products, monitoring dashboards, and anything with live data.",
                  preview: `
                    <style>
                      body{background:radial-gradient(120% 100% at 15% 0%,#1B2A4A 0%,#0A0F1C 55%,#070A12 100%);color:#EAF0FF;}
                      .card{background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.11);border-radius:15px;padding:15px;box-shadow:inset 0 1px 0 rgba(255,255,255,.13);}
                      .eyebrow{font-family:ui-monospace,Menlo,monospace;font-size:8.5px;letter-spacing:.13em;text-transform:uppercase;color:#7C8BAE;margin:0 0 7px;}
                      .title{font-size:17px;font-weight:600;letter-spacing:-.01em;margin:0 0 10px;}
                      .chips{display:flex;gap:5px;margin:0 0 13px;}
                      .chip{background:rgba(90,200,245,.11);border:1px solid rgba(90,200,245,.28);border-radius:6px;padding:2px 8px;font-size:9.5px;font-weight:600;color:#7FD9F5;}
                      .btn{display:inline-block;background:linear-gradient(180deg,#3BA9E0,#2C7FC4);color:#fff;border-radius:9px;padding:8px 14px;font-size:11.5px;font-weight:600;box-shadow:0 0 18px rgba(59,169,224,.42);margin:0 0 14px;}
                      .stats{display:flex;gap:20px;border-top:1px solid rgba(255,255,255,.1);padding-top:11px;}
                      .num{font-size:18px;font-weight:600;line-height:1.1;}
                      .lab{font-family:ui-monospace,Menlo,monospace;font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:#7C8BAE;margin-top:3px;}
                    </style>
                    <div class="wrap"><div class="card">
                      <p class="eyebrow">Design System</p>
                      <h1 class="title">diagram-design</h1>
                      <div class="chips"><span class="chip">HTML</span><span class="chip">MIT</span></div>
                      <div class="btn">View on GitHub</div>
                      <div class="stats">
                        <div><div class="num">14.7k</div><div class="lab">Stars</div></div>
                        <div><div class="num">885</div><div class="lab">Forks</div></div>
                      </div>
                    </div></div>
                  `,
                  elements: [
                    { name: "Canvas", value: "A deep radial gradient — lit navy in one corner falling to near-black. Never a flat dark fill." },
                    { name: "Surfaces", value: "Translucent white at 5–6% with backdrop-blur, over the gradient so the light shows through." },
                    { name: "Border", value: "1px rgba(255,255,255,.11), plus an inset top highlight to fake a lit glass edge." },
                    { name: "Accent", value: "Electric cyan (#3BA9E0 → #7FD9F5), always emitting light rather than sitting flat." },
                    { name: "Glow", value: "Primary actions carry an outer glow (0 0 18px) in the accent hue." },
                    { name: "Type", value: "Weight 600 sans for headings; monospace for all technical labels and readouts." },
                    { name: "Radius", value: "9–15px, moderate — enough to feel like a panel, not a bubble." },
                    { name: "Motion", value: "Slow ambient drift on the background; pulses and shimmers on live values." },
                  ],
                  template: "Design {subject}. STYLE: dark glass console — translucent, luminous, realtime.\n\nCANVAS\n- Background is a deep RADIAL GRADIENT, not a flat fill: a lit navy (#1B2A4A) in the top-left falling through #0A0F1C to near-black (#070A12). The light source must be visible.\n\nSURFACES\n- Panels are translucent white at 5–6% opacity with backdrop-blur(20px), sitting over the gradient so the light behind shows through.\n- Borders are 1px rgba(255,255,255,0.11), plus an INSET top highlight (inset 0 1px 0 rgba(255,255,255,0.13)) to fake a lit glass edge. This inset is what sells the material.\n- Border radius 9–15px — enough to feel like a panel, not a bubble.\n\nCOLOR\n- Electric cyan accent (#3BA9E0 into #7FD9F5). Accent elements should emit light, never sit flat.\n- Text in cool off-white (#EAF0FF) with a desaturated blue-grey secondary (#7C8BAE).\n\nTYPE\n- Headings in sans at weight 600 with -0.01em tracking.\n- ALL technical labels, units, timestamps and readouts in monospace, uppercase, ~0.12em letter-spacing, in the blue-grey secondary.\n\nCOMPONENTS\n- Primary button: subtle vertical gradient in the accent, plus an outer glow (0 0 18px rgba(59,169,224,0.42)).\n- Chips/badges: accent at ~11% fill with a ~28% accent border and bright accent text.\n- Stats: medium-weight numerals over monospace uppercase captions, divided by translucent hairlines.\n- Charts drawn in the accent with a soft gradient fade to transparent beneath the line.\n\nMOTION\n- Slow ambient drift on the background gradient (15s+, barely perceptible).\n- Live values pulse or shimmer briefly when they update. Transitions 200ms ease-out.\n\nAVOID\n- Flat dark backgrounds, opaque panels, pure black, hard shadows, warm colors, and heavy 700+ type weights.",
                  fallback: "[a realtime model monitoring dashboard]",
                  tip: "Glass only works over a gradient — on a flat dark background the translucency has nothing to reveal and the whole style collapses.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Hover interactions \u2014 the 24, live on this page",
        tips: [
          {
            title: "The idea",
            items: [
              { text: "Janus Tiu\u2019s Hover Interaction Collection is 24 hover demos, and the framing is the useful part: every one is filed under Feedback, Discovery, or Delight \u2014 eight each. Before building a hover effect you have to say which of the three it is, and if it isn\u2019t any of them, it doesn\u2019t need to exist.", plain: true },
              { text: "Feedback confirms something is interactive. Discovery brings information closer without a click. Delight adds nothing functional at all \u2014 and is honest about it. Most bad hover states are Delight wearing a Discovery costume: motion hiding something the user actually needed.", plain: true },
              { text: "All 24 are rebuilt below so you can hover them here. They are re-implemented in this site\u2019s own type, colour and easing rather than copied from the collection, so treat them as the effects rather than the originals \u2014 and go and play with the real ones:", plain: true },
              {
                link: {
                  href: "https://components.janustiu.com/",
                  label: "The Hover Interaction Collection \u2014 Janus Tiu",
                  compact: true,
                },
              },
            ],
          },
          {
            title: "All 24 \u2014 hover them",
            items: [
              { text: "Filter by principle, then hover or tab through. Every card carries a prompt to rebuild that interaction in your own system.", plain: true },
              {
                hoverLab: {
                  demos: [
                {
                  id: "rotation",
                  principle: "Feedback",
                  title: "Rotating button",
                  note: "The face rolls over to a second one, so the control announces itself before you commit.",
                  prompt:
                    "Build a button that rotates in 3D to a second face. Give the button perspective and an inner wrapper with transform-style: preserve-3d. Two faces, each translated forward on Z by half the button height, the second pre-rotated 90deg on X. On hover rotate the wrapper -90deg over about 600ms with a soft overshoot so the next face rolls into view. backface-visibility: hidden on both. Expose one accessible label on the button and hide both face texts from assistive technology. The hit area must not change size.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "underline",
                  principle: "Feedback",
                  title: "Underline navigation",
                  note: "A rule draws itself under the item you are exploring, left to right. The cheapest honest hover state there is.",
                  prompt:
                    "Build navigation links where an underline draws itself on hover. Absolutely position a 2px rule across the bottom of each link, scaleX(0) with transform-origin left, and scale it to 1 over about 360ms on hover. Only transform animates, so no reflow. Keep the links real buttons or anchors with visible focus.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "magnet",
                  principle: "Feedback",
                  title: "Magnetic button",
                  note: "The control leans a few pixels toward your cursor and springs back. It says \u201cI am reachable\u201d before you arrive.",
                  prompt:
                    "Build a magnetic button. On pointermove within a padded stage around it, translate the button toward the cursor along the vector from its centre, scaled by proximity and capped at about 10px so the hit area stays honest. Ease back to rest on pointerleave with a soft spring of roughly 450ms. Skip the maths entirely for touch pointers.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "roll",
                  principle: "Feedback",
                  title: "Rolling text button",
                  note: "Each letter rolls to its twin, staggered across the word, so a plain label feels considered.",
                  prompt:
                    "Build a rolling-letter text button. Split the label into per-character slots, each clipping a vertical pair of identical letters. On hover translate each pair up by exactly one line height, staggered about 28ms per character so the word rolls left to right. Give the second copy an accent colour. Expose one accessible label on the button and hide the duplicated characters from assistive technology.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "fill",
                  principle: "Feedback",
                  title: "Expanding fill button",
                  note: "Colour blooms from the exact point where the pointer crossed the edge, so the button answers where you actually touched it.",
                  prompt:
                    "Build a button whose fill expands from the pointer\u2019s entry point. On pointerenter, record the cursor position relative to the button and place a circular element there; scale it from 0 to fully cover the button over about 500ms. Flip the label colour just behind the leading edge. The circle is clipped by the button and sits behind the label.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "arrow",
                  principle: "Feedback",
                  title: "Arrow relay",
                  note: "One arrow slips out as the next arrives, hinting at forward motion without moving the button.",
                  prompt:
                    "Build an arrow relay on a button. Put two identical arrow icons in a small clipped slot, the second parked off to the left. On hover translate the first out to the right and the second into place over about 400ms, so one hands off to the other. The slot is a fixed size so the button never changes width.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "spotlight",
                  principle: "Feedback",
                  title: "Spotlight border",
                  note: "A quiet pool of light follows the pointer around the rim. Feedback without a single pixel of movement.",
                  prompt:
                    "Build a button with a spotlight border. Wrap the label in a container with about 1.5px of padding acting as the rim, and give it a radial-gradient background positioned at pointer coordinates published as CSS custom properties on pointermove. The inner label sits on a solid background so only the rim glows. Fade the glow in and out on enter and leave; show it centred on focus.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "wave",
                  principle: "Feedback",
                  title: "Waving hand button",
                  note: "A little hand rises to greet the cursor, then waves. Two ideas at once \u2014 it confirms the target and has some fun.",
                  prompt:
                    "Build a button where a hand icon appears and waves on hover. The icon starts at zero width and zero opacity so it does not shift the label until wanted; on hover it expands to its width, fades in, and runs a short rotate-back-and-forth keyframe twice. Use an inline SVG hand with currentColor, marked aria-hidden.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "preview",
                  principle: "Discovery",
                  title: "List image preview",
                  note: "Hover a row and a small card comes out to introduce it. The list stays a list; the picture is a bonus, not the content.",
                  prompt:
                    "Build a list where hovering a row reveals a small preview card. Each row is a button; the card is absolutely positioned at the right edge, starting faded out, slightly scaled down and rotated a few degrees, then settling to full opacity and neutral transform on hover. pointer-events: none on the card. The row height never changes.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "fan",
                  principle: "Discovery",
                  title: "Image stack",
                  note: "A neat stack fans open to admit there is more than one thing in it.",
                  prompt:
                    "Build a stack of three cards that fans open on hover. Stack them absolutely on top of each other, each carrying an index custom property of -1, 0 and 1. On hover rotate each by index times about 13deg and translate by index times about 26px so they spread into a fan. Use a spring-ish ease of roughly 450ms. The container is a fixed size.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "blinds",
                  principle: "Discovery",
                  title: "Blinds reveal",
                  note: "Six strips lift in sequence to uncover the panel beneath. The stagger is the whole trick \u2014 it reads as one gesture rather than six.",
                  prompt:
                    "Build a blinds reveal. Cover a colourful panel with six equal vertical strips; on hover each strip translates fully upward, staggered by about 55ms using an index custom property, so they lift as a wave rather than together. Reverse on leave. The container is a fixed size and clips the strips.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "accordion",
                  principle: "Discovery",
                  title: "Image accordion",
                  note: "The panel you point at takes a little more room and names itself. Resizing inside a fixed frame, so the page never moves.",
                  prompt:
                    "Build a horizontal image accordion. Four flex panels share the width; the hovered or focused one grows to roughly 2.4 times its flex basis over about 420ms while the others give up space. Its title fades and slides up from the bottom edge just behind the growth. The outer container is a fixed size so nothing outside it reflows.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "window",
                  principle: "Discovery",
                  title: "Cursor reveal",
                  note: "A little window travels with your cursor, uncovering a second layer underneath. Play, but also a genuinely good compare tool.",
                  prompt:
                    "Build a card where a circular window follows the cursor to reveal a hidden layer. Stack a base layer and a reveal layer; clip the reveal layer with clip-path: circle() positioned at pointer coordinates published as CSS custom properties on pointermove. Fade the reveal in on enter, out on leave, and show it centred on focus.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "peel",
                  principle: "Discovery",
                  title: "Peel reveal",
                  note: "A folded corner opens on a note tucked beneath the surface. Skeuomorphic in the good way \u2014 it explains itself.",
                  prompt:
                    "Build a card with a peeling corner. A sheet covers a note; on hover animate the sheet\u2019s clip-path so a triangular corner folds away, and grow a matching triangle built from CSS borders to read as the lifted flap, with a drop shadow under it. About 450ms, reversing on leave. The card is a fixed size.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "caption",
                  principle: "Discovery",
                  title: "Caption reveal",
                  note: "The panel lifts just enough to make room for its own detail line. The information was always there \u2014 hover only shortens the trip.",
                  prompt:
                    "Build a card that lifts to reveal its caption. The image fills the card; on hover it translates up by roughly its caption height while the caption fades in underneath. The card\u2019s own box never changes size. Because this is discovery rather than essential content, make sure the same detail is reachable without hovering.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "layers",
                  principle: "Discovery",
                  title: "Layer explorer",
                  note: "The composition separates so you can see how it is built. Worth it on anything that needs explaining rather than admiring.",
                  prompt:
                    "Build a composition that separates into layers on hover. Three absolutely positioned layers sit flush; on hover each translates vertically by its index offset and scales down slightly, staggered about 45ms apart, so the stack becomes an exploded view. Reverse on leave. Fixed-size container.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "jelly",
                  principle: "Delight",
                  title: "Jelly text",
                  note: "A soft wobble on hover. Adds nothing functional \u2014 and is honest about it.",
                  prompt:
                    "Build a jelly wobble on a text button. On hover run a single keyframe animation that squashes and stretches scaleX/scaleY in decaying steps \u2014 roughly 1.18/0.82, then 0.88/1.12, then 1.08/0.94, settling at 1/1 over about 700ms. Transform only, so nothing around it moves.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "holo",
                  principle: "Delight",
                  title: "Holographic card",
                  note: "A glossy finish that catches the light as you move. The content underneath stays exactly as legible.",
                  prompt:
                    "Build a holographic card. Overlay a conic-gradient of saturated hues anchored at pointer coordinates published as CSS custom properties, blurred slightly and composited with mix-blend-mode: screen over a dark card. Fade the sheen in on hover and out on leave. The label above it must not change contrast.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "parallax",
                  principle: "Delight",
                  title: "Parallax card",
                  note: "Background, shape and label drift at different rates, like a tiny paper stage set.",
                  prompt:
                    "Build a parallax card driven by the pointer. Normalise the cursor position to roughly -1..1 across the card, then translate three layers by increasing multipliers \u2014 about 5px, 12px and 20px \u2014 so nearer layers move further. Reset on leave with a short ease. Ignore touch pointers.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "orbit",
                  principle: "Delight",
                  title: "Orbiting accents",
                  note: "A few small accents swing out around a word, then settle back where they came from.",
                  prompt:
                    "Build orbiting accents around a word. Three small dots sit at the centre, each with an index custom property, pre-rotated 120deg apart and scaled down at rest. On hover rotate each by a further ~200deg and translate outward about 46px while fading in, staggered 60ms apart. Mark the ring aria-hidden and give it pointer-events: none.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "marquee",
                  principle: "Delight",
                  title: "Hover marquee",
                  note: "A typographic strip strolls while you are there and waits when you leave. Motion you asked for, rather than motion you endure.",
                  prompt:
                    "Build a marquee that only runs on hover. Duplicate the strip so it tiles seamlessly, animate translateX to -50% on an infinite linear loop, and set animation-play-state: paused by default, running on hover and focus. Under prefers-reduced-motion: reduce, do not run it at all.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "shadow",
                  principle: "Delight",
                  title: "Dynamic text shadow",
                  note: "The pointer becomes a light source and the shadow falls away from it. Cheap, and surprisingly physical.",
                  prompt:
                    "Build text whose shadow follows a light source. On pointermove, compute the offset from the pointer to the element centre and set a two-layer text-shadow in the opposite direction \u2014 one accent layer at about 16px of travel, a second muted layer at roughly twice that. Short ease-out so it tracks without lag. Clear on leave; ignore touch.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "chips",
                  principle: "Delight",
                  title: "Squishy labels",
                  note: "The labels lift and compress while the lettering stays crisp \u2014 the inner text counter-scales against the squash.",
                  prompt:
                    "Build squishy pill labels. On hover translate the pill up about 5px and scale it 1.12 by 0.9 with a springy ease. Counter-scale the inner text span by the reciprocal \u2014 about 0.893 by 1.111 \u2014 so the lettering stays undistorted while the pill squashes. Keep the text a separate element from the pill for this reason.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                {
                  id: "dots",
                  principle: "Delight",
                  title: "Repelling dots",
                  note: "The field politely gives your cursor room, then falls back in. A good test of whether your easing feels alive or mechanical.",
                  prompt:
                    "Build a field of dots that repels the pointer. For each dot in the grid, compute the vector from the cursor to the dot on pointermove; within about 70px translate it away by up to 14px scaled by proximity. Release everything on pointerleave with a soft ease. Ignore touch pointers.\n\nRequirements: adapt it to my existing visual system. Animate with transforms and opacity only so nothing reflows, and keep the hit area a fixed size. Mirror the hover state on :focus-visible so keyboard users get the same thing, and give touch a tap-friendly equivalent. Never trigger the real action on hover, and never put information only reachable by hovering. Under prefers-reduced-motion: reduce, drop the travel but keep the state change. Icons as inline SVG using currentColor. Clean up pointer listeners when the element goes away. Return complete, working code.",
                },
                  ],
                },
              },
            ],
          },
          {
            title: "The rules that separate good from annoying",
            items: [
              { text: "Every prompt in the collection carries the same non-negotiables, and every demo above is built to them. Worth stealing wholesale, because they are exactly what AI-generated hover effects get wrong.", plain: true },
              { text: "Keep the hit area fixed. A control that grows on hover moves itself out from under the cursor \u2014 animate transforms, never layout.", copy: true },
              { text: "Mirror every hover state on :focus-visible. A keyboard user should get the same reveal, not a dead element.", copy: true },
              { text: "Never put essential information behind hover alone. Touch has no hover, and neither does a screen reader.", copy: true },
              { text: "Never fire the real action on hover \u2014 preview only. Hover is not consent.", copy: true },
              { text: "Honour prefers-reduced-motion by removing the travel, not the state change. The information still has to arrive.", copy: true },
              { text: "Inline SVG with currentColor for any icon \u2014 never emoji or an icon font, which render differently on every device.", copy: true },
              { text: "Clean up pointer listeners and animation frames when the element goes away.", copy: true },
            ],
          },
          {
            title: "Build your own \u2014 copy this prompt",
            items: [
              {
                prompt: "I want to add a hover interaction to [component] in my project.\\n\\nFirst, make me classify it before you write anything:\\n- Is this FEEDBACK (confirming the thing is interactive), DISCOVERY (bringing information closer without a click), or DELIGHT (no function, purely a smile)?\\n- If it is Discovery, tell me how the same information is reachable without hovering \u2014 on touch, by keyboard, and by a screen reader. If I can\u2019t answer that, say so and we redesign instead.\\n- If it is Delight, confirm out loud that it adds no function, so we are choosing it deliberately.\\n\\nThen build it against these rules, and call out any you had to bend:\\n- Fixed hit area; animate transforms and opacity only, never layout.\\n- The hover state is mirrored on :focus-visible, and touch gets a tap equivalent.\\n- The real action never fires on hover.\\n- Under prefers-reduced-motion: reduce, the travel goes but the state change stays.\\n- Icons are inline SVG using currentColor.\\n- Pointer listeners and animation frames are cleaned up when the element unmounts.\\n\\nMatch my existing visual system rather than inventing a new one. Give me the complete working code plus where it slots in.",
              },
            ],
          },
        ],
      },
      {
        title: "Hover tilt — 3D cards that follow the cursor",
        items: [
          {
            text: "The card leans toward your cursor and a highlight slides across it. Cheap to add, and it makes a flat grid feel physical — worth it on product cards, pricing tiles and hero art. Not worth it on anything you actually have to read.",
            plain: true,
          },
          {
            tiltDemo: {
              eyebrow: "Hover tilt",
              title: "Tilt me",
              subtitle: "Move your cursor across the card — or drag a finger sideways on it.",
              note: "This preview is a ~40-line stand-in so you can feel the effect; it is not the library. The real hover-tilt adds spring physics, dynamic shadows and glare masking on top of this.",
            },
          },
          { heading: "Install" },
          { code: { label: "npm", text: "npm install hover-tilt" } },
          { heading: "Use it anywhere — Web Component" },
          {
            text: "The web-component build works in vanilla HTML, Vue, React, Angular, Astro and jQuery. Import it once, then use the tag.",
            plain: true,
          },
          {
            code: {
              label: "HTML",
              text:
                '<script type="module" src="node_modules/hover-tilt/dist/hover-tilt.js"></script>\n\n' +
                '<hover-tilt tilt-factor="1.5" scale-factor="1.1">\n' +
                '  <div class="card">Your content here</div>\n' +
                "</hover-tilt>",
            },
          },
          { heading: "Use it in Svelte 5" },
          {
            code: {
              label: "Svelte",
              text:
                "<script>\n" +
                "  import { HoverTilt } from 'hover-tilt';\n" +
                "</script>\n\n" +
                "<HoverTilt tiltFactor={1.5} scaleFactor={1.1}>\n" +
                '  <div class="card">Your content here</div>\n' +
                "</HoverTilt>",
            },
          },
          { heading: "Props worth knowing" },
          {
            text: "Attribute names below are the web-component (kebab-case) form. In Svelte they're camelCase — tilt-factor becomes tiltFactor, and so on.",
            plain: true,
          },
          {
            code: {
              label: "Interaction",
              text:
                "tilt-factor          1        horizontal tilt intensity\n" +
                "tilt-factor-y        = tilt   vertical tilt — set apart for asymmetry\n" +
                "scale-factor         1        scale on hover (>1 grows, <1 shrinks)\n" +
                "enter-delay          0        ms before the effect kicks in\n" +
                "exit-delay           200      ms before it settles back\n" +
                "spring-options       {stiffness: 0.2, damping: 0.8}\n" +
                "tilt-spring-options  = spring physics for the tilt alone",
            },
          },
          {
            code: {
              label: "Glare & shadow",
              text:
                "shadow               false    dynamic shadow that moves with the tilt\n" +
                "shadow-blur          12       shadow blur radius, px\n" +
                "glare-intensity      1        glare strength multiplier\n" +
                "glare-hue            270      glare colour, 0–360\n" +
                "blend-mode           overlay  CSS blend mode for the glare\n" +
                "glare-mask           —        mask image to confine the glare\n" +
                "glare-mask-mode      —        match-source | luminance | alpha | none",
            },
          },
          {
            text: "Start with tilt-factor and scale-factor alone. Glare and shadow are what tip it from tactile into gaudy, so add them last and keep them low.",
            plain: true,
          },
          {
            link: {
              href: "https://github.com/simeydotme/hover-tilt",
              label: "hover-tilt on GitHub — Simon Goellner, MPL-2.0",
              compact: true,
            },
          },
          {
            link: {
              href: "https://hover-tilt.simey.me/options/props",
              label: "Full props reference and live examples",
              compact: true,
            },
          },
        ],
      },
    ],
    footer:
      "Foundation, rules, examples, words — run the loop and the AI ships UI that looks good. No magic prompt required.",
  },

  {
    "dimension": "Branding",
    "title": "How to Use Claude Fable 5 for Brands",
    "subtitle": "Give it a rough idea and it adds the context, writes the copy, generates the images, animates the sections, and keeps everything on-brand — a finished, interactive brand asset in one pass.",
    "date": "2026-07-14",
    "sections": [
      {
        "title": "Why this model changes what you can build",
        "items": [
          {
            "text": "Claude Fable 5 is built for creative, brand-facing work, not just code. That is the shift. Earlier tools could write logic, but you still had to bring the copy, the images, the motion and the art direction yourself. Fable 5 handles all of it in one pass.",
            "plain": true
          },
          {
            "text": "Give it a rough idea and it adds the context, writes the copy, generates the images (using MCPs), animates the sections, and keeps everything on-brand from start to finish. So instead of stitching together a writer, a designer, a developer and a motion artist, you describe what you want and get a finished, interactive brand asset back.",
            "plain": true
          },
          {
            "text": "Below are five use cases, each with what was built and the prompt to build it yourself.",
            "plain": true
          }
        ]
      },
      {
        "title": "1 · Build interactive brand experiences",
        "items": [
          {
            "text": "Create a brand world your clients can interact with, not just look at. By combining gamification with world-building, you turn a flat message into something people can play with, move through and remember.",
            "plain": true
          },
          {
            "gallery": {
              "images": [
                {
                  "src": "assets/examples/branding-puzzle.jpg",
                  "label": "Sliding puzzle"
                }
              ],
              "caption": "A live sliding puzzle — drag in any brand photo and the game rebuilds around it."
            }
          },
          {
            "text": "What was built: a live sliding puzzle where dragging in any brand photo instantly rebuilds the game around it, on-brand colours and logo included. The interaction itself becomes the demo moment.",
            "plain": true
          },
          {
            "heading": "Use Claude Cowork — copy this prompt"
          },
          {
            "prompt": "Build me a sliding puzzle game as a single self-contained HTML file (no plugins, no external libraries, everything inline) that I can double-click to open in any browser.\n\nCore gameplay:\n- A 3x3 sliding tile puzzle (8 tiles plus one empty space)\n- Tiles slide by tapping/clicking, and arrow keys should also work\n- Always generate a solvable shuffle. Verify solvability so the puzzle is never impossible.\n- When solved: the missing 9th tile fades in to complete the image, confetti drops, and a CTA overlay appears\n\nBranding:\n- Let me drag in any brand photo and instantly rebuild the game around it\n- Use my brand colours and logo throughout, so the interaction itself becomes the demo moment",
            "plain": true
          }
        ]
      },
      {
        "title": "2 · Create a branded website",
        "items": [
          {
            "text": "Turn a rough branding idea into a fully functional website. Fable 5 does not just code the structure — it adds context, writes the copy, generates the images, and animates every section of the site.",
            "plain": true
          },
          {
            "gallery": {
              "images": [
                {
                  "src": "assets/examples/branding-website.jpg",
                  "label": "Brand site hero"
                }
              ],
              "caption": "The finished site's hero — real copy and visuals, animated, from a single brief."
            }
          },
          {
            "text": "What was built: a complete, animated site from a single brief, with real copy and visuals in place.",
            "plain": true
          },
          {
            "heading": "Use Claude Design — build the Design Guidelines first, then this prompt"
          },
          {
            "prompt": "Build me a complete, fully functional brand website based on my input. I want a finished, animated site with real copy and real visuals in place, not a wireframe or placeholder blocks. Deliver it as a self-contained file I can open in the browser and hand to a client.",
            "plain": true
          }
        ]
      },
      {
        "title": "3 · Design a product display loop",
        "items": [
          {
            "text": "Create a product showreel for an in-store screen or display. Fable designs the full showcase, animates each product moment, and turns your product information into a seamless loop made for screens.",
            "plain": true
          },
          {
            "gallery": {
              "images": [
                {
                  "src": "assets/examples/branding-display.jpg",
                  "label": "Menu display"
                }
              ],
              "caption": "The looping menu screen — each product beat animates into one continuous sequence."
            }
          },
          {
            "text": "What was built: a looping product display that runs on repeat for retail screens and stands, animating each product beat into one continuous, hands-off sequence.",
            "plain": true
          },
          {
            "heading": "Use Claude Design once the Design Guidelines are created"
          },
          {
            "prompt": "Build me a product display loop as a single self-contained HTML file (everything inline, no plugins) designed to run on an in-store screen or display. It should play on repeat automatically with no clicks needed, like a digital showreel. Deliver it as one file I can open fullscreen and hand to a client.\n\nWhat it should do:\n- Cycle through my products one at a time in a continuous, seamless loop\n- Animate each product moment: the product animates in, its details appear, then it transitions smoothly to the next\n- For each product, show [product name, a short line of copy, price, and a key detail or two]\n- Keep timing hands-off so it runs unattended all day, looping forever\n- Design it for a screen, so it should look great fullscreen and in [landscape / portrait] orientation",
            "plain": true
          }
        ]
      },
      {
        "title": "4 · Build a branded loyalty program",
        "items": [
          {
            "text": "Build a fully branded loyalty experience for your members. Track usage, manage points, and reward customers with bonuses, all through one seamless branded flow.",
            "plain": true
          },
          {
            "gallery": {
              "images": [
                {
                  "src": "assets/examples/branding-loyalty.jpg",
                  "label": "Loyalty app"
                }
              ],
              "caption": "The stamp-card flow — points, tiers and rewards in one branded interface."
            }
          },
          {
            "text": "What was built: a self-contained loyalty flow that handles points, member tracking and rewards in a single branded interface, so the whole program feels like part of the brand rather than a bolt-on tool.",
            "plain": true
          },
          {
            "heading": "Copy this prompt to create a demo version first"
          },
          {
            "prompt": "Build me a fully branded loyalty program as a single self-contained HTML file (everything inline, no plugins) that I can open in the browser and hand to a client as a working demo.\n\nWhat it should do:\n- Let a member sign in or enter a name to start their loyalty profile\n- Track and display their current points balance clearly at the top\n- Let members earn points through actions (for example [purchase, check-in, referral, review]) with a button or simple flow for each\n- Show a rewards tier ladder, so members can see what they've unlocked and what's next\n- Let members redeem points for [rewards, e.g. discounts, free product, perks], with the balance updating live\n- Reward milestones with a bonus and a small celebration moment (confetti or an unlock animation)\n- Keep everything in one seamless branded flow, so it feels like part of the brand, not a bolt-on tool\n\nData:\n- Persist the member's points and status so it survives a page refresh (use in-browser storage)\n- Include a small “reset demo” control so I can show it fresh on camera\n\nRewards structure (edit to your brand):\n- [Tier 1: 100 pts → free coffee]\n- [Tier 2: 250 pts → 15% off]\n- [Tier 3: 500 pts → exclusive product]",
            "plain": true
          }
        ]
      },
      {
        "title": "5 · Create your own product configurator",
        "items": [
          {
            "text": "Build an interactive configuration experience where customers choose their own product variation. Fable streamlines the full process, generating every variation, building the configuration functionality, and keeping the experience fully on-brand.",
            "plain": true
          },
          {
            "gallery": {
              "images": [
                {
                  "src": "assets/examples/branding-configurator.jpg",
                  "label": "Product configurator"
                }
              ],
              "caption": "The working configurator — pick a variant, watch the live preview and price update."
            }
          },
          {
            "text": "What was built: a working configurator that generates each product option and lets customers combine them live, with the build logic and the brand styling handled in the same pass.",
            "plain": true
          },
          {
            "heading": "Copy this prompt"
          },
          {
            "prompt": "Build me an interactive product configurator as a single self-contained HTML file (everything inline, no plugins) that I can open in the browser and hand to a client as a working demo.\n\nWhat it should do:\n- Let a customer build their own version of the product by choosing from a set of options\n- Update a live product preview as they make selections, so they see their choice change in real time\n- Show a running summary of their configuration and a live total price\n- End with a clear CTA (for example [Add to cart / Request a quote / Order now]) that reflects their final build",
            "plain": true
          }
        ]
      }
    ],
    "footer": "Describe the brand asset you want — copy, visuals, motion and interaction included — and hand the finished file to a client."
  },

  {
    dimension: "M365 Copilot",
    title: "M365 Copilot",
    subtitle:
      "Agentic workflows across Microsoft 365 — starting with Power BI and Fabric.",
    date: "2026-08-02",
    sections: [
      {
        title: "AI report authoring with Fabric Skills",
        pillar: "Power BI and Fabric",
        items: [
          { text: "Microsoft's Skills for Fabric let an AI agent build and restyle Power BI reports from plain English. It isn't clicking around Power BI Desktop for you — it edits the report's underlying PBIR definition files directly, so the changes are precise, reviewable, and land in git like any other code change. Still in preview.", plain: true },
          { link: { href: "https://youtu.be/pDRSXOK6fq0", label: "Guy in a Cube — We tested the new Power BI Report Skills", compact: true } },

          { heading: "What you need first" },
          { text: "Node.js (the CLI installs as an npm package), PowerShell 7 — check with pwsh --version, since the CLI won't install plug-ins properly on Windows PowerShell 5 — Git, the Azure CLI signed in with az login, Power BI Desktop for opening and eyeballing the result, and a Power BI tenant where you're allowed to create and publish semantic models and reports.", plain: true },

          { heading: "1 · Save the report as a Power BI Project (.PBIP)" },
          { text: "This is the step everything else depends on. The skill only reads and writes PBIP projects — the folder-of-JSON format — because that's what it edits. A plain .pbix is a sealed binary and the agent simply can't see inside it. In Power BI Desktop: File → Save as → Power BI project file (.pbip). Commit that folder to git before you let an agent near it, so you can always diff and revert.", plain: true },

          { heading: "2 · Install the CLI, then the skills" },
          { text: "First install GitHub Copilot CLI in your terminal:", plain: true },
          { prompt: "npm install -g @github/copilot", plain: true },
          { text: "Then start the CLI with copilot, cd'd into your report folder, and run these inside the session — they're slash commands typed at the Copilot prompt, not shell commands. Note that fabric-skills and powerbi-authoring are two separate bundles: the Fabric collection does NOT include the Power BI one, which is the easy way to end up thinking you installed report authoring when you didn't.", plain: true },
          { prompt: "/plugin marketplace add microsoft/skills-for-fabric\n/plugin install powerbi-authoring@fabric-collection\n/plugin install fabric-skills@fabric-collection\n/quit\n/skills", plain: true },
          { text: "You have to quit and restart before the skills load. /skills then lists what's active — you should see the report planning, design, authoring, and management skills.", plain: true },

          { heading: "3 · Ask for pages in plain English" },
          { text: "With the CLI running in your PBIP folder, just describe the pages you want. Name the semantic model and be specific about visuals — vague asks get vague reports.", plain: true },
          { prompt: "Using the existing semantic model in this project, create two report pages: an overview page for sales analytics with KPI cards for the headline measures, a bar chart by category, and a trend line by month; and a store details page with a table of stores, a map, and a date slicer.", plain: true },

          { heading: "4 · Point it at an inspiration file" },
          { text: "This is the trick that lifts the output from functional to presentable. Drop an image into the project folder — a rough sketch of the layout you want, a screenshot of a report you like, or your team's style guide — then reference that file in your prompt. The agent pulls colors, spacing, and layout from it instead of falling back on defaults.", plain: true },
          { prompt: "Restyle this report to match the design inspo image in this folder — use its colors, spacing, and overall layout, and keep every existing field binding intact.", plain: true },

          { heading: "Which skill does what" },
          { text: "The powerbi-authoring bundle is four skills that hand off to each other. Report Planner runs the whole thing end to end — gathers requirements, inspects the model, proposes a brief, waits for your approval, then builds. Report Design is the taste layer: it turns a vague “make it look professional” into a concrete brief of page archetypes, chart choices, and a color map. Report Authoring does the actual PBIR file mechanics — pages, visuals, filters, formatting, themes. Report Management publishes to Fabric. Blank slate → start at Planner or Design. Specific edit you can already describe → go straight to Authoring.", plain: true },

          { heading: "Watch-outs" },
          { text: "The PBIR files on disk are the source of truth, not your open Desktop window — save in Desktop before asking the agent to iterate, or it'll work from the old version and quietly throw away your unsaved changes.", plain: true },
          { text: "Commit a baseline before every agent run. It edits JSON in place, and a bad pass is much easier to revert than to unpick by hand.", plain: true },
          { text: "Don't ask for Q&A, Bing maps, or filled map visuals — they're being deprecated, and you'd be building on something scheduled to break.", plain: true },
          { text: "Plan before executing. Shift+Tab drops the CLI into planning mode; read the plan, then let it run. It measurably beats letting it improvise, and it's a lot cheaper than reviewing a finished mess.", plain: true },
          { link: { href: "https://learn.microsoft.com/en-us/fabric/fundamentals/skills-for-fabric-install", label: "Microsoft Learn — Install Skills for Fabric", compact: true } },
          { link: { href: "https://learn.microsoft.com/en-us/power-bi/developer/agentic/power-bi-report-authoring-skill-overview", label: "Microsoft Learn — Power BI Report Authoring skill", compact: true } },
        ],
      },
      {
        title: "Power BI Agentic AI Architecture",
        pillar: "Power BI and Fabric",
        items: [
          { text: "How the pieces from the section above actually fit together — an AI agent's request travels through the Power BI Modeling MCP server, out to Fabric, and can round-trip through Desktop for a live check, all inside the same RBAC and audit boundary as everything else in your tenant.", plain: true },
          {
            gallery: {
              caption: "AI Agents + Microsoft Fabric + Power BI Ecosystem.",
              images: [
                { src: "assets/examples/m365-powerbi-agentic-architecture.jpg" },
              ],
            },
          },

          { heading: "1 · AI agents & interfaces" },
          { text: "The request can come from anywhere — VS Code with Copilot, GitHub Copilot Chat, Copilot in Power BI itself, or just plain natural language (\"create a sales dashboard,\" \"generate DAX for YoY sales,\" \"optimize the semantic model,\" \"publish report to Fabric\"). Whichever surface you're in, it speaks MCP Protocol to the same server underneath.", plain: true },

          { heading: "2 · Power BI Modeling MCP server" },
          { text: "The core: five tool groups the agent calls in sequence. Semantic Models (create/read/update models, tables, relationships, hierarchies, star-schema design) feeds the DAX Engine (generate, validate, and execute DAX, plus performance analysis), which feeds Report Authoring (create/update PBIR reports, add visuals and layouts, apply best practices). Validation checks the model, the DAX, and the report, then runs performance and quality checks before Publish & Share pushes it to a Fabric workspace, manages permissions, and versions it.", plain: true },
          { text: "Data Sources feed the Semantic Models step directly — Azure SQL, Dataverse, OneLake, files/APIs, and third-party sources.", plain: true },

          { heading: "3 · Power BI Desktop bridge" },
          { text: "The MCP server can reach into a locally open Desktop session — open/save PBIX or PBIR, create and edit visuals, refresh models, apply formatting, and validate reports — so the agent's changes can be checked against a live render instead of just the file on disk.", plain: true },

          { heading: "4 · Microsoft Fabric" },
          { text: "Where Publish & Share actually lands: workspaces, datasets, reports, dashboards, dataflows, and the lakehouse — the same governed environment your human-built content already lives in.", plain: true },

          { heading: "5 · Foundation & security" },
          { text: "Every layer above sits on the same tenant guardrails: Microsoft Entra ID for authentication, role-based access control, row-level data security, end-to-end audit and lineage, and monitoring/telemetry. The agent doesn't get a side door — it operates inside the same permission boundary a person would.", plain: true },

          { heading: "Why it's worth the setup" },
          { text: "Faster development with AI assistance, a consistent and optimized semantic model instead of ad hoc ones, higher-quality reports and dashboards, collaboration and governance that actually scales, and insights published and delivered faster.", plain: true },
        ],
      },
    ],
    footer:
      "Save as .pbip, install the powerbi-authoring bundle, describe the pages you want, and give it something to look at. The agent writes the report files — you keep the review and the git history.",
  },

  {
    dimension: "Ideas and Inspo",
    title: "Point, Capture, Ask",
    subtitle:
      "Clicky put an AI on the Mac that sees whatever you're looking at. The workplace version of that idea: point at the thing on screen, capture it, and ask about it in place \u2014 no paste, no re-explaining.",
    date: "2026-09-01",
    sections: [
      {
        title: "Clicky \u2014 point, capture, ask at work",
        tips: [
          {
            title: "The inspiration \u2014 Clicky",
            items: [
              { text: "\u201cAn AI buddy that lives on your Mac.\u201d Press a hotkey, and it sees what's on your screen. Ask out loud or by text about whatever you're looking at, and it answers \u2014 in conversation, as annotations drawn onto the screen itself, or by doing the task for you when you invoke agent mode.", plain: true },
              { text: "macOS only for now (Sonoma 14.2+), with a Windows waitlist. It works with any app that's visible \u2014 no plugins, no integrations \u2014 because the screen is the interface. Screenshots are taken only while the hotkey is pressed, and aren't stored.", plain: true },
              { text: "The framing is the interesting part: they treat AI's remaining problem as an interface problem, not a model problem. The models are already good; getting to them still means a chat box or a terminal. Clicky's bet is that the fix is meeting you where you already are.", plain: true },
              {
                link: {
                  href: "https://www.heyclicky.com/",
                  label: "heyclicky.com",
                  compact: true,
                },
              },
            ],
          },

          {
            title: "The idea, in one line",
            items: [
              { text: "Point at something on your work screen, capture it, and ask about it right there \u2014 the screen is the context, so the question can be short.", plain: true },
              { text: "Every workplace question already has an answer somewhere: a wiki, a policy, a system of record, a colleague who did it last quarter. The friction isn't that the answer is missing \u2014 it's that asking requires you to stop, switch apps, and re-describe in words a thing you are currently looking at.", plain: true },
              { text: "Take the re-describing away and a lot of small questions get asked that currently just don't.", plain: true },
            ],
          },

          {
            title: "Use cases \u2014 swipe through",
            items: [
              { text: "Fourteen moments where the screen is already the whole question. Swipe, or use the arrows.", plain: true },
              {
                ideaDeck: {
                  cards: [
                    {
                      tag: "Finance",
                      title: "The number that moved",
                      looking: "A variance cell in the monthly model that jumped 12% with no comment attached.",
                      ask: "Why is this different from last month, and which driver moved it?",
                      get: "The formula chain traced back to the two inputs that actually changed, and the tab they live on.",
                    },
                    {
                      tag: "Analytics",
                      title: "The spike nobody ordered",
                      looking: "A Tuesday spike on a dashboard, thirty seconds before you have to explain it in standup.",
                      ask: "What's behind this spike \u2014 is it real or is it the data?",
                      get: "The filters currently applied, what they quietly exclude, and the slices worth checking before you call it real.",
                    },
                    {
                      tag: "Ops",
                      title: "The unlabelled button",
                      looking: "A twenty-year-old internal system with eight buttons and no tooltips.",
                      ask: "What does this button do, and is it safe to press on a live record?",
                      get: "A plain-English read of the screen \u2014 and a warning when the thing writes rather than reads.",
                    },
                    {
                      tag: "Engineering",
                      title: "The error with no search results",
                      looking: "A stack trace from an internal service that returns nothing useful anywhere.",
                      ask: "What's actually failing here, and what do I check first?",
                      get: "The one line in the trace that matters, ranked next steps, and which team owns that service.",
                    },
                    {
                      tag: "Legal",
                      title: "The clause at 6pm",
                      looking: "A redlined indemnity clause in a contract you didn't draft.",
                      ask: "Is this standard, and what's our usual fallback position?",
                      get: "How it differs from your own template, the exposure it opens, and the two words worth negotiating.",
                    },
                    {
                      tag: "Onboarding",
                      title: "The shoulder tap you didn't make",
                      looking: "Any internal system in week one, with no idea what you're looking at.",
                      ask: "What is this screen, and what am I supposed to do on it?",
                      get: "An orientation for that exact screen, instead of a wiki page written two reorgs ago.",
                    },
                    {
                      tag: "Risk",
                      title: "The form before you submit",
                      looking: "A completed client-onboarding form, cursor hovering over Submit.",
                      ask: "Does anything here breach policy or look incomplete?",
                      get: "A pre-flight check against the fields that usually get it kicked back.",
                    },
                    {
                      tag: "Finance ops",
                      title: "The invoice that doesn't match",
                      looking: "An invoice in the approval queue, sitting next to its purchase order.",
                      ask: "Do these two agree, and what's off?",
                      get: "A line-by-line match with the mismatches called out \u2014 before you approve, not after.",
                    },
                    {
                      tag: "Design",
                      title: "The mock that's almost right",
                      looking: "A frame in design review that feels off, and you can't name why.",
                      ask: "Where does this drift from our design system?",
                      get: "The specifics: the spacing that isn't on the scale, the two greys that should be one.",
                    },
                    {
                      tag: "SRE",
                      title: "The alert you've seen before",
                      looking: "A monitoring alert at 2am that looks familiar and probably is.",
                      ask: "Have we seen this before, and what fixed it?",
                      get: "The matching incident, what actually resolved it, and whether the runbook still holds.",
                    },
                    {
                      tag: "Global teams",
                      title: "The screen you can't read",
                      looking: "A supplier portal in a language you don't speak, halfway through a task.",
                      ask: "What is this asking me for?",
                      get: "The screen read back to you field by field, without leaving it or breaking the session.",
                    },
                    {
                      tag: "Meetings",
                      title: "The slide with no source",
                      looking: "A number on someone else's slide, live in the room.",
                      ask: "Where does this figure come from, and does it match our system of record?",
                      get: "A quiet answer on your own screen, before you decide whether to ask out loud.",
                    },
                    {
                      tag: "Support",
                      title: "The ticket that smells like a duplicate",
                      looking: "A new bug report at the top of the triage queue.",
                      ask: "Has this come in before, and who handled it?",
                      get: "The near-duplicates, the last resolution, and whether this is a regression.",
                    },
                    {
                      tag: "Knowledge",
                      title: "The process only one person knows",
                      looking: "A colleague running a monthly close step you inherit next quarter.",
                      ask: "Write down what just happened on this screen as a repeatable procedure.",
                      get: "A first draft of the runbook, captured from the real thing instead of remembered weeks later.",
                    },
                  ],
                },
              },
            ],
          },

          {
            title: "Why this beats pasting a screenshot into chat",
            items: [
              { text: "The obvious objection: you can already screenshot and paste into any chat window. Worth being honest that this is the bar to clear.", plain: true },
              { text: "No context switch \u2014 you stay in the tool you're working in, which is the difference between asking and not bothering.", plain: true },
              { text: "The ask gets shorter. \u201cWhy is this different?\u201d only works when \u201cthis\u201d is unambiguous, and pointing makes it unambiguous.", plain: true },
              { text: "The answer can land on the thing itself \u2014 an annotation over the cell or the button, rather than a paragraph describing where to look.", plain: true },
              { text: "It sees the whole screen, not the crop you chose. The filter you forgot was applied is usually the answer.", plain: true },
            ],
          },

          {
            title: "What would make or break it",
            items: [
              { text: "At work, screen capture is a permissions question before it's a product question. Four things decide whether this is adoptable: what gets captured, what leaves the device, what's retained, and who can audit it. Clicky's answer \u2014 capture only while the hotkey is held, store nothing \u2014 is the right shape to start from.", plain: true },
              { text: "Other people's data is usually on screen too. Customer records, a colleague's shared screen, an open inbox. Consent and redaction can't be an afterthought when the input is \u201ceverything visible.\u201d", plain: true },
              { text: "Some screens need hard exclusion, not policy text \u2014 health records, card numbers, anything price-sensitive. That's a blocklist enforced by the app, not a line in a handbook.", plain: true },
              { text: "The value is highest in exactly the systems that are most locked down: legacy internal tools with no API and no docs. That's the wedge and the obstacle at once.", plain: true },
              { text: "Agent mode changes the risk profile completely. Reading a screen is reversible; clicking on it isn't. Read-only is a product, act-on-my-behalf is a governance project.", plain: true },
              { text: "And it has to be genuinely faster than alt-tab and paste. If it isn't, none of the rest matters.", plain: true },
            ],
          },

          {
            title: "Take the idea further \u2014 copy this prompt",
            items: [
              {
                prompt: "I want to pressure-test a product idea: a workplace version of Clicky (an AI that sees whatever is on your screen when you press a hotkey, so you can ask about what you're looking at without pasting it into a chat).\n\nThe idea: at work, point at anything on screen \u2014 a spreadsheet cell, a legacy tool, an error, a contract clause \u2014 capture it, and ask about it in place.\n\nWork through this with me:\n\n1. WEDGE\n   - Which single workplace scenario should this launch with, and why that one first?\n   - What's the specific alternative it has to beat, and by how much, for someone to change habit?\n\n2. WHY NOT ALREADY\n   - This is technically buildable today. So why doesn't it exist at work yet? Separate the real blockers (procurement, security review, data residency) from the imagined ones.\n\n3. TRUST\n   - Design the capture model: what's captured, what leaves the device, what's retained, who audits it.\n   - What would a CISO need to see before approving a rollout? Write the objections, then the answers.\n\n4. LIMITS\n   - Where does read-only stop being enough, and what does the first act-on-my-behalf feature need before it ships?\n   - Which screens should be hard-excluded by the app rather than by policy?\n\n5. VERDICT\n   - Is this a product, a feature of an existing suite, or a demo that doesn't survive contact with an enterprise? Argue the strongest case against it before you give me your answer.\n\nBe blunt. I'd rather find the fatal flaw now.",
              },
            ],
          },
        ],
      },
    ],
    footer:
      "The models are good enough already \u2014 what's still expensive is explaining to them where you are. Pointing is cheaper than describing.",
  },
];
