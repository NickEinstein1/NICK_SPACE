BITS LOCKED 100% · IMAGE FORMED

LIVE SOURCE · GALAXY & FLIGHT DYNAMICS REAL UNITS

```
function rotationCurve(rKpc, vFlat, rCore) {
  return vFlat * rKpc / Math.sqrt(rKpc * rKpc + rCore * rCore);   // km/s
}

function omegaPerSec(rUnit, galaxy) {
  const rKpc  = Math.max(rUnit * galaxy.R, 0.5);                  // unit radius -> kiloparsecs
  const omega = rotationCurve(rKpc, galaxy.vFlat, galaxy.rCore) / rKpc;   // km/s per kpc
  return omega * KMS_PER_KPC_TO_RAD_PER_MYR * MYR_PER_SEC;
}

function gravityAccel(pos, core, GM, eps) {
  const d = [pos[0] - core[0], pos[1] - core[1], pos[2] - core[2]];
  const k = Math.pow(d[0] * d[0] + d[1] * d[1] + d[2] * d[2] + eps * eps, 1.5);
  return d.map(x => -GM * x / k);
}

function guidanceThrust(pos, vel, grav, P) {
  const Kp = P.omega * P.omega, Kd = 2 * P.zeta * P.omega;
  const want = [0, 1, 2].map(i => Kp * (P.target[i] - pos[i]) - Kd * vel[i]);  // desired net acceleration
  let thrust = want.map((w, i) => w - grav[i]);                                 // counter gravity
  const m = Math.hypot(thrust[0], thrust[1], thrust[2]);
  if (m > P.aMax) thrust = thrust.map(x => x * P.aMax / m);                     // engines have a limit
  return thrust;
}
```

MANUAL

CAPTAIN KAEL ORION · TRANSMISSION

KO-1 · NEURON-CLASS STARSHIP  
**Hardware × Intelligence vessel**  
Standing by above the Andromeda Galaxy…

**NAIROBI, KENYA**  
1.2864° S · 36.8172° E · 1,795 M

**SILICON VALLEY, CALIFORNIA**  
37.3861° N · 122.0839° W · BUILDING HERE

**KAEL ORION** // HW × AI SILICON VALLEY · 37.3861° N · 122.0839° W

SCROLL TO TRAVEL

M31 · Andromeda · 2.5 million light-years out

## Revolving away…

Every particle in this galaxy is a character of the code running this page.

The Local Group · the cosmic web

## Billions of galaxies.

Andromeda hangs in view — our giant neighbor, on a 4.5-billion-year collision course. The faint glow at center is where we’re headed.

The Milky Way

## Our galaxy. One dot is home.

Four arms, 100 billion stars. Diving to its heart.

Sagittarius A\* · event horizon

## Where signal meets silicon.

No data escapes — except the ones worth shipping.

Stellar nursery

## Through the starlight.

Nebulae born from dust. Engineers born from curiosity.

Sol system · Kepler’s laws in motion

## One star. Eight worlds.

Inner planets race, the giants crawl — every period follows true orbital physics. The third world is home.

Pale blue dot

## Home.

Andromeda still burns overhead — the way we came. Preparing landing…

Descent initiated · who I am

## Let me show you where I’m from.

Hold on. We’re going down — all the way.

East Africa

## Africa. The equator.

Continents of light and savanna, rift and snow-capped peaks.

Kenya · the Great Rift Valley

## One degree south of the line.

Mount Kenya to the north, Kilimanjaro to the south, the Rift between.

Nairobi · the Silicon Savannah

## A city of 4.4 million, 1,795 m up.

Where a national park meets the skyline, and engineers meet the future.

Here.

## This is where it began.

Hardware on the equator. Intelligence for the continent.

Portal detected

## Space folds over Nairobi.

A bridge between two points on the same blue dot.

Einstein–Rosen bridge

## Through the wormhole.

15,000 km in a heartbeat. Same engineer, new frontier.

Now

## Building here.

Where the chips are born and the models learn. Hardware × Intelligence, at the source.

Lift-off

## Back out to the blue marble.

