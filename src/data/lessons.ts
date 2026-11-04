/**
 * Per-lesson metadata for the dashboard.
 *
 *   title      - display title for the dashboard
 *   badgeClass - activity type CSS class (discovery | basic-app | expand-app | rpg | assessment | hybrid)
 *   badgeLabel - activity type label shown on the dashboard
 *   group      - the "Unit.Group" group number ("1.4", "J1", ...)
 *   targets    - <3 clear learning targets for the lesson, each paired with a success criteria
 *
 * Badge meanings on this site:
 *   discovery  = Setup Lab    (getting started: accounts, editor, first run)
 *   basic-app  = Build Lab    (guided Unity builds - most of the year)
 *   expand-app = CSP Concept  (the big-idea lessons: data, systems, impact)
 *   rpg        = Game Jam     (jam days: pitch, build, playtest, showcase)
 *   hybrid     = Create PT / Flex Day  (the performance task + placeholder jams)
 *   assessment = Exam Prep    (the final, clinics, exam eve)
 */
export interface LearningTarget {
  target: string;
  criteria: string;
}

export interface LessonMeta {
  title: string;
  badgeClass: string;
  badgeLabel: string;
  group: string;
  targets: LearningTarget[];
}

export const LESSONS: Record<string, LessonMeta> = {
  // Unit 1 — Setup & Movement
  '1.1': {
    title: "Launch: Fork, Clone & Press Play", badgeClass: 'discovery', badgeLabel: 'Setup Lab', group: '1.1',
    targets: [
      { target: "Fork and clone the starter repository, open the project in Unity Hub, and run the Overworld scene.", criteria: "I can fork cs-curriculum-main on GitHub, clone my copy in GitHub Desktop, open the project in Unity, and press Play in the Overworld scene." },
      { target: "Record work in version control by committing and pushing changes to a personal GitHub fork.", criteria: "I can inspect how the starter scenes and scripts are organized, make my first commit in GitHub Desktop, and push it to my remote repository." },
    ],
  },
  '1.2': {
    title: "The Unity Editor Tour", badgeClass: 'discovery', badgeLabel: 'Setup Lab', group: '1.2',
    targets: [
      { target: "Navigate the five Unity Editor panes (Hierarchy, Scene, Game, Inspector, and Project) and inspect how GameObjects are built from components.", criteria: "I can select the Player in the Hierarchy, locate its Transform, script, and child Sprite components in the Inspector, and find its script file in the Project window." },
      { target: "Distinguish edit-mode changes from temporary play-mode edits in the Unity Editor.", criteria: "I can explain why Inspector changes made while Play mode is active revert as soon as Play mode stops, and make persistent edits in Edit mode." },
    ],
  },
  '1.3': {
    title: "Your First Script: Variables & Update", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '1.3',
    targets: [
      { target: "Declare typed member variables in C# and distinguish code that runs once in Start() from code that runs every frame in Update().", criteria: "I can declare int, float, bool, and string fields on a MonoBehaviour script and trace how values change between Start() and Update()." },
      { target: "Inspect live program state in the Unity Console using Debug.Log().", criteria: "I can print variable values and messages with Debug.Log() and verify in the Console which lines execute once versus every frame." },
    ],
  },
  '1.4': {
    title: "Movement I: Input, Direction, Vector", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '1.4',
    targets: [
      { target: "Read player directional input each frame using Input.GetAxis() and assemble a 2D movement vector.", criteria: "I can read Horizontal and Vertical axes with Input.GetAxis(), store them in a Vector2 or Vector3 direction, and move the Player in the Overworld." },
      { target: "Break a movement feature into input, direction, and translation steps using the Unity documentation.", criteria: "I can explain what each step of the input-to-movement pipeline does and verify that the Player responds to WASD and arrow keys." },
    ],
  },
  '1.5': {
    title: "Movement II: Speed, deltaTime & Tuning", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '1.5',
    targets: [
      { target: "Make movement frame-rate independent and consistent diagonally using vector normalization and Time.deltaTime.", criteria: "I can normalize the input vector so diagonal movement is not faster and multiply by speed and Time.deltaTime so speed matches across machines." },
      { target: "Expose tuning variables to the Unity Inspector with [SerializeField] and compare movement methods.", criteria: "I can mark a private speed field with [SerializeField], tune it live in the Inspector, and record the trade-offs of each movement approach." },
    ],
  },
  '1.6': {
    title: "Animation States: IsWalking, WalkDir, Attack", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '1.6',
    targets: [
      { target: "Reference a child Animator component with GetComponentInChildren<Animator>() and drive animation transitions from script state.", criteria: "I can cache the child Animator in Start() and update its parameters each frame using SetBool(), SetInteger(), and SetTrigger()." },
      { target: "Map 2D movement direction and attack input to Animator state machine parameters (IsWalking, WalkDir, and Attack).", criteria: "I can make the character face all four compass directions while walking, return to idle when stopped, and play the attack animation on input." },
    ],
  },

  // Unit 2 — Stats & Pickups
  '2.1': {
    title: "Coins: Triggers, Tags & Your First Stat", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '2.1',
    targets: [
      { target: "Configure Collider2D and Rigidbody2D components to detect trigger overlaps using OnTriggerEnter2D(Collider2D other).", criteria: "I can attach a Rigidbody2D and Collider2D to the Player, mark a pickup collider as Is Trigger, and detect contact inside OnTriggerEnter2D(Collider2D other)." },
      { target: "Filter trigger collisions with CompareTag(string tag), increment a coin stat, and remove collected objects with Destroy(GameObject obj).", criteria: "I can check other.CompareTag(\"Coin\"), add to the player's coin counter, and call Destroy(other.gameObject) so each coin is collected once." },
    ],
  },
  '2.2': {
    title: "Spikes: Physics, Damage & Death", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '2.2',
    targets: [
      { target: "Switch player movement to a physics-respecting Rigidbody2D method and handle solid hazard collisions with OnCollisionEnter2D(Collision2D collision).", criteria: "I can move the Player via Rigidbody2D so solid walls and spikes block motion, and detect spike hits using OnCollisionEnter2D(Collision2D collision)." },
      { target: "Track player health, apply spike damage, and enforce a death condition when health reaches zero.", criteria: "I can subtract damage on hazard contact, check when health drops to or below zero, and trigger my chosen death response." },
    ],
  },
  '2.3': {
    title: "Healing Pickups & the Max-Health Cap", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '2.3',
    targets: [
      { target: "Enforce an upper bound on player health using selection logic or Mathf.Clamp(int value, int min, int max).", criteria: "I can heal the Player on potion pickup and cap health at maxHealth so healing never exceeds the maximum." },
      { target: "Consume healing pickups only when appropriate and verify boundary cases at full and partial health.", criteria: "I can test picking up a potion at damaged and full health and confirm that health never rises above maxHealth." },
    ],
  },
  '2.4': {
    title: "Prefabs, Spawning & Playtesting", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '2.4',
    targets: [
      { target: "Convert working scene objects into reusable Prefabs and populate a level with multiple instances.", criteria: "I can drag configured coins, potions, and spikes into the Project window to create Prefabs and verify that prefab edits propagate to every instance." },
      { target: "Conduct a structured silent playtest and record actionable observations from another player's run.", criteria: "I can watch a classmate play my Overworld without coaching them, log where they stall or take damage, and prioritize one concrete fix." },
    ],
  },
  '2.5': {
    title: "Physics & Stats Studio: Catch Up and Tune", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '2.5',
    targets: [
      { target: "Re-tune Rigidbody2D movement speed, mass, and drag so character motion feels responsive with physics enabled.", criteria: "I can adjust speed and Rigidbody2D Inspector settings and verify that the Player navigates coins and spikes cleanly." },
      { target: "Implement the highest-priority improvement identified in playtest notes and verify all Unit 2 mechanics.", criteria: "I can complete any remaining Unit 2 pickup or hazard logic and resolve the top issue recorded during the 2.4 playtest." },
    ],
  },
  '2.6': {
    title: "Unit 2 Review + Second Playtest", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '2.6',
    targets: [
      { target: "Evaluate whether a design fix worked by running a second playtest and comparing both observation sheets.", criteria: "I can have a new partner play my updated build, compare the first and second playtest sheets side by side, and explain what changed." },
      { target: "Trace the complete execution path of trigger pickups, solid spike collisions, health caps, and death handling in code.", criteria: "I can point to the exact methods and conditions in my script that handle coins, spikes, healing caps, and player death." },
    ],
  },

  // Unit 3 — The Turret
  '3.1': {
    title: "The Turret: Distance & the Detection Radius", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '3.1',
    targets: [
      { target: "Measure the distance between a turret and the player each frame and trigger behavior inside a detection radius.", criteria: "I can compute the distance between the turret and the player's Transform and use an if check to detect when the player enters range." },
      { target: "Compute a normalized aim direction vector pointing from the turret toward the player.", criteria: "I can subtract the turret's position from the player's position and normalize the resulting vector to aim at the player." },
    ],
  },
  '3.2': {
    title: "Projectiles: Instantiate, Fire, Destroy", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '3.2',
    targets: [
      { target: "Spawn projectile prefabs at runtime using Instantiate() and propel them along a direction vector.", criteria: "I can call Instantiate() to create a projectile at the turret's position and move the projectile across the scene each frame." },
      { target: "Manage projectile lifecycle by removing off-screen or expired projectiles with Destroy().", criteria: "I can call Destroy() after a lifetime or upon impact so spawned projectiles do not accumulate endlessly in the Hierarchy." },
    ],
  },
  '3.3': {
    title: "Fire Rate: Cooldowns & Time", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '3.3',
    targets: [
      { target: "Rate-limit actions inside Update() using a cooldown timer or next-fire timestamp.", criteria: "I can gate turret firing with Time.time or Time.deltaTime so shots fire at a steady interval instead of sixty times per second." },
      { target: "Expose fire-rate parameters in the Inspector so turret cadence can be tuned without editing code.", criteria: "I can adjust a serialized fire cooldown value in the Inspector and verify that the time between shots matches the setting." },
    ],
  },
  '3.4': {
    title: "Projectile Damage, Tuning & Playtest", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '3.4',
    targets: [
      { target: "Detect projectile hits on the player, apply damage across scripts, and destroy the projectile on impact.", criteria: "I can detect when a projectile hits the Player, reduce the player's health, and call Destroy(gameObject) on the projectile." },
      { target: "Balance turret detection range, projectile speed, and cooldown rate through partner playtesting.", criteria: "I can tune turret sightlines and firing numbers so a playtester can read and dodge incoming shots fairly." },
    ],
  },

  // Unit 4 — The Enemy
  '4.1': {
    title: "The Enemy: Patrol", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '4.1',
    targets: [
      { target: "Move an autonomous enemy back and forth between waypoints and reverse direction upon reaching a threshold.", criteria: "I can move the enemy toward a target waypoint each frame, check when it arrives, and switch its target to the next waypoint." },
      { target: "Separate autonomous AI movement state from player-input movement.", criteria: "I can trace how the enemy chooses its movement direction from patrol state variables rather than keyboard input." },
    ],
  },
  '4.2': {
    title: "Enemy Animation: A Different State Machine", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '4.2',
    targets: [
      { target: "Inspect an existing Animator Controller and identify the parameters and transition conditions it expects.", criteria: "I can open the enemy's Animator window, read its states and parameters, and list which values trigger each animation transition." },
      { target: "Drive an enemy Animator state machine from patrol velocity and facing direction using SetBool() and SetInteger().", criteria: "I can update the enemy's Animator parameters from script so its walk and directional animations match its actual motion." },
    ],
  },
  '4.3': {
    title: "Chase: The Aggro Radius", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '4.3',
    targets: [
      { target: "Switch enemy behavior dynamically between patrolling and chasing based on an aggro radius.", criteria: "I can compare the distance to the player against an aggro radius and transition the enemy between patrol and chase branches." },
      { target: "Steer the enemy toward the player's current position while in the chase state and resume patrol when the player escapes.", criteria: "I can compute the direction toward the player during a chase and verify that the enemy returns to patrolling when the player leaves range." },
    ],
  },
  '4.4': {
    title: "Attack: Close-Range Contact Damage", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '4.4',
    targets: [
      { target: "Implement rate-limited close-range contact damage so touching an enemy does not drain health every single frame.", criteria: "I can combine collision detection with an attack cooldown or knockback rule so enemy contact deals controlled, readable damage." },
      { target: "Coordinate patrol, chase, and attack ranges into a coherent multi-state enemy AI.", criteria: "I can trace which branch of the enemy state machine runs at far, medium, and close distances from the player." },
    ],
  },
  '4.5': {
    title: "The Jump: Getting the Player Off the Ground", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '4.5',
    targets: [
      { target: "Configure scene-specific gravity on Rigidbody2D and detect a single-frame jump press with Input.GetKeyDown(KeyCode key).", criteria: "I can enable gravity for the platformer context, detect a jump press with Input.GetKeyDown(KeyCode.Space), and apply an upward impulse." },
      { target: "Distinguish continuous held-key input from single-frame key-down events in Update().", criteria: "I can explain why a jump must read Input.GetKeyDown(KeyCode key) rather than a continuous axis and verify that pressing jump launches the player upward." },
    ],
  },

  // Unit 5 — The Axe & The Cave
  '5.1': {
    title: "The Axe: Item Pickups & Inventory Bools", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '5.1',
    targets: [
      { target: "Represent item ownership using boolean state flags and update inventory state on trigger pickup.", criteria: "I can declare an inventory bool such as hasAxe, set it to true when the player touches the axe pickup, and remove the pickup with Destroy(other.gameObject)." },
      { target: "Gate game interactions behind boolean inventory conditions.", criteria: "I can check whether the player owns the required item before allowing an interaction to proceed." },
    ],
  },
  '5.2': {
    title: "The Door: Opening It with Events", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '5.2',
    targets: [
      { target: "Decouple interacting objects using C# events or Unity broadcasts so a switch or lever can open a door remotely.", criteria: "I can subscribe a door script to a lever or trigger event, unsubscribe cleanly, and open the door when the event fires." },
      { target: "Explain why event-driven communication avoids brittle hard-coded references between scene objects.", criteria: "I can trace how the publisher raises the event and how the subscriber reacts without the publisher knowing the subscriber's concrete type." },
    ],
  },
  '5.3': {
    title: "Into the Cave: Scenes, Persistence & The Refactor", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '5.3',
    targets: [
      { target: "Refactor player stats into a persistent StatManager singleton that survives scene loads with DontDestroyOnLoad.", criteria: "I can move health and coin state into StatManager, guard against duplicate instances across scene loads, and transition scenes with LoadScene()." },
      { target: "Display persistent player stats on a Canvas HUD initialized in the starting scene.", criteria: "I can wire a Canvas HUD to read health and coins from StatManager and verify that values persist when moving from the Overworld into the Cave." },
    ],
  },

  // Unit 6 — Jumping
  '6.1': {
    title: "Gravity & Jump: The First Flick", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '6.1',
    targets: [
      { target: "Combine horizontal platformer movement with vertical gravity and an upward jump velocity on Rigidbody2D.", criteria: "I can preserve horizontal control while setting vertical velocity or calling AddForce() to launch the player into a jump arc." },
      { target: "Tune gravityScale and jump strength together so the jump reaches a predictable height and distance.", criteria: "I can adjust gravityScale and jump force in the Inspector and measure how many tiles high and far the player can jump." },
    ],
  },
  '6.2': {
    title: "Ground Checks: No Infinite Jumps", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '6.2',
    targets: [
      { target: "Prevent mid-air infinite jumping by verifying that the player is standing on ground before allowing a jump.", criteria: "I can implement a ground check using physics overlap or collision state and require isGrounded to be true when the jump key is pressed." },
      { target: "Debug false-positive and false-negative ground checks caused by collider offsets or layer masks.", criteria: "I can position and filter the ground check so the player can jump reliably from floors without triggering jumps against walls or self-colliders." },
    ],
  },
  '6.3': {
    title: "Jump Feel: Fall Speed & Coyote Time", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '6.3',
    targets: [
      { target: "Shape jump responsiveness using asymmetric fall gravity, coyote time, and jump buffering.", criteria: "I can increase fall speed after the jump apex and maintain countdown timers for coyote time and jump buffer windows." },
      { target: "Explain how small timing windows make platformer controls forgive human reaction delay without feeling floaty.", criteria: "I can test ledge-edge jumps with and without coyote time and tune the timer values in milliseconds." },
    ],
  },
  '6.4': {
    title: "Boots: Double Jump", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '6.4',
    targets: [
      { target: "Extend ground-checked jumping with a remaining-jumps counter that resets upon landing.", criteria: "I can track remaining air jumps in an int variable, decrement it on each mid-air jump, and reset it when the ground check succeeds." },
      { target: "Unlock the double-jump ability dynamically when the player collects the Boots pickup.", criteria: "I can gate the extra air jump behind a boots inventory flag and verify that the player gains a second jump only after collecting the pickup." },
    ],
  },
  '6.5': {
    title: "Platforming Studio: The Gauntlet", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '6.5',
    targets: [
      { target: "Design and build a multi-section platforming gauntlet calibrated to the player's measured jump arc and double-jump reach.", criteria: "I can place platforms, gaps, climbs, and hazards in the Cave scene that require single jumps, coyote jumps, and double jumps to clear." },
      { target: "Wire hazard respawns and a finish-line trigger to create a complete, playtestable platforming course.", criteria: "I can play through my entire Gauntlet from start pad to finish trigger and verify that falling or hitting spikes resets the run cleanly." },
    ],
  },

  // Unit 7 — Level Building & Ladders
  '7.1': {
    title: "Tilemaps: The Level Editor", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '7.1',
    targets: [
      { target: "Paint 2D cave geometry using Unity's Grid, Tilemap, and Tile Palette tools.", criteria: "I can open the Tile Palette window, select the appropriate target Tilemap, and paint, erase, and box-fill floor, wall, and backdrop tiles." },
      { target: "Separate visual background tiles from structural level geometry across multiple Tilemaps.", criteria: "I can verify which Tilemap layer I am painting on so decorative backdrop tiles and solid floor tiles stay organized." },
    ],
  },
  '7.2': {
    title: "Tile Collision, Layers & Sorting", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '7.2',
    targets: [
      { target: "Configure TilemapCollider2D and Physics 2D layers so solid tiles block the player and satisfy ground checks.", criteria: "I can assign the collision Tilemap to the ground layer expected by my ground check and verify that only solid tiles have colliders." },
      { target: "Control render draw order across tilemaps and sprites using Sorting Layers and Order in Layer.", criteria: "I can set Sorting Layer and Order in Layer values so the Player always renders in front of cave backdrops and behind foreground details." },
    ],
  },
  '7.3': {
    title: "Ladders I: The Climbing State", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '7.3',
    targets: [
      { target: "Implement a ladder climbing state that suspends gravity and moves the player vertically inside a ladder trigger zone.", criteria: "I can detect when the player overlaps a ladder trigger, enter a climbing state on vertical input, set gravityScale to 0, and move up and down." },
      { target: "Restore normal platformer gravity and movement state when the player exits the ladder.", criteria: "I can reset gravityScale to its original value inside OnTriggerExit2D(Collider2D other) so the player never floats after leaving a ladder." },
    ],
  },
  '7.4': {
    title: "Ladders II: Mounts, Tops & Polish", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '7.4',
    targets: [
      { target: "Handle ladder boundary edge cases including mounting from the floor, dismounting at the top ledge, and jumping off mid-climb.", criteria: "I can smoothly transition onto and off the top and bottom of a ladder and allow jumping out of the climbing state without getting stuck." },
      { target: "Synchronize climbing animations and horizontal centering while on a ladder.", criteria: "I can keep the player aligned with the ladder strip and drive the Animator so climbing looks intentional and responsive." },
    ],
  },
  '7.5': {
    title: "Design a Big Cave: Flow & Difficulty", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '7.5',
    targets: [
      { target: "Plan a multi-beat platformer level on paper using an honest inventory of available mechanics, hazards, and goals.", criteria: "I can sketch a complete cave layout that sequences safe introductions, rising challenges, ladders, hazards, and a clear exit or goal." },
      { target: "Apply level-design principles of flow, sightlines, and pacing before painting tiles in the editor.", criteria: "I can annotate each beat of my paper map with what the player sees, what skill is tested, and where recovery moments sit." },
    ],
  },
  '7.6': {
    title: "Level Studio I", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '7.6',
    targets: [
      { target: "Translate a paper cave design into painted tilemaps, placed ladder triggers, configured hazards, and a working goal.", criteria: "I can build every beat of my planned cave in the Platformer scene and configure colliders and scripts on all placed prefabs." },
      { target: "Verify end-to-end level completability by walking and jumping from the cave entrance to the goal.", criteria: "I can play from the entrance to the goal in one unbroken run without impossible jumps, missing colliders, or broken ladder zones." },
    ],
  },
  '7.7': {
    title: "Level Studio II + Cross-Playtest", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '7.7',
    targets: [
      { target: "Polish level sightlines, hazard telegraphing, coin guidance trails, and respawn fairness across key beats.", criteria: "I can refine two targeted beats of my cave so threats are visible before they fire and coin trails guide the player's route." },
      { target: "Run a beat-by-beat cross-playtest with a partner and use recorded metrics to evaluate level difficulty.", criteria: "I can log attempts, deaths, and stalls per beat as a stranger plays my cave and identify where actual difficulty differed from my design." },
    ],
  },

  // Unit 8 — Boss Fight
  '8.1': {
    title: "Boss Design: Spec It First", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '8.1',
    targets: [
      { target: "Write a complete six-part technical specification for an original boss fight before writing code.", criteria: "I can specify my boss's arena, health budget relative to player damage, phase thresholds, telegraphed attacks, and win/lose outcomes." },
      { target: "Map every design rule in the boss specification to concrete existing assets, components, and variables.", criteria: "I can identify which sprites, colliders, and state variables in the project will implement each part of my written boss spec." },
    ],
  },
  '8.2': {
    title: "Boss Body, Health & Phases", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '8.2',
    targets: [
      { target: "Assemble a boss GameObject from project art, colliders, and a health script that transitions across health-threshold phases.", criteria: "I can build the boss in the arena, track its current health, and trigger phase changes when health crosses defined thresholds." },
      { target: "Communicate boss health and phase transitions clearly to the player through visual cues or UI.", criteria: "I can show the player when the boss takes damage and when it enters a new phase using color shifts, animation, or a health display." },
    ],
  },
  '8.3': {
    title: "Player Attack: Fight Back", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '8.3',
    targets: [
      { target: "Implement a player melee or ranged attack with a timed damage window and physics overlap query.", criteria: "I can detect enemies inside an attack hitbox when the player swings, apply damage to the boss, and enforce an attack cooldown." },
      { target: "Prevent trigger hitboxes and physics queries from interfering with the player's ground check.", criteria: "I can configure layers or trigger query settings so attack hitboxes hit the boss without giving the player mid-air ground checks." },
    ],
  },
  '8.4': {
    title: "Boss Attacks: Patterns & Phases", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '8.4',
    targets: [
      { target: "Program distinct, telegraphed boss attack patterns scheduled by a timer, coroutine, or state machine.", criteria: "I can make the boss telegraph each attack before dealing damage and cycle predictably between at least two attack behaviors." },
      { target: "Scale boss difficulty across phases by driving attack timing and speed from data fields.", criteria: "I can change cooldowns, speeds, or projectile counts when the boss enters Phase 2 or Phase 3 so the fight escalates cleanly." },
    ],
  },
  '8.5': {
    title: "Win, Lose & the Death Loop", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '8.5',
    targets: [
      { target: "Implement complete win and lose end states for the boss encounter.", criteria: "I can handle boss defeat (stopping attacks and triggering victory) and player defeat without leaving orphaned projectiles or broken state." },
      { target: "Ensure that respawning after player death resets player stats, boss health, and arena state consistently.", criteria: "I can test dying and retrying the boss fight and verify that StatManager, the player, and the boss all reset to a clean starting state." },
    ],
  },
  '8.6': {
    title: "Boss Studio + Final Review", badgeClass: 'basic-app', badgeLabel: 'Build Lab', group: '8.6',
    targets: [
      { target: "Polish boss fight feedback, camera framing, and victory/defeat flow for a complete start-to-finish playthrough.", criteria: "I can play from the Start scene through the Overworld and Cave to defeating my boss with clear visual feedback at every step." },
      { target: "Synthesize and trace the core programming and physics patterns from Units 1–8 for the Semester 1 Final.", criteria: "I can trace how input, Rigidbody2D physics, collisions, Animator state machines, events, singletons, and phase logic work across my project." },
    ],
  },

  // Unit 9 — Data & Systems
  '9.1': {
    title: "Binary: How Numbers Live in Memory", badgeClass: 'expand-app', badgeLabel: 'CSP Concept', group: '9.1',
    targets: [
      { target: "Convert non-negative integers between binary (base 2) and decimal (base 10) using positional powers of two.", criteria: "I can translate an 8-bit binary value into decimal and write any integer from 0 to 255 as an 8-bit binary number." },
      { target: "Explain how fixed bit widths determine maximum representable values and cause integer overflow.", criteria: "I can calculate that n bits represent 2^n distinct values (up to 2^n - 1 unsigned) and explain what happens when a counter exceeds its bit width." },
    ],
  },
  '9.2': {
    title: "Hex, RGB & Data Abstraction", badgeClass: 'expand-app', badgeLabel: 'CSP Concept', group: '9.2',
    targets: [
      { target: "Translate between binary, hexadecimal, and 24-bit RGB color representations.", criteria: "I can group 8-bit binary channels into two-digit hex codes (#RRGGBB) and predict the color produced by a given RGB value in Unity." },
      { target: "Explain how data abstraction allows the same underlying sequence of bits to represent numbers, characters, or colors.", criteria: "I can explain why a byte in memory has no meaning on its own until a program interprets it as an int, a char, or a color channel." },
    ],
  },
  '9.3': {
    title: "Compression: Lossy vs Lossless", badgeClass: 'expand-app', badgeLabel: 'CSP Concept', group: '9.3',
    targets: [
      { target: "Distinguish lossless compression from lossy compression in terms of data reconstruction and file size.", criteria: "I can explain when a file must be reconstructed bit-for-bit (such as C# source code or pixel-art sprites) versus when lossy approximation is acceptable." },
      { target: "Select appropriate compression formats for game assets based on quality, memory footprint, and use case.", criteria: "I can inspect sprite and audio import settings in Unity and justify choosing lossless PNG/WAV versus lossy JPEG/MP3/Vorbis." },
    ],
  },
  '9.4': {
    title: "Your Scene Is Data: Metadata & Files", badgeClass: 'expand-app', badgeLabel: 'CSP Concept', group: '9.4',
    targets: [
      { target: "Distinguish file data from metadata and explain how metadata describes, indexes, and links data without altering its content.", criteria: "I can inspect a Unity .meta file and a .unity scene YAML file and identify which fields are metadata (such as GUIDs) versus scene data." },
      { target: "Trace how changing or deleting metadata affects how programs locate and interpret files.", criteria: "I can explain why deleting a sprite's .meta file breaks every Inspector reference to that sprite even though the PNG image itself is unchanged." },
    ],
  },
  '9.5': {
    title: "Datasets: Insights from Playtest Data", badgeClass: 'expand-app', badgeLabel: 'CSP Concept', group: '9.5',
    targets: [
      { target: "Extract patterns and answer hypotheses by filtering, sorting, and aggregating rows in a structured dataset.", criteria: "I can analyze a multi-row playtest dataset to identify bottleneck beats, average completion times, and correlations between variables." },
      { target: "Distinguish questions that a given dataset can answer from claims that require additional data collection.", criteria: "I can state whether a conclusion is supported by the columns present in a dataset and explain why correlation does not prove causation." },
    ],
  },
  '9.6': {
    title: "Bias, Filtering & Fair Data", badgeClass: 'expand-app', badgeLabel: 'CSP Concept', group: '9.6',
    targets: [
      { target: "Identify how sampling bias, incomplete collection, and filtering choices can skew conclusions drawn from a dataset.", criteria: "I can examine how a playtest or survey dataset was collected, spot underrepresented groups or conditions, and explain the resulting bias." },
      { target: "Clean and filter messy data responsibly without erasing valid edge cases.", criteria: "I can distinguish corrupted or inconsistent entries that need cleaning from genuine outlier data points that should be preserved." },
    ],
  },
  '9.7': {
    title: "Computer Systems: What Runs Your Game", badgeClass: 'expand-app', badgeLabel: 'CSP Concept', group: '9.7',
    targets: [
      { target: "Compare sequential, parallel, and distributed computing and relate CPU, GPU, and RAM roles to a 60 FPS frame budget.", criteria: "I can calculate speedup from parallel execution, identify sequential bottlenecks, and explain why a 60 FPS game has 16.67 ms per frame." },
      { target: "Diagnose frame-time spikes by distinguishing per-frame work from one-time setup work.", criteria: "I can explain why expensive lookups or allocations inside Update() cause frame stutters and how caching in Start() resolves them." },
    ],
  },
  '9.8': {
    title: "The Internet: Packets, Routing & DNS", badgeClass: 'expand-app', badgeLabel: 'CSP Concept', group: '9.8',
    targets: [
      { target: "Trace how data travels across the Internet using IP addresses, DNS domain lookup, packet switching, and dynamic routing.", criteria: "I can explain how DNS resolves a domain name to an IP address and why packets from one message can take different paths and arrive out of order." },
      { target: "Evaluate network fault tolerance and redundancy in routing topologies.", criteria: "I can analyze a network graph, determine the minimum number of failed links needed to disconnect two nodes, and explain how TCP/IP handles packet loss." },
    ],
  },
  '9.9': {
    title: "Encryption: Keys, TLS & Public Key", badgeClass: 'expand-app', badgeLabel: 'CSP Concept', group: '9.9',
    targets: [
      { target: "Compare symmetric encryption (shared secret key) and asymmetric public-key encryption (public and private key pair).", criteria: "I can explain how symmetric ciphers use the same key to encrypt and decrypt and how public-key cryptography solves the key-exchange problem over an untrusted network." },
      { target: "Describe how TLS/HTTPS and certificate authorities secure communication on the web.", criteria: "I can trace which key encrypts and which key decrypts a message in public-key encryption and explain what HTTPS protects when pushing code to GitHub." },
    ],
  },
  '9.10': {
    title: "Impact, Ethics & Licenses (Your Fork!)", badgeClass: 'expand-app', badgeLabel: 'CSP Concept', group: '9.10',
    targets: [
      { target: "Evaluate beneficial and harmful effects of computing innovations, including accessibility, privacy, and the digital divide.", criteria: "I can identify an intended benefit and an unintended harmful impact of a game or computing system and propose a design change that improves accessibility." },
      { target: "Apply open-source software licenses, copyright rules, and attribution requirements to a forked repository.", criteria: "I can read the license in my forked repository and explain what permissions and attribution duties apply when sharing or modifying someone else's code and art." },
    ],
  },

  // Unit 10 — Jam Season
  '10.1a': {
    title: "2-Button Jam: Kickoff & Pitch", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.1',
    targets: [
      { target: "Design a playable game concept around a strict two-input hardware constraint.", criteria: "I can define exactly two inputs, specify what each input does when tapped or held, and write a concise one-card game pitch." },
      { target: "Scope a six-day jam project into a Day-1 core loop and a ranked feature cut list.", criteria: "I can separate my pitch into a minimum viable two-verb core loop for Day 1 and stretch features that can be cut if time runs short." },
    ],
  },
  '10.1b': {
    title: "2-Button Jam: Build Day 1", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.1',
    targets: [
      { target: "Build an end-to-end playable core loop with both inputs, placeholder visuals, and a lose state in a single class period.", criteria: "I can read both jam inputs with Input.GetKeyDown(), trigger both player verbs on screen, and reach a working lose or reset condition before leaving class." },
      { target: "Prioritize functional playability over visual polish during early prototyping.", criteria: "I can test my core loop with simple placeholder shapes and commit a playable Day-1 build to version control." },
    ],
  },
  '10.1c': {
    title: "2-Button Jam: Build Day 2", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.1',
    targets: [
      { target: "Timebox the highest-risk technical task first and cut or simplify features that exceed the time cap.", criteria: "I can tackle my riskiest mechanic under a strict 15-minute cap and either get it working or replace it with a simpler alternative." },
      { target: "Add a scoring or progression system and a difficulty ramp that make the two-button loop shippable.", criteria: "I can add one tracking system (such as score or health) and escalate challenge over time so the game is complete from start to end." },
    ],
  },
  '10.1d': {
    title: "2-Button Jam: Playtest", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.1',
    targets: [
      { target: "Collect structured playtest data across multiple rounds without coaching the tester.", criteria: "I can observe strangers playing my 2-button game silently and record stall points, death counts, quotes, and first-smile moments." },
      { target: "Apply the one-fix discipline by implementing a single targeted change and verifying its effect in a follow-up test.", criteria: "I can select the highest-impact problem from Round 1 data, ship one fix, and test whether Round 3 players clear that moment." },
    ],
  },
  '10.1e': {
    title: "2-Button Jam: Polish", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.1',
    targets: [
      { target: "Improve player comprehension in the first 30 seconds through clear title framing, a safe opening beat, and immediate input feedback.", criteria: "I can add a readable start screen and a safe first beat where a new player learns both buttons by pressing them." },
      { target: "Add audiovisual feedback ('juice') so every button press, hit, and state change communicates clearly at 60 FPS.", criteria: "I can attach sound or visual feedback to both player verbs and end states without introducing new bugs into the frozen core loop." },
    ],
  },
  '10.1f': {
    title: "2-Button Jam: Showcase & Retro", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.1',
    targets: [
      { target: "Present a finished jam build in a live arcade showcase and evaluate peer games across feel, idea, and feedback.", criteria: "I can host my station without explaining the controls out loud, observe player reactions, and play and evaluate at least four peer games." },
      { target: "Write an engineering retrospective analyzing scope decisions, playtest findings, and team workflow.", criteria: "I can identify one scoping decision that saved the build, one playtest insight that changed the game, and one habit to carry into the next jam." },
    ],
  },
  '10.2a': {
    title: "Card Jam Kickoff: Lists & Arrays", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.2',
    targets: [
      { target: "Manage ordered collections of data using C# List<T> and AP CSP list operations (create, append, insert, remove, and length).", criteria: "I can trace and write list operations in both C# (0-indexed List<T>) and AP Exam pseudocode (1-indexed aList[i])." },
      { target: "Explain how data abstraction with lists simplifies managing a deck and hand of cards compared to individual variables.", criteria: "I can explain why storing a hand in a single List<Card> scales to any hand size without declaring card1, card2, card3 variables." },
    ],
  },
  '10.2b': {
    title: "ScriptableObjects: Card Data as Assets", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.2',
    targets: [
      { target: "Define a ScriptableObject class with [CreateAssetMenu] to store card attributes as reusable data assets.", criteria: "I can write a ScriptableObject script with fields for card name, cost, and effect, and create multiple card assets in the Project window." },
      { target: "Bind ScriptableObject data assets to UI or sprite views so one card prefab can display any card in the deck.", criteria: "I can read a CardData asset's fields in code and populate the card's on-screen text and artwork dynamically." },
    ],
  },
  '10.2c': {
    title: "Decks: Shuffle, Draw & Traverse", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.2',
    targets: [
      { target: "Implement deck shuffling and card drawing by indexing, swapping, and removing elements in a List<T>.", criteria: "I can write a loop that shuffles a list of cards in place and a Draw() method that moves the top card from the deck list into the hand list." },
      { target: "Traverse a list of cards using a loop to render or evaluate every card in the player's hand.", criteria: "I can iterate through the hand list from index 0 to Count - 1 and update the on-screen hand display after every draw or play." },
    ],
  },
  '10.2d': {
    title: "Turn Logic: Selection + Iteration", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.2',
    targets: [
      { target: "Combine sequencing, selection, and list iteration inside a procedure to resolve player and opponent turns.", criteria: "I can write a turn-evaluation or AI card-selection method that loops over a list of cards, checks a condition with if, and applies the chosen card's effect." },
      { target: "Enforce turn-order rules and resource costs (such as energy or mana) before a card play is accepted.", criteria: "I can verify that it is the active player's turn and that sufficient energy remains before removing a played card from the hand." },
    ],
  },
  '10.2e': {
    title: "Card Jam: Build + Playtest", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.2',
    targets: [
      { target: "Complete a playable card game loop with a win/lose condition, readable score/hand UI, and balanced card values.", criteria: "I can play a complete match of my card game from opening draw to victory or defeat and verify that neither side wins 100% of the time." },
      { target: "Playtest card clarity and game balance with peers and refine confusing card rules or overpowered stats.", criteria: "I can observe where playtesters hesitate over card text or run out of options and adjust card costs or descriptions before showcase day." },
    ],
  },
  '10.2f': {
    title: "Card Jam: Showcase", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '10.2',
    targets: [
      { target: "Showcase a finished list-driven card game and evaluate how data-driven design enabled variety and balance.", criteria: "I can demonstrate my card game in the arcade showcase and explain how ScriptableObjects and lists work together in my architecture." },
      { target: "Identify list and algorithm patterns from the Card Jam that satisfy AP CSP Create Performance Task requirements.", criteria: "I can point to a list and a parameterized procedure with sequencing, selection, and iteration in my card game and explain how they map to Create PT rows." },
    ],
  },

  // Unit 11 — Create PT & the Exam
  '11.1a': {
    title: "Create PT Launch: Pick Your Program", badgeClass: 'hybrid', badgeLabel: 'Create PT', group: '11.1',
    targets: [
      { target: "Audit a program concept against all College Board Create Performance Task rubric requirements.", criteria: "I can verify that my planned Create PT program includes user input, visible output, a meaningful list, and a student-developed procedure with a parameter, sequencing, selection, and iteration." },
      { target: "Write a concrete Create PT specification naming the list, the parameterized procedure, and the call site.", criteria: "I can complete my CPT plan with exact variable and method names and explain how the list data is used to produce program behavior." },
    ],
  },
  '11.1b': {
    title: "Create PT: Build Day 1", badgeClass: 'hybrid', badgeLabel: 'Create PT', group: '11.1',
    targets: [
      { target: "Declare, populate, and manipulate the core list data structure for the Create Performance Task.", criteria: "I can create my program's list, add or modify elements in response to program events, and verify its contents with Debug.Log() or UI output." },
      { target: "Ensure the list is essential to program behavior rather than an unused or decorative variable.", criteria: "I can trace how data stored in my list is read later by my program to drive what happens on screen." },
    ],
  },
  '11.1c': {
    title: "Create PT: Build Day 2", badgeClass: 'hybrid', badgeLabel: 'Create PT', group: '11.1',
    targets: [
      { target: "Write a student-developed procedure with at least one parameter that integrates sequencing, selection, and iteration.", criteria: "I can write and call my Create PT procedure, point to the parameter in its signature, and identify the exact lines performing sequencing, selection (if/else), and iteration (loop)." },
      { target: "Verify that changing the parameter value passed to the procedure produces different execution paths and outputs.", criteria: "I can trace two calls to my procedure with different argument values and explain how the selection condition inside the loop branches differently." },
    ],
  },
  '11.1d': {
    title: "Create PT: Build Day 3", badgeClass: 'hybrid', badgeLabel: 'Create PT', group: '11.1',
    targets: [
      { target: "Connect genuine user input to visible program output so the full input-to-algorithm-to-output path is demonstrable on screen.", criteria: "I can trigger my parameterized algorithm from user input and display the resulting state change clearly in the Game view." },
      { target: "Script a repeatable sub-60-second demonstration path for the Create PT video.", criteria: "I can run a complete demonstration of my program's input, list usage, and output in under 60 seconds." },
    ],
  },
  '11.1e': {
    title: "Create PT: Build Day 4 + List Check", badgeClass: 'hybrid', badgeLabel: 'Create PT', group: '11.1',
    targets: [
      { target: "Freeze the Create PT code and verify every rubric requirement through a partner read-aloud audit.", criteria: "I can show a partner the exact lines where my list is populated, where my parameterized procedure is defined and called, and where sequencing, selection, and iteration occur." },
      { target: "Confirm proper attribution of any starter, library, or asset code vs. student-developed code.", criteria: "I can verify that the procedure and list segments I will capture for my Personalized Project Reference were written entirely by me and contain no comments." },
    ],
  },
  '11.2a': {
    title: "Create PT: Video + PPR", badgeClass: 'hybrid', badgeLabel: 'Create PT', group: '11.2',
    targets: [
      { target: "Record an unbroken, sub-60-second, sub-30-MB video demonstrating program input, functionality, and output with no identifying information.", criteria: "I can record and verify my Create PT video file, confirming it is under 60 seconds, under 30 MB, and shows user input producing visible output." },
      { target: "Assemble all four Personalized Project Reference (PPR) code screenshots following College Board rules (no comments, no PII).", criteria: "I can capture clean, legible code images for Procedure (definition + call) and List (creation/storage + usage) with zero comments or student names." },
    ],
  },
  '11.2b': {
    title: "Create PT: Submit as Final", badgeClass: 'hybrid', badgeLabel: 'Create PT', group: '11.2',
    targets: [
      { target: "Upload and finalize the Complete Program Code PDF, Video, and Personalized Project Reference in the AP Digital Portfolio.", criteria: "I can upload all three components to the AP Digital Portfolio, verify every preview, and click Submit as Final before the April 30 deadline." },
      { target: "Archive local backup copies of the final submitted program code, video, and PPR.", criteria: "I can save my final submitted files and commit my frozen Create PT build so I can study from my exact PPR before the May exam." },
    ],
  },
  '11.3': {
    title: "Written-Response Practice (PPR in hand)", badgeClass: 'assessment', badgeLabel: 'Exam Prep', group: '11.3',
    targets: [
      { target: "Answer all four exam-day Written Response prompts (WR1, WR2a, WR2b, WR2c) under timed conditions using only the Personalized Project Reference.", criteria: "I can write complete responses for program purpose/input/output, algorithm tracing, list abstraction, and procedure testing within the 60-minute time budget." },
      { target: "Score written responses against College Board rubric criteria to eliminate vague or non-scoring phrasing.", criteria: "I can audit my draft responses to ensure they trace specific lines from my PPR rather than restating code in generic terms." },
    ],
  },
  '11.4a': {
    title: "MC Strategy + Practice Set 1", badgeClass: 'assessment', badgeLabel: 'Exam Prep', group: '11.4',
    targets: [
      { target: "Apply the three-pass pacing method and AP CSP Reference Sheet pseudocode rules to a timed multiple-choice practice set.", criteria: "I can complete Practice Set 1 using the three-pass timing strategy, translating 1-indexed pseudocode lists, REPEAT loops, and robot grids accurately." },
      { target: "Categorize missed questions by CED topic family and distractor trap type in an error log.", criteria: "I can review every missed question in Set 1, record its CED family and trap pattern, and explain why the correct choice holds." },
    ],
  },
  '11.4b': {
    title: "MC Practice 2: Data & Networks", badgeClass: 'assessment', badgeLabel: 'Exam Prep', group: '11.4',
    targets: [
      { target: "Solve AP CSP multiple-choice questions on binary representation, compression, dataset analysis, fault-tolerant routing, and encryption.", criteria: "I can complete Practice Set 2 covering DAT-1, DAT-2, CSN-1, and CSN-2 and verify my accuracy on bit-width, packet-routing, and public-key items." },
      { target: "Identify and eliminate common distractor traps on data and network questions (such as causation claims and swapped encryption keys).", criteria: "I can spot 'proves why' dataset distractors and public/private key mix-ups and update my cumulative error table." },
    ],
  },
  '11.4c': {
    title: "MC Practice 3 + Written-Response Drill", badgeClass: 'assessment', badgeLabel: 'Exam Prep', group: '11.4',
    targets: [
      { target: "Demonstrate exam-day stamina by completing a compressed-time mixed MCQ set followed immediately by a timed PPR written-response drill.", criteria: "I can finish Practice Set 3 at pass-1 pace and transition directly into writing a timed WR response with my PPR in hand." },
      { target: "Synthesize cumulative error logs from Sets 1–3 into a focused final review plan.", criteria: "I can identify my top two remaining CED topic or trap weaknesses across all three sets and review their reference guides before exam eve." },
    ],
  },
  '11.5': {
    title: "Exam Eve: Logistics & Strategy", badgeClass: 'assessment', badgeLabel: 'Exam Prep', group: '11.5',
    targets: [
      { target: "Confirm all Bluebook digital testing logistics, timing splits, and exam-morning readiness steps.", criteria: "I can state the arrival time, device and charger checklist, 120-minute MC three-pass plan, and 60-minute Bluebook PPR written-response workflow." },
      { target: "Connect the year's Unity builds, data labs, and game jams to the five AP CSP Big Ideas.", criteria: "I can map each of the five Big Ideas (CRD, DAT, AAP, CSN, IOC) to concrete systems I built and tested during the school year." },
    ],
  },

  // Unit 12 — Season 2
  '12.1a': {
    title: "Grid/Symmetry Jam: Kickoff & Pitch", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '12.1',
    targets: [
      { target: "Design a post-exam game concept built around cell-based grid indexing and a symmetry constraint.", criteria: "I can write a jam pitch specifying the grid dimensions, what integer values each cell can hold, and how board, control, or rule symmetry shapes play." },
      { target: "Plan a 2D data representation and Day-1 core loop for a grid-based game.", criteria: "I can define how row and column indices map to board positions and list the single move mechanic I will build on Day 1." },
    ],
  },
  '12.1b': {
    title: "Grid/Symmetry Jam: Build Day 1", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '12.1',
    targets: [
      { target: "Represent a game board in memory using a 2D array or nested list and print or render its state.", criteria: "I can declare an int[,] or nested list grid, read and write cell values by [row, col], and verify board state in the Console with Debug.Log()." },
      { target: "Implement bounds-checked grid movement so cursor or piece coordinates never index outside the board.", criteria: "I can move a player or cursor by +/-1 cell on input and guard every move with bounds checks (0 <= x < W and 0 <= y < H)." },
    ],
  },
  '12.1c': {
    title: "Grid/Symmetry Jam: Build Day 2", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '12.1',
    targets: [
      { target: "Implement symmetric board rules, mirrored movement, or grid-traversal win checks using nested loops.", criteria: "I can write a nested row/column traversal that updates visual cell sprites from the 2D array or checks for a symmetric win/lose state." },
      { target: "Timebox the riskiest grid feature and bring the game to a complete, playtest-ready loop.", criteria: "I can resolve my top technical risk within a 15-minute cap and finish class with a playable grid game that renders on screen." },
    ],
  },
  '12.1d': {
    title: "Grid/Symmetry Jam: Playtest", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '12.1',
    targets: [
      { target: "Run a three-round silent playtest focused on grid orientation, coordinate mapping, and symmetry readability.", criteria: "I can observe testers playing my grid game, spot y-axis flip bugs or unclear symmetry rules, and log exact cell coordinates where players stall." },
      { target: "Ship and verify one high-impact fix based on playtest observations.", criteria: "I can implement one targeted fix between Round 1 and Round 3 and confirm with a fresh tester that board readability improved." },
    ],
  },
  '12.1e': {
    title: "Grid/Symmetry Jam: Showcase", badgeClass: 'rpg', badgeLabel: 'Game Jam', group: '12.1',
    targets: [
      { target: "Showcase a finished grid/symmetry game in an arcade rotation and evaluate peer designs on board clarity, symmetry, and rule elegance.", criteria: "I can host my game in the showcase, play and vote on peer games across Best Board, Best Symmetry, and Best Rule, and record player observations." },
      { target: "Reflect on how 2D data structures separate game state from visual rendering.", criteria: "I can explain in my jam retro how storing the board in a 2D array made rule checks and visual updates cleaner to debug." },
    ],
  },
  '12.2a': {
    title: "Placeholder Jam: Day 1 (topic TBA)", badgeClass: 'hybrid', badgeLabel: 'Flex Day', group: '12.2',
    targets: [
      { target: "Rapidly scope and prototype a playable core loop or portfolio artifact within a single class period.", criteria: "I can take the announced jam constraint or portfolio goal, write a 15-minute pitch, and commit a working Day-1 prototype before class ends." },
      { target: "Apply full-year decomposition and documentation habits independently without step-by-step scaffolding.", criteria: "I can break my chosen feature into small testable parts, look up any needed Unity APIs, and verify each part in Play mode." },
    ],
  },
  '12.2b': {
    title: "Placeholder Jam: Day 2 + Year Retro", badgeClass: 'hybrid', badgeLabel: 'Flex Day', group: '12.2',
    targets: [
      { target: "Polish, freeze, and showcase the final jam build or portfolio entry of the school year.", criteria: "I can complete a final feedback pass, push my finished commit to GitHub, and present my work in the closing showcase." },
      { target: "Compare first-week commits against end-of-year builds to synthesize personal growth across programming, design, and debugging.", criteria: "I can inspect my September commit history alongside my final builds and write a year retrospective documenting what I can now build independently." },
    ],
  },
};

/** Course-phase tab for a lesson id (from the sequence). */
export function lessonPhase(lessonId: string, phaseOf: (group: string) => number): number {
  const meta = LESSONS[lessonId];
  if (!meta) throw new Error(`unknown lesson ${lessonId}`);
  return phaseOf(meta.group);
}
