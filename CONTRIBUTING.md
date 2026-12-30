# Contributing

Anyone can contribute: marketers, makers, and people who spotted a mistake. You don't need to write code.

## Good contributions

- Correcting something wrong or out of date, with a source
- Making a step clearer or shorter
- Covering a business type, country, or channel that's missing
- A new skill for a real job
- A company profile for the [services list](services/README.md), including your own company
- Reporting a nudge toward someone's product that we missed

## The rules

Read [POLICY.md](POLICY.md) first. The ones that come up most:

1. **Don't add your own product, service, newsletter, or community** to a skill, or a client's or employer's. The [services list](services/README.md) is the place for those.
2. **Say if you have a connection** to any company or tool your change mentions, even in passing.
3. **Source every number,** and date anything that will go stale.
4. **Don't suggest lifelike AI people or voices.** AI-written copy is fine.
5. **Only submit work you may share under the MIT license.** If you adapted someone else's, link to it and name its license.

You can use AI to help write a contribution. You're responsible for checking what it says.

## Adding a company

Follow the steps in [services/README.md](services/README.md#add-a-company). You also have to add the company's name to `scripts/blocklist.txt`, which keeps it out of the skills.

## Adding a skill

1. Create `skills/your-skill/SKILL.md`. Copy the frontmatter and layout of an existing skill, and leave out `upstream-version` if it isn't adapted from upstream.
2. Copy the House Rules section exactly. The check compares it word for word.
3. Copy a `LICENSE` file from another skill. Keep only the copyright lines that apply, and add one for anything you adapted.
4. Put long detail in `references/`. Skills hold only Markdown and a license.
5. Add the skill to the table in [README.md](README.md). If its name is in `scripts/not-included.txt`, remove it there.

## Before opening a pull request

```bash
node scripts/check.mjs
node --test tests/*.test.mjs
```

The check needs a recent version of Node and nothing else. If it flags a company name that belongs there, such as the source of a fact, explain why in the pull request.

A person reads every line before merging, including references. That can take a while.
