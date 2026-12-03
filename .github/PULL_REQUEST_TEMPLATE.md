<!-- .github/PULL_REQUEST_TEMPLATE.md -->
## Description
<!-- Link issue: Fixes #123, Closes #456, Refs #789 -->
Fixes #

## Type of Change
- [ ] 🐛 Bug Fix (non-breaking change fixing an issue)
- [ ] ✨ New Feature (non-breaking change adding functionality)
- [ ] 💥 Breaking Change (fix/feature causing existing behavior to change)
- [ ] 📝 Documentation Update
- [ ] ♻️ Refactor / Code Quality (no functional change)
- [ ] ⚡ Performance Improvement
- [ ] 🔧 Chore / Build / CI / Dependencies
- [ ] 🔒 Security Fix

## Area Affected
- [ ] Authentication / Auth
- [ ] Donors / Map / Search
- [ ] Requests / SOS / Tracking
- [ ] Dashboard / Profile / Certificates
- [ ] Admin Panel
- [ ] API / Backend / Database
- [ ] PWA / Service Worker / Push
- [ ] UI / Design System / CSS
- [ ] CI/CD / Docker / Deploy
- [ ] Tests / Tooling

## Testing Done
<!-- Required for all non-docs PRs -->
- [ ] **Unit Tests Pass** (`vendor/bin/phpunit` / `npm run test:unit`)
- [ ] **Static Analysis Pass** (`vendor/bin/phpstan analyse` / `npm run lint`)
- [ ] **Code Style Pass** (`vendor/bin/php-cs-fixer fix --dry-run` / `npm run format:check`)
- [ ] **E2E Tests Pass** (`npm run test:e2e` — Playwright)
- [ ] **Manual Testing** (describe below)

### Manual Test Steps
1. 
2. 
3. 

### Screenshots / Video (UI Changes)
<!-- Drag & drop or Loom link -->

## Checklist
- [ ] My code follows the project's [Coding Standards](../CONTRIBUTING.md#coding-standards)
- [ ] I have **self-reviewed** my own diff (GitHub Files Changed tab)
- [ ] I have added/updated **tests** covering new logic/edge cases
- [ ] I have updated **documentation** (README, CHANGELOG, code comments, API docs)
- [ ] I have added **DB migrations** (if schema changed) — `db/schema.sql` updated
- [ ] No `console.log`, `var_dump`, `dd()`, `die()` left in code
- [ ] No hardcoded secrets / localhost URLs
- [ ] Accessibility verified (Keyboard nav, ARIA labels, Color contrast)
- [ ] Responsive verified (375px, 768px, 1440px)
- [ ] Dark Mode verified
- [ ] PWA Offline behavior verified (if touching SW/Cache)
- [ ] **CHANGELOG.md** updated under `[Unreleased]` section

## Deployment Notes
<!-- Any special steps? DB backup? Config change? Feature flag? -->
- [ ] Requires `composer install` (new deps)
- [ ] Requires `npm ci && npm run build` (asset changes)
- [ ] Requires DB migration (`mysql < db/schema.sql`)
- [ ] Requires Env Var changes (update `.env.example` + Server)
- [ ] Requires Cache Clear (`php artisan cache:clear` / Redis FLUSH)

## Related PRs / Issues
<!-- Link related PRs or follow-up work -->
