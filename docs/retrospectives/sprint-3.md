# Sprint 3 Closeout — DropIn

**Sprint dates:** <Wed, 11/25> – <Tue, 12/01>

**Closeout issue:** #79

**Board:** [Link to the GitHub Project](https://github.com/users/devinethang/projects/4/views/1)

**Attendees at closeout:** devinethang, MM-109

## 1. Sprint goal and outcome

**Goal:** Implement user profile and communication functionality, including:

- Implement user profile and account management functionality.
- Allow users to update their account information and profile photos.
- Implement Sign Out and Delete Account functionality.
- Implement real-time in-app messaging.
- Implement email invitation functionality.
- Resolve outstanding email invitation QA findings from Sprint 2.
- Update schema.sql and README based on professor feedback.
- Implement pull-to-refresh functionality.
- Test user profile and communication functionality.
- Document bugs and verify fixes.

**Outcome:** <Met> — The team successfully implemented user profile and account management, real-time in-app messaging, email invitation functionality, and pull-to-refresh functionality. The team also addressed professor feedback from previous sprints by updating the README and database schema. The outstanding email invitation findings from Sprint 2 were addressed during Sprint 3. However, two issues were identified during final QA testing and will carry over to Sprint 4 for resolution and verification.

## 2. Completed

| Issue | Title | Owner | PR | Reviewer |
| ----- | ----- | ----- | --- | -------- |
| #58 | User profile and account management | MM-109 | #69 | alexmorari7 |
| #59 | Real-time in-app messaging | devinethang | #73 | MM-109 |
| #60 | Email invitation functionality | alexmorari7, jordangatewood28 | #68 | devinethang |
| #61 | Test user profile and communication functionality | MM-109 | No change | alexmorari7 |
| #66 | Update schema.sql to reflect Supabase tables | devinethang | #70 | jordangatewood28 |
| #67 | Update README | devinethang | #71 | jordangatewood28 |
| #72 | Implement pull-to-refresh functionality | jordangatewood28, devinethang | #74 | MM-109 |

## 3. Unfinished or carried over

| Issue | Title | Owner | Status | Why, and what happens next |
| ----- | ----- | ----- | ------ | -------------------------- |
| #61 | Email invitation delivery | jordangatewood28, alexmorari7 | Carryover | Invitation records are created in Supabase, but email delivery fails. Investigate and resolve in Sprint 4. |
| #61 | Keyboard obstruction on Invites screen | jordangatewood28, alexmorari7 | Carryover | Resolve the keyboard obstruction during Sprint 4 UI polish. |

Email invitation functionality was implemented and merged into develop through PR #68. However, two issues were identified during final QA testing and will be addressed during Sprint 4.

## 4. Bugs and blockers

| Issue | Title | Impact (blocking / moderate / minor) | Owner | Status |
| ----- | ----- | ------------------------------------ | ----- | ------ |
| #66 | Update schema.sql to reflect Supabase tables | minor | devinethang | Fixed in PR #70 |
| #67 | Update README | minor | devinethang | Fixed in PR #71 |
| #61 | Email invitation delivery failure | blocking | jordangatewood28, alexmorari7 | Carryover to Sprint 4 |
| #61 | Keyboard obstruction on Invites screen | moderate | jordangatewood28, alexmorari7 | Carryover to Sprint 4 |

Issues #66 and #67 were identified through professor feedback from Sprints 1 and 2 and were addressed during Sprint 3.

## 5. Retrospective

**What worked well**

- Team members included documentation in their pull requests describing the changes they made.
- Team members performed code quality checks before submitting their pull requests.
- Team members were collaborative, spending over 140 minutes in Microsoft Teams meetings in addition to communicating outside of meetings.
- Team members shared their knowledge and helped each other complete their assigned responsibilities.
- Team members collaborated to resolve merge conflicts and maintain consistency across different features.
- Devin assisted Jordan in completing the pull-to-refresh functionality (#72).
- QA testing helped identify issues that will be addressed during Sprint 4.

**What did not work well**

- Email invitation delivery stopped working during final QA testing.
- The keyboard obstructed the view on the Invites screen.

**Kudos**

- alexmorari7: For helping Jordan complete the carryover email invitation assignment from Sprint 2, assisting the team with Supabase integration, contributing great ideas, and sharing his extensive knowledge of Supabase with the team. His willingness to share his knowledge and support other team members contributed to the team's success during Sprint 3.

**Action items for next sprint**

| Action | Owner | Done by |
| ------ | ----- | ------- |
| Final application testing and quality assurance (#75) | Entire team | 12/08 |
| Finalize UI and application polish (#76) | Entire team | 12/08 |
| Finalize README and project documentation (#77) | devinethang, MM-109 | 12/08 |
| Prepare final presentation and demo (#78) | Entire team | 12/08 |

## 6. Next sprint priorities

1. Conduct User Acceptance Testing (UAT) for all user stories on real phones.
2. Perform regression testing on existing application functionality.
3. Resolve outstanding email invitation QA findings from Sprint 3.
4. Complete automated testing and verify all code quality checks.
5. Implement error boundaries where required.
6. Finalize UI consistency, accessibility, and application polish.
7. Finalize the README and project documentation.
8. Prepare the final application release.
9. Prepare and rehearse the final presentation and application demo.

Sprint 4 will focus on testing, bug resolution, UI polish, documentation, and presentation preparation. No new application features will be introduced.

## 7. Hours (team total, approximate)

| Member | Hours | Focus |
| ------ | ----- | ----- |
| devinethang | 10 | Real-time messaging, database schema updates, README updates, pull-to-refresh functionality, project management, PR reviews, team meetings, Sprint closeout |
| MM-109 | 11 | User profile and account management, Supabase Storage, account deletion, username validation, QA testing, PR reviews, Software Development Plan, Sprint 4 planning, team meetings, Sprint closeout |
| jordangatewood28 | 5 | Email invitation functionality, pull-to-refresh functionality, PR reviews, team meetings |
| alexmorari7 | Not reported | Email invitation functionality, Supabase integration, database type updates, merge conflict resolution, PR reviews, team meetings |

Total Hours: 26

Alex's hours were not reported and are excluded from the total.
