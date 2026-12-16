# Runtime Preview와 Budget

Runtime Preview는 External Level Section의 Ground 표현을 Orbit/Transition World에서 보여주는 gameplay-independent 렌더 host입니다.

## 로딩 수명 주기

`APlanetXRuntimePreviewActor`의 residency state는 Idle, LoadingRoot, LoadingPayloads, LoadingResources, Realizing, WaitingForRender, Resident, Failed 순으로 진행될 수 있습니다.

Game Instance facade는 다음을 제공합니다.

- LoadRuntimePreview
- SetRuntimePreviewVisible
- UnloadRuntimePreview
- GetRuntimePreviewStatus

직접 Actor를 사용할 때는 AssignPreviewBakeData, LoadPreviewFromBakeData, SetPreviewVisible, UnloadPreview와 renderable/component count query를 사용합니다.

## 첫 진입 준비

External Level의 Orbit 쪽 Transition Endpoint는 기본값 **Preview Lead Distance** 0 cm에서 자동으로 프리뷰 준비를 시작합니다. 외곽 원통 반경의 절반만큼 앞에서 시작하며 자동 거리는 최대 1 km입니다. 양수 값을 지정하면 그 거리를 사용합니다. 가까이 진입할수록 더 이른 시점부터 메모리가 필요할 수 있습니다. 이동 경계는 그대로이며 플레이어가 멈추지 않습니다.

1. 플레이어나 카메라가 미리 로드할 범위에 들어오는지 확인하세요. 멀리 떨어져 있으면 아직 요청이 시작되지 않을 수 있습니다.
2. 출발 시점을 제어할 수 있다면 **Get External Preview Status**를 주기적으로 확인하세요. `State`가 `Ready`이고 `Renderable Content Ready`가 참일 때 접근을 시작합니다. 게임 스레드를 멈추면 비동기 로딩도 진행되지 않습니다.
3. `Failed` 또는 프로젝트에서 정한 제한 시간에 도달하면 대기를 끝내고 `Failure`와 `Seconds Without Progress`를 확인하세요. 궤도 화면을 유지하거나 다시 시도할 수 있게 하세요.
4. 게임을 새로 실행해 첫 하강과 두 번째 하강을 비교하세요. 준비 시간을 앞당겨도 높은 인스턴스 밀도와 셰이더 조합에 따른 렌더링 부하는 남을 수 있습니다.

## 표현 범위

Runtime Preview는 Proxy Static Mesh, baked ISM/HISM/Foliage instance batch를 하나의 root 아래에 만듭니다. gameplay Actor 복제, collision, navigation, tick 기반 동작은 의도적으로 포함하지 않습니다.

Loaded와 Renderable은 다릅니다. Resident라도 필요한 render resource가 아직 준비되지 않으면 presentation 전환을 기다려야 합니다.

## Runtime Budget

Project Settings의 **PlanetX Runtime**은 Follow Engine Scalability 또는 고정 profile 정책을 선택합니다. Proxy Bake Quality는 게시 revision의 immutable geometry 품질이고 Runtime Budget은 프레임당 realization·residency 작업량이므로 서로 독립적입니다.

## 관찰

`Stat PlanetXMemory`, `Stat PlanetXResources`, `Stat PlanetXProxy`, `Stat PlanetXRuntime`으로 memory, resource count, render, runtime service 비용을 확인합니다. `PlanetX.MemoryBudgetMB`와 자동 material MID budget warning도 함께 검토하세요.
