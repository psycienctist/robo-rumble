# Robo Rumble Remix

Create a FULLY RUNNABLE, browser-based Robo Rumble battle simulator as a single self-contained project (HTML, CSS, and JavaScript in one file or clearly separated but ready to run locally by opening index.html in a browser).

Requirements:

1. Rendering and framework

- Use HTML5 Canvas (preferred) or a similar browser-native framework (no external build step required) for all visual rendering.

- The result must be directly runnable in a modern desktop browser with no additional tools beyond opening the HTML file.

2. Arena and camera

- Implement a 2D or 2.5D top-down or isometric arena with clear boundaries, a floor texture, and simple obstacles (e.g., pillars, barriers) that affect movement and line of sight.

- Add a dynamic camera system that:

  - Tracks the main action by centering on the midpoint between active robots.

  - Smoothly pans and zooms to keep all fighters visible during the match.

  - Optionally adds subtle camera shake or zoom-in on big hits or finishing moves.

3. Robots and animation

- Implement at least 4 distinct robot combatants.

- Each robot must have:

  - A visible, animated model (simple shapes are fine, but it must be clearly animated, not just static sprites).

  - Idle animations (subtle movement when not acting).

  - Movement animations (legs/tracks/wheels, body tilt, etc.).

  - Attack animations (wind-up, strike, follow-through for melee; muzzle flash for ranged if used).

- Robots should have visible orientation so we can tell where they are facing.

4. Combat styles and tactical behavior

Implement AI behaviors for the following combat styles. These can be different robots or behavioral modes, but they must be clearly distinct:

- Kung Fu: Fast, agile, prioritizes dodging and quick combos. Circles opponents, looks for flank or back attacks, and chains multiple light hits.

- Wrestler: Focuses on grapples, throws, and close-range control. Tries to close distance, body-block, and pin enemies against walls or obstacles.

- Boxer: Emphasizes footwork, jabs, and heavy finishing punches. Maintains mid-range, uses in-and-out movement, and looks for counterattacks after dodging.

- Brawler: Aggressive, high-risk, high-damage style. Rushes opponents, prioritizes big hits even at the cost of taking damage, occasionally over-commits.

- Martial Arts (hybrid): Adaptive style mixing dodges, counters, and selective aggression. Evaluates enemy positioning and health before committing, switching between evasive and aggressive tactics.

Each style must:

- Use a simple state machine or behavior tree (e.g., states like IDLE, SEEK, ATTACK, EVADE, RETREAT).

- React in real-time to distance, health, and enemy orientation.

- Make tactical decisions (e.g., retreat when low on health, attempt to flank, prioritize isolated targets).

5. Real-time damage and visual effects

- Implement a health system for each robot, visually represented by:

  - A health bar above or near the robot.

  - Color shifts or glow intensity corresponding to damage levels.

- On impact, show real-time visual effects such as:

  - Sparks when metal hits metal.

  - Brief screen or camera shake on powerful strikes or finishing blows.

  - Small debris or particles when a robot takes significant damage.

- Add simple sound hooks (even if muted by default) or at least stub functions where hit/KO sounds could be triggered.

6. Match flow and UI

- Implement a full match loop:

  - Pre-fight: Short intro with robot names and styles displayed on screen.

  - Fight: Real-time combat until one robot (or team) wins.

  - Victory: Display the winner’s name, style, and basic stats.

- Add minimal but clear UI overlays showing:

  - Robot names and combat style labels.

  - Current health for each robot.

  - Match timer.

7. Post-match replay system

- Implement a replay feature:

  - During the live match, record a lightweight history of game state over time (positions, orientations, actions, hits, health changes, and camera parameters per frame or per tick).

  - After the match ends, allow the user to trigger a REPLAY mode that:

    - Re-simulates or replays the match using the recorded data instead of re-running the AI.

    - Shows the same camera movements and visual effects as during the live fight.

  - Provide simple controls: play, pause, and scrub or step through key moments (at least play/pause and restart are required; scrubbing is a bonus).

8. Detailed diagnostic log

In addition to visuals, generate a detailed, human-readable diagnostic log in the browser (e.g., a side panel overlay or a collapsible debug console) that captures the entire match. For each significant event, log entries should include at least:

- Timestamp or tick index.

- Robot name and combat style.

- AI decision state (e.g., SEEK_TARGET, EVADE, EXECUTE_COMBO, GO_FOR_FINISHER).

- Position and orientation.

- Target robot (if any).

- Action taken (move, dodge, attack type, grapple, retreat, etc.).

- Hit/miss outcome and damage dealt.

- Health values before and after the action.

- Any style-specific tactical reasoning in brief text (e.g., "Boxer: Dodged left and countered after opponent whiffed heavy attack.").

Also include:

- A summary section at the end of the log listing:

  - Total damage dealt and taken per robot.

  - Number of attacks attempted, landed, and missed.

  - Time spent in each AI state for each robot.

  - Key turning points (e.g., significant combos, big gambles by the Brawler, clutch dodges by the Martial Arts robot).

9. Controls and configuration

- Provide simple in-page controls to:

  - Start a new match.

  - Randomize or choose which combat styles are active.

  - Toggle the diagnostic log visibility.

  - Enter replay mode after a match.

10. Code quality

- Write clean, well-structured JavaScript that:

  - Separates concerns between rendering, physics/movement, AI/state, and logging.

  - Is fully contained and runnable without any external build tools. I should be able to copy-paste your output into a single HTML file (or a small set of files) and open it in a browser to see an animated, watchable Robo Rumble fight with all the features above.

Output:

- Provide the COMPLETE code necessary to run the simulation, ready to be copied into an HTML file and opened directly in a browser.

- Do NOT just describe what the code would do. Actually include the full implementation for a basic but functional version of everything described.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://robo-rumble.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/75a3a689-b2b0-4f90-a38e-56f0d270ea93).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
