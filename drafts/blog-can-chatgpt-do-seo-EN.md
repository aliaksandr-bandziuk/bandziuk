# Can ChatGPT Do SEO? ChatGPT, Claude Skills and Plugins for SEO in 2027

Title: Can ChatGPT Do SEO? ChatGPT, Claude Skills and Plugins for SEO in 2027
Slug: can-chatgpt-do-seo
Meta title: Can ChatGPT or Claude Do SEO? Plugins, Skills and Limits
Meta description: What ChatGPT and Claude do in SEO with and without plugins, skills and connectors, what Google says about AI content, and which decisions stay with a person.

---

**In short.** ChatGPT and Claude can do a large part of the SEO work: keyword ideas, page drafts, titles and descriptions, structured data, technical checks of a page and analysis of data you give them. On their own they cannot see real search volumes, your Search Console or your positions, so they guess. Connected to SEO data through plugins and connectors (Ahrefs, Semrush or SE Ranking in ChatGPT; Ahrefs and other tools through MCP in Claude), they work with real numbers, and Claude Code can also edit the site itself. What they do not do is decide which searches bring you customers, check every fact before publishing or take responsibility for changes with consequences. Google allows AI-written content, but asks for fact checks and warns against mass-produced pages. The working model in 2027 is an AI that does the work and a person who sets the direction and approves.

"Can ChatGPT do SEO?" and "Can I do SEO myself?" show up in Google's People also ask on most searches about SEO services, and in 2026 the question got a second half: "Can Claude do SEO?" is searched more often in the United States than the ChatGPT version. I use AI agents in SEO work every day, for my own site and for clients, so this article answers both from practice, with what the tools can do today, where they stop, and how to use them if you want to do SEO yourself.

## Can ChatGPT do SEO: what it does well and what it cannot see

Without any connected tools, ChatGPT, Claude, Gemini and Perplexity are good at the parts of SEO that are about language and structure:

- lists of searches people might use for your services, grouped by intent;
- outlines and drafts of service pages and articles;
- titles, meta descriptions and headings with the right length and the main phrase in them;
- structured data (JSON-LD) for a business, a service, an article or an FAQ;
- reviewing a page you paste in: missing information, unclear headings, weak calls to action;
- explaining data you export yourself, for example a Search Console table of searches and positions.

What they cannot do alone is measure. A language model has no access to Google's search volumes, to your Search Console, to your positions or to who links to your site. Asked for volumes, it estimates or searches the web and repeats what it finds. Anthropic says this directly in the SEO audit command of its official marketing plugin for Claude: without a connected SEO tool, Claude researches the keyword landscape through web search and recommends connecting [Ahrefs or Semrush via MCP](https://raw.githubusercontent.com/anthropics/knowledge-work-plugins/main/marketing/skills/seo-audit/SKILL.md) "for more precise volume and difficulty data".

| SEO task | ChatGPT or Claude alone | With an SEO plugin or connector | Needs a person |
|---|---|---|---|
| Keyword research | Ideas and grouping, volumes guessed | Real volumes, difficulty, competitors | Picking the searches that bring customers |
| Technical audit | Checks of pasted code and single pages | Crawl data, site audit reports | Deciding what to fix first and what to leave |
| Service pages and articles | Fast drafts | Drafts built on real searches | Facts, prices, cases, first-hand experience |
| Titles, descriptions, structured data | Good drafts | Checked against the searches | Final check before publishing |
| Search Console analysis | Only what you export and paste | Direct access through a connector | Reading it against the business |
| Links and mentions | Outreach ideas and texts | Backlink data of you and competitors | Relationships, publications, partners |
| Google Business Profile | Texts and answers to reviews | Limited | Verification, photos, real reviews |
| Changes on the live site | Instructions | Claude Code and Codex can edit code and the CMS | Approval of every change with consequences |

## ChatGPT for SEO: plugins for Ahrefs, Semrush and SE Ranking, and agent mode

