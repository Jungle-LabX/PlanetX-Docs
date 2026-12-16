# 자주 묻는 질문

PlanetX 제품, Editor, Runtime, 기술 문서에 관해 자주 묻는 질문을 정리합니다.

## 1.1.0으로 바꾸면 전부 다시 베이크해야 하나요?

정상적인 기존 베이크는 그대로 확인해 보세요. 지형 색이나 경계 식생을 다시 생성하려면 해당 섹션을 재베이크하세요. [증상별 작업](/docs/ko/upgrade-1-1)에서 재질 갱신과 파일 복구 방법도 확인할 수 있습니다.

## 내 레벨에서도 베이크 시간이 같은 비율로 줄어드나요?

입력, 캐시 상태와 장비에 따라 달라집니다. [Electric Dreams 측정 조건](/docs/ko/benchmarks-1-1)에서 1.0.1과 1.1.0 개발 빌드의 시간, 파일 수와 메모리를 비교하세요.

## PlanetX는 Runtime 행성 생성기인가요?

PlanetX는 제작한 Unreal Engine Level을 곡면 행성 표면 및 Bake된 Proxy 표현과 연결합니다. 기존 Ground Gameplay 콘텐츠를 대체하거나 완전한 Game World를 Runtime에 자동 생성하지 않습니다.

## PlanetX가 Level Handoff Travel 전체를 담당하나요?

아닙니다. PlanetX는 Level Handoff 상태를 준비하고 복원합니다. `OpenLevel`, 도착지 Pawn 생성과 Possess, 도착지 `GameMode` 정책은 게임 코드가 담당합니다.

## Ground, Transition, Orbit의 차이는 무엇인가요?

- **Ground**는 원본 Gameplay 콘텐츠와 전체 디테일을 사용합니다.
- **Transition**은 표현이 바뀌는 동안 Section 상태, Runtime Context, Actor Pose, Travel 상태를 연결합니다.
- **Orbit**은 Planet과 Bake된 Section Proxy 콘텐츠를 원거리에서 표현합니다.

## Same World와 External Level 중 무엇을 사용해야 하나요?

두 표현을 하나의 World에 함께 둘 수 있고 게임이 로컬에서 Visibility와 상태를 조율할 수 있다면 **Same World**를 사용합니다. Ground 경험이 다른 World에 있고 Travel Ticket과 복원 흐름이 필요하다면 **External Level**을 사용합니다.

## Bake 전에 Scan Sources가 필요한 이유는 무엇인가요?

`Scan Sources`는 Source Review와 Output Plan을 다시 만듭니다. Source의 Use 또는 Role을 변경했다면 Bake 전에 **Apply Source Changes**를 선택해 검토한 Source 결정을 Plan에 적용하세요.

## World Partition을 지원하나요?

에디터에서 World Partition 소스를 검색해 분할 베이크할 수 있습니다. 런타임에 World Partition 지표로 진입하는 기능은 지원하지 않습니다. World Partition, Data Layer, Spatial Loading 정책은 프로젝트별로 검증해야 합니다.

## 어떤 Unreal Engine 버전을 지원하나요?

PlanetX 1.1.0({{releaseStatus}})은 Win64의 UE 5.7, 5.8, 5.9를 대상으로 합니다. 이전 버전인 [PlanetX 1.0.1](/docs/ko/version-1-0)은 UE 5.8용입니다. GeometryProcessing과 PCG가 필요합니다. [호환성과 제한 사항](/docs/ko/compatibility-limitations)을 확인하세요.

## 문제 보고에 무엇을 포함해야 하나요?

먼저 [알려진 문제](/known-issues), [설치와 설정 문제](/docs/ko/setup-configuration), [Proxy Bake 문제](/docs/ko/proxy-bake-troubleshooting), [Runtime과 Travel 문제](/docs/ko/runtime-travel-troubleshooting)를 확인하세요. PlanetX 버전, Unreal Engine 버전, 정확한 재현 절차, 관련 설정, 전체 오류 또는 진단 출력을 포함하고 [jungle.labx@gmail.com](mailto:jungle.labx@gmail.com)으로 보내주세요.
