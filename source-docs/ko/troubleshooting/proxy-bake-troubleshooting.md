# Proxy Bake 문제

## 첫 External Level 베이크가 저장 단계에서 중단됨

`Generated RuntimePreviewWorld is impure` 뒤의 액터 이름과 최초 실패 단계를 확인하세요. UE 5.8.4에서 `PlanetAssetCommitAndSave` 중 `ChaosDebugDrawActor`가 표시됐다면 1.1.0의 임시 액터 처리 수정 대상입니다. 같은 설정으로 다시 시도하세요. 생성 폴더 삭제와 콘솔 변수 변경은 필요하지 않습니다. 다른 영구 액터가 표시되면 이름, 클래스와 생성 경로를 확인하세요.

`WriteGeneratedVisualSnapshot`에서 종료됐다면 크래시 직전의 첫 베이크 오류부터 확인합니다. 에디터 로그, 크래시 컨텍스트와 베이크 보고서를 보관하세요. 1.1.0은 롤백 후 Planet Asset을 다시 찾아 실패 보고서를 작성합니다.

## Partition clipping area conservation failed

경계 근처의 작은 오차로 중단된 2 × 2 사례는 1.1.0에서 원래 배치와 그리드를 유지해 재시도하세요. 예를 들어 0.015240 cm²가 허용값 0.010000 cm²를 초과한 사례가 있었습니다. 계속 실패하면 소스 번호, 그리드, 실제 오차와 허용값을 기록하세요. 면적 손실이나 중복을 확인해야 하므로 검사를 끄지 마세요.

## 1.1.0에서 확인한 범위

UE 5.8.4의 **Bake in Editor**에서 같은 첫 저장 오류를 재현하고 수정 뒤 저장까지 확인했습니다. 마지막 저장을 강제로 실패시킨 시험에서도 보고서가 남았고 새로 생긴 파일과 임시 파일은 남지 않았습니다. 원본 맵은 제공받지 못했고, 보고된 접근 위반 자체는 재현하지 못했습니다.

분할 문제는 제보와 비슷한 오차가 나는 벽을 만들어 비교했습니다. 면적 오차가 0.015240144에서 0.000000410576 cm²로 줄었습니다. 합성 입력 10,053건과 Electric Dreams 맵 두 개를 확인했습니다. 실제 누락이나 중복을 찾는 검사는 그대로 유지합니다.

## 오류를 보고할 때

개인 정보와 로컬 경로를 가리고 UE와 PlanetX 버전, 실행 방식, Presentation, 품질, 파티션 수, 첫 실패 단계와 원문 오류를 보내 주세요.

## Scan Sources가 비활성

대상 Planet Asset, Section과 Source World가 유효한지 확인합니다. PIE를 종료하고 외부 Worker가 다른 작업을 소유하지 않는지 확인하세요. External Level Section을 다른 Level에서 열었다면 Editor가 필요한 Level 이동을 요청할 수 있습니다.

## CompletedWithWarnings

BakeData의 SourceOmissions를 확인합니다. Reason, PassId, Actor/Component path, class와 Detail이 저장됩니다.

대표 원인:

- Spline Mesh deformation
- 지원하지 않는 Component class
- Cloth/deformable
- Missing mesh 또는 LOD
- projection range 초과
- unsupported material 또는 sky material
- nondeterministic dynamic source
- 저장되지 않은 PCG managed resource

의도된 제외라면 Source 정책이나 NoBake tag를 명시하고, 보이는 콘텐츠가 빠졌다면 지원되는 Static Mesh/Instance/Landscape 형태로 바꿉니다.

## Bake가 stale

Planet Asset 구조, Section placement, Source World content, Source Material, quality나 visual generation 입력이 바뀌면 revision이 stale이 됩니다. Scan과 plan 재계산 후 다시 Bake하고 Full Validate를 실행합니다.

## External Bake Monitor가 열리지 않음

브라우저 Monitor는 선택 기능이며 Bake를 소유하지 않습니다. 로컬 서비스나 시스템 브라우저를 열지 못해도 External Bake는 계속되므로 Editor 상태와 Unreal 로그에서 진행 상황을 확인하세요. 전체 Monitor URL에는 로컬 세션 token이 포함되므로 복사하거나 공유하지 마세요.

Bake가 진행되는 동안에는 Direct Worker가 Monitor를 호스팅합니다. Worker가 종료되면 서비스도 끝나므로 완료 후 기존 탭에 **Disconnected**가 표시될 수 있습니다. Unreal Editor로 돌아가거나 다시 실행한 뒤 **Open External Bake Monitor**를 선택하면 최신 durable result를 다시 호스팅할 수 있습니다. 이전 탭은 자동으로 이전되지 않습니다.

## 큰 package

512 MiB 초과 package는 warning, 1 GiB 초과는 publication failure입니다. 큰 indivisible source를 분리하고 partition/shard 결과와 instance aggregation을 검토하세요. source spool 128 MiB 목표는 최종 uasset 크기가 아님을 유의합니다.