ChatGPT now has official plugins from the main SEO data providers. The [Ahrefs plugin](https://openai.com/business/plugins/ahrefs/) lets ChatGPT work with keywords, rankings, traffic trends, backlinks, competitors and brand visibility in AI search and LLM mentions; the [Semrush plugin](https://openai.com/business/apps/semrush/) brings Semrush SEO, traffic and competitor data into the chat; SE Ranking has one too. OpenAI's pages say the plugins work in ChatGPT and in Codex, and that availability depends on the plugin, your plan and workspace settings. You still need an account with the provider for the data.

The second ability is acting, not only answering. ChatGPT's [agent](https://openai.com/index/introducing-chatgpt-agent/) works on its own virtual computer with a visual browser, a text browser, a terminal and connected apps, asks for permission before actions with serious consequences, and lets you take over the browser at any time. OpenAI now points to workspace agents and ChatGPT Work for this kind of task. For SEO it means ChatGPT can open your pages and your competitors' pages, compare them and prepare a spreadsheet or a report.

## Claude for SEO: skills, plugins, connectors and Claude Code

Claude approaches the same work through three building blocks.

- **Skills.** [Agent Skills](https://www.anthropic.com/news/skills) are folders with instructions, scripts and resources that Claude loads only when a task needs them. Since December 2025 they are an open standard. An SEO skill can hold your rules: heading style, title length, which words never appear on your site, how a page must be checked before publishing.
- **Plugins.** [Plugins](https://www.anthropic.com/news/claude-code-plugins) bundle commands, subagents, MCP servers and hooks and install with one command. Anthropic's own [marketing plugin](https://github.com/anthropics/knowledge-work-plugins/tree/main/marketing), made mainly for Cowork and also working in Claude Code, includes an `/seo-audit` command for keyword research, on-page analysis, content gaps, technical checks and competitor comparison, and lists Ahrefs among the tools it connects to.
- **Connectors (MCP).** The Model Context Protocol connects Claude to data sources: SEO tools, analytics, a CMS, your own scripts.

What sets Claude apart for SEO is Claude Code. It works in your project folder, so it does not only suggest changes: it writes the page, runs the script that publishes it to the CMS, checks the result on the live site and adds internal links. The same goes for Codex on the OpenAI side.

There are also many community SEO skills for Claude on GitHub. Anthropic's advice for any skill from outside is to [install skills only from trusted sources](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) and to read the files first, paying attention to scripts and to instructions that connect to external network sources. A skill runs with the access you give Claude, including your site.

| | ChatGPT | Claude |
|---|---|---|
| SEO data inside the chat | Ahrefs, Semrush and SE Ranking plugins | Ahrefs and other tools through MCP connectors |
| Reusable instructions for SEO | Plugins with prompts from the provider | Skills (open standard) and plugins with commands |
| Ready SEO audit workflow | Provider prompts, for example a Semrush technical audit summary | `/seo-audit` in Anthropic's marketing plugin |
| Working on the site's files | Codex | Claude Code |
| Acting in a browser | Agent on its own virtual computer | Claude in Chrome, Cowork |
| Main risk | Numbers and facts stated with confidence | The same, plus third-party skills that run code |

Which one is better at SEO depends less on the model and more on what is connected to it and who checks the output. Both write well; neither knows your business, your prices or your customers unless you tell them.

## How I combine AI agents and specialist control in SEO work

AI agents do a large share of the work on my own site, which has three languages, hundreds of service pages and more than 170 articles, and on client projects. The division of work is always the same:

1. **Research.** I study keywords with specialised tools and measure visibility in search engines and in AI systems: where the site ranks, which searches bring enquiries, and what ChatGPT, Perplexity, Gemini and Google AI Overviews say about the business.
2. **Plan.** The agent proposes the outline, the headings with the searches in them and the sources. I approve, change or reject it, because only I know which clients the site is for.
3. **Texts.** The agent writes drafts in all three languages of the site and prepares the infographics.
4. **Rules.** Every heading, title and description is checked against fixed rules: length, words that never appear on the site, headings that must be understandable on their own.
5. **Approval.** Before anything is published I see exactly what will change, and only then it goes live. Decisions with consequences stay with me.
6. **Check.** After publishing, the live pages, language versions and links are checked, and the new page gets links from related ones.

Where a person was needed in this very series: the first draft of the previous article, [is SEO worth it in 2027](/blog/is-seo-worth-it-2027), opened with a study whose data was collected in March 2025. I asked for something newer, and the article now opens with a field experiment from March 2026. Which markets each language version serves, which services to sell and which clients to aim at are my decisions as well. The agent proposes; it does not decide.

![SEO work with AI agents under a specialist's control: keyword research with specialised tools, visibility measured in search engines and AI systems, plan, drafts in three languages, rules check, approval before publishing and a live check; the plan and the approval are the specialist's](article-figures/fig-ai-seo-workflow-en.png)

The result is that one person can do work that would otherwise need a small team, but only because every step with consequences has a person who approves it. The same idea, from the side of code, is in [your AI coding agent needs a specialist directing it](/blog/ai-coding-agent-needs-a-specialist).

## AI-written content and SEO: Google's position

Google does not penalize content because AI wrote it. Its [guidance on generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) says generative AI "can be particularly useful when researching a topic, and to add structure to original content". It sets three limits:

- generating many pages without adding value for users may violate the spam policy on scaled content abuse;
- generative models "don't retrieve facts, but predict a likely sequence of words", so their output may contain hallucinations, and everything must be fact-checked before publishing, including titles, meta descriptions, structured data and image alt texts;
- for online shops, AI-generated images need IPTC metadata and AI-generated product titles and descriptions must be labelled in Merchant Center.

In practice this means a hundred AI-written city pages that differ only in the city name are a risk, while a page drafted by AI and filled with your real prices, cases and photos is not.

## Where an SEO specialist is still needed when AI does the work

![ChatGPT and Claude for SEO: without connected data they suggest ideas, drafts, titles and structured data and guess volumes; with plugins and connectors they see real volumes, positions, Search Console and backlinks; a person still picks the searches that bring customers, checks facts and approves changes](article-figures/fig-ai-seo-data-en.png)

- **Choosing what to rank for.** Search volume is not demand for your business. Deciding which searches bring customers who pay, and which bring readers who never call, needs knowledge of the business.
- **Checking facts.** Prices, addresses, laws, medical or financial claims, quotes and statistics. An AI states a wrong number with the same confidence as a right one.
- **Changes with consequences.** Redirects, a move to a new platform, deleting pages, robots.txt. A mistake here can take away traffic for months, which is what happened on [a site that uncontrolled vibecoding almost killed](/blog/how-vibecoding-almost-killed-a-website).
- **Links and reputation.** Mentions on other sites come from relationships, publications and partners. An AI can write the email; it cannot be your partner.
- **Responsibility.** Google's guide [Do you need an SEO?](https://developers.google.com/search/docs/fundamentals/do-i-need-seo) tells site owners: "you are responsible for the actions of any companies you hire". With an AI agent, someone still has to answer for the result.

GEO and AEO, being named in ChatGPT, Perplexity, Gemini and Google AI Overviews, follow the same rule. An AI can draft facts for assistants to quote, but someone has to make sure the facts are true and the same everywhere.

## Can I do SEO myself with ChatGPT or Claude

Yes, for a small business with a clear service and a local market, and if you are ready to spend time on it. A workable order:

1. Export the searches and pages from Search Console and ask ChatGPT or Claude which pages are close to the first page of results and what they are missing.
2. Ask for a page map: one main search per page, services and locations.
3. Write or rewrite the pages with AI, then add what only you know: prices, photos, cases, your answers to real customer questions.
4. Ask for titles, descriptions and structured data, and check them yourself.
5. Keep the Google Business Profile accurate and ask customers for reviews.
6. Once a month, compare enquiries from organic search with the month before.

The full do-it-yourself plan is in [small business SEO: a step-by-step guide](/blog/small-business-seo), and whether an AI can replace an audit is answered in the section "Can ChatGPT do an SEO audit?" of [what you pay for in an SEO audit](/blog/what-you-pay-for-in-an-seo-audit). If you want your pages to appear inside ChatGPT's answers, that is a different topic, covered in [ChatGPT SEO](/blog/chatgpt-seo).

## Questions about ChatGPT and Claude for SEO

**Can ChatGPT do SEO for me?**

It can do much of the work you assign to it: drafts, titles, structured data, analysis of data you give it. It does not do SEO on its own initiative, does not see your search data without a connected tool and does not publish anything unless you or an agent with access do it.

**Is ChatGPT or Claude better at SEO?**

For writing and analysis both are strong. ChatGPT has official plugins from Ahrefs, Semrush and SE Ranking; Claude has skills, plugins and Claude Code, which works directly on the site's files. The tools connected to them and the person checking the result matter more than the choice of model.

**Will AI replace SEO specialists?**

AI replaces a large part of the manual work: drafting, checking, reporting. It does not replace the decisions about what to rank for, which changes are safe and who is responsible. The specialists who use AI do more work in the same time.

**Can Google detect ChatGPT or Claude content?**

Google does not rank content by who wrote it. It ranks by quality and usefulness, and its spam policies target pages produced at scale without value, however they were made.

**Can Claude do an SEO audit?**

Yes, with limits. Anthropic's marketing plugin has an `/seo-audit` command, and Claude Code can crawl a site and check its code. Without a connected SEO tool the volumes and difficulty are estimates, and the priorities still need someone who knows the business.

**Are AI SEO tools free?**

ChatGPT and Claude have free plans, but agents, plugins and Claude Code need paid plans, and SEO data needs an account with the provider, such as Ahrefs or Semrush. Data you already have, from Search Console and Google Analytics, is free to export and analyse.

## SEO with AI under a specialist's control: how to start

If you want AI to do the work but someone to set the direction and check it, that is how I work. It starts with an audit from 250 €: the searches for your services, what blocks your site, what ChatGPT, Perplexity, Gemini and Google AI Overviews say about you, and a plan of what can be done with AI and what needs care. Ongoing SEO starts at 800 € per month, described on the [SEO strategy and optimization](/services/seo-optimization-and-strategy) page; work on visibility in AI answers is on the [GEO and AI-ready SEO](/services/ai-ready-seo-and-geo-optimization) page.
