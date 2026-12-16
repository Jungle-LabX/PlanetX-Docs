# Electric Dreams benchmarks

One PCG Forest bake took 25.300 seconds with PlanetX 1.0.1 and 14.249 seconds with a 1.1.0 development build. Most of the difference was in generation and saving.

## What we compared

These are two recorded runs, **one per build**. We did not repeat this comparison on the final Fab packages. The numbers describe this scene and machine. They do not predict the speed of your project.

![Approaching the tree canopy in ElectricDreams_PCGForest with PlanetX](../../images/benchmarks/ed-forest.png)

LabX captured this approach separately in Unreal Engine using [Electric Dreams Environment by Epic Games](https://dev.epicgames.com/documentation/en-us/unreal-engine/electric-dreams-environment-in-unreal-engine). The sample is available separately from PlanetX.

| Setting | Forest bake |
| --- | --- |
| Ground level | `ElectricDreams_PCGForest` |
| Engine | UE 5.8.4, Win64, DirectX 12, Shader Model 6 |
| Proxy Bake | Bake in External Process · External Level · High |
| Source mode | Original Actors · 411 accepted sources · 8 output partitions |
| Starting state | Same job and matching SHA-256 hashes for the ground map, orbit map and Planet Asset. No existing bake output in either copy. |
| Result | Both saved with `CompletedWithWarnings`. A brush and an oversized mesh were excluded in both runs. |

## Test machine

| Component | LabX workstation |
| --- | --- |
| CPU | Intel Core i5-13600KF · 14 cores / 20 threads |
| GPU | NVIDIA GeForce RTX 4070 · 12 GB VRAM |
| System memory | 32 GiB |
| Operating system | Windows 11 Pro · build 26300 |
| Graphics driver | NVIDIA 621.40 in a Forest test log |
| Storage | WD_BLACK SN850X 2 TB NVMe, checked on the workstation after testing |

The CPU, GPU, memory and Windows build match our Forest logs. We did not separately verify the drive and driver for each timed run. These specifications describe our machine. See [compatibility](../overview/compatibility-limitations.md) for installation requirements.

## Time, files and memory

| Metric | 1.0.1 | 1.1.0 candidate | Change |
| --- | ---: | ---: | ---: |
| Plugin bake, EndToEnd | 25.300 s | 14.249 s | −43.7% |
| Scan and plan | 7.648 s | 7.291 s | −4.7% |
| Generate and save | 17.796 s | 7.089 s | −60.2% |
| External process, start to exit | 45.812 s | 35.276 s | −23.0% |
| New files | 152 | 64 | −88 files |
| Size of new files | 290.876 MB | 121.999 MB | −58.1% |
| Peak working set | 5.652 GiB | 5.669 GiB | +0.3% |
| Highest sampled private bytes | 9.683 GiB | 9.807 GiB | +1.3% |

**Time.** EndToEnd is the plugin timer. The stage intervals overlap. Do not add them. The process timer also includes engine startup and shutdown. The runs took place on different dates with different Derived Data Cache states. After saving, 1.0.1 exited with code 1 during a Landscape diagnostic. The candidate exited with code 0. Treat the process times with particular caution.

**Storage.** We counted newly created files, excluding the one Planet Asset rewritten in each run. The exact totals were 290,875,990 and 121,999,298 bytes. One MB is 1,000,000 bytes. The figures do not measure project size, the installer or a cooked game.

**Memory.** The working set measures resident process memory. We also sampled private bytes about every 250 ms, with 154 and 125 samples respectively. One GiB is 1,073,741,824 bytes. Neither measure showed a reduction. Percentages use unrounded values relative to 1.0.1.

## Did the smaller output lose detail?

We compared the accepted input against the saved records and reopened the landscape color textures.

| Check | 1.0.1 | 1.1.0 candidate |
| --- | ---: | ---: |
| Stored ISM instances out of 572,150 | 572,040 | 572,150 |
| Missing at boundaries | 110 | 0 |
| Instances in excess of the source count | 0 | 0 |
| Distinct RGB checksums across four landscape textures | 1 | 4 |

All four older textures contained a uniform neutral color. No pixels matched that neutral-color test after regeneration. Counts and checksums cannot establish that every transform, material or pixel is correct. In a separate scene with nested Level Instances, all 32 previously missing placements were saved.

## A separate first-descent test

![First descent toward the rocks and trees in ElectricDreams_PCGCloseRange](../../images/benchmarks/ed-close-range.png)

LabX capture of Epic Games’ [Electric Dreams Environment](https://www.fab.com/listings/d79688f5-29be-4fb2-a650-2d4a813f5306) in Unreal Engine. This frame shows the approach on `ElectricDreams_PCGCloseRange`.

We compared **two development builds of 1.1.0** before and after earlier preview preparation. We used the same path in UE 5.8.4 game mode, D3D12 SM6, Epic quality, 960 × 540, with 170 frames in orbit. We left lead distance at its default and did not pause the player for readiness.

| First descent | Earlier build | Updated build | Updated repeat |
| --- | ---: | ---: | ---: |
| Frames with zero visible instances | 69 / 82 | 0 / 82 | 0 / 82 |
| Frames with partial coverage | 13 / 82 | 82 / 82 | 31 / 82 |
| Frames with full coverage | 0 / 82 | 0 / 82 | 51 / 82 |
| Time waiting for ground readiness | 1,205 ms | 1,063 ms | 298 ms |
| 95th percentile tick time | 30.9 ms | 50.4 ms | 40.2 ms |

Trees appeared earlier. On the first updated run, all 82 approach frames still had partial coverage. Waiting time sums ticks where the transition had reached full ground weight but the ground was still preparing, including the landing hold. Tick times include screen capture and increased at the 95th percentile. These runs do not demonstrate an FPS gain or eliminate all pop-in.

On the ground, we counted 49,487 ISM and 64 HISM instances in each sampled frame. This scene had no nested Level Instances.

## How to compare your own project

1. Make two copies of the same input revision. Match the engine, settings, source roles and partition plan. Keep your working bake safe.
2. Compare fresh outputs separately from incremental rebuilds. Record the cache state and keep warm runs separate from cold runs.
3. Use the same timer in both logs. Record warnings and process exit codes. Repeat each case several times and compare medians.
4. Check the saved instance counts and colors. Travel the same route twice at the target resolution and quality. Record the first descent separately from the return.

[What changed in 1.1.0](version-1-1.md) · [Upgrade checklist](upgrade-1-1.md) · [Image credits](../licenses/third-party-notices.md)
