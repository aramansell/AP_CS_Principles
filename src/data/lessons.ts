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

  // Unit 8 — 3D Marble Madness
  '8.1': {
    title: "Marble Madness: 3D Roll-a-Ball & Follow Camera", badgeClass: 'discovery', badgeLabel: '3D Studio', group: '8.1',
    targets: [
      { target: "Assemble a 3D Sphere player with Rigidbody physics and drive it on the X/Z plane using AddForce().", criteria: "I can roll a 3D Sphere across a Plane using keyboard input and Rigidbody.AddForce() inside FixedUpdate()." },
      { target: "Track a rolling player with a smooth offset camera script that does not spin with the ball.", criteria: "I can store a Vector3 offset in Start() and update the Camera position in LateUpdate() without parenting it to the Sphere." },
    ],
  },
  '8.2': {
    title: "Pickups, Win Rule & Fall-Off Respawn", badgeClass: 'basic-app', badgeLabel: '3D Studio', group: '8.2',
    targets: [
      { target: "Detect 3D trigger pickups with OnTriggerEnter(Collider other), track a score counter, and trigger a win condition.", criteria: "I can collect tagged rotating cubes, update a TextMeshPro counter, and show a win message when all pickups are collected." },
      { target: "Reset the marble cleanly to its spawn point when it rolls off the course below a Y threshold.", criteria: "I can check transform.position.y, teleport the marble back to spawnPoint, and zero out linearVelocity and angularVelocity." },
    ],
  },
  '8.3': {
    title: "Transform Obstacles I: Windmills & Spinners", badgeClass: 'basic-app', badgeLabel: '3D Studio', group: '8.3',
    targets: [
      { target: "Animate rotating 3D hazards and platforms using transform.Rotate() with Time.deltaTime.", criteria: "I can build a spinning sweeper bar or windmill from 3D Cubes and tune its rotation axis and speed in the Inspector." },
      { target: "Combine rotating colliders and physics knockback to create readable, fair 3D obstacle courses.", criteria: "I can test how Rigidbody mass and rotational speed affect the marble and adjust obstacle spacing so players can time their crosses." },
    ],
  },
  '8.4': {
    title: "Transform Obstacles II: Elevators, Portals & Boosts", badgeClass: 'basic-app', badgeLabel: '3D Studio', group: '8.4',
    targets: [
      { target: "Move 3D platforms between two Vector3 endpoints using Mathf.PingPong() or Vector3.MoveTowards().", criteria: "I can build an elevator or sliding bridge that moves smoothly between serialized start and end offsets." },
      { target: "Implement warp portals and directional boost pads using OnTriggerEnter(Collider other).", criteria: "I can teleport the marble to a target Transform or launch it across a gap with AddForce(ForceMode.Impulse)." },
    ],
  },
  '8.5': {
    title: "Course Studio: Checkpoints, Timer & Multi-Stage Design", badgeClass: 'basic-app', badgeLabel: '3D Studio', group: '8.5',
    targets: [
      { target: "Track dynamic Vector3 checkpoints and a live speedrun timer using Time.deltaTime.", criteria: "I can update the player's respawn coordinate when touching a checkpoint trigger and display elapsed seconds on screen." },
      { target: "Compose a multi-stage 3D Marble Madness course using Transform tools, Prefabs, and Materials.", criteria: "I can connect ramps, spinners, elevators, and portals into one continuous, completable 3D track." },
    ],
  },
  '8.6': {
    title: "Marble Madness: Silent Playtest & Tuning", badgeClass: 'basic-app', badgeLabel: '3D Studio', group: '8.6',
    targets: [
      { target: "Run a silent peer playtest on a 3D obstacle course and record exact stall or fall points.", criteria: "I can watch classmates play my course without giving verbal hints and log which obstacle causes unfair drops or softlocks." },
      { target: "Ship targeted physics, camera, or geometry fixes based on observed playtest runs.", criteria: "I can adjust obstacle speeds, collider sizes, or checkpoint placement and verify that testers finish the course more reliably." },
    ],
  },
  '8.7': {
    title: "Marble Madness Showcase & Studio Wrap", badgeClass: 'basic-app', badgeLabel: '3D Studio', group: '8.7',
    targets: [
      { target: "Present a finished 3D Marble Madness course and trace the C# variables, conditionals, and Transform math running it.", criteria: "I can demo my completed course from start to finish and explain how my scripts handle movement, respawn, and obstacles." },
      { target: "Archive a clean Semester 1 commit and reflection on 3D Transform and physics patterns.", criteria: "I can push my final Marble Madness build to GitHub and summarize one bug I fixed and one mechanic I invented." },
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

  // Unit 10 — 3D Lists & Loops (Simon Says + Snake)
  '10.1a': {
    title: "3D Simon Says: Pads, Integer Lists & Input", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.1',
    targets: [
      { target: "Set up four interactive 3D color pads and store a growing sequence of pad indices in a List<int>.", criteria: "I can detect clicks or keys on four 3D cubes, append random integers (0–3) to a List<int>, and print the sequence in the Console." },
      { target: "Explain how a List<int> scales to an arbitrary round length without declaring separate round variables.", criteria: "I can explain why Add() and Count let the pattern grow indefinitely compared to individual variables." },
    ],
  },
  '10.1b': {
    title: "3D Simon Says: Playing Patterns with for Loops", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.1',
    targets: [
      { target: "Traverse a List<int> sequentially using a loop inside a Coroutine to light up 3D pads in order.", criteria: "I can write an IEnumerator that loops from index 0 to sequence.Count - 1, calls a parameterized FlashPad(int id) method, and pauses between steps." },
      { target: "Lock player input while the computer plays the sequence so state never collides.", criteria: "I can use an inputLocked bool so clicking pads mid-playback does not trigger false game-over checks." },
    ],
  },
  '10.1c': {
    title: "3D Simon Says: Checking Moves, Audio & Twists", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.1',
    targets: [
      { target: "Compare each player input against sequence[playerStep] and advance or reset the round cleanly.", criteria: "I can check whether the pressed pad matches the expected list index, advance rounds when the full sequence is matched, and restart on a wrong press." },
      { target: "Add AudioSource tone feedback, score/high-score UI, and a creative 3D twist.", criteria: "I can pair each pad with distinct visual scale/glow and audio pitch feedback and display current and best streaks." },
    ],
  },
  '10.1d': {
    title: "3D Simon Says: Playtest & Showcase", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.1',
    targets: [
      { target: "Playtest flash pacing, telegraph clarity, and input responsiveness with classmates.", criteria: "I can observe peers playing my 3D Simon Says build and tune flash duration and gap timing so sequences feel crisp and readable." },
      { target: "Present a complete 3D memory game and explain how its list traversal and selection logic work.", criteria: "I can walk through my sequence List<int>, playback loop, and index comparison code without reading notes." },
    ],
  },
  '10.2a': {
    title: "3D Snake: Grid Step Timer & Turning", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.2',
    targets: [
      { target: "Move a 3D cube head on discrete grid steps using an accumulator timer and a Vector3 direction.", criteria: "I can step the snake head by 1 unit every stepInterval seconds and steer along X/Z without allowing instant 180-degree reversals." },
      { target: "Frame a 3D top-down or angled arena with clear bounds and crisp Material contrast.", criteria: "I can build an arena floor and border walls from 3D Cubes so the player can read every grid alignment cleanly." },
    ],
  },
  '10.2b': {
    title: "3D Snake: Food Spawning & Growing a Segment List", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.2',
    targets: [
      { target: "Spawn 3D food pickups on random integer grid coordinates and append new body segments to a List<Transform>.", criteria: "I can instantiate a body segment prefab when food is eaten, add its Transform to segments, and relocate the food onto the grid." },
      { target: "Manage dynamic list growth in C# using Add() and Count.", criteria: "I can inspect segments.Count live in the Console or HUD as the snake eats food and grows." },
    ],
  },
  '10.2c': {
    title: "3D Snake: The Reverse for Loop Tail", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.2',
    targets: [
      { target: "Follow the snake's path accurately by iterating backward from segments.Count - 1 down to 1.", criteria: "I can write a reverse for loop that sets segments[i].position = segments[i - 1].position before moving the head." },
      { target: "Explain why a forward loop collapses every body segment onto the head's position.", criteria: "I can trace a 3-segment list on paper to prove why updating tail-to-head preserves each segment's previous spot." },
    ],
  },
  '10.2d': {
    title: "3D Snake: Walls, Self-Hit & Clean Restart", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.2',
    targets: [
      { target: "Detect arena wall hits and self-collisions by looping through body segments or checking grid bounds.", criteria: "I can trigger game over when the head leaves the arena or matches any body segment's position." },
      { target: "Reset the snake list, spawned segments, score, and direction cleanly on restart.", criteria: "I can destroy spawned segment GameObjects, clear and re-seed segments, and restart play without orphaned cubes." },
    ],
  },
  '10.2e': {
    title: "3D Snake Studio I: Obstacles, Portals & Power-Ups", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.2',
    targets: [
      { target: "Extend the core 3D Snake loop with original arena mechanics such as warp portals, moving obstacles, or speed boosts.", criteria: "I can design and implement at least one original 3D mechanic that interacts cleanly with the snake's grid movement and segment list." },
      { target: "Prevent food from spawning inside walls, obstacles, or the snake's own body.", criteria: "I can validate candidate spawn coordinates against occupied positions before placing the next food cube." },
    ],
  },
  '10.2f': {
    title: "3D Snake Studio II: Create-PT Procedure Refactor", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.2',
    targets: [
      { target: "Extract a clean, parameterized procedure containing sequencing, selection, and iteration over the snake's list.", criteria: "I can write a self-contained method like CheckBodyCollision(Vector3 nextPos) or SpawnFood(int padding) that fulfills every Create PT algorithm requirement." },
      { target: "Trace how changing the procedure's parameter alters the branch executed inside the loop.", criteria: "I can show two distinct calls to my procedure and explain how the selection inside the iteration behaves for each." },
    ],
  },
  '10.2g': {
    title: "3D Snake: Silent Playtest & Tuning", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.2',
    targets: [
      { target: "Conduct a silent peer playtest of 3D Snake to evaluate control responsiveness, camera angle, and difficulty pacing.", criteria: "I can record where testers mistime turns, misread depth in 3D, or hit unfair spawns, and prioritize one high-impact fix." },
      { target: "Implement input buffering or camera/speed tuning to eliminate missed turns.", criteria: "I can queue one buffered turn per step or refine step speed and lighting so turning feels crisp." },
    ],
  },
  '10.2h': {
    title: "3D Snake Showcase & Create PT Bridge", badgeClass: 'rpg', badgeLabel: '3D Jam', group: '10.2',
    targets: [
      { target: "Showcase a finished 3D Snake game and audit its list and algorithm patterns for Create PT readiness.", criteria: "I can host my game for classmates and point to the list, parameterized procedure, and call site in my project." },
      { target: "Bridge from Unit 10's 3D builds into planning an independent Create Performance Task program.", criteria: "I can identify which programming patterns from Marble Madness, Simon Says, and Snake I will carry into my Create PT." },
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

  // Unit 12 — 3D Tower Defense Capstone
  '12.1a': {
    title: "3D Tower Defense: Map & Waypoint Pathing", badgeClass: 'rpg', badgeLabel: '3D Capstone', group: '12.1',
    targets: [
      { target: "Build a 3D lane map from primitive Cubes and steer an enemy along an ordered List<Transform> of waypoints.", criteria: "I can move an enemy Cube with Vector3.MoveTowards() across every waypoint in order and advance its index when it reaches each corner." },
      { target: "Handle reaching the final waypoint by subtracting base lives and destroying the enemy cleanly.", criteria: "I can detect when waypointIndex reaches waypoints.Count, reduce base health, and destroy the enemy." },
    ],
  },
  '12.1b': {
    title: "3D Tower Defense: Wave Spawner & Active Enemy List", badgeClass: 'rpg', badgeLabel: '3D Capstone', group: '12.1',
    targets: [
      { target: "Spawn timed waves of 3D enemies using a Coroutine and register each live enemy in a shared List<GameObject>.", criteria: "I can spawn N enemies per wave with spacing, add them to activeEnemies, and remove null or defeated entries cleanly." },
      { target: "Scale wave count and spawn cadence cleanly across multiple rounds.", criteria: "I can pass wave size into a parameterized SpawnWave(int count) method and confirm the next wave starts on schedule." },
    ],
  },
  '12.1c': {
    title: "3D Tower Defense: Turret Targeting Loop", badgeClass: 'rpg', badgeLabel: '3D Capstone', group: '12.1',
    targets: [
      { target: "Find the closest enemy inside a turret's range by iterating over the active enemy list and comparing Vector3.Distance().", criteria: "I can write a FindNearestEnemy() method that loops through activeEnemies, tracks bestDistance, and returns the closest valid target." },
      { target: "Aim a 3D turret head toward its locked target using transform.LookAt() or Quaternion rotation.", criteria: "I can rotate the turret barrel smoothly toward the chosen target while ignoring enemies outside range." },
    ],
  },
  '12.1d': {
    title: "3D Tower Defense: Projectiles, Gold & Click-to-Build", badgeClass: 'rpg', badgeLabel: '3D Capstone', group: '12.1',
    targets: [
      { target: "Fire rate-limited 3D projectiles that damage enemies, award gold on defeat, and clean up destroyed targets.", criteria: "I can shoot projectiles on a cooldown, call TakeDamage(int dmg) on impact, award gold, and remove defeated enemies from the active list." },
      { target: "Place new 3D turrets onto designated build pads via Physics.Raycast() when the player has enough gold.", criteria: "I can click a build pad in the 3D scene, check gold >= towerCost, instantiate a turret prefab, and mark the pad occupied." },
    ],
  },
  '12.1e': {
    title: "3D Tower Defense Studio: Tower Types & Escalating Waves", badgeClass: 'rpg', badgeLabel: '3D Capstone', group: '12.1',
    targets: [
      { target: "Expand the Tower Defense sandbox with a second tower behavior, slow/splash effect, or upgrade option.", criteria: "I can differentiate at least two turret or enemy types using serialized stats or distinct targeting rules." },
      { target: "Display live base lives, gold, wave number, and game-over/victory states in a clean HUD.", criteria: "I can update TextMeshPro UI counters whenever gold, lives, or wave numbers change." },
    ],
  },
  '12.1f': {
    title: "3D Tower Defense: Playtest & Balance Pass", badgeClass: 'rpg', badgeLabel: '3D Capstone', group: '12.1',
    targets: [
      { target: "Balance tower cost, fire rate, enemy speed, and wave gold rewards through peer playtesting.", criteria: "I can observe classmates playing waves 1–5 and adjust economy or stat numbers so strategy matters without impossible spikes." },
      { target: "Verify there are zero null-reference errors when enemies die while projectiles or turrets are targeting them.", criteria: "I can play through multiple waves while destroying enemies mid-flight and confirm the Console stays clean." },
    ],
  },
  '12.1g': {
    title: "3D Tower Defense Showcase & Year-End Retro", badgeClass: 'hybrid', badgeLabel: 'Showcase', group: '12.1',
    targets: [
      { target: "Showcase a complete 3D Tower Defense build in a live class arcade rotation.", criteria: "I can run my finished Tower Defense game for peers, test classmates' maps, and give constructive feedback." },
      { target: "Compare early-year scripts against end-of-year 3D multi-script architecture in a final retrospective.", criteria: "I can trace how far my ability to decompose games, debug C#, and manage lists and state has grown since September." },
    ],
  },
};

/** Course-phase tab for a lesson id (from the sequence). */
export function lessonPhase(lessonId: string, phaseOf: (group: string) => number): number {
  const meta = LESSONS[lessonId];
  if (!meta) throw new Error(`unknown lesson ${lessonId}`);
  return phaseOf(meta.group);
}
