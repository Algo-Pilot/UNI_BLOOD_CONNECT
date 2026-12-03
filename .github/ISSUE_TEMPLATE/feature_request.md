<!-- .github/ISSUE_TEMPLATE/feature_request.md -->
---
name: ✨ Feature Request
description: Propose a new feature or enhancement
title: "[Feature]: "
labels: ["enhancement", "needs-triage"]
assignees: []
body:
  - type: markdown
    attributes:
      value: |
        Thanks for the idea! Please provide enough detail for the team to estimate effort and impact.

  - type: checkboxes
    id: prerequisites
    attributes:
      label: Prerequisites
      options:
        - label: I have searched [existing issues](https://github.com/khaulnayak/uni-blood-connect/issues) and [discussions](https://github.com/khaulnayak/uni-blood-connect/discussions) for duplicates
          required: true
        - label: This is not a bug report (use the Bug Report template instead)
          required: true

  - type: textarea
    id: problem
    attributes:
      label: Problem Statement
      description: What user problem does this solve? Why is it painful today?
      placeholder: "Donors cannot see *which* hospital a request is for until they click the popup, slowing down response time."
    validations:
      required: true

  - type: textarea
    id: solution
    attributes:
      label: Proposed Solution
      description: Describe the feature/flow. Mockups/Figma links welcome.
      placeholder: "Add hospital name + distance badge directly on the map cluster marker tooltip."
    validations:
      required: true

  - type: textarea
    id: alternatives
    attributes:
      label: Alternatives Considered
      description: Other approaches you thought of (and why they're worse).
      placeholder: "1. List view only (loses spatial context). 2. Modal on hover (bad for mobile)."

  - type: dropdown
    id: area
    attributes:
      label: Primary Area
      options:
        - Donor Discovery / Map / Search
        - Emergency Request Flow
        - Donor Dashboard / Gamification
        - Admin Tools / Moderation
        - PWA / Offline / Notifications
        - API / Integrations (FB, SMS, WhatsApp)
        - Infrastructure / DevOps
        - Accessibility / i18n
        - Other
    validations:
      required: true

  - type: dropdown
    id: effort
    attributes:
      label: Estimated Effort (Gut Feeling)
      options:
        - XS (< 4 hrs) — Config/UI tweak
        - S (4-16 hrs) — Single component/API endpoint
        - M (2-5 days) — New feature module
        - L (1-2 weeks) — Major system change
        - XL (> 2 weeks) — Architectural shift
      default: 1

  - type: dropdown
    id: impact
    attributes:
      label: User Impact
      options:
        - Critical (Unblocks core workflow: Donate/Request)
        - High (Improves conversion/retention significantly)
        - Medium (Nice UX improvement)
        - Low (Polish/Edge case)
      default: 1

  - type: textarea
    id: acceptance
    attributes:
      label: Acceptance Criteria (Definition of Done)
      description: Checklist the PR must satisfy to close this issue.
      placeholder: |
        - [ ] Hospital name visible on marker hover/tap
        - [ ] Distance calculated client-side (Haversine)
        - [ ] Works on mobile (touch) and desktop (hover)
        - [ ] Accessible: ARIA labels, keyboard navigable
        - [ ] Unit test for distance utility
        - [ ] E2E test for map interaction
    validations:
      required: true

  - type: textarea
    id: mockups
    attributes:
      label: Mockups / Sketches / References
      description: Drag & drop images, Figma links, or reference apps.

  - type: checkboxes
    id: contribution
    attributes:
      label: Contribution
      options:
        - label: I am willing to implement this (assign me)
          required: false
        - label: I can help test/review the PR
          required: false
