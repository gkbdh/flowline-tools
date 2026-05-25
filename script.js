(function () {
  const root = document.documentElement;
  const storedTheme = window.localStorage.getItem("flowline-theme");
  const storedLanguage = window.localStorage.getItem("flowline-language");
  const initialTheme = storedTheme || "dark";
  let currentLanguage = storedLanguage || "de";

  const themeButton = document.querySelector(".theme-toggle");
  const themeLabel = document.querySelector("[data-theme-label]");
  const languageButton = document.querySelector(".lang-toggle");
  const languageLabel = document.querySelector("[data-lang-label]");

  const originalText = new Map();
  const originalAttributes = new Map();

  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    originalText.set(element, element.textContent.trim());
  });

  document.querySelectorAll("[data-i18n-attr]").forEach(function (element) {
    const rules = element.dataset.i18nAttr.split(",");
    rules.forEach(function (rule) {
      const parts = rule.split(":");
      const attribute = parts[0];
      const key = parts[1];
      originalAttributes.set(element, {
        attribute: attribute,
        key: key,
        value: element.getAttribute(attribute)
      });
    });
  });

  const translations = {
    en: {
      "meta.description":
        "Flowline Tools builds internal sales tools for technical products, close to real sales conversations and ready to scale.",
      "meta.title": "Flowline Tools - Internal Sales Tools for Technical Products",
      "nav.tools": "Tools",
      "nav.process": "Process",
      "nav.growth": "Growth",
      "nav.about": "About",
      "nav.contact": "Contact",
      "hero.eyebrow": "Small tooling studio / built by Rob",
      "hero.title": "Internal sales tools for technical products",
      "hero.body":
        "For sales teams of 3-20 people selling products that need explanation, and that want to jump less between PDFs, price lists, specs, spreadsheet logic, and technical follow-up during customer conversations.",
      "hero.body2":
        "In 2-4 weeks, we build a first internal tool: configurator, conversation guide, fit checker, accessory logic, or quote preparation. Built close to your sales reality and clean enough to carry forward.",
      "hero.primary": "View the Sales Tool Sprint",
      "hero.secondary": "Understand the process",
      "hero.fact1.label": "Start",
      "hero.fact1.value": "One internal tool in 2-4 weeks",
      "hero.fact2.label": "Principle",
      "hero.fact2.value": "Internal first, public later",
      "index.label": "For technical sales teams, manufacturers, and specialist dealers",
      "index.visual": "Visualization",
      "index.guide": "Guided conversations",
      "index.validation": "Technical validation",
      "friction.eyebrow": "Where it gets stuck",
      "friction.title": "Sales has too many product details open at once.",
      "friction.body":
        "With technical products, product logic is always present in the conversation: variants, accessories, dimensions, availability, pricing rules, and approvals. Much of it still lives in experience, spreadsheets, and internal follow-up.",
      "friction.card1.title": "Product logic lives in experience",
      "friction.card1.body":
        "Experienced agents know which combinations work. New team members have to collect that knowledge the hard way.",
      "friction.card2.title": "Information is scattered",
      "friction.card2.body":
        "PDFs, spreadsheets, CAD screenshots, CRM notes, and the latest price list rarely tell one clean story.",
      "friction.card3.title": "Small uncertainties slow quotes down",
      "friction.card3.body":
        "One unclear dimension, option, or approval can turn an almost-ready quote into an internal loop.",
      "friction.card4.title": "Systems often help too late",
      "friction.card4.body":
        "CRM and ERP store the state. In the live conversation, sales needs decision support, not just a place to file notes.",
      "signal.eyebrow": "What runs in parallel",
      "signal.title": "In a sales conversation, there is rarely just one open question.",
      "signal.body":
        "A strong sales agent listens to the customer while holding product logic, variants, exceptions, pricing, and availability in view. Each signal is explainable on its own. Together, they create operational friction.",
      "signal.center.label": "Live customer conversation",
      "signal.center.title": "Variant almost fits",
      "signal.center.body":
        "Sales needs clear next steps now, not five open spreadsheets.",
      "signal.card1.label": "Compatibility",
      "signal.card1.title": "Accessory only works with reinforced frame",
      "signal.card1.body":
        "Otherwise a clean upsell signal turns into a technical exception.",
      "signal.card2.label": "Space on site",
      "signal.card2.title": "Left-side service access needs 860 mm",
      "signal.card2.body":
        "Sales only needs fits / clarify, while the dimensions stay in the background.",
      "signal.card3.label": "Delivery window",
      "signal.card3.title": "Sensor kit moves the delivery date",
      "signal.card3.body":
        "One small option can turn six weeks into nine.",
      "signal.card4.label": "Pricing logic",
      "signal.card4.title": "Volume break starts at 12 units",
      "signal.card4.body":
        "But only with standard finish and without special approval.",
      "signal.card5.label": "Approval",
      "signal.card5.title": "MedTech variant needs documentation",
      "signal.card5.body":
        "Do not block the deal, but mark it clearly as the next step.",
      "signal.card6.label": "CRM / quote",
      "signal.card6.title": "Discount rule does not match configuration",
      "signal.card6.body":
        "The deal looks ready until commercial terms and product state drift apart.",
      "process.eyebrow": "Working method",
      "process.title": "Understand daily sales reality first. Then build the tool.",
      "process.body":
        "I do not start with a feature list. The first tool comes from interviews, real sales situations, and short feedback loops with the people who speak with customers every day.",
      "process.step1.title": "Listen",
      "process.step1.body":
        "Interviews with sales, technical teams, and the people who really know the product logic.",
      "process.step2.title": "Find the friction",
      "process.step2.body":
        "We choose one moment that repeatedly costs time in the sales process.",
      "process.step3.title": "Build the first tool",
      "process.step3.body":
        "A focused internal tool for one product area or sales use case.",
      "process.step4.title": "Test with sales",
      "process.step4.body":
        "Short feedback loops, real conversations, fast adjustments.",
      "process.step5.title": "Extend what works",
      "process.step5.body":
        "What holds up in daily use becomes cleaner, reusable, and ready to connect to more products or systems.",
      "tools.eyebrow": "Modular tools",
      "tools.title": "Small tools for the moments where sales usually improvises.",
      "tools.body":
        "Not every company needs a new platform. Often, one precise internal module is enough to bring product logic, customer context, and next steps together in the conversation.",
      "tool.visual.title": "Visual configuration",
      "tool.visual.body":
        "Product variants, modules, and options become tangible in the conversation. Sales can show what is possible without reconstructing dependencies from memory.",
      "tool.visual.li1": "Make variants, accessories, extensions, and setups visible",
      "tool.visual.li2": "Hide invalid combinations early",
      "tool.visual.li3": "Prepare configuration metadata for quotes, handoff, or CRM sync",
      "screen.visual.toolbar": "Configurator",
      "screen.visual.choice1": "Frame 3 bay",
      "screen.visual.choice2": "Load rail",
      "screen.visual.choice3": "Guard set",
      "screen.visual.choice4": "Service kit",
      "tool.guide.title": "Guided sales conversations",
      "tool.guide.body":
        "Conversation guides connected to product logic. Sales sees the next useful question or accessory opportunity without turning the call into a form.",
      "tool.guide.li1": "Discovery questions and relevant accessory or upsell opportunities",
      "tool.guide.li2": "Capture notes, objections, and next steps in structure",
      "tool.guide.li3": "Make experienced-agent knowledge usable for the team",
      "screen.guide.toolbar": "Conversation guide",
      "screen.guide.context": "Customer workshop",
      "screen.guide.step1": "Use case",
      "screen.guide.step2": "Site limits",
      "screen.guide.step3": "Options",
      "screen.guide.step4": "Approval",
      "screen.guide.prompt": "Prompt",
      "screen.guide.promptText": "Check aisle width before adding side guards.",
      "screen.guide.captured": "Captured",
      "screen.guide.capturedText": "Customer needs washdown finish and left-hand service access.",
      "screen.guide.next": "Next step",
      "screen.guide.nextText": "Accessory opportunity: check the service kit when washdown finish is selected.",
      "tool.validation.title": "Technical fit validation",
      "tool.validation.body":
        "Technical rules become understandable sales signals: fits, clarify, approval needed. Sales can keep moving while the technical detail stays attached.",
      "tool.validation.li1": "Show simple fit signals for sales and the customer",
      "tool.validation.li2": "Collect open points and technical follow-up cleanly",
      "tool.validation.li3": "Carry engineering detail into quotes, CAD, CRM, or handoff",
      "screen.validation.toolbar": "Fit validation",
      "screen.validation.viable": "ready with 1 open point",
      "screen.validation.clearance": "Fits the site",
      "screen.validation.pass": "Yes",
      "screen.validation.load": "Still to clarify",
      "screen.validation.review": "1 point",
      "screen.validation.finish": "Quote status",
      "screen.validation.pass2": "Proceed",
      "screen.validation.height": "Space on site",
      "screen.validation.heightValue": "sufficient",
      "screen.validation.range": "details saved",
      "screen.validation.access": "Service access",
      "screen.validation.left": "left possible",
      "screen.validation.matched": "clear for sales",
      "screen.validation.peak": "Special load",
      "screen.validation.peakValue": "ask engineering",
      "screen.validation.approval": "approval needed",
      "workflow.eyebrow": "Live workflow",
      "workflow.title": "One customer situation, several clean next steps.",
      "workflow.body":
        "The tool does not behave like a brochure. It supports the conversation: every answer changes what can be configured, asked, and prepared internally.",
      "workflow.tab.configure": "Configure",
      "workflow.tab.guide": "Guide",
      "workflow.tab.validate": "Validate",
      "workflow.metric.state": "Current state",
      "workflow.metric.risk": "Sales risk",
      "workflow.metric.output": "Next output",
      "growth.eyebrow": "Internal first",
      "growth.title": "Internal clarity first. Then decide what customers should see.",
      "growth.body":
        "The first step is deliberately internal. That is where it becomes visible which product logic sales actually needs, which customer situations repeat, and whether a customer-facing version makes sense at all.",
      "growth.step1.title": "Internal sales tool",
      "growth.step1.body":
        "A small tool for your team: explain, validate, structure, and recognize recurring patterns.",
      "growth.step2.title": "Mature customer situations",
      "growth.step2.body":
        "After real conversations, it becomes clear which parts customers should see or use themselves.",
      "growth.step3.title": "Right external version",
      "growth.step3.body":
        "If it makes sense, the tool can become a demo, shared customer view, or public configurator.",
      "sprint.eyebrow": "Starting point",
      "sprint.title": "Sales Tool Sprint",
      "sprint.body":
        "In 2-4 weeks, a first internal tool is built for one product area, recurring decision, or concrete sales moment.",
      "sprint.scope.label": "Good for",
      "sprint.scope.value": "Configurators, fit checks, conversation flows, accessory/upsell opportunities, quote logic",
      "sprint.output.label": "Output",
      "sprint.output.value": "Usable internal tool plus a clear recommendation for the next step",
      "outcomes.eyebrow": "What improves",
      "outcomes.title": "Less implicit knowledge. More calm in sales.",
      "outcomes.body":
        "The tool does not replace good salespeople. It makes their product logic, routines, and decision paths visible, so new agents learn faster and experienced agents can focus more on the customer and process.",
      "outcomes.card1.title": "Onboard new agents faster",
      "outcomes.card1.body":
        "Recurring questions, product rules, and conversation paths become visible directly in the workflow.",
      "outcomes.card2.title": "Support experienced salespeople",
      "outcomes.card2.body":
        "Less lookup and fewer internal follow-ups means more attention for the customer and the sales process.",
      "outcomes.card3.title": "Move knowledge out of heads",
      "outcomes.card3.body":
        "Implicit product logic becomes small, usable rules, prompts, and validation steps.",
      "about.eyebrow": "About",
      "about.title": "A small studio for practical sales infrastructure.",
      "about.body1":
        "Flowline Tools is intentionally small and founder-led. I work directly with sales and technical teams to understand product logic, quote paths, and recurring customer situations before they become a tool.",
      "about.body2":
        "The goal is not to rebuild your CRM, ERP, or engineering system. It is the layer before that: small, precise tools that reduce friction in sales conversations and can later connect cleanly to existing systems.",
      "closing.eyebrow": "For technical sales teams",
      "closing.title":
        "If product logic is slowing down your sales process, we start with one small tool.",
      "closing.body":
        "For manufacturers, specialist dealers, and teams selling products that need explanation: machinery, modular systems, medtech, equipment, technical components, or anything where the right answer depends on fit.",
      "closing.cta": "Start the first conversation",
      "footer.text": "Internal sales tools for technical products."
    }
  };

  const labModes = {
    de: {
      configure: {
        kicker: "Visuelle Konfiguration",
        title: "Der Variantenstand ändert sich, während der Kunde zusieht.",
        body:
          "Sales ändert Rahmenlänge, Schutz, Servicezugang und Finish, ohne das Gespräch zu verlassen. Regeln entfernen ungültige Kombinationen leise.",
        state: "Geschützter 3-Modul-Aufbau",
        risk: "Niedrig",
        output: "Angebotsentwurf",
        constraints: [
          ["good", "Maßlicher Rahmen bestätigt"],
          ["good", "Gewählte Module im Lieferzeitfenster verfügbar"],
          ["warn", "Lastfall braucht technische Freigabe"]
        ]
      },
      guide: {
        kicker: "Geführtes Gespräch",
        title: "Die nächste Frage hängt vom Produktstand ab.",
        body:
          "Discovery-Prompts reagieren darauf, was gewählt wurde, was noch fehlt und welchen technischen Nachweis der Kunde vor der Freigabe braucht.",
        state: "Workshop-Pfad",
        risk: "Mittel",
        output: "Entscheidungslog",
        constraints: [
          ["good", "Entscheider und Standortverantwortliche erfasst"],
          ["warn", "Versorgungsanforderungen noch offen"],
          ["good", "Passende Add-on-Chance an Variante angehängt"]
        ]
      },
      validate: {
        kicker: "Technische Prüfung",
        title: "Fit-Checks laufen, bevor ein Versprechen den Raum verlässt.",
        body:
          "Das Tool übersetzt technische Regeln in klare Sales-Zustände und macht Ausnahmen sichtbar, solange der Kunde noch im Gespräch ist.",
        state: "87% passend",
        risk: "Prüfen",
        output: "Fit-Report",
        constraints: [
          ["good", "Freiraum und Servicezugang passen"],
          ["warn", "Spitzenlast braucht Engineering-Freigabe"],
          ["good", "Washdown-Finish für gewähltes Modell verfügbar"]
        ]
      }
    },
    en: {
      configure: {
        kicker: "Visual configuration",
        title: "Variant state updates while the customer watches.",
        body:
          "Sales changes frame length, guards, service access, and finish without leaving the conversation. Rules quietly remove invalid combinations.",
        state: "Guarded 3-bay setup",
        risk: "Low",
        output: "Quote draft",
        constraints: [
          ["good", "Dimensional envelope confirmed"],
          ["good", "Selected modules available within lead-time window"],
          ["warn", "Load case requires technical approval"]
        ]
      },
      guide: {
        kicker: "Guided conversation",
        title: "The next question is tied to the product state.",
        body:
          "Discovery prompts react to what has been selected, what is missing, and what technical proof the customer needs before approval.",
        state: "Workshop path",
        risk: "Medium",
        output: "Decision log",
        constraints: [
          ["good", "Decision maker and site owner captured"],
          ["warn", "Utility requirements still unknown"],
          ["good", "Relevant add-on opportunity attached to selected variant"]
        ]
      },
      validate: {
        kicker: "Technical validation",
        title: "Fit checks run before the promise leaves the room.",
        body:
          "The tool translates technical rules into clear sales states and makes exceptions visible while the customer is still engaged.",
        state: "87% viable",
        risk: "Review",
        output: "Fit report",
        constraints: [
          ["good", "Clearance and service access pass"],
          ["warn", "Peak load needs engineering approval"],
          ["good", "Washdown finish available for selected model"]
        ]
      }
    }
  };

  function setTheme(theme) {
    root.dataset.theme = theme;
    window.localStorage.setItem("flowline-theme", theme);
    if (themeLabel) {
      themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
    }
  }

  function translateStaticCopy(language) {
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.dataset.i18n;
      const nextText =
        language === "de" ? originalText.get(element) : translations.en[key];
      if (nextText) {
        element.textContent = nextText;
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (element) {
      const record = originalAttributes.get(element);
      if (!record) {
        return;
      }
      const nextValue =
        language === "de" ? record.value : translations.en[record.key];
      if (nextValue) {
        element.setAttribute(record.attribute, nextValue);
      }
    });
  }

  function renderMode(modeName) {
    const languageModes = labModes[currentLanguage] || labModes.de;
    const mode = languageModes[modeName] || languageModes.configure;
    const labKicker = document.querySelector("[data-lab-kicker]");
    const labTitle = document.querySelector("[data-lab-title]");
    const labBody = document.querySelector("[data-lab-body]");
    const labState = document.querySelector("[data-lab-state]");
    const labRisk = document.querySelector("[data-lab-risk]");
    const labOutput = document.querySelector("[data-lab-output]");
    const constraintPanel = document.querySelector(".constraint-panel");

    if (!constraintPanel) {
      return;
    }

    labKicker.textContent = mode.kicker;
    labTitle.textContent = mode.title;
    labBody.textContent = mode.body;
    labState.textContent = mode.state;
    labRisk.textContent = mode.risk;
    labOutput.textContent = mode.output;
    constraintPanel.replaceChildren();

    mode.constraints.forEach(function (constraint) {
      const line = document.createElement("div");
      const dot = document.createElement("span");
      const text = document.createElement("p");
      line.className = "constraint-line is-" + constraint[0];
      text.textContent = constraint[1];
      line.append(dot, text);
      constraintPanel.append(line);
    });
  }

  function applyLanguage(language) {
    currentLanguage = language;
    root.lang = language;
    window.localStorage.setItem("flowline-language", language);

    translateStaticCopy(language);

    if (languageLabel) {
      languageLabel.textContent = language === "de" ? "EN" : "DE";
    }
    if (languageButton) {
      languageButton.setAttribute(
        "aria-label",
        language === "de" ? "Switch to English" : "Zur deutschen Version wechseln"
      );
    }

    const activeTab = document.querySelector(".lab-tab.is-active");
    renderMode(activeTab ? activeTab.dataset.mode : "configure");
  }

  setTheme(initialTheme);
  applyLanguage(currentLanguage);

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  if (languageButton) {
    languageButton.addEventListener("click", function () {
      applyLanguage(currentLanguage === "de" ? "en" : "de");
    });
  }

  const revealItems = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  document.querySelectorAll(".lab-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      document.querySelectorAll(".lab-tab").forEach(function (item) {
        item.classList.remove("is-active");
      });
      tab.classList.add("is-active");
      renderMode(tab.dataset.mode);
    });
  });
})();