From the streets of Nairobi to the whole planet in one breath.

The route · 15,456 km

## The long way round.

A great-circle arc from the Silicon Savannah to Silicon Valley — the path between my two homes.

In flight

## Two continents. Two clocks.

Over the Sahara, the Mediterranean, the Atlantic, Greenland and the Rockies. Code makes the trip in milliseconds.

Space folds

## Or take the shortcut.

The arc closes on itself. A portal opens at the ship.

▲ TRANSMISSION RECEIVED · LANDING COMPLETE

# KAEL ORION

Hardware engineer. AI engineer. *I build the chips that think and the models that fit inside them.*

[Explore missions](#work) [Who I am ↓](#descent) [Open channel](#contact)

### // 00 · Origin

## Born in the Silicon Savannah. Building in Silicon Valley.

The captain, full frame

CAPTAIN · KO-1 FULL FRAME · 1400 × 1400 PX

COORDINATES

##### 1.2864° S, 36.8172° E

One degree south of the equator. The sun here is honest all year round — perfect for solar, perfect for silicon.

EQUATOR RIFT VALLEY

ALTITUDE

##### 1,795 metres

High enough for cool nights, close enough to the sun for solar-powered everything. A national park lies minutes from the skyline.

HIGHLANDS NAIROBI NP

NOW · 37.39° N, 122.08° W

##### Silicon Valley, CA

Nairobi taught me to build for scarcity. The Valley lets me build at scale. Both shape every board and every model I ship.

CALIFORNIA HARDWARE × AI

TIMEZONE

##### UTC+3 · EAT

Awake when the Valley sleeps. East Africa’s tech hub, building for a continent of 1.4 billion people.

FABLABS EDGE AI M-PESA

### // 01 · Dual core

## Two disciplines. One nervous system.

SILICON

#### Hardware

- FPGA & RTL design Verilog · SV · HLS
- PCB & high-speed layout 12-layer · DDR4
- Embedded systems RISC-V · ARM · RTOS
- Power & sensing GaN · IMU · LiDAR

SYNAPSE

#### AI Engineering

- Edge inference INT4 · TensorRT
- Vision & sensor fusion ViT · SLAM
- LLMs & agents LoRA · RAG
- Reinforcement learning PPO · sim2real

### // 02 · Missions

## Things that shouldn’t exist yet.

MISSION 001

##### NEURON-X

A 3-watt FPGA accelerator that runs transformer inference at the edge, with custom quantized MAC arrays.

FPGA INT4 3 W 40 TOPS

MISSION 002

##### AURORA SWARM

Twelve drones, one hive mind. Onboard vision and mesh radio coordinate without a ground station.

PCB SLAM MARL LoRa

MISSION 003

##### SYNAPSE GLOVE

A haptic wearable that translates sign language to speech in real time, on a coin-sized neural co-processor.

Flex-PCB TinyML BLE

MISSION 004

##### HELIOS

A self-learning solar tracker. Reinforcement learning trained in sim, deployed on a custom motor-driver board.

RL GaN sim2real

### // 03 · Telemetry

40+  
BOARDS TAPED OUT

12  
MODELS AT THE EDGE

1000×  
ENERGY SAVED VS GPU

∞  
CURIOSITY

**◆** VERILOG **◆** PYTORCH **◆** KICAD **◆** TENSORRT **◆** RISC-V **◆** CUDA **◆** ALTIUM **◆** ONNX **◆** ROS 2 **◆** C++ **◆** RUST **◆** VIVADO **◆** VERILOG **◆** PYTORCH **◆** KICAD **◆** TENSORRT **◆** RISC-V **◆** CUDA **◆** ALTIUM **◆** ONNX **◆** ROS 2 **◆** C++ **◆** RUST **◆** VIVADO

### // 04 · Open channel

## Let’s build the impossible.

**$** ping kael.orion\
\> 64 bytes · latency *0.8 ms*\
\> status: **accepting new missions**

\
[Transmit message](mailto:hello@example.com)

\
© 2026 KAEL ORION · FORGED FROM STARDUST & SILICON