Title: I let an AI agent work on my site's SEO. These are the checks between it and production
Tags: seo, ai, webdev, automation

An AI agent does a large share of the SEO work on my own site: three languages, hundreds of service pages, more than 170 articles. It writes drafts, prepares titles and descriptions, adds internal links and writes the scripts that change content in the CMS.

It does not publish anything by itself. Here is what stands between the agent and the live site, and why each check exists.

## 1. Every script is a dry run by default

The agent never edits the CMS by hand. It writes a script, and the script only prints what it would change. Writing needs an explicit `--apply`, and I am the one who runs it.

```js
const live = await cms.get(edit.id);

if (await cms.hasDraft(edit.id)) throw new Error("Someone has unsaved work on this page");
if (live.heading === edit.to) return console.log("Already applied, skipping");
if (live.heading !== edit.from) throw new Error(`The page has changed: "${live.heading}"`);

console.log(`"${edit.from}" → "${edit.to}"`);
if (!process.argv.includes("--apply")) return;

await cms.patch(edit.id, { ifRevision: live.rev, set: { heading: edit.to } });
```

The line I would keep if I could keep only one is the comparison with `edit.from`. An agent works from what it read earlier. If I have changed the page since then, the script must stop, not overwrite my edit.

## 2. The live page is the source, not the draft file

Recently the agent had to change two sentences in a published article. The easy way was to regenerate the page from the draft in the repo. But the live version already had a paragraph that the draft did not: another script had added it after publication. A full rewrite would have deleted it without any error.

So small edits go in as small patches, and a full rewrite is allowed only after comparing the draft with the live page.

## 3. All changes of one task go in one transaction

An article here is three documents, one per language, plus the record that links the translations. If two of them are written and the third fails, search engines get hreflang tags that point to a page that does not exist. One transaction means all or nothing.

## 4. The agent has read-only git

It can read history and diffs. It cannot commit or push. It gives me a list of files and a commit message, and I run the commands. It costs me a minute per task, and nothing reaches production behind my back.

## 5. Rules that do not need judgment are code

Title length, description length, forbidden words, an H1 that repeats the meta title, a heading that already exists on another page: a script checks all of this before I read the text. I do not want to spend attention on counting characters.

## 6. Facts are checked by a person

No script catches a wrong assumption. Google's own guidance says that generative models don't retrieve facts, they predict a likely sequence of words. In practice the wrong number looks exactly as confident as the right one. Prices, dates, quotes and claims about clients are the part I read slowly.

## 7. After publishing, the agent checks the live site

Status codes, canonical, hreflang, structured data, links in both directions, the sitemap entry. The first request after a change often returns the old cached page, so it asks twice before it reports a problem.

## What this gives for AI search

The same checks matter for GEO and AEO, being cited by ChatGPT, Perplexity, Gemini and Google's AI Overviews. These assistants quote facts from pages. If a page has a wrong price in one language and the right one in another, an assistant can pick either.

What ChatGPT and Claude can do in SEO on their own, what they need data for and what stays with a person is in the full article: [Can ChatGPT do SEO?](https://www.bandziuk.com/blog/can-chatgpt-do-seo) The same idea from the side of code: [your AI coding agent needs a specialist directing it](https://www.bandziuk.com/blog/ai-coding-agent-needs-a-specialist).

Which check would you add? I am especially curious how others stop an agent from working with an outdated copy of a page.
