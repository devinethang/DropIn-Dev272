# Sprint 4 Closeout — DropIn

**Sprint dates:** <Wed, 12/02> – <Tue, 12/08>

**Closeout issue:** #101

**Board:** [Link to the GitHub Project](https://github.com/users/devinethang/projects/4/views/1)

**Attendees at closeout:** devinethang, MM-109

## 1. Sprint goal and outcome

**Goal:** Finalize the application through integration, testing, documentation, and final refinements, including:

- Conduct User Acceptance Testing (UAT) on real phones.
- Perform regression testing on existing application functionality.
- Verify email invitation functionality.
- Resolve the outstanding keyboard obstruction on the Invites screen.
- Complete automated testing and verify code quality checks.
- Finalize UI consistency, accessibility, and application polish.
- Finalize the README and project documentation.
- Update the Software Development Plan.
- Prepare the final application release.
- Prepare the final presentation and application demo.

**Outcome:** <Met> — The team successfully completed final application testing, resolved the outstanding keyboard obstruction, improved UI consistency, and introduced customizable appearance settings. Two rounds of User Acceptance Testing were conducted and documented. The team finalized the project documentation, updated the Software Development Plan, prepared the presentation and application demonstration, and merged the final application into main through a reviewed pull request. The final application was released and tagged v1.0.0.

## 2. Completed

| Issue | Title | Owner | PR | Reviewer |
| ----- | ----- | ----- | --- | -------- |
| #75 | Final application testing and quality assurance | Entire team | #87, #91 | devinethang, alexmorari7 |
| #76 | Finalize UI and application polish | Entire team | #85, #86, #94 | devinethang, MM-109 |
| #77 | Finalize README and project documentation | devinethang, MM-109 | #91, #97, #99 | alexmorari7, devinethang, MM-109 |
| #78 | Prepare final presentation and demo | Entire team | #98 | jordangatewood28 |
| #88 | Fix keyboard obstruction on Invites screen | alexmorari7 | #89 | MM-109 |
| #90 | Wireframe updates | alexmorari7 | #95 | MM-109 |
| #92 | README updates | devinethang | #98 | jordangatewood28 |

PR #96 documented the second round of User Acceptance Testing conducted by MM-109. The pull request was closed because its documentation was incorporated into PR #91.

PR #93 was closed and replaced by PR #98.

All 11 merged pull requests received approval before merging.

PR #96 documented the second round of User Acceptance Testing conducted by MM-109. The pull request was closed because its documentation was incorporated into PR #91.

PR #93 was closed and replaced by PR #98.

## 3. Unfinished or carried over

No outstanding blocking issues or carryover assignments remain.

The email invitation issue identified during Sprint 3 was addressed by alexmorari7 through PR #84 on the final night of Sprint 3. The fix ensured that invitations remained accessible within the application even when email delivery failed.

The remaining keyboard obstruction on the Invites screen was resolved during Sprint 4.

## 4. Bugs and blockers

| Issue | Title | Impact (blocking / moderate / minor) | Owner | Status |
| ----- | ----- | ------------------------------------ | ----- | ------ |
| #88 | Keyboard obstruction on Invites screen | moderate | alexmorari7 | Fixed in PR #89 |

The keyboard obstruction identified during User Acceptance Testing was resolved in PR #89.

Email invitation functionality was verified during Sprint 4 regression testing.

A second round of User Acceptance Testing was conducted with two external users. Both users successfully tested all nine user stories, completing 18 test executions with a 100% pass rate. No additional usability, functional, or blocking issues were reported during this round.


## 5. Retrospective

**What worked well**

- Team members communicated and collaborated effectively throughout the final sprint.
- Team members supported one another when challenges arose and worked together to find solutions.
- Everyone contributed to preparing the application for the final submission and presentation.
- The team maintained a consistent review process, with all merged pull requests receiving approval.
- Team members demonstrated accountability by testing and documenting their work before merging.
- The team remained receptive to feedback and used it to improve the application.
- Compared to earlier sprints, the team demonstrated growth in collaboration, technical knowledge, and problem-solving.
- The team maintained a shared commitment to delivering a functional and polished application.

**What did not work well**

- Authentication issues encountered during final testing required additional troubleshooting and verification in Supabase
- Final UI refinements and documentation updates continued close to the submission deadline.
- The prerecorded application demonstration was completed before the final appearance settings were introduced.

**Kudos**

- alexmorari7: For resolving the keyboard obstruction on the Invites screen, implementing appearance settings and dark mode, and creating updated wireframes and user flows that accurately reflect the final application. His technical knowledge, creativity, and willingness to support the team contributed to the successful completion of the project.
- devinethang: For coordinating the final application release, updating project documentation and the database schema, preparing the presentation and demonstration, and managing the team's progress throughout the project.
- Mumtaas: For saving one of our early sprints, ensuring everyone knew what was needed each week, taking over and making sure the user testing was finished, and delivering an amazing final front end.

**Action items for final submission**

| Action | Owner | Done by |
| ------ | ----- | ------- |
| Confirm all four code quality checks pass on the final tagged commit | Entire team | 12/08 |
| Submit the final application and required documentation | Entire team | 12/08 |
| Complete the Sprint 4 closeout and documentation | MM-109, devinethang | 12/08 |

## 6. Final release and project handoff

The final application includes:

- User authentication, registration, and email verification.
- Persistent user sessions.
- Game discovery, creation, joining, and leaving functionality.
- Game details and My Games functionality.
- Email and in-app invitations.
- Real-time in-app messaging.
- User profile and account management.
- Profile photo upload and camera functionality.
- Sign Out and Delete Account functionality.
- Pull-to-refresh functionality.
- Light, dark, and system appearance settings.

**Quality assurance results**

- Two rounds of User Acceptance Testing were completed and documented.
- User Acceptance Testing was conducted on physical devices.
- Second-round UAT: 18 out of 18 test executions passed.
- Second-round UAT pass rate: 100%.
- Manual regression testing passed.
- Appearance settings and theme persistence testing passed.
- VoiceOver navigation and selected accessibility checks passed.
- TypeScript checks passed during the final feature review.
- ESLint checks passed during the final feature review.
- Jest: 7 test suites and 27 tests passed during the final feature review.
- Outstanding blocking bugs were resolved.

**Final release**

- Final merge: PR #100
- Release branch: main
- Release tag: v1.0.0
- Release date: December 8, 2026
- Final release link: [v1.0.0](https://github.com/devinethang/DropIn-Dev272/releases/tag/v1.0.0)

Sprint 4 concludes the development of Drop In. The team successfully completed the five-week development plan and delivered a functional mobile application that meets the project's core objectives.

No additional sprints are planned.

## 7. Hours (team total, approximate)

| Member | Hours | Focus |
| ------ | ----- | ----- |
| devinethang | 6 | Project management, user stories, README updates, database schema updates, UAT documentation, PR reviews, final presentation, application release |
| MM-109 | 4 | UI consistency, email invitation branding, Expo dependency resolution, user acceptance testing, regression testing, accessibility testing, PR reviews, Software Development Plan, final presentation, Sprint closeout |
| jordangatewood28 | 3 | PR reviews, team meetings, final project preparation |
| alexmorari7 | 6 | Keyboard obstruction bug fix, dark mode and appearance settings, wireframe updates, PR reviews, team meetings |

Total Hours: 19
