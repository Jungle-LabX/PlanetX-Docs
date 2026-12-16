# 알려진 문제

PlanetX 사용 시 확인할 제한 사항과 버전별 대응 방법을 정리했습니다.

## 현재 상태

- **PlanetX 1.1.0 · {{releaseStatus}}** · [변경 사항](/docs/ko/version-1-1) · [1.0.1 릴리스 노트](/docs/ko/version-1-0)
- **문제 신고:** [jungle.labx@gmail.com](mailto:jungle.labx@gmail.com)

## 첫 하강과 기존 베이크

1.1.0은 프리뷰를 더 일찍 준비하지만 첫 방문에는 식생이 순차 표시되거나 긴 프레임이 남을 수 있습니다. [실제 하강 측정](/docs/ko/benchmarks-1-1)을 참고하세요. 재베이크 후 경계 블렌딩을 갱신하려면 **Apply & Build** 후 저장하세요. 1.0.1에서 첫 저장 중 ChaosDebugDrawActor 또는 분할 오류가 보이면 [Proxy Bake 문제 해결](/docs/ko/proxy-bake-troubleshooting)을 확인하세요.

## 생성 파일을 찾지 못할 때

프로젝트를 다른 PC로 옮긴 뒤 패딩 미리보기나 **Apply & Build**가 실패하면 출력 로그에서 먼저 누락된 패키지 경로를 확인하세요. Planet Asset과 같은 리비전의 프록시, 생성 재질 및 런타임 비주얼이 모두 필요합니다. 다른 해시 폴더의 이름을 바꾸거나 생성 폴더를 통째로 삭제하지 마세요. 원본 파일을 찾을 수 없으면 프로젝트 사본을 보존하고 로그와 함께 문의해 주세요.

## 활성 이슈

### Representation Domain 양방향 전환

Actor를 Ground와 Orbit 사이에서 변경해도 이전 상태가 양방향으로 복원되지는 않습니다. **Presentation Scope: Global**은 authored visibility를 표현 상태 전반에서 유지할 뿐이며, coordinate, transform, loading, state를 변환하지 않습니다.

### Transition Resource Build와 PCG 출력

생성된 PCG 출력이 없거나 stale 또는 미저장 상태라면 Transition Resource에서 PCG Resource가 빠질 수 있습니다. PlanetX는 PCG 출력을 자동으로 generate, save, cook하지 않습니다. Build 전과 패키지 Build에서 generated resource를 확인하세요.

### 낮은 Scalability Preset의 Section Proxy

Section Proxy 가시성은 Scalability, Runtime Budget, authored cull distance, residency, generated resource 존재 여부에 영향을 받을 수 있습니다. 프로젝트의 목표 preset을 PIE와 패키지 Win64에서 검증해야 하며, 낮은 프리셋에서는 자동 대체를 기대하기 전에 결과를 직접 확인하세요.

### PCG·Landscape 콘텐츠의 Runtime 거리 Culling

Electric Dreams 재현 환경에서 PCG와 Landscape 기반 Section Proxy가 Runtime 거리에서 보이지 않을 수 있습니다. rendering 수정 전에는 authored culling, Runtime Budget, residency/loading, generated resource coverage 중 원인을 분리해야 합니다.

### PlanetX Mode Visibility Filtering

PlanetX Mode는 editor에서 presentation filtering을 계속 적용할 수 있습니다. 1.0.1의 Native Gizmo fallback에는 저장되는 사용자 제어 Visibility Filter가 포함되지 않습니다. 프로젝트가 소유하는 visibility filtering이 필요하면 PlanetX Mode를 종료하세요.

### Landscape Material 호환성

복잡하거나 프로젝트 전용 경로를 사용하는 Landscape Material Graph는 Proxy Bake 후 원본과 다르게 표현될 수 있습니다. 필요한 경우 Proxy 전용 Material을 사용하고 결과를 검증하세요.

### Multi-island Padding

Island마다 독립 Padding이 필요하면 Source를 분리하거나 명시적인 간격을 적용하세요.

## 문제 보고 전 확인 사항

PlanetX와 Unreal Engine 버전, 정확한 재현 절차, Editor·PIE·패키지 Win64 중 발생 환경, 관련 로그와 진단 결과를 포함하세요. 안전하게 공유할 수 있는 최소 재현을 [jungle.labx@gmail.com](mailto:jungle.labx@gmail.com)으로 보내주세요.
