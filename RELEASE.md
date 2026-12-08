## Release

To release we tag and publish to NPM using [SemVer](http://semver.org/).

We check all commits since previous release and tag appropriately:

- No version: Docs, Build
- Patch version: Fix
- Minor: New, Update, Upgrade
- Major: Breaking

If at least one breaking commit since last release we tag as *major*.

Else, if at least one new, update or upgrade commit we tag as *minor*.

Else, if fix we tag as *patch*.

Else, if docs or build we don't need to do a release.


### Run

`npm run release:<major|minor|patch>`

Run it on an up-to-date `master` with a clean working tree. The scripts do not switch branches or pull, and `postversion` pushes the current branch.

**Issues**:
1. Does not work in Windows

#### What's happening?
1. npm run preversion
   1. npm ci
1. npm run version
   1. npm run dist (generate distribution js, css and design tokens)
   1. npm run build (build the docs site)
1. git commit -m 'build: release <major|minor|patch> version <x.x.x>' and git tag v<x.x.x>
1. npm run postversion
   1. git push -u origin <current branch> --follow-tags (git version tag inline with npm version)
   1. npm publish (publish to global npm repo)
