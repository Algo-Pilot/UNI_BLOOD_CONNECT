<!-- .github/ISSUE_TEMPLATE/bug_report.md -->
---
name: 🐛 Bug Report
description: Report a reproducible bug or regression
title: "[Bug]: "
labels: ["bug", "triage"]
assignees: []
body:
  - type: markdown
    attributes:
      value: |
        Thanks for reporting! Please fill out the sections below **completely**.
        Incomplete reports may be closed without investigation.

  - type: checkboxes
    id: prerequisites
    attributes:
      label: Prerequisites
      description: Confirm you have done the following
      options:
        - label: I have searched [existing issues](https://github.com/khaulnayak/uni-blood-connect/issues) for duplicates
          required: true
        - label: I am using the latest version (main branch / latest release)
          required: true
        - label: I have cleared browser cache / tried incognito mode
          required: true

  - type: textarea
    id: summary
    attributes:
      label: Summary
      description: Clear, one-sentence description of the bug
      placeholder: "e.g., Donor map markers disappear when filtering by blood group O-"
    validations:
      required: true

  - type: textarea
    id: steps
    attributes:
      label: Steps to Reproduce (Numbered)
      description: Minimal, precise steps. Include exact clicks/inputs.
      placeholder: |
        1. Go to '/donors'
        2. Open 'Blood Group' dropdown
        3. Select 'O-'
        4. Observe map markers
      value: |
        1. 
        2. 
        3. 
    validations:
      required: true

  - type: textarea
    id: expected
    attributes:
      label: Expected Behavior
      description: What should happen?
      placeholder: "Markers for O- donors should appear on the map."
    validations:
      required: true

  - type: textarea
    id: actual
    attributes:
      label: Actual Behavior
      description: What actually happens? (Error messages, blank screen, wrong data)
      placeholder: "Map shows no markers. Console shows: 'Uncaught TypeError: Cannot read properties of undefined'"
    validations:
      required: true

  - type: dropdown
    id: severity
    attributes:
      label: Severity
      description: Impact on users
      options:
        - Critical (Data loss, Security, Payment broken, App unusable)
        - High (Major feature broken, no workaround)
        - Medium (Feature partially broken, workaround exists)
        - Low (Minor UI glitch, cosmetic)
      default: 2
    validations:
      required: true

  - type: dropdown
    id: area
    attributes:
      label: Affected Area
      options:
        - Authentication / Login / Register
        - Donor Registry / Map / Search
        - Blood Requests / SOS / Tracking
        - Dashboard / Profile / Certificates
        - Admin Panel / User Management
        - PWA / Offline / Push Notifications
        - API / Backend / Database
        - CI/CD / Deployment / Docker
        - Other
    validations:
      required: true

  - type: input
    id: environment
    attributes:
      label: Environment
      description: Where does this happen?
      placeholder: "Production (blood.khaulnayak.com) / Staging / Local Docker / Localhost"
    validations:
      required: true

  - type: textarea
    id: browser
    attributes:
      label: Browser & Device
      description: Paste output of `navigator.userAgent` or describe
      placeholder: |
        Chrome 125.0 / Windows 11 / Desktop
        Safari 17.4 / iOS 17.4 / iPhone 15
    validations:
      required: true

  - type: textarea
    id: logs
    attributes:
      label: Console Logs / Network Errors / Server Logs
      description: Paste relevant errors. Use code blocks.
      render: shell
      placeholder: |
        [Error] Uncaught TypeError: Cannot read properties of undefined (reading 'lat')
            at DonorMap.renderDonors (DonorMap.js:142)
            at Store._notify (StateStore.js:45)

  - type: textarea
    id: screenshots
    attributes:
      label: Screenshots / Video
      description: Drag & drop or paste (Cmd+V). Loom/Video preferred for interactions.

  - type: textarea
    id: context
    attributes:
      label: Additional Context
      description: Config, recent changes, related PRs, workarounds tried.
      placeholder: "Started happening after PR #452 (map clustering refactor)."

  - type: checkboxes
    id: contribution
    attributes:
      label: Willing to Fix?
      options:
        - label: I can submit a PR for this
          required: false
