# Software Development Plan

**Project:** Drop In  
**Platform:** React Native with Expo  
**Timeline:** 5 Weeks  
**Team Members:** [devinethang](https://github.com/devinethang), [alexmorari7](https://github.com/alexmorari7), [jordangatewood28](https://github.com/jordangatewood28), [MM-109](https://github.com/MM-109)

---

## 1. Project Overview

This project aims to develop a mobile application that connects people through sports by helping them discover, organize, and participate in local recreational sports games.

Users will be able to explore available games, view game details, create games, and join or leave activities. The app also supports user profile functionality, email invitations for friends and family, real-time in-app messaging between players, and customizable appearance settings.

### Problem

People may have difficulty finding others to play recreational sports or organizing games with enough participants.

### Target Users

- **Recreational Player:** A college student who enjoys playing volleyball but struggles to find enough people to organize a game.
- **Game Organizer:** Someone who wants to organize recreational sports games and invite friends, family, or other players to participate.

### Purpose

To make it easier for people to connect through recreational sports by discovering, organizing, and participating in local games.

### Objectives

- Develop a functional mobile application for recreational sports.
- Allow users to discover, create, join, and leave games.
- Provide an accessible and straightforward navigation experience.
- Allow users to personalize and manage their accounts.
- Support email invitations and real-time communication between players.
- Store game information remotely and maintain relevant user preferences locally.
- Validate the application's functionality through testing and quality assurance.
- Demonstrate effective collaboration, version control, and project management.

### Required Features

- Navigation with Expo Router: tabs, a stack, and at least one dynamic route.
- At least four screens.
- At least two forms with validation.
- Remote data storage using Supabase.
- Data fetching and caching through TanStack Query.
- Local persistence using AsyncStorage.
- At least one advanced feature.
- Automated tests and Week 6 quality tooling.

### Core Application Features

1. **Explore Games:** Browse available recreational sports games and search for activities.
2. **Create Game:** Organize recreational sports games with relevant details.
3. **Game Participation:** View game information and join or leave games.
4. **User Authentication:** Allow users to register, verify their email, sign in, and maintain authenticated sessions.
5. **Email Invitations:** Invite friends and family to participate in games using email addresses.
6. **My Games:** View games created or joined by the user.
7. **Real-Time Messaging:** Allow players to communicate through in-app messages.
8. **User Profile:** Allow users to view and update their account information, upload and update profile photos, sign out, and delete their accounts.
9. **Appearance Settings:** Allow users to customize the application theme, support system appearance preferences, and maintain their selected preference across application restarts.

---

## 2. MVP Scope

### In Scope

- Home screen with search, upcoming games, and navigation to New Game and My Games.
- Game discovery for recreational sports.
- Game details including sport, date, time, location, and description.
- Create Game form with validation.
- User registration, email verification, and authentication.
- Join and Leave Game functionality.
- My Games screen.
- Email invitations for friends and family.
- Real-time in-app messaging.
- User profile with profile photo upload, Sign Out, and Delete Account functionality.
- Appearance settings and dark mode support.
- Remote game storage and data retrieval.
- Local persistence for selected user preferences.
- Navigation, loading states, error handling, and testing.

### Out of Scope

- Sports watch parties.
- Live sports scores and match statistics.
- Ticket purchasing and payment processing.
- Video calls.
- Advanced social networking features beyond planned messaging and invitations.
- Complex tournament management.

---

## 3. Week-by-Week Plan

### Week 1: Planning and Setup (Sprint 0)

**Planned Work**

- Define project scope, target users, and application goals.
- Confirm team responsibilities and communication methods.
- Finalize the software development plan.
- Create wireframes and a user-flow diagram.
- Set up the GitHub repository and Project board.
- Configure branches, collaborators, and code-quality tooling.
- Identify required libraries and data structures.
- Review planning deliverables and verify that initial acceptance criteria are defined.

**Deliverables**

| Deliverable | Owner |
|---|---|
| Software Development Plan | `MM-109` |
| Wireframes and user-flow diagram | `alexmorari7`, with team feedback |
| GitHub repository and Project board | Team, coordinated by `devinethang` |
| Initial testing requirements and acceptance criteria | `MM-109` |
| Sprint 0 QA and planning review | `MM-109` |

### Week 2: Navigation and Core Screens (Sprint 1)

**Planned Work**

- Implement the Home screen and navigation structure.
- Build the Explore screen with game discovery and search.
- Create the Game Details screen.
- Add the My Games and Invites screen structures.
- Create the Create Game screen structure.
- Establish reusable UI components and consistent styling.
- Test navigation, screen rendering, form validation, and interactions.
- Document bugs and verify fixes.

**Deliverables**

| Deliverable | Owner |
|---|---|
| Functional Expo Router navigation structure | `MM-109`, `jordangatewood28` |
| Home (Discover) and Explore screens | `MM-109`, `jordangatewood28` |
| Game Details and Create Game screen structures | `MM-109` |
| My Games screen structure | `alexmorari7` |
| Invites screen structure | `MM-109` |
| Reusable UI components and consistent styling | `MM-109`, `jordangatewood28` |
| Responsive layouts and accessibility for core screens | `devinethang`, `jordangatewood28` |
| Wireframe consistency review | `devinethang`, `alexmorari7` |
| Sprint 1 QA: Navigation and core screen functionality | `MM-109`, `devinethang` |

### Week 3: Authentication and Game Management (Sprint 2)

**Planned Work**

- Configure Supabase integration and define game data structures.
- Implement functional user sign-in and authentication.
- Connect Create Game to Supabase for saving newly created games.
- Implement remote game retrieval using TanStack Query.
- Implement Join and Leave Game functionality.
- Update participation records and display participation status.
- Establish the initial data files and supporting structure for real-time messaging.
- Establish the initial data files and supporting structure for email invitations.
- Test authentication, game creation, participation, and remote data integration.
- Document bugs and verify fixes.

**Deliverables**

| Deliverable | Owner |
|---|---|
| Supabase event data integration | `alexmorari7` |
| User sign-in and authentication | `MM-109` |
| Create Game and Supabase integration | `alexmorari7` |
| Join and Leave Game functionality | `devinethang` |
| Initial real-time messaging structure | `devinethang` |
| Initial email invitation structure | `jordangatewood28` |
| Sprint 2 QA: Authentication and game management functionality | `MM-109`, `jordangatewood28` |

**Sprint Goal**

Implement functional authentication, remote game creation and retrieval, and game participation while preparing the supporting structures for future messaging and email invitations.

**Due Date:** November 24, 2026

### Week 4: User Profile and Communication (Sprint 3)

**Planned Work**

- Create a user profile screen and integrate it into the app navigation.
- Display authenticated user account information.
- Allow users to update their username and bio.
- Implement profile photo upload and updates using Supabase Storage.
- Implement Sign Out and Delete Account functionality.
- Build upon the messaging structure established during Sprint 2.
- Implement real-time in-app messaging using Supabase.
- Develop the messaging interface and connect it to backend data.
- Build upon the email invitation structure established during Sprint 2.
- Implement email invitations for friends and family.
- Associate invitations with selected games and include game details in invitation emails.
- Handle loading, validation, success, and error states where applicable.
- Test user profile, real-time messaging, and email invitation functionality.
- Perform regression testing and verify code quality checks.
- Document bugs and verify fixes.
- Resolve outstanding email invitation QA findings from Sprint 2.
- Update `schema.sql` and README based on professor feedback.
- Implement pull-to-refresh functionality.

**Deliverables**

| Deliverable | Owner |
|---|---|
| User profile and account management | `MM-109` |
| Real-time in-app messaging | `devinethang` |
| Email invitation functionality | `alexmorari7`, `jordangatewood28` |
| Sprint 3 QA: User profile and communication functionality | `MM-109` |
| Update schema.sql to reflect Supabase tables | `devinethang` |
| Update README | `devinethang` |
| Pull-to-refresh functionality | `jordangatewood28`, `devinethang` |
| Sprint 3 closeout | `MM-109` |

**Sprint Goal**

Implement a functional user profile with account management features while expanding the real-time messaging and email invitation structures established during Sprint 2.

**Due Date:** December 1, 2026

**Holiday Alert**

Sprint 3 falls during Thanksgiving week. The team acknowledges that members may have limited availability due to holiday commitments.

### Week 5: Final Testing, Polish, and Release (Sprint 4)

**Planned Work**

**Final Application Testing and Quality Assurance**

- Conduct User Acceptance Testing (UAT) for every user story on real phones.
- Have at least three user stories tested by someone outside the team.
- Document UAT results in `docs/uat.md`, including the user story, testing steps, expected result, actual result, and issue number where applicable.
- Perform final regression testing on all existing application functionality.
- Complete automated testing for validators, pure helpers, and application screens.
- Ensure every screen has at least one happy-path test using a mocked API.
- Document identified defects as GitHub issues using the Bug Report template.
- Label bugs according to severity: `blocker`, `major`, or `minor`.
- Resolve all blocker bugs and resolve or explicitly defer major bugs in Known Issues.
- Add automated tests for at least two bugs fixed during the sprint.
- Implement error boundaries on the root layout and screens that render remote data.
- Verify that ESLint, Prettier, TypeScript, and Jest checks pass on both `develop` and `main`.
- Record regression testing results in the Sprint 4 closeout document.
- Merge `develop` into `main` through a reviewed pull request.
- Tag the final application commit `v1.0.0`.

**Finalize UI and Application Polish**

- Review and improve UI consistency across all screens.
- Review application usability, accessibility, and responsive layouts.
- Verify loading, empty, success, and error states across the application.
- Ensure buttons and user interactions provide appropriate feedback.
- Review the application icon and splash screen.
- Implement appearance settings and dark mode support.
- Verify theme consistency, system appearance support, and persistence across application restarts.
- Remove unnecessary debug logs.
- Resolve identified UI inconsistencies.
- Update application wireframes to reflect the final user flow.

**Finalize README and Project Documentation**

- Update the README to reflect the completed application.
- Include the application name and description.
- Include screenshots or a GIF demonstrating the application.
- Document application setup instructions, including dependencies, backend configuration, and environment variables.
- Verify setup instructions using a clean clone.
- Update team members and responsibilities where applicable.
- Document known issues with their corresponding GitHub issue numbers.
- Update the Software Development Plan to reflect the final application.
- Consolidate user acceptance testing results into `docs/uat.md`.
- Review supporting project documentation for consistency.

**Prepare Final Presentation and Demo**

- Prepare the final presentation slides.
- Establish the application demonstration path.
- Coordinate presentation responsibilities among team members.
- Rehearse the final presentation and application demonstration.
- Prepare a prerecorded application demonstration for the final presentation.
- Record a 60–90 second backup demonstration video.
- Include the backup demonstration video in `docs/` or provide a link in the README.

**Deliverables**

| Deliverable | Owner |
|---|---|
| Final application testing and quality assurance | Entire team |
| Finalize UI and application polish | Entire team |
| Appearance settings and dark mode | `alexmorari7` |
| Final application wireframes | `alexmorari7` |
| Finalize README and project documentation | `devinethang`, `MM-109` |
| Prepare final presentation and demo | Entire team |

**Sprint Goal**

Finalize the feature-complete Drop In application through comprehensive testing, bug resolution, UI improvements, appearance settings, project documentation, and presentation preparation. Ensure that the application is stable and ready for the final release.

**Due Date:** December 8, 2026

---

## 4. Success Criteria

| Success Criterion | Measurement | Primary Owner |
|---|---|---|
| Navigation works correctly | Users can navigate between all required screens without errors | `MM-109`, `jordangatewood28` |
| User authentication works | Users can register, verify their email, sign in, and maintain authenticated sessions | `MM-109` |
| Game creation works | Valid submissions are saved to Supabase; invalid submissions display errors | `alexmorari7` |
| Game data integration works | Games are retrieved from Supabase and displayed correctly | `alexmorari7` |
| Game participation works | Joining or leaving a game updates participation records | `devinethang` |
| User profile works | Users can view and update their account information, upload and update profile photos, sign out, and delete their accounts | `MM-109` |
| Email invitations work | Users can invite friends and family through email with the correct game information | `alexmorari7`, `jordangatewood28` |
| Real-time messaging works | Players can send and receive messages with updates appearing in real time | `devinethang` |
| Appearance settings work | Users can change the application theme and maintain their selected preference across restarts | `alexmorari7` |
| Application quality | Automated tests and required quality checks pass | Entire team |
| Sprint QA coverage | Each sprint includes a dedicated QA issue, documented results, and verification of completed functionality | `MM-109`, `jordangatewood28` |
| User experience | Screens follow consistent styling and provide clear feedback | Entire team |

QA testing and UI consistency will take place throughout development rather than only during the final sprint. Each sprint will include a dedicated QA issue to verify completed features, document bugs, and retest fixes. Features that remain incomplete will be documented and carried forward rather than marked as successfully tested.

---

## 5. Tools & Libraries

| Tool or Library | Purpose |
|---|---|
| React Native / Expo | Mobile application development |
| TypeScript | Type-safe application code |
| Expo Router | Screen navigation, tabs, stack navigation, and dynamic routes |
| Supabase | Remote database, authentication, backend services, and real-time messaging |
| Supabase Storage | Profile photo storage |
| Supabase Edge Functions | Backend operations and email invitation delivery |
| TanStack Query | Remote data fetching, caching, and synchronization |
| AsyncStorage | Local persistence and user preferences |
| React Hook Form and Zod | Form management and validation |
| Expo Image Picker | Profile photo selection and camera access |
| Jest and React Native Testing Library | Automated testing |
| ESLint and Prettier | Code quality and formatting |
| Husky | Pre-commit quality checks |
| GitHub Projects | Task management and sprint tracking |
| GitHub Pull Requests | Code review and controlled merging |
| Microsoft Teams | Team communication, meetings, and progress updates |
| Resend | Sending game invitations to recipient email addresses |

---

## 6. Data

The application uses Supabase for remote data storage, authentication, profile photo storage, and real-time messaging.

TanStack Query manages remote data fetching, caching, and synchronization. AsyncStorage maintains authenticated sessions and selected user preferences locally.

The database structure and supporting SQL files are documented below:

- [Database Schema](supabase/schema.sql)
- [Invitations Schema](supabase/invitations.sql)
- [Game Host Trigger](supabase/add-game-host-trigger.sql)

Additional backend setup instructions and required environment variables are documented in the [README](README.md).

---

## 7. Sprint Planning & Team Meetings

**Sprint Duration:** 1 week

**Kickoff Meeting:** Every Wednesday during the team's agreed meeting time.

**Stand-Up Meetings:** At least two progress check-ins each week, using Microsoft Teams.

**Midweek Sync:** Optional working session to address blockers and integration issues.

**Sprint Review and Retrospective:** Review completed features, demonstrate functionality, identify problems, and plan improvements for the next sprint.

### Task Management

All tasks will be tracked through GitHub Projects. Each issue will include a description, acceptance criteria, an assigned owner, and an appropriate label.

The Project board will use the following columns:

1. Backlog
2. Ready
3. In Progress
4. In Review
5. Done

Each sprint will include a dedicated QA issue. Testing will focus on the functionality delivered during that sprint, including validation, navigation, error handling, and regression testing where applicable.

### Definition of Done

A task is considered complete when its acceptance criteria are met, required checks pass, the functionality has been tested, and the pull request has received the required review and has been merged.

QA issues are complete when the planned tests have been performed, results are documented, identified bugs are reported, and available fixes have been retested. Unresolved defects and incomplete features will be tracked for follow-up.

### Communication Tools

Microsoft Teams is the team's agreed communication platform for meetings, progress updates, and discussing blockers.

---

## 8. Team Roles

### Project Manager and UI/UX Designer: `devinethang`

**Primary Responsibilities**

- Coordinate project timelines, meetings, and deliverables.
- Maintain the GitHub Project board and sprint planning.
- Create and refine wireframes and user flows.
- Review UI consistency and user experience.
- Help ensure the project remains within scope.
- Support game participation and email invitation development.

### Frontend Developer and Secondary QA: `jordangatewood28`

**Primary Responsibilities: Frontend Development**

- Implement screens, navigation, and reusable UI components.
- Develop user-facing forms and interactions.
- Connect frontend components to backend services.
- Develop the real-time messaging interface and support its integration.
- Address frontend bugs and usability issues.

**Secondary Responsibilities: Quality Assurance**

- Test assigned screens and user interactions.
- Identify and document bugs.
- Support automated and manual testing.
- Review changes for regressions.
- Assist with sprint QA, integration, and final testing.

### Backend Developer and Secondary UI/UX Designer: `alexmorari7`

**Primary Responsibilities: Backend Development**

- Design and maintain the Supabase database.
- Implement data retrieval and modification operations.
- Support game creation and participation functionality.
- Develop backend functionality for real-time messaging and email invitations.
- Manage backend integration and data integrity.

**Secondary Responsibilities: UI/UX Design**

- Create and refine application wireframes.
- Support screen layouts and user-flow design.
- Review visual consistency across screens.
- Collaborate with frontend developers to align implementation with approved wireframes.
- Identify usability improvements and accessibility concerns.
- Implement appearance settings and dark mode support.

### QA / Tester and Secondary Frontend Developer: `MM-109`

**Primary Responsibilities: QA and Testing**

- Define test cases and acceptance criteria.
- Coordinate dedicated QA testing for each sprint.
- Test screens, navigation, forms, and user interactions.
- Identify, document, and reproduce bugs.
- Run automated tests and quality checks.
- Review changes for regressions throughout development.
- Coordinate final regression testing before submission.
- Conduct and document user acceptance testing.

**Secondary Responsibilities: Frontend Development**

- Develop assigned frontend screens and navigation.
- Build reusable UI components and maintain consistent styling.
- Implement frontend interactions and screen layouts.
- Support frontend integration and resolve assigned issues.
- Implement user authentication and user profile functionality.
- Collaborate with the team on frontend development and code reviews.

Each member will also provide additional support through code reviews, testing, documentation, or troubleshooting as agreed by the team.

---

## 9. Version Control Workflow

| Item | Policy |
|---|---|
| Main Branch | Stable releases, updated from `develop` at the end of each sprint |
| Develop Branch | Ongoing development and the repository's default branch |
| Feature Branches | Separate branches for assigned issues, created from `develop` |
| Pull Requests | All changes are submitted through pull requests targeting `develop` and reviewed by at least one teammate who did not author the changes |
| Branch Protection | Both `main` and `develop` require pull requests and at least one approving review; direct pushes and bypassing are not allowed |
| Merge Policy | Use merge commits to preserve individual commit histories |
| Commit Message Style | Short, descriptive messages identifying the change |

**Commit Message Examples**

- `feat: add explore screen`
- `fix: correct event form validation`
- `docs: update software development plan`
- `test: add navigation tests`

### Quality Checks

Before merging, the team will verify that the required checks pass:

- ESLint: `pnpm lint`
- Prettier: `pnpm format:check`
- TypeScript: `pnpm exec tsc --noEmit`
- Automated tests: `pnpm test`

All pull requests require at least one approving review before merging.

### Final Release

The final application will be merged from `develop` into `main` through a reviewed pull request.

The final application commit will be tagged `v1.0.0` after the required quality checks have passed. The tagged commit will serve as the final application release submitted for grading.
