/* Portfolio content. Source of truth for generated pages. */
window.PORTFOLIO = {
  "profile": {
    "name": "Srijan Saha",
    "role": "Intern @ TKS",
    "line": "working on vision systems",
    "readout": [
      {
        "label": "Now",
        "value": "Training my CV using YOLO to track my DJI Tello"
      },
      {
        "label": "Building",
        "value": "A prototype anti-aircraft defense tracking system that can track my DJI Tello"
      },
      {
        "label": "Next up",
        "value": "Adding a projectile launching system and starting on my own UAV"
      }
    ],
    "about": [
      "I'm a high school builder in TKS. I work on drones, robotics and computer vision, mostly on real hardware.",
      "Most of it is unfinished, and each project says so."
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/srijansworks"
      },
      {
        "label": "Newsletter",
        "url": "newsletter.html"
      },
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/srijan-saha-800723432/"
      },
      {
        "label": "Email",
        "url": "mailto:srijansaha.work@gmail.com"
      },
      {
        "label": "510 359 6679",
        "url": "tel:+15103596679"
      }
    ],
    "greeting": "Hi, I'm Srijan.",
    "aliases": [
      "lazy genius",
      "drumma boi",
      "rodrick",
      "d1 vibecoder",
      "generational larper",
      "the trencher",
      "band kid",
      "lego builder",
      "larper",
      "did i mention larper?"
    ]
  },
  "statuses": {
    "demonstrated": {
      "label": "Working demo",
      "glyph": "solid",
      "note": "Run end-to-end on real hardware."
    },
    "built": {
      "label": "Built and running",
      "glyph": "solid",
      "note": "In use."
    },
    "wip": {
      "label": "In progress",
      "glyph": "half",
      "note": "Partly working."
    },
    "closed": {
      "label": "Completed, discontinued",
      "glyph": "hatch",
      "note": "Finished as a research study. Not pursued as a product."
    },
    "simulation": {
      "label": "Simulation only",
      "glyph": "hatch",
      "note": "Modelled, not measured on hardware."
    },
    "planned": {
      "label": "Planned",
      "glyph": "dashed",
      "note": "Designed, not built yet."
    },
    "discontinued": {
      "label": "Discontinued",
      "glyph": "empty",
      "note": "Stopped. Not being worked on."
    }
  },
  "projects": [
    {
      "id": "autoprompter",
      "title": "AutoPrompter",
      "kicker": "Improve a draft with Gemini, then get a second review from Cursor before sending.",
      "status": "wip",
      "statusLine": "Working in Aside on ChatGPT. Claude support is still being tested.",
      "year": "2026",
      "tags": [
        "JavaScript",
        "Browser extension",
        "Gemini API",
        "Cursor CLI"
      ],
      "summary": "A personal browser extension for improving prompts inside ChatGPT and Claude. Gemini rewrites the draft, an optional local Cursor helper reviews coding prompts, and the user decides what to keep or send. A per-site Intercept switch lets quick questions go through normally.",
      "built": [
        "A review panel with editable Gemini rewrites, assumptions, and changes.",
        "An optional Cursor CLI helper for a second review of coding prompts.",
        "A saved Intercept on/off switch beside Improve prompt, with manual improvement available when interception is off."
      ],
      "caveats": [
        "ChatGPT improvement and Cursor review were tested in Aside. Claude rewrites timed out during testing.",
        "Draft replacement can report a failed write when the editor changes paragraph spacing.",
        "Requires a Gemini API key; Cursor review also requires the local Cursor CLI and helper."
      ],
      "hardest": {
        "title": "Working with changing chat editors",
        "body": "The extension has to preserve the draft, handle browser-extension reloads, and confirm that an editable chat box actually accepted a replacement. Site-specific editor behavior is still being refined."
      },
      "next": [
        "Make draft replacement verification robust to paragraph spacing.",
        "Improve reliability on Claude and test more browser versions."
      ],
      "evidence": [],
      "links": [
        {
          "label": "View source on GitHub",
          "url": "https://github.com/srijansworks/Auto-PromptEngineer"
        }
      ],
      "listingUrl": "https://github.com/srijansworks/Auto-PromptEngineer"
    },
    {
      "id": "scene",
      "page": "scene.html",
      "title": "Scene",
      "kicker": "Smart glasses that see, hear, run your errands, and always ask first.",
      "status": "wip",
      "statusLine": "Hackathon build. Demoed with staged data and Stripe test mode.",
      "year": "2026",
      "tags": [
        "AI agents",
        "Wearables",
        "Meta Ray-Ban"
      ],
      "summary": "Scene is a second brain with hands: smart glasses that see and hear, run errands like ordering food, and ask before they act. Built at VexoHacks 2026 with Nayan Vangala, using Gemini, OpenAI, ElevenLabs and Stripe (test mode). The page walks through how it works and how the SwiftUI phone app talks to the backend.",
      "built": [
        "An agent that finds commitments in transcripts, cites the relevant quotes, and drafts emails, replies, calendar items, and to-dos.",
        "An approval step that opens email or calendar drafts for review and saves approved to-dos."
      ],
      "caveatTitle": "Current limits",
      "caveats": [
        "The follow-through agent was tested with staged transcripts. The full glasses-to-action flow has not been verified."
      ],
      "links": [
        {
          "label": "Team code on GitHub",
          "url": "https://github.com/NayanVangala/vexohacks"
        }
      ]
    },
    {
      "id": "tello-person-following",
      "title": "Person-following on a DJI Tello",
      "kicker": "Person-following that works, now being extended to follow another drone.",
      "status": "demonstrated",
      "statusLine": "Person-following demonstrated live; the delay is still unexplained. The drone-following extension has not flown.",
      "year": "2026",
      "tags": [
        "Computer vision",
        "DJI Tello",
        "Control loop"
      ],
      "summary": "A Tello finds a person in its camera feed and flies to keep them in frame. Control gets noticeably delayed, and I haven't found the cause yet.",
      "built": [
        "Detection, frame-to-frame tracking, and flight commands from the drone's camera feed.",
        "A target-selection step, so the drone follows only the person I pick.",
        "A test harness that logs frame rate and repeated frames."
      ],
      "hardest": {
        "title": "My first delay measurement was invalid",
        "body": "The numbers looked like a stalling stream (26.6 FPS, 964 repeated frames), but the frames were the driver's 400x300 placeholder, not camera data. I threw out the stall diagnosis, and the cause is still open."
      },
      "next": [
        "Make the test harness reject placeholder frames.",
        "Re-measure frame rate against a trusted clock.",
        "Log battery level over time, since several causes look the same without it."
      ],
      "caveats": [],
      "evidence": [
        {
          "type": "video",
          "src": "assets/media/tello-person-following-1.mp4",
          "poster": "assets/media/tello-person-following-1.jpg",
          "caption": "The stall investigation: the suspicious numbers and why they were invalid. 2 min."
        },
        {
          "type": "video",
          "src": "assets/media/tello-person-following-2.mp4",
          "poster": "assets/media/tello-person-following-2.jpg",
          "caption": "Outdoor flight with the tracking box locked on a person. 11 sec."
        },
        {
          "type": "video",
          "src": "assets/media/tello-person-following-3.mp4",
          "poster": "assets/media/tello-person-following-3.jpg",
          "caption": "Bench test of the target-selection policy. 10 sec."
        },
        {
          "type": "video",
          "src": "assets/media/tello-person-following-4.mp4",
          "poster": "assets/media/tello-person-following-4.jpg",
          "caption": "Calibrating the range cues with an ArUco marker at a measured distance. 13 sec."
        }
      ],
      "links": [
        {
          "label": "Main build demo (YouTube)",
          "url": "https://www.youtube.com/watch?v=NNvaL7TUbic"
        }
      ],
      "explainer": [
        {
          "title": "Extension: following another drone",
          "paras": [
            "I'm extending dronefollow so my Tello follows a second drone, an ASC-2400 toy drone that I fly by hand. The plan is to reuse the control and safety layers and swap the person detector for a drone detector."
          ],
          "list": [
            "Detector: YOLO11n with one class, drone, trained on a subset of the Seraphim Drone Detection Dataset (CC BY 4.0). Base training is done; fine-tuning on the ASC-2400 is next.",
            "Next: record the ASC-2400 with the Tello camera, fine-tune, and test on recordings the detector never saw.",
            "Ground tests come before any flight. The Tello is to hold a fixed distance, never fly a closing course, and have a manual stop.",
            "Not flown yet."
          ]
        }
      ]
    },
    {
      "id": "lunar-rl",
      "title": "LunarRL: Teaching an Agent to Land",
      "kicker": "An AI agent learns to land a rocket in a 2D simulator.",
      "status": "simulation",
      "statusLine": "Simulation only. Never tested on a real rocket.",
      "year": "2026",
      "tags": [
        "Reinforcement learning",
        "PPO",
        "Simulation"
      ],
      "summary": "In 100 new test landings, the trained agent landed between the flags 98 times and crashed 0 times. A random agent crashed 90 times.",
      "built": [
        "Training and testing scripts for Gymnasium's LunarLander with Stable-Baselines3 PPO.",
        "A fair comparison with random controls on the same 100 starting conditions."
      ],
      "hardest": {
        "title": "Proving it actually learned",
        "body": "One good landing proves little. I tested 100 new starts and counted every crash, including the bad runs."
      },
      "next": [
        "Add wind and turbulence.",
        "Compare PPO with another algorithm, such as DQN."
      ],
      "caveats": [
        "The simulator gives perfect measurements, with no sensor noise, no wind and no real hardware."
      ],
      "explainer": [],
      "dataviz": {
        "title": "Results",
        "data": "assets/data/lunarrl-results.js",
        "global": "LUNARRL_RESULTS",
        "script": "assets/js/lunarrl-viz.js",
        "media": {
          "ppo": "assets/media/lunar-rl-ppo",
          "random": "assets/media/lunar-rl-random"
        },
        "fallback": "Results load with JavaScript. The raw numbers are in lunar-rl/results/ppo_baseline/eval_summary.json."
      },
      "evidence": [],
      "links": [
        {
          "label": "Open live demo",
          "url": "https://srijan-lunarrl-demo.netlify.app"
        },
        {
          "label": "Code on GitHub",
          "url": "https://github.com/srijansworks/LunarRL"
        }
      ]
    },
    {
      "id": "maritime-search-simulation",
      "title": "Maritime cue-and-search drone planning",
      "kicker": "A completed research project: can a drone find a boat that has moved since its satellite tip?",
      "status": "closed",
      "statusLine": "Completed and discontinued as a product. Simulation only; nothing was flown at sea.",
      "year": "2026",
      "tags": [
        "Simulation",
        "Search planning",
        "Drones"
      ],
      "summary": "A satellite spots a boat, but by the time a drone arrives the boat has moved. I built a simulation to test how old a tip can get before a drone team can no longer find it, and whether a probability-based search plan beats standard patterns. The investigation showed the answer depends on assumptions I could not validate, so I stopped pursuing a product and kept the work as a research record.",
      "caveats": [
        "Everything on this page is a result from my simulation, under the assumptions listed below. None of it is a measured real-world performance.",
        "The review that led me to stop was an AI-assisted, multi-perspective review with web research. It was not a panel of human experts, and its claims about satellite latency and hardware limits are not independently verified.",
        "The simulation had flaws I confirmed in the code: the planner's guesses came from the same boat model that made the test boats, and the real-track prior did not exclude vessels that also appeared in the test day."
      ],
      "caveatTitle": "What this does not prove",
      "explainer": [
        {
          "id": "problem",
          "title": "The problem",
          "paras": [
            "Standard Coast Guard search patterns were designed for slow, drifting targets. A boat moving at 10 to 30 knots leaves the old tip behind quickly, so the area to search grows with the square of how old the tip is.",
            "The repository is named Traffic-drone because it began as a human-trafficking idea. There is no road-traffic or triangulation component. I checked the original premise (traffickers hide under cloud) early and found it was wrong, because radar satellites see through cloud, so I changed the question to what happens after a tip."
          ]
        },
        {
          "id": "results",
          "title": "What the experiments showed",
          "paras": [
            "Percent of simulated boats found within the drone's endurance, 2,000 boats per setting for the straight-line runs. These describe the model, not the real world."
          ],
          "table": {
            "head": [
              "Setting",
              "Result"
            ],
            "rows": [
              [
                "1 drone, 10 min tip: standard square / ring / smart",
                "0.4% / 14.8% / 21.9%"
              ],
              [
                "3 drones, 10 min tip: smart separate / smart shared map",
                "31.6% / 49.8%"
              ],
              [
                "1 drone with a 2 min tip vs 3 drones with a 10 min tip",
                "81.8% vs 49.8%"
              ],
              [
                "Camera range 1 km vs 500 m (3 drones, shared map)",
                "51.8% to 28.1%"
              ],
              [
                "Real fishing paths, 3 drones, 10 min tip: spiral / smart / smart learned from other days",
                "80.1% / 88.1% / 92.2%"
              ],
              [
                "Experiment 26: 10,220 real AIS gaps of 12 to 24 h: circle / learned / straight-line",
                "25.4% / 24.5% / 0.0%"
              ]
            ]
          }
        },
        {
          "id": "exp26",
          "title": "Experiment 26: the circle matched the planner",
          "paras": [
            "I tested where boats that switched off their tracker actually reappear, using Global Fishing Watch data. With no heading information, a plain circle around the last known position caught 25.4% of boats. My learned motion model caught 24.5%. My original straight-line guess caught 0.0%, because these boats mostly loiter instead of running.",
            "The lesson is specific: the smart search only helps when the tip carries direction or speed. Without that, there is nothing to exploit. This test covers large fishing vessels and 12 to 24 hour tips, so it says nothing about small boats or fresh tips."
          ]
        },
        {
          "id": "assumptions",
          "title": "Assumptions that proved unrealistic",
          "list": [
            "A perfect 360 degree camera out to 1 km. Halving the range cut the shared-map result from 51.8% to 28.1%.",
            "Tips only 2 to 10 minutes old with 100 m error. Vendor-reported satellite detection latencies are reported in hours, which I did not verify, and my own simulation finds under 6% for one drone at 30+ minutes.",
            "No transit, launch, comms, weather or airspace, and open-loop flight paths.",
            "Straight-line boats and legal AIS boats, instead of boats evading a patrol.",
            "A planner that is not new: a particle cloud with searched water crossed off is the architecture of established search-planning systems."
          ]
        },
        {
          "id": "stop",
          "title": "Why I stopped",
          "paras": [
            "The headline numbers rested on the assumptions above. My strongest finding, that tip age dominates, points at data latency and logistics rather than at a better planner. I had no evidence that any operator needed this or would pay for it. Continuing would have meant polishing a demo on top of unvalidated inputs, so I closed the product direction and kept the work."
          ]
        },
        {
          "id": "learned",
          "title": "What I learned",
          "list": [
            "A simulation shows what follows from its assumptions, so validate the biggest assumption first. I validated it last.",
            "A win over a weak baseline is not a strong result. A plain circle was the baseline that mattered.",
            "Write the prediction down before the experiment. It kept me from rationalizing results afterwards.",
            "Negative results are results, and knowing when the evidence says stop is part of engineering."
          ]
        }
      ],
      "built": [
        "A Python simulation (about 2,200 lines, numpy and matplotlib) of boats, drones and cameras, with a mechanics test suite.",
        "Four search planners (expanding square, ring search, a particle-cloud probability search, and a shared-map version for drone teams), plus Brown's FAB as a comparison.",
        "Replays of real fishing and pleasure-craft tracks from public NOAA AIS data, and a test on 10,220 real AIS-gap events from Global Fishing Watch.",
        "Confidence intervals on the results and a written prediction for each experiment, committed before I ran it.",
        "A 2D and 3D browser replay of the simulated runs."
      ],
      "hardest": {
        "title": "The planner's edge disappeared when I tested it honestly",
        "body": "On real paths the smart search beat a plain spiral by only a few points, and in Experiment 26 a circle matched it. Fixing that would have needed real tip data, a realistic camera model and vessel-disjoint testing that I did not have, so I documented the gap instead of covering it up."
      },
      "next": [],
      "evidence": [
        {
          "type": "video",
          "src": "assets/media/maritime-search-simulation-1.mp4",
          "poster": "assets/media/maritime-search-simulation-1.jpg",
          "caption": "One simulated run: a ten-minute-old tip, late drones, and a search that ends when the battery runs out. 47 sec."
        },
        {
          "type": "image",
          "src": "assets/media/maritime-search-found-vs-tip-age.png",
          "caption": "Simulation output: share of boats found vs tip age, 3 drones, perfect 1 km camera, straight-line boats. A fresh tip beats a smarter search."
        },
        {
          "type": "image",
          "src": "assets/media/maritime-search-snapshot-10min.png",
          "caption": "Simulation output: the three single-drone paths for a 10 minute old tip. The orange dots are where the boat could be when the drone arrives."
        }
      ],
      "links": [
        {
          "label": "Open live demo",
          "url": "https://venerable-belekoy-e16bb4.netlify.app/"
        },
        {
          "label": "Code and write-up on GitHub",
          "url": "https://github.com/srijansworks/Traffic-drone"
        },
        {
          "label": "Research summary",
          "url": "https://github.com/srijansworks/Traffic-drone/blob/main/docs/RESEARCH_SUMMARY.md"
        }
      ]
    },
    {
      "id": "pan-tilt-pid-sim",
      "title": "Pan/tilt PID tracker simulator",
      "kicker": "A simulator for learning how a camera should turn to follow a drone.",
      "status": "simulation",
      "statusLine": "Simulation only. The motors are modelled, not my real servos.",
      "year": "2026",
      "tags": [
        "Control theory",
        "PID",
        "Simulation"
      ],
      "summary": "A well tuned setting caught a 20 degree jump in 0.61 seconds and overshot by 4.5%. A setting that was too low crawled, and one that was too high shook and never settled.",
      "built": [
        "An interactive simulator of a two-axis pan/tilt camera following a drone.",
        "Sliders for P, I and D, plus a step test that measures overshoot and settling time.",
        "A Node script that runs the same model without a browser."
      ],
      "hardest": {
        "title": "Integral windup, and a delay I can't tune away",
        "body": "The I term kept building up during big moves and took seconds to unwind, so I only let it add up when the gap is under 5 degrees. The delay was the bigger problem: higher gains made the shaking start sooner instead of fixing the lag."
      },
      "next": [
        "Measure my real servos: delay, top speed and dead zone.",
        "Repeat the step test on the real rig."
      ],
      "caveats": [
        "The motor and delay values are modelled, not measured on my servos. Settings will need re-tuning on real hardware."
      ],
      "caveatTitle": "What this does not prove",
      "explainer": [
        {
          "id": "results",
          "title": "Results",
          "table": {
            "head": [
              "Setting",
              "Swung past",
              "Time to settle",
              "Gap left over",
              "Gap on the figure-8"
            ],
            "rows": [
              [
                "Too low (Kp 1.5)",
                "0%",
                "never",
                "0.68 degrees",
                "16.0 degrees"
              ],
              [
                "Too aggressive (Kp 28)",
                "87%",
                "never, keeps shaking",
                "2.0 degrees",
                "16.1 degrees"
              ],
              [
                "Well tuned (Kp 8, Ki 6, Kd 0.5)",
                "4.5%",
                "0.61 s",
                "0.01 degrees",
                "3.6 degrees"
              ],
              [
                "Well tuned, no brake (Kd 0)",
                "28%",
                "0.94 s",
                "0.01 degrees",
                "3.6 degrees"
              ]
            ]
          }
        }
      ],
      "evidence": [
        {
          "type": "image",
          "src": "assets/media/pan-tilt-pid-sim-1.jpg",
          "caption": "The simulator after a step test."
        }
      ],
      "links": [
        {
          "label": "Open live demo",
          "url": "https://pan-tilt-pid-sim.netlify.app"
        }
      ]
    },
    {
      "id": "pan-tilt-tracking-rig",
      "title": "Pan/tilt anti-aircraft defense system",
      "kicker": "A prototype tracking system for my DJI Tello.",
      "status": "wip",
      "statusLine": "Work in progress. Hardware build and tracking experiments.",
      "year": "2026",
      "tags": [
        "Mechanical",
        "Servos",
        "Computer vision"
      ],
      "summary": "A prototype anti-aircraft defense tracking system that can track my DJI Tello",
      "built": [
        "Successful OpenCV tracking of the Tello.",
        "A rough setup for the servo motion."
      ],
      "hardest": {
        "title": "I expect the mechanics, not the vision, to set the limit",
        "body": "Backlash and servo deadband can make a tracking loop lag or oscillate. I want to measure how much of the error comes from the hardware and how much from the vision."
      },
      "next": [
        "Build the mount and get manual control working.",
        "Measure step response on each axis.",
        "Add the detector once the mechanics are understood."
      ],
      "caveats": [],
      "evidence": [
        {
          "type": "video",
          "src": "assets/media/previews/pan-tilt-rig-preview.mp4",
          "poster": "assets/media/previews/pan-tilt-rig-poster.jpg",
          "caption": "Rough servo-motion setup, recorded on the bench. Original clip supplied by Srijan."
        }
      ],
      "links": [],
      "progress": [
        {
          "label": "Now",
          "value": "Training my CV using YOLO to track my DJI Tello"
        },
        {
          "label": "Building",
          "value": "A prototype anti-aircraft defense tracking system that can track my DJI Tello"
        },
        {
          "label": "Next up",
          "value": "Adding a projectile launching system and starting on my own UAV"
        }
      ],
      "cad": [
        {
          "type": "image",
          "src": "assets/media/pan-tilt/cad-current.jpg",
          "caption": "Current model in OpenSCAD: two MG996R servos, an Arducam B0332 camera board, and VEX #8-32 screws. Designed, not printed yet."
        },
        {
          "type": "video",
          "src": "assets/media/pan-tilt/cad-orbit.mp4",
          "poster": "assets/media/pan-tilt/cad-orbit-poster.jpg",
          "caption": "Orbit of the same model, rendered from PanTilt.scad."
        }
      ],
      "timeline": [
        {
          "date": "2026-10-21",
          "label": "Oct 21, 2026",
          "type": "video",
          "src": "assets/media/pan-tilt/2026-10-21-tello-cv-footage.mp4",
          "poster": "assets/media/pan-tilt/2026-10-21-tello-cv-footage.jpg",
          "text": "Filmed my Tello on the desk while building the CV model to track it."
        },
        {
          "date": "2026-10-28",
          "label": "Oct 28, 2026",
          "type": "video",
          "src": "assets/media/previews/pan-tilt-rig-preview.mp4",
          "poster": "assets/media/previews/pan-tilt-rig-poster.jpg",
          "text": "Got a rough servo setup moving on the bench."
        },
        {
          "date": "2026-11-06",
          "label": "Nov 6, 2026",
          "type": "image",
          "src": "assets/media/pan-tilt/2026-11-06-servo-horns-ruler.jpg",
          "alt": "Servo horns next to a steel ruler",
          "text": "Measured the servo horns against a ruler to get numbers for the CAD."
        },
        {
          "date": "2026-11-12",
          "label": "Nov 12, 2026",
          "type": "image",
          "src": "assets/media/pan-tilt/2026-11-12-first-openscad-model.jpg",
          "alt": "First pan/tilt model in OpenSCAD",
          "text": "Started the parts in Onshape, then switched to OpenSCAD. First full model of the mount."
        },
        {
          "date": "2026-11-27",
          "label": "Nov 27, 2026",
          "type": "image",
          "src": "assets/media/pan-tilt/2026-11-27-test-pieces.jpg",
          "alt": "Three fit-test pieces rendered in OpenSCAD",
          "text": "Exported three small fit-test pieces (servo slot, horn disc, nut pocket) and sent them to a friend to print."
        }
      ]
    },
    {
      "id": "buildbase",
      "title": "BuildBase",
      "page": "https://buildbase-delta.vercel.app",
      "kicker": "A platform for learning engineering by building projects.",
      "status": "built",
      "statusLine": "Built and live.",
      "year": "2026",
      "tags": [
        "Web",
        "Education",
        "Product"
      ],
      "summary": "A learning platform built around projects instead of courses. You pick something to build and work out what you need as you go.",
      "built": [
        "A learning platform with two step-by-step pathways: electronics on an Arduino, and CAD in Onshape."
      ],
      "hardest": {
        "title": "Making it meaningful and easy to digest",
        "body": "The content has to be real engineering but easy to follow. I tested it with freshman and middle schoolers to see if they could understand it."
      },
      "next": [
        "Add more than one entry-level unit for each topic. Some CAD stages have only one or two articles right now."
      ],
      "caveats": [],
      "evidence": [],
      "links": [
        {
          "label": "Open BuildBase",
          "url": "https://buildbase-delta.vercel.app"
        }
      ]
    },
    {
      "id": "engineering-experimenter",
      "title": "Engineering Experimenter",
      "kicker": "A debugging skill that won't blame hardware on a measurement it hasn't checked.",
      "status": "built",
      "statusLine": "Built and in use. It caught the invalid measurement on the Tello project.",
      "year": "2026",
      "tags": [
        "Tooling",
        "Debugging",
        "Claude Code skill"
      ],
      "summary": "A Claude Code skill for investigating physical systems like drones and sensors. It checks that a measurement is valid before using it, and says what is still unmeasured.",
      "built": [
        "A validity check that runs before any measurement supports a diagnosis.",
        "A rule that every claim traces back to a log line, a line of code, or a script output.",
        "Several competing causes held open, each with a test that could tell them apart."
      ],
      "hardest": {
        "title": "Most of the discipline only pays off on a real fault",
        "body": "A full investigation is overkill for a simple question. The hard part was getting the tool to use the full process only when a fault has an unknown cause."
      },
      "next": [
        "Test it on a case where the first hypothesis is correct, so it doesn't invent doubt."
      ],
      "caveats": [],
      "evidence": [
        {
          "type": "video",
          "src": "assets/media/engineering-experimenter-1.mp4",
          "poster": "assets/media/engineering-experimenter-1.jpg",
          "caption": "The validity check catching the invalid measurement in the Tello stall investigation. 2 min."
        }
      ],
      "links": []
    },
    {
      "id": "engineering-procurement",
      "title": "Engineering Procurement",
      "kicker": "Turns a parts list into a checked, costed order, and stops before buying.",
      "status": "built",
      "statusLine": "Built. It fills carts, but a person has to approve the purchase.",
      "year": "2026",
      "tags": [
        "Tooling",
        "Supply chain",
        "Claude Code skill"
      ],
      "summary": "Two Claude Code skills that check each part against its real specs, price the whole order across vendors, and build the carts. Nothing gets bought without an exact human confirmation.",
      "built": [
        "A verifier that checks units and tolerances, and marks anything unstated as UNKNOWN instead of guessing.",
        "An optimizer that weighs price, shipping and lead time across the whole order.",
        "A purchase gate that only accepts the phrase \"CONFIRM PURCHASE\" for the exact carts reviewed."
      ],
      "hardest": {
        "title": "Deciding what the agent is never allowed to do on its own",
        "body": "It can't swap in a similar part, round an unknown spec up to a pass, or click the order button. Those choices stay with a person, even when the next step looks obvious."
      },
      "next": [
        "Try it on a messy real parts list, like a photo of a whiteboard."
      ],
      "caveats": [
        "The worked example uses invented vendor and price data from the bundled demo."
      ],
      "evidence": [],
      "links": []
    },
    {
      "id": "eeg-decoder-lab",
      "title": "EEG Decoder Lab",
      "kicker": "Reading imagined left vs right hand movement from brain signals, then deciding if it's safe to ship.",
      "status": "closed",
      "statusLine": "Completed TKS lab with Aariv Aggarwal. Recorded data and an in-browser decoder, no hardware.",
      "year": "2026",
      "tags": [
        "Brain-computer interfaces",
        "Python",
        "Signal processing",
        "TKS lab"
      ],
      "summary": "A TKS Innovate lab on real EEG recordings (BCI Competition IV, dataset 2a). I built a decoder (common spatial patterns plus linear discriminant analysis) that tells imagined left-hand from right-hand movement, ran three one-change experiments, then tested it against a product spec for patients. Written up as a lab report with my partner Aariv Aggarwal.",
      "built": [
        "A decoder that got 97% of 144 trials right on one volunteer (95% range 92 to 99%, coin flip is 50%).",
        "Three one-change experiments: a narrower filter kept 97%, only C3 and C4 dropped to 88%, and only the back of the head dropped to 80%.",
        "A sealed-test ship decision for Patient A: 92% correct moves (44 of 48), 19% moves on its own, 1.5 s decisions, 13 electrodes."
      ],
      "caveats": [
        "One volunteer for the experiments, 144 trials, recorded offline from healthy people. It says nothing yet about patients.",
        "The sealed test only had 48 trials. It scored higher than my practice runs, so one test cannot say whether that was luck.",
        "Patient A's 19% false activation is 1 point under the 20% limit: fine for a game, not for a wheelchair.",
        "Patients B, C and D did not meet the spec in practice tests (I only ran the sealed test for Patient A)."
      ],
      "hardest": {
        "title": "Deciding what the numbers do and don't prove",
        "body": "A sealed test that scores higher than practice looks good but is the opposite of what signal drift should do. With 48 trials I can't tell luck from a real effect, so the report says so instead of claiming the decoder is ready."
      },
      "next": [
        "Train on day 1 and test on day 2 using MOABB and Google Colab, to measure drift properly.",
        "Find out why Patient D scores below chance."
      ],
      "evidence": [
        {
          "type": "image",
          "src": "assets/media/eeg-decoder-lab-fig1.png",
          "caption": "Figure 1. Clean 8 to 30 Hz band: the rhythm is weaker on the side opposite the imagined hand."
        },
        {
          "type": "image",
          "src": "assets/media/eeg-decoder-lab-fig2.png",
          "caption": "Figure 2. Best run: 97% (139 of 144). Red marks are wrong guesses."
        },
        {
          "type": "image",
          "src": "assets/media/eeg-decoder-lab-fig3.png",
          "caption": "Figure 3. All runs with 95% ranges."
        }
      ],
      "links": [
        {
          "label": "Read the lab report (PDF)",
          "url": "assets/docs/EEG_Decoder_Lab_Report.pdf"
        }
      ]
    },
    {
      "id": "parkinsons-eye-wrist",
      "title": "Eye and wrist tracking for Parkinson's research",
      "kicker": "Software and models for glasses and a wrist band that measure eye movements and tremor. A research prototype, not a diagnosis.",
      "status": "wip",
      "statusLine": "The software runs and is tested on public data, simulated data and my own webcam. It has not run on the glasses or wrist hardware yet, and there is no finished CAD.",
      "year": "2026",
      "tags": [
        "Computer vision",
        "Neural network",
        "Python",
        "Health research"
      ],
      "summary": "Our Conrad Challenge team is building a multi-sensor Parkinson's research prototype: a near-eye infrared camera on glasses and a motion sensor on the wrist. Parkinson's can change how the eyes jump, follow and react to light, and how the hands shake and move. This page covers the software, models and early CAD work in our code repository: eye tracking, a neural pupil detector, a wrist model trained on real patient data, gait measurements, a backend, firmware and the tests behind them.",
      "caveatTitle": "What this does not show",
      "caveats": [
        "It is not a medical device. Nothing here is clinically validated, and it does not diagnose, screen for or predict Parkinson's.",
        "The wrist scores come from a public dataset recorded with Apple Watches at one clinic, with no outside test set. They are not the accuracy of our band.",
        "The wrist model is much weaker at the hard question, Parkinson's vs other movement disorders (AUC 0.72 at best).",
        "The benefit of combining glasses and wrist is only a simulation. Nobody has been recorded with both.",
        "The pupil network scores 93.9% on the people used to pick it, but 65.5% (with the ellipse fit) on 4 people it never saw.",
        "The firmware compiles but has never run on a device. The card video shows a rendered eye, not a real one."
      ],
      "explainer": [
        {
          "title": "The neural network",
          "paras": [
            "A tiny U-Net (0.39 million parameters) looks at a 160 by 120 infrared eye image and outputs a heatmap of where the pupil centre is. A classic ellipse fit then refines that point. I trained it on Labelled Pupils in the Wild (LPW): 16 people for training, 2 to choose the model, 4 held out. Training takes about 15 minutes on an 8 GB Mac.",
            "Held-out test: 4 unseen people, 2,400 frames at 640 by 480. A miss counts as a failure."
          ],
          "table": {
            "head": [
              "Detector",
              "Within 5 px",
              "Within 10 px",
              "Median error"
            ],
            "rows": [
              [
                "Hand-built (classic)",
                "45.7%",
                "48.8%",
                "93 px"
              ],
              [
                "Neural network alone",
                "59.8%",
                "79.0%",
                "4.0 px"
              ],
              [
                "Network + ellipse fit",
                "65.5%",
                "79.5%",
                "2.9 px"
              ]
            ]
          },
          "list": [
            "Results swing a lot by video: from 6% on the worst to 96% on the best.",
            "A fast mode runs the network only every 30 frames or when tracking is lost: median 2.3 ms per frame on the synthetic glasses camera.",
            "On real held-out video the fast mode got 68.1% within 5 px (a different frame sample from the table), but 26% of frames missed the 8.3 ms budget for 120 fps."
          ]
        },
        {
          "title": "The detector on real infrared video",
          "paras": [
            "Before the network, I tested the hand-built detector on all of LPW (22 people, every 10th frame, 13,086 frames)."
          ],
          "table": {
            "head": [
              "Version",
              "Within 5 px",
              "Within 10 px"
            ],
            "rows": [
              [
                "First: one darkness threshold",
                "48.8%",
                "51.5%"
              ],
              [
                "Second: several thresholds + contrast check",
                "54.7%",
                "60.4%"
              ]
            ]
          }
        },
        {
          "title": "Eye movement tests",
          "paras": [
            "A dot on the screen runs a protocol: calibration, fixation, quick jumps (saccades), smooth following, look-away jumps (antisaccades) and screen flashes for the pupil light reflex. Drift checks recalibrate between tasks.",
            "Four webcam recordings of me, at about 30 fps. The code was fixed between sessions, so these are development runs, not a repeatability study."
          ],
          "table": {
            "head": [
              "Recording",
              "Saccade latency (median)",
              "Saccade gain"
            ],
            "rows": [
              [
                "1",
                "229 ms",
                "0.84"
              ],
              [
                "2",
                "234 ms",
                "0.79"
              ],
              [
                "3",
                "245 ms",
                "0.72"
              ],
              [
                "4",
                "231 ms",
                "0.92"
              ]
            ]
          },
          "list": [
            "My head tilted back 7 to 14 degrees during a test, which pulled saccade gain down. In a synthetic test with the same drift, gain read 0.83 without drift checks and 0.95 with them (true value 0.95)."
          ]
        },
        {
          "title": "What each camera speed can measure",
          "paras": [
            "Synthetic participants with known true values (measured / true, mean of 5)."
          ],
          "table": {
            "head": [
              "Measurement",
              "Webcam 30 fps",
              "Infrared 120 fps"
            ],
            "rows": [
              [
                "Saccade latency, ms",
                "195 / 194",
                "193 / 194"
              ],
              [
                "Peak saccade velocity, deg/s",
                "145 / 425",
                "308 / 425"
              ],
              [
                "Saccade gain",
                "0.98 / 0.95",
                "0.95 / 0.95"
              ],
              [
                "Pursuit velocity gain",
                "0.90 / 0.85",
                "0.84 / 0.85"
              ],
              [
                "Blink duration, ms",
                "152 / 150",
                "150 / 150"
              ]
            ]
          },
          "list": [
            "We bought a cheaper camera than the design assumed (OV2640), so I simulated it. The pupil has to be at least about 23 px wide and the frame rate at least 30 fps. Peak velocity is not credible on it (50 to 78% low)."
          ]
        },
        {
          "title": "Wrist model on real patient data",
          "paras": [
            "Trained on PADS, a public smartwatch dataset. Parkinson's vs healthy uses 355 people (276 with Parkinson's, 79 healthy). Every person is scored by a model that never saw them (repeated 5-fold cross-validation). AUC is how often the model ranks a patient above a non-patient: 0.5 is a coin flip, 1.0 is perfect."
          ],
          "table": {
            "head": [
              "Question",
              "Age + sex only",
              "Two wrists",
              "One wrist"
            ],
            "rows": [
              [
                "Parkinson's vs healthy",
                "0.65 [0.58 to 0.73]",
                "0.88 [0.84 to 0.92]",
                "0.85 [0.81 to 0.89]"
              ],
              [
                "Parkinson's vs other movement disorders",
                "0.61 [0.55 to 0.68]",
                "0.72 [0.66 to 0.77]",
                "0.70 [0.63 to 0.76]"
              ]
            ]
          },
          "list": [
            "Brackets are 95% confidence intervals. Each cell is the better of logistic regression and gradient boosting.",
            "With two wrists, at 90% specificity it catches 72% of people with Parkinson's.",
            "The strongest clues were left/right differences in tremor and movement."
          ]
        },
        {
          "title": "Will it survive our cheaper band?",
          "paras": [
            "I made real PADS recordings look like data from our band (M5StickS3): gravity, sensor noise, 5% Wi-Fi packet loss and a loose strap. The noise levels are assumptions."
          ],
          "table": {
            "head": [
              "Condition",
              "Two-wrist AUC",
              "Scores that cross 0.5"
            ],
            "rows": [
              [
                "Clean (Apple Watch)",
                "0.882",
                "baseline"
              ],
              [
                "All problems added",
                "0.875",
                "8.5%"
              ],
              [
                "All problems, gravity removed",
                "0.871",
                "9.0%"
              ]
            ]
          },
          "list": [
            "With one wrist and everything added, AUC fell to 0.81. Ranking mostly survives, but one person's score is less trustworthy, so it is not used as a cut-off."
          ]
        },
        {
          "title": "Combining eyes and wrist (simulation only)",
          "paras": [
            "Real wrist scores were paired with simulated eyes drawn from published Parkinson's studies. The unknown is how much the two sensors repeat each other (rho)."
          ],
          "table": {
            "head": [
              "Eye measurements used",
              "Wrist alone",
              "Both, rho 0",
              "Both, rho 0.5"
            ],
            "rows": [
              [
                "Antisaccade error rate only",
                "0.886",
                "0.904",
                "0.885"
              ],
              [
                "Plus latency and light reflex",
                "0.885",
                "0.938",
                "0.914"
              ]
            ]
          },
          "list": [
            "This is a plan for a study, not evidence. It ignores hardware noise, medication and age matching."
          ]
        },
        {
          "title": "Team, data and code",
          "paras": [],
          "list": [
            "Team: Conrad Challenge team project. I committed the code described here; a teammate added setup instructions and a requirements file.",
            "Data: LPW (CC BY-NC 3.0) and PADS (CC BY-NC-SA 4.0), non-commercial research use.",
            "Latest code: Wrist, gait and firmware work is on the sheet1-hardware branch."
          ]
        }
      ],
      "built": [
        "Webcam eye tracking with MediaPipe, a stimulus protocol, calibration, event detection and measurements with quality flags.",
        "Near-infrared pupil tracking: a synthetic eye camera with exact ground truth, a hand-built detector and the neural network.",
        "The wrist pipeline: tremor features, an honest evaluation against age and sex baselines, saved models with an out-of-range guard, and a guided 11-task recording.",
        "Gait measurements from a phone accelerometer. There is no gait model.",
        "A comparison of one wearer against published values, and the fusion simulation.",
        "A Supabase database with row-level security and consent-gated raw video, a Next.js API and a simple dashboard.",
        "Firmware for the eye camera (XIAO ESP32S3) and the wrist band (M5StickS3), fake devices to practise with, and one command that turns a visit into one report.",
        "An early OpenSCAD draft of the glasses. Never printed, and drawn for a different camera than the one we bought.",
        "103 automated tests, all passing on December 2, 2026: 48 eye tracking, 31 models, 24 web and database."
      ],
      "evidence": [
        {
          "type": "video",
          "src": "assets/media/parkinsons/pupil-tracking.mp4",
          "poster": "assets/media/parkinsons/pupil-tracking-poster.jpg",
          "caption": "Rendered infrared eye with jumps and a blink. The circle, crosshair and heatmap are real output from the detector. Median error on open-eye frames: 0.04 px at 320 by 240, which is far easier than a real eye. Network trained on LPW (Tonsen et al., 2016)."
        }
      ],
      "hardest": {
        "title": "Real eyes broke the first detector",
        "body": "Synthetic tests looked nearly perfect, then real video did not. A size \"memory\" locked the detector away from the true pupil for whole videos (fixing it took one from 0% to 72%). Eyelashes darker than the pupil hid it from a single threshold (several videos went from 0 to 2% up to 33 to 51%). Some clean videos got worse in the fix, which is still open."
      },
      "next": [
        "Run the firmware on the real parts, with a mentor reviewing the infrared LEDs for eye safety before anyone wears them.",
        "Label frames from our own camera and fine-tune the network on them.",
        "Record healthy volunteers with both sensors, with consent and adult supervision.",
        "Design glasses mounts for the camera we bought."
      ],
      "links": [
        {
          "label": "Code on GitHub",
          "url": "https://github.com/srijansworks/pd-eye-tracking"
        },
        {
          "label": "Latest branch",
          "url": "https://github.com/srijansworks/pd-eye-tracking/tree/sheet1-hardware"
        },
        {
          "label": "Wrist model card",
          "url": "https://github.com/srijansworks/pd-eye-tracking/blob/sheet1-hardware/ml/models/MODEL_CARD.md"
        },
        {
          "label": "Neural network model card",
          "url": "https://github.com/srijansworks/pd-eye-tracking/blob/sheet1-hardware/eye-tracking/models/MODEL_CARD.md"
        },
        {
          "label": "PADS dataset",
          "url": "https://doi.org/10.13026/m0w9-zx22"
        },
        {
          "label": "LPW dataset paper",
          "url": "https://doi.org/10.1145/2857491.2857520"
        }
      ]
    },
    {
      "id": "cloud-chamber-tracks",
      "title": "Cloud chamber track classifier",
      "kicker": "Finding particle tracks in cloud chamber video and guessing which particle made each one.",
      "status": "built",
      "statusLine": "Working pipeline, tested on synthetic video and on hand-labeled real footage from one YouTube video. On held-out real frames it gets 55% of particles right: alphas mostly right, muons mostly wrong.",
      "year": "2026",
      "tags": [
        "Computer vision",
        "Particle physics",
        "Python",
        "OpenCV"
      ],
      "summary": "A Python pipeline that reads cloud chamber video frame by frame, removes the parts of the picture that never change, finds each vapor trail, and measures its length, thickness, straightness and angle. Simple shape rules label it a muon (long and straight), an alpha particle (short and thick), an electron (thin and wiggly) or unknown, and a tracker follows each trail across frames so every particle is counted once. On top of that sit the tools to test it like research: hand-label import, accuracy with 95% ranges on held-out video, a machine learning baseline, and physics checks against known values.",
      "built": [
        "Detection: background removal, blur, Otsu threshold with a noise floor, cleanup, skeletonization, and true arc length, thickness, straightness and angle per track.",
        "A tracker that follows each trail across frames, including trails that break into pieces as they fade, and labels each particle by majority vote.",
        "Held-out testing: thresholds set on one 60 s synthetic video, scored once on another. Rules got 95.3% of particles right (95% range 92.0 to 97.3%). A random forest on the same numbers got 99.4% of detections vs 94.4% for the rules.",
        "Physics checks: alpha lengths vs Geiger's rule for the radon chain, a chi-square test that muons arrive evenly from every direction, and particle rates with Poisson error bars, including a test for whether two rooms differ in radon.",
        "A real footage test: I hand-labeled 22 frames of a Creative Commons cloud chamber video (318 tracks), tuned the rules on 11 frames from one excerpt and scored the other 11, from a later excerpt, once. Per particle: 55.1% right (95% range 48.1 to 61.9%). A random forest tied with the rules.",
        "Label Studio import, a labeler agreement check (Cohen's kappa), 37 pytest tests, and a step by step research protocol for a real chamber."
      ],
      "caveatTitle": "What the results do not prove",
      "caveats": [
        "The 95%+ scores are on synthetic video I generated, with tracks drawn to fit my own rules. They show the code and the statistics work, not that the rules work on a real chamber.",
        "The real footage test is one video, 22 frames and one labeler. A blind second labeler (an AI assistant, Claude) agreed with me only moderately (kappa 0.55), mostly on long thick tracks and faint trails, so the answer key itself is uncertain.",
        "Muons fail on real footage: only 6 of 41 held-out muons were labeled correctly. The held-out muons were much thicker than the ones I tuned on, so a thickness cutoff from one part of a video did not hold for another part.",
        "The physics checks recover values I planted (a made-up 10 px per cm scale and textbook alpha ranges). They are not measurements of real particles yet.",
        "On synthetic alphas, lengths came out about 0.5 cm too long, because the skeleton of a fat blob reaches into its rounded ends. Real tracks need their own check against a ruler."
      ],
      "hardest": {
        "title": "A bias test that flagged my own generator",
        "body": "The muon direction test said the synthetic muons were not spread evenly (p = 0.024), even though I generated their angles evenly. I checked the true angles of the muons that actually made it into the video and they were uneven too: the generator rejects diagonal muons more often because their bounding boxes overlap other tracks. The detected counts per angle bin matched the true counts almost exactly, so the detector was right and the test caught a real selection bias. That is the same kind of bias side lighting could cause in a real chamber."
      },
      "next": [
        "Fix muons on real footage: add brightness or lifetime as a feature, since thickness alone cannot tell a thick muon from an alpha, and filter out the falling-droplet noise.",
        "Build the CERN S'Cool LAB chamber, film calibrated sessions, and hand-label about 500 tracks with a tune/test split.",
        "Run the four experiments on real footage: alpha range, muon direction, muon rate vs the sea-level flux, and radon in a closed vs aired room.",
        "Compare against published work (Muller et al. 2023, Rev. Sci. Instrum.), which segments cloud chamber tracks with a neural network."
      ],
      "evidence": [
        {
          "type": "video",
          "src": "assets/media/cloud-chamber/annotated-preview.mp4",
          "poster": "assets/media/cloud-chamber/annotated-poster.jpg",
          "caption": "Annotated output on the synthetic sample video. Each centerline is drawn in its class color."
        },
        {
          "type": "image",
          "src": "assets/media/cloud-chamber/real-raw-frame.jpg",
          "caption": "Real footage: one held-out frame, untouched. Thick bright trails are alphas, thin straight lines are muons, and the speckle is falling droplets. Frame from \"Cloud Chamber - Subatomic particles disintegrating in a cloud chamber\" by Runciter, YouTube, CC BY 3.0."
        },
        {
          "type": "image",
          "src": "assets/media/cloud-chamber/real-hand-labels.jpg",
          "caption": "The same frame with my hand labels, the answer key the program is scored against. I labeled 22 frames like this (318 tracks). Frame from \"Cloud Chamber - Subatomic particles disintegrating in a cloud chamber\" by Runciter, YouTube, CC BY 3.0."
        },
        {
          "type": "image",
          "src": "assets/media/cloud-chamber/real-program-output.jpg",
          "caption": "What the program found on the same frame. Most alphas are right. The clean muon in the middle is called an electron: on a wide trail the centerline grows side branches, so the track measures as curvy. That is a big part of why muons fail on real footage. Frame from \"Cloud Chamber - Subatomic particles disintegrating in a cloud chamber\" by Runciter, YouTube, CC BY 3.0."
        },
        {
          "type": "image",
          "src": "assets/media/cloud-chamber/alpha-ranges.png",
          "caption": "Alpha track lengths on the held-out synthetic video vs Geiger's rule for the radon chain. Both planted peaks are recovered, about 0.5 cm long."
        },
        {
          "type": "image",
          "src": "assets/media/cloud-chamber/preprocessing-steps.jpg",
          "caption": "The six preprocessing steps for one frame: gray, learned background, foreground, blur, threshold, cleaned mask."
        },
        {
          "type": "image",
          "src": "assets/media/cloud-chamber/angle-histogram.png",
          "caption": "Track angles by class on the synthetic sample."
        }
      ],
      "links": [
        {
          "label": "Code on GitHub",
          "url": "https://github.com/srijansworks/cloud-chamber-tracks"
        },
        {
          "label": "Research protocol",
          "url": "https://github.com/srijansworks/cloud-chamber-tracks/blob/main/docs/research_protocol.md"
        },
        {
          "label": "Source video by Runciter (my drawings added to the frames)",
          "url": "https://www.youtube.com/watch?v=6Ao24DAw8JQ"
        },
        {
          "label": "Video licence: CC BY 3.0",
          "url": "https://creativecommons.org/licenses/by/3.0/"
        }
      ]
    },
    {
      "id": "dodgeball-drone",
      "title": "Dodgeball Drone",
      "kicker": "Discontinued. A Tello meant to sidestep a thrown ball. It never flew.",
      "status": "discontinued",
      "statusLine": "Discontinued. The code passed tests on synthetic video and a fake Tello, but it never flew.",
      "year": "2026",
      "tags": [
        "Computer vision",
        "Event cameras",
        "DJI Tello"
      ],
      "summary": "Skydio's own help pages say its obstacle avoidance does not detect moving objects. This project was meant to be a small version of that gap: a DJI Tello spots a thrown soft ball, estimates time to contact from how fast the ball grows in the image, and sidesteps. It built on my article on why autonomous drones are slower than human pilots, where perception delay was the main bottleneck.",
      "built": [
        "An orange ball detector, a time-to-contact estimator and the dodge decision rule.",
        "A flight script with landing safeguards, tested against a fake Tello.",
        "A script to measure video latency, which I never ran on the drone."
      ],
      "caveatTitle": "Why it wasn't working",
      "caveats": [
        "Nothing ran on the real Tello camera or the real ball. Every pass was on synthetic video or a fake drone.",
        "Video latency was never measured, so I could not show that a dodge would fit inside the ball flight time.",
        "The Tello sends about 24 fps, and on an earlier table run I saw gaps of up to 686 ms between frames.",
        "At long range the ball is only a few pixels wide on the Tello (my estimate), too small to time.",
        "I had no event camera, and emulated events cannot beat the frame rate of the camera they come from.",
        "How far and how fast the Tello actually sidesteps was never measured.",
        "Experts commenting on my LinkedIn post raised limits I had not solved: one said the event-camera advantage is mainly for side-to-side motion and does not hold head-on, which is the case for a ball thrown at the drone. Another said my color-filter demo was a long way from real event-camera processing on a drone."
      ],
      "hardest": {
        "title": "Latency decides whether the dodge is possible",
        "body": "A dodge has to fit detection, video delay and the sidestep inside the ball flight time. I never measured the video delay on the drone, so the central question stayed open."
      },
      "next": [],
      "evidence": [],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/srijansworks/dodgeball-drone"
        },
        {
          "label": "The study (Science Robotics, 2020)",
          "url": "https://doi.org/10.1126/scirobotics.aaz9712"
        },
        {
          "label": "My article on drone speed bottlenecks (Medium)",
          "url": "https://medium.com/@srijansaha.work/why-flies-are-more-efficient-than-autonomous-drones-4d31283cb369"
        }
      ],
      "explainer": [
        {
          "title": "The study behind it",
          "paras": [
            "This project is inspired by \"Dynamic obstacle avoidance for quadrotors with event cameras\" (Falanga, Kleber and Scaramuzza, Science Robotics, 2020). In that study a quadrotor with a real event camera dodged balls thrown at it, and the authors reported about 3.5 ms of perception latency, far below the 20 to 40 ms of conventional camera pipelines.",
            "I borrowed the question, not the result. Their team used a real event sensor and a purpose-built drone. I had a $100 Tello and a webcam, so I planned to build the frame-based version first, then compare it with events emulated from high frame rate video."
          ],
          "list": [
            "What I copied: the task (a thrown ball, a drone that has to react in time) and the focus on perception latency.",
            "What I could not copy: the event sensor. Emulated events from a camera cannot be faster than that camera."
          ]
        }
      ]
    },
    {
      "id": "paper-futures",
      "title": "Testing futures trading rules without fooling myself",
      "kicker": "A first version of a trading system that is meant to learn which of its rules fail. Paper only.",
      "status": "simulation",
      "statusLine": "Paper trading only. No real money, no broker, and no rule has passed my long test.",
      "year": "2026",
      "tags": [
        "Python",
        "Backtesting",
        "Simulation"
      ],
      "summary": "A Python system reads economic news, runs fixed rules on 5-minute futures candles, and records every paper trade. The main finding is negative: of 30 market and rule pairs tested on 2012 to 2026, none passed. I built it with Claude Code. Claude also picks which rules run each day, while code decides every entry and exit.",
      "built": [
        "News check that blocks trading around high-impact releases.",
        "Paper engine with fees and slippage that replays each day from closed candles.",
        "Backtests over 14 years, three session windows and a 2026-only search.",
        "A replay page where the engine only ever sees past candles, with each entry and exit explained."
      ],
      "caveatTitle": "What this does not show",
      "caveats": [
        "It does not show that any rule makes money.",
        "Only one replay day, Dec 4, was traded with a plan saved before the market opened.",
        "Rules were picked after seeing past results, so past days are not a fully blind test.",
        "Older data is a price proxy, not exchange futures prices. Live prices are delayed about 10 minutes."
      ],
      "explainer": [
        {
          "title": "Where this is going",
          "paras": [
            "This is the initial idea. I want the program to be designed to keep learning from its errors: notice over time which strategies are winning and which are not, kill the failing ones, and improve itself to become more profitable.",
            "It does not do all of that yet, and nothing so far shows it is getting more profitable."
          ],
          "list": [
            "Built: each trade gets a plain reason for how it went, in a daily review note.",
            "Built: any of the 8 newest candidate rules is dropped once it has 50 or more new paper trades and is not in profit. No new trades yet, so none has been dropped.",
            "Not built: turning the reasons for losses into better rules.",
            "Not built: finding and testing replacement rules on its own.",
            "Guardrail I plan to keep: a change counts only if it does better on trades it has never seen, because tuning to past losses is easy to fake."
          ]
        },
        {
          "title": "Results",
          "paras": [
            "R means the result divided by the money risked on a trade."
          ],
          "table": {
            "head": [
              "Test",
              "Outcome"
            ],
            "rows": [
              [
                "30 market and rule pairs, 2012 to 2026",
                "None passed"
              ],
              [
                "90 combinations across Asia, London and New York",
                "None passed"
              ],
              [
                "720 rules searched on 2026 for a 60% win rate",
                "80 looked good Jan to Aug, 8 held after, with tiny profit"
              ],
              [
                "Best 2026 rule, Jan to Aug, then Sep to Dec",
                "68% wins and +0.066R, then 64% wins and +0.004R"
              ],
              [
                "15 randomly drawn past days in the replay",
                "2 winning, 7 losing, 6 without a trade"
              ]
            ]
          }
        }
      ],
      "hardest": {
        "title": "A high win rate is not profit",
        "body": "I could find rules that win 60 to 70 percent of the time. Most lost money later, and the ones that held earned close to nothing per trade."
      },
      "next": [
        "Collect new paper trades and let the drop rule act on them.",
        "Use the logged loss reasons to propose changes, then test them on unseen trades.",
        "Search for replacement rules when one is dropped."
      ],
      "links": [
        {
          "label": "Watch the replay",
          "url": "paper-futures-replay.html"
        },
        {
          "label": "Open the dashboard",
          "url": "paper-futures-dashboard.html"
        },
        {
          "label": "Source code (GitHub)",
          "url": "https://github.com/srijansworks/paper-futures"
        }
      ],
      "evidence": [
        {
          "type": "video",
          "src": "assets/media/paper-futures/replay.mp4",
          "poster": "assets/media/paper-futures/replay.png",
          "caption": "Replay of two days, candle by candle: Dec 2 loses $414 on paper, Dec 3 makes $417. Days picked to show both outcomes. These are replays, not a live feed."
        }
      ]
    }
  ],
  "beyond": {
    "eyebrow": "Beyond engineering",
    "heading": "Outside the projects",
    "lead": [
      "I play drums, earned a black belt, and wrote a research paper about markets.",
      "The gigs pay for the drone parts, and the habits carry over."
    ],
    "strands": [
      {
        "id": "markets",
        "character": "markets",
        "eyebrow": "Markets and research",
        "title": "A question about market speed, not a trading strategy",
        "lede": "I started day trading, and the question I couldn't answer was why faster markets can also be more fragile.",
        "body": [
          "So I wrote a paper on it."
        ],
        "featured": {
          "kind": "Independent research paper",
          "title": "Faster Markets, Fragile Anchors: Tokenizing Sovereign Debt",
          "abstract": "Tokenizing sovereign bonds could cut costs and widen access. The same continuous trading that helps can also remove the friction that keeps debt markets calm.",
          "note": "A student paper. It is not peer-reviewed.",
          "links": [
            {
              "label": "Read the paper",
              "url": "https://docs.google.com/document/d/1F4UTids8I_BAseHBrbMrWlAaVOxbRT4MuIZyUPk4IFg/edit?usp=sharing"
            }
          ]
        },
        "alsoTitle": "Also published",
        "also": [
          {
            "title": "Why Flies Are More Efficient Than Autonomous Drones",
            "venue": "Medium",
            "note": "What insect flight does better than the drones I build.",
            "url": "https://medium.com/@srijansaha.work/why-flies-are-more-efficient-than-autonomous-drones-4d31283cb369"
          }
        ],
        "media": []
      },
      {
        "id": "music",
        "character": "music",
        "eyebrow": "Music",
        "title": "Ten years behind a drum kit",
        "lede": "I've played drums for more than ten years. A drummer's job is to be the steady reference everyone trusts, which is a lot like a control loop.",
        "body": [
          "Leading the Jazzinators taught me the part that isn't playing: calling tunes and keeping a rehearsal together.",
          "The weekend gigs pay for my drone parts."
        ],
        "rosterTitle": "Where I play",
        "roster": [
          {
            "org": "San Jose Youth Symphony Jazz Ensemble",
            "role": "Jazz drummer for three years"
          },
          {
            "org": "SJYS Philharmonic Orchestra",
            "role": "Drummer. Touring Europe next summer"
          },
          {
            "org": "East Bay Traditional Jazz Society Jazzinators",
            "role": "Ensemble leader and longtime senior member"
          },
          {
            "org": "Christ Community Church of Milpitas",
            "role": "Professional church drumming gigs"
          },
          {
            "org": "Downtown Pleasanton",
            "role": "Weekend sets that fund the engineering"
          }
        ],
        "media": []
      },
      {
        "id": "martial-arts",
        "character": "martial",
        "eyebrow": "Martial arts",
        "title": "Black belt, West Coast Martial Arts",
        "lede": "Earning a black belt meant doing the same basics correctly for years.",
        "body": [
          "It taught me to stay with the boring work, which is most of engineering: the fourteenth test flight, not the first."
        ],
        "media": []
      }
    ],
    "musicHighlights": {
      "scholarship": "2× Teagarden Jazz Scholarship winner",
      "earnings": "~$2,000 earned from drums"
    }
  }
};
