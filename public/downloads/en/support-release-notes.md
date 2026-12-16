# PlanetX 1.0.1

Released August 23, 2026 for UE 5.8 on Win64. This update improved the external bake monitor, transform editing in PlanetX Mode and actor visibility across presentations.

[What changed in 1.1.0](/docs/en/version-1-1) · [Upgrading from 1.0.1](/docs/en/upgrade-1-1)

## Check your installation

Open **Edit → Plugins** in Unreal Editor and check the PlanetX version. Enable **GeometryProcessing** and **PCG**. If you moved a project, check that the proxies and generated materials referenced by each Planet Asset came with it.

## Fixes

- **External Browser Monitor:** a missing browser acknowledgement no longer makes the Monitor endpoint or an external bake appear to have failed. Browser launch is best-effort and the endpoint remains available for recovery.
- **PlanetX Mode transform gizmo:** ordinary Actors and multi-selection now fall back to Unreal Engine's native transform gizmo. PlanetX keeps its specialized gizmo for one selected Actor with a Coordinate Component.
- **Global presentation:** `UPlanetXCoordinateComponent` now exposes **Presentation Scope**. Set it to **Global** when an Actor must remain visible in Ground, Orbit, and Transition. This is presentation-only; its Representation Domain, coordinates, Proxy Bake eligibility, and physical-frame ownership do not change.

## Compatibility note

- Existing content remains **Domain Only** by default and preserves its prior presentation behavior.
- Use **Global** only for Actors that intentionally need their authored presentation preserved across all three states.
- Global is not bidirectional Representation Domain conversion. Ground and Orbit remain the coordinate and loading contracts.
