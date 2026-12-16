# Known Issues

Check your installed version under Edit → Plugins in Unreal Editor.

## The first bake stops in 1.0.1

- **`ChaosDebugDrawActor` appears during the final save.** On UE 5.8.4 a temporary debug actor could block saving. We fixed that check in 1.1.0. Keep your generated folder and console settings intact.
- **`Partition clipping area conservation failed` appears.** Version 1.1.0 preserves boundary heights more accurately. Retry with the original layout and grid. If it still fails, record the source number, error and allowed tolerance.
- **The editor closes after a failed bake.** Keep the first bake error and the crash log. We updated the error reporter in 1.1.0. We could not reproduce the exact access violation reported.

[Error messages and test results](/release-notes#bake)

## A bake is missing trees or terrain color

- **The landscape looks gray or trees are missing along edges.** Rebake just the affected section in 1.1.0. If only the edge looks wrong, run **Apply & Build** in Preview and save. For complex Landscape materials, compare the result with a dedicated proxy material.
- **PCG objects disappear during the transition.** Generate and save the PCG output before building the Transition Resource. Check that your packaged game includes it. PlanetX does not automatically generate, save or cook PCG output.

## Foliage appears late or distant terrain disappears

- **Trees pop in on first descent.** Version 1.1.0 prepares previews earlier. Fast approaches can still show late foliage or brief stalls. Fly the same route twice and compare the first and second landings.
- **A section disappears at a distance or on a lower quality preset.** We saw missing PCG and Landscape proxies in Electric Dreams. Compare the same view in PIE and a packaged Win64 build. Check cull distances, the runtime budget and which resources finished loading. The cause is still under investigation.

[First descent measurements](/release-notes#performance) · [Troubleshoot travel](/docs/en/runtime-travel-troubleshooting)

## A build fails after moving the project

If **Build Padding Material Preview** or **Apply & Build** fails, find the first missing file in the Output Log. Restore proxies, generated materials and runtime visuals from the same revision as the Planet Asset. Renaming another folder or deleting the generated folder can break references.

If both saving and rollback fail, stop saving and keep the original files and logs. [Recover missing files](/docs/en/upgrade-1-1)

## Actor visibility and padding limits

- **Switching between Ground and Orbit does not restore the previous state.** Setting **Presentation Scope** to **Global** keeps the actor visible across presentations. Manage coordinates, transforms and loading separately.
- **PlanetX Mode hides an actor.** Exit the mode to compare its visibility filter with your project settings.
- **Separate islands need independent padding.** Split the sources or leave space between the islands.

## Still stuck?

Email [jungle.labx@gmail.com](mailto:jungle.labx@gmail.com) with your PlanetX and Unreal Engine versions, where the issue occurred (Editor, PIE or packaged game), steps to reproduce it and the first error. Remove personal details and local paths from logs and screenshots.
