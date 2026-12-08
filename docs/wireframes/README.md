# Wireframes

Low-fidelity wireframes for every screen in the current DropIn app, plus a user-flow diagram. Updated in Sprint 4 to match the app (#90): page headers removed, missing screens added, and every screen redrawn from the app as it is now.

## Files

| File | Screen | Route (Expo Router) | Navigation |
|---|---|---|---|
| [sign-in.png](./sign-in.png) | Sign in | `src/app/sign-in.tsx` | Stack, shown when signed out |
| [register.png](./register.png) | Register | `src/app/register.tsx` | Stack, from Sign in |
| [home.png](./home.png) | Home | `src/app/(tabs)/index.tsx` | Tab 1 |
| [explore-games.png](./explore-games.png) | Explore (search and sport filters) | `src/app/(tabs)/explore.tsx` | Tab 2 |
| [my-games.png](./my-games.png) | My Games, Joined | `src/app/(tabs)/my-games.tsx` | Tab 3 |
| [my-games-hosting.png](./my-games-hosting.png) | My Games, Hosting (Cancel game) | `src/app/(tabs)/my-games.tsx` | Tab 3 |
| [messages.png](./messages.png) | Messages (user search, recent conversations) | `src/app/(tabs)/messages.tsx` | Tab 4 |
| [chat.png](./chat.png) | Chat | `src/app/messages/[id].tsx` | Pushed, dynamic route |
| [invites.png](./invites.png) | Invites (received invites, invite a player) | `src/app/(tabs)/invites.tsx` | Tab 5 |
| [profile.png](./profile.png) | Profile (photo, About Me, Dark Mode, Account) | `src/app/(tabs)/profile.tsx` | Tab 6 |
| [game-detail.png](./game-detail.png) | Game detail, not joined (Join Game) | `src/app/game/[id].tsx` | Pushed, dynamic route |
| [game-detail-joined.png](./game-detail-joined.png) | Game detail, joined or hosting (Leave Game) | `src/app/game/[id].tsx` | Pushed, dynamic route |
| [create-game.png](./create-game.png) | New Game | `src/app/create.tsx` | Pushed |
| [user-flow.png](./user-flow.png) | User-flow diagram | | |

## Tool used

HTML mockups in a consistent grayscale style, exported to PNG at iPhone size (390 × 844 points, 2× resolution).

## User flow

- **Signed out:** Sign in and Register. The root layout sends signed-out users to Sign in.
- **Tabs:** Home, Explore, My Games, Messages, Invites, Profile.
- **Pushed screens:** Game detail (tap a game card on Home, Explore, My Games or an invite), New Game (New Game on Home), and Chat (open a conversation on Messages).
- **Dynamic routes:** `game/[id]` uses the game's ID, and `messages/[id]` uses the other user's ID.
- **Game detail** has two versions: Join Game if you're not in the game, and Leave Game once you've joined or are hosting it.
- **Invites:** invite a player by email to any upcoming game you host or joined. Accepting a received invite adds the game to My Games › Joined.
- **Profile:** Sign Out returns to Sign in. The Dark Mode switch changes the app's theme.
- Empty states are shown as dashed boxes.
