# PlanetX 1.0.1

2026년 8월 23일에 공개한 UE 5.8용 Win64 버전입니다. 외부 베이크 모니터, PlanetX Mode의 트랜스폼 편집과 액터 표시 설정을 개선했습니다.

[1.1.0 변경 사항](/docs/ko/version-1-1) · [1.0.1에서 업그레이드](/docs/ko/upgrade-1-1)

## 설치 버전 확인

Unreal Editor에서 **편집 → 플러그인**을 열어 PlanetX 버전을 확인하세요. **GeometryProcessing**과 **PCG**가 모두 활성화되어 있어야 합니다. 기존 프로젝트를 옮긴 경우 Planet Asset이 참조하는 프록시와 생성 재질도 함께 복사되었는지 확인하세요.

## 수정 사항

- **외부 Browser Monitor:** 브라우저 acknowledgement가 없더라도 Monitor endpoint나 외부 Bake가 실패한 것처럼 처리되지 않습니다. 브라우저 실행은 best-effort이며 endpoint는 복구를 위해 계속 사용할 수 있습니다.
- **PlanetX Mode Transform Gizmo:** 일반 Actor와 다중 선택은 Unreal Engine Native Transform Gizmo로 fallback됩니다. PlanetX 전용 Gizmo는 Coordinate Component가 있는 Actor 하나를 선택한 경우에만 사용합니다.
- **Global Presentation:** `UPlanetXCoordinateComponent`에 **Presentation Scope**가 추가되었습니다. Actor가 Ground, Orbit, Transition에서 계속 보여야 하면 **Global**로 설정하세요. 이는 presentation 전용이며 Representation Domain, coordinate, Proxy Bake 대상 여부, physical-frame 소유권은 바꾸지 않습니다.

## 호환성 참고

- 기존 콘텐츠는 기본값 **Domain Only**를 유지하며 기존 presentation 동작을 보존합니다.
- 세 상태에서 authored presentation을 의도적으로 유지해야 하는 Actor에만 **Global**을 사용하세요.
- Global은 Representation Domain 양방향 변환이 아닙니다. Ground와 Orbit은 계속 coordinate와 loading 계약입니다.
