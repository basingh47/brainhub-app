# BrainHub app documentation

## Structure

```
docs/
├── setup/                  how to run and build the app
│   ├── development/        on your computer: start, ports, Expo Go, problems
│   └── build/              the APK for Android, with EAS
├── workflow/               how we work: code rules, git hooks, CI, releases
├── how-it-works/           the app and each feature, as they work now
│   ├── README.md           start here: project folders, shared code, list of features
│   ├── _template/          copy this folder for a new feature
│   └── <feature>/
│       ├── README.md       what you can do, files
│       ├── ui.md           what is on the screen, what each tap does
│       ├── logic.md        rules, and what happens step by step
│       ├── api.md          which API calls it makes
│       └── images/         screenshots of the UI now
└── planning/               only the future
    ├── README.md           rules, and the order of the next versions
    ├── _template.md        copy this for a new plan
    └── <feature>/
        ├── next-version/   README.md (design), TODO.md (tasks), new-ui/ (pictures)
        └── later/          ideas, only .md files
```

| Folder | Answers |
|---|---|
| [setup/development/](setup/development/README.md) | How do I run the app on my computer? |
| [setup/build/](setup/build/README.md) | How do I build the APK? |
| [workflow/](workflow/README.md) | How do we write, check and release code? |
| [how-it-works/](how-it-works/README.md) | How does the app work? What does feature X do? |
| [planning/](planning/README.md) | What do we build next? |

## Lifecycle of a feature

```
planning/<feature>/later/          an idea, not decided yet
        │ choose it
        ▼
planning/<feature>/next-version/   design and tasks. The website with the new API goes live first
        │ build it on develop
        ▼
how-it-works/<feature>/            how it works now, with new pictures (in the same PR as the code)
```

After the release, delete `next-version/`: git keeps the old plan.
