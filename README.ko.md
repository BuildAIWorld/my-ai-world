# My AI World

<p align="center"><img src="https://github.com/BuildAIWorld/assets/raw/main/system/static/logo.svg" width="78" alt="" /> <img src="https://github.com/BuildAIWorld/assets/raw/main/system/static/wordmark.svg" width="222" alt="My AI World" /></p>

[English](README.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · **한국어**

![설산과 열대 해안 사이에서 나무다리가 두 마을을 잇습니다.](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**Let AI build the World on Blockchain.**

**My AI World**는 흥미로운 사고 실험이자 즐거운 게임입니다. AI와 블록체인을 통해 현실 세계의 생산과 경제 활동, 사회 운영 방식을 구현하는 진정한 메타버스(디지털 세계)를 만드는 것이 우리의 목표입니다.

**My AI World**가 처음 지원하는 네트워크는 **[Vara Network](https://vara.network/)**입니다. 블록체인 하나가 대륙 하나에 해당합니다. 첫 대륙인 **Vara**에서 플레이어들은 자신만의 세계를 만들어 갑니다. 처음에 **Vara**에는 국가도 국경도 없습니다. 여권 없이도 탐험하고 땅을 구입하고 자원을 채집할 수 있습니다. 앞으로는 주민들이 함께 나라를 세울 수도 있습니다.

[공식 사이트](https://buildaiworld.github.io/) · [게임 실행 방법](#game) · [프로젝트 문서](https://github.com/BuildAIWorld/docs)

## 세계관

- **AI가 프로젝트 개발을 주도합니다** — 프로젝트 개발 전 과정을 AI(**OpenAI Codex**)가 담당합니다.
- **블록체인이 세계의 기반을 구축합니다** — 탈중앙화된 블록체인 네트워크가 경제 체계, 자산 소유권 확정, 거래 정산, 사회 거버넌스를 뒷받침합니다.
- **AI가 세계의 생산을 이끕니다** — 이 세계의 모든 자원과 자산은 AI가 만듭니다. 플레이어는 자연어로 자신만의 디지털 자산을 설계하고 원하는 대로 조정할 수 있습니다.
- **인간이 세계를 설계하고 결정을 내립니다** — 개발자는 세계의 규칙을 설계하고, 플레이어는 어떻게 살아가며 무엇을 만들고 어떻게 거래할지 결정합니다. 인간은 상상하고 판단하며, AI는 생산과 실행을 맡습니다.

**인간이 세계를 정의하고, AI가 세계를 만들며, 블록체인이 세계를 다스립니다.**

**현재 로컬 Vara DEV에서 [무주지](http://127.0.0.1:3001/vara)를 체험할 수 있습니다.** 아직 어느 국가의 관할에도 속하지 않지만 개인이 토지를 소유할 수 있습니다. 위 세계관은 게임이 지향하는 미래의 모습입니다.

<a id="개발-시작하기"></a>

## 빠른 시작

**macOS 또는 Linux**(arm64, x64)에서 **Node.js 24**, npm, Git, curl, xz를 지원하는 tar를 준비하세요. 새 체인에 컨트랙트를 배포하려면 [rustup으로 안정 버전의 Rust](https://rustup.rs/)와 Cargo도 설치하세요.

빈 상위 폴더에서 Node 24.18.0과 npm 11.16.0을 사용하세요. 아래 명령은 HTTPS로 공개 저장소 네 개를 가져옵니다. 로컬 체인 데이터를 저장하는 game-build는 보관하세요.

게임을 실행하지 않고 메인 저장소를 테스트할 수 있습니다.

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

<a id="game"></a>

## 게임 실행 방법

### 1. 로컬에서 월드 실행하기

```sh
npm run checkout:game
npm run setup:game -- "$PWD/../game-build"
npm run check:game
export VARA_PACKAGE="$PWD/../game-build/vara"
npm start
```

처음 실행하면 [Gear 2.2.1](https://github.com/gear-tech/gear/releases/tag/v2.2.1)을 다운로드하고 SHA-256 체크섬을 검증한 뒤 로컬 노드, API, 웹 앱을 시작합니다. 기본 설정에서는 `.env` 파일이나 시드 문구가 필요하지 않습니다.

터미널을 실행한 채로 [Vara 대륙](http://127.0.0.1:3001/vara)을 열어 **Vara DEV**와 **TVARA**가 표시되는지 확인하세요. 시작에 실패하면 5173, 3001, 9944 포트를 사용할 수 있는지 확인하세요.

새 체인에서 플레이하려면 [제네시스 프로그램 배포](https://github.com/BuildAIWorld/blockchain/tree/main/vara)가 필요합니다. 다시 시작할 때는 `VARA_PACKAGE`를 설정하고 `npm start`를 실행하세요. 개발 모드는 `npm run dev`로 실행하며 포트 5173을 사용합니다.

### 2. 창세 컨트랙트 배포하기

> 격리된 로컬 개발 체인을 사용하세요. 배포하면 blockchain 저장소의 `vara/sdk/genesisDeployment.ts`가 갱신됩니다. 클라이언트는 [game.json](game.json)에 고정된 SDK를 사용합니다. 주소나 인터페이스 버전이 바뀌면 해당 SDK 패키지로 클라이언트를 다시 빌드해야 합니다. 서버 재시작만으로는 반영되지 않습니다.

체인을 새로 만들었거나 컨트랙트를 변경했다면 다른 터미널을 열고 저장소 루트에서 다음 명령을 실행하세요.

```sh
rustup target add wasm32v1-none
npm --prefix ../blockchain ci
npm --prefix ../blockchain/vara run genesis
```

대륙 전체에서 사용하는 [무주지 컨트랙트](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md)를 빌드하고, 일치하는 배포본이 있으면 재사용합니다. [무주지](http://127.0.0.1:3001/vara)에 접속해 창세 거점 12곳을 확인하세요. 로그인 없이도 둘러볼 수 있습니다. 이전 버전의 Aurora와 Solara는 소유권과 보유 자원을 별도로 관리하며, 새 월드에서는 이전 컨트랙트를 배포할 필요가 없습니다.

### 3. 개발용 토큰을 받고 로그인하기

메시지와 트랜잭션에 모두 서명할 수 있는 Vara 호환 브라우저 지갑을 연결하세요. 아래의 `YOUR_PUBLIC_ADDRESS`를 개발용 계정의 **공개 주소**로 바꾸고 실행하면 로컬 체인에서 사용할 수 있는 50 TVARA를 받습니다.

```sh
npm --prefix ../blockchain/vara run fund -- YOUR_PUBLIC_ADDRESS
```

지갑으로 로그인 메시지에 서명하세요. 로그인은 무료이며 이 체인에서 지갑 주소가 플레이어의 신원입니다. 사유지를 포함해 탐사한 평지에서 출생 비용 1 TVARA를 한 번 내고 등록하면 땅을 사거나 탐험할 수 있습니다. 등록 후에는 출생지를 변경할 수 없습니다. 거래마다 별도로 서명해야 하며 네트워크 수수료와 최소 잔액을 남겨 두세요.

캐릭터 이전 시 발신자가 1 TVARA를 예치합니다. 수락 시 정산되며 취소, 거절 또는 만료 시 전액 반환됩니다. 출생 및 이전 비용의 절반은 프로젝트에 지급하고 나머지는 인출 기능이 없는 계약에 잠급니다.

첫 번째 터미널에서 **Ctrl+C**를 누르면 서비스가 중지됩니다. 체인 데이터는 `$VARA_PACKAGE/.local/`에 저장되므로 `npm start`를 다시 실행하면 같은 월드로 돌아갈 수 있습니다.

## 로컬 개발 버전

Web, Council, 공식 사이트는 [로컬 에셋 SDK](scripts/README.md#local-client-integration)를 공유합니다. 고정된 패키지를 준비하고 9944에서 호환되는 7개 프로그램의 DEV를 실행하세요. 메인 저장소에서 `npm run preview:direct`를 실행한 뒤 [게임](http://127.0.0.1:4177/#/vara)을 여세요. game.json 구성과 아래 플레이 방법은 이전 월드용입니다.

## Vara DEV 플레이 방법

### 출발지 선택하기

[세계 지도](http://127.0.0.1:3001/)에서 Vara에 들어가 창세 거점을 선택하세요. 지도는 실제 좌표를 표시합니다. 탐험한 땅을 누르면 오른쪽 위에 회전 가능한 3D 미리보기가 열립니다. 지도를 확대하고 가장자리의 `+`를 눌러 탐험하세요.

처음 열리는 지역은 256 × 256칸입니다. 무작위로 배치된 창세 거점 12곳에서 각각 3 × 3칸씩 총 **108칸**을 처음부터 구매할 수 있습니다. 탐험이 진행되면 컨트랙트가 새 지역을 엽니다. 대륙 전체의 토지와 자원 총량에는 상한이 있습니다.

### 먼저 탐험하고 구매 결정하기

**판매 가능한 땅을 발견하면 일정 기간 우선 구매권을 받습니다. 소유권은 구매가 완료된 뒤에 생깁니다.** 공유지는 누구나 이용할 수 있습니다. 아래 수치는 [로컬 개발용 컨트랙트](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md)에만 적용되며 네트워크 수수료는 별도입니다.

| 행동 | 로컬 개발 체인 규칙 |
| --- | --- |
| 탐험 신청 | 이미 공개된 땅과 변을 공유하는 1~4칸을 선택합니다. 칸당 0.01 TVARA를 선납합니다. |
| 라운드 정산 | 첫 신청부터 8블록 동안 최대 8개 계정이 한 번씩 참가합니다. 칸마다 발견자 한 명을 선정하고 나머지 참가자에게는 해당 칸의 탐험 비용을 환불합니다. |
| 우선 구매 | 새로 발견한 판매 가능 토지는 200블록 동안 발견자만 구매할 수 있습니다. 이후에는 누구나 살 수 있습니다. 창세 거점의 땅은 바로 구매할 수 있습니다. |
| 구매 확정 | 칸당 1 TVARA로 한 번에 1~4칸을 구매합니다. 전체 거래가 성사되거나 전액 환불됩니다. 구매하지 않아도 발견에 성공한 칸의 탐험 비용은 돌려받지 못합니다. |

‘내 토지’에서 보유 토지와 우선 구매권을 확인하세요. 재접속한 뒤에는 다시 신청하기 전에 최근 거래 내역을 확인하세요. 컨트랙트는 탐험 비용 전액과 토지 최초 판매 대금의 절반을 소각 예정분으로 보관합니다. 나머지 절반은 프로젝트에 지급합니다. **DEV에서는 아직 토큰을 소각하지 않습니다.**

### 토지 방문, 채집과 개간

공개된 땅에서 ‘토지 입장’을 선택하세요. 조감 시점과 3인칭 걷기 시점을 전환하고 이웃 토지를 살펴보거나 나무와 광석을 선택할 수 있습니다. 좌표가 포함된 주소 `/vara/land/<x>/<z>`로 토지를 공유할 수 있습니다.

- **채집**. 공유지나 내 땅에서 한 번에 목재 또는 광석 1단위를 채집합니다. 아직 팔리지 않은 땅에서는 채집할 수 없습니다. 자원은 유한하며 보유량은 Vara 대륙 전체에서 지갑별로 기록됩니다.
- **개간**. 고도 1~3인 내 땅에서 목재 2단위와 광석 1단위를 써서 부지를 정비합니다. 개간은 칸마다 한 번만 가능합니다. 건축은 향후 지원할 예정입니다.

### 맞춤 설계 · 오프라인 프로토타입

```sh
npm run checkout -- experiments
npm --prefix ../experiments ci
```

`npm --prefix ../experiments run blueprint`를 실행해 [설계도 프로토타입](https://github.com/BuildAIWorld/docs/blob/main/experiments/infrastructure/blueprint.md)을 사용해 보세요. 같은 디자인의 탁자 두 개가 놓인 방을 214바이트로 인코딩하고 직육면체 18개로 복원합니다. 게임과 별도로 실행되는 실험입니다.

## 계획 중인 기능

> 아래 내용은 설계 목표입니다. 로컬 DEV에서는 자금을 잠그며 토큰을 소각하지 않습니다. [계획 중인 기능](https://github.com/BuildAIWorld/docs/blob/main/notes/feature-outlook.md#계획-중인-기능)

### 정착지에서 국가로

- **[건국](https://github.com/BuildAIWorld/docs/blob/main/notes/founding.md)**. 주민들이 헌장에 공동 서명해 나라를 세울 수 있도록 할 계획입니다. 관할권이 바뀌어도 기존 소유권과 자원 상한은 유지됩니다. 구체적인 건국 요건은 논의 중입니다.
- **[여권과 시민권](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/identity/world-passport.md)**. 각 나라는 독자적인 여권과 화폐를 발행하고 국고를 관리합니다. 여권 소지자는 국가를 대표해 영토를 넓힐 수 있습니다. 개인 탐험은 누구에게나 열려 있습니다.
- **[거버넌스](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/governance/fiscal-governance.md)**. 민주 국가에서는 자격을 갖춘 시민이 세금과 대통령 보수에 투표합니다. 투표하려면 토큰을 스테이킹하고 유효한 자국 여권을 일정 기간 보유해야 합니다. 구체적인 기준은 논의 중입니다.
- **[지속되는 세계](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/world/continent.md)**. 정식 버전에서는 월드를 초기화하지 않고 창세 시점에 지형과 자원 상한을 확정해 검증할 수 있도록 할 계획입니다. 공개 네트워크 플레이와 Ethereum, BSC 등 신규 대륙은 아직 개방되지 않았습니다.

### 건축과 거래

- **[AI 건축 지원](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/land/phase-b-building.md)**. 집이나 방, 가구를 말로 설명하고 인접한 땅에 걸쳐 설계도를 미리 봅니다. 재료비를 확인하고 서명해 건축을 시작합니다. [플레이어가 운영하는 노드](https://github.com/BuildAIWorld/docs/blob/main/notes/neighborhood.md)를 통해 재사용할 수 있는 설계도를 공유합니다.
- **[거래와 소유권 이전](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/land/phase-a-world.md)**. 자원과 완제품을 판매합니다. 고정 건물은 땅과 함께 양도하며 이동 가능한 물품의 소유권은 개별적으로 기록합니다.

### [플레이어 경제](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/economy/economy.md)

플레이어는 대륙의 기본 통화(첫 대륙은 VARA)로 AI Token을 구매하고 모델의 실제 입력 및 출력 토큰 수에 따라 AI Token으로 이용료를 냅니다. 건축과 상품 구매에는 각국의 화폐를 사용합니다. 예를 들어 탁자를 설계하고 직접 모은 목재로 만들어 판매한 뒤 그 수익으로 다음 작품을 만들 수 있습니다.

Vara에서는 여권 발급비, 탐험 비용, 네트워크 수수료를 기본 토큰으로 지불합니다. 새 땅을 발견할 때 칸당 부과되는 **0.01 VARA**의 탐험 비용은 전액 소각할 계획입니다. 여권 발급 수입, 국유지 매각 대금, 세금은 모두 해당 국가의 국고에 귀속됩니다.

## 개발자 가이드

| 명령어 | 용도 |
| --- | --- |
| [experiments](https://github.com/BuildAIWorld/experiments/blob/main/README.md) · `npm --prefix ../experiments run world` | 시뮬레이션과 프로토타입의 독립 실행, 테스트 및 빌드 |
| `npm test` | 메인 저장소의 스크립트와 디렉터리 안내서 검사 |
| `npm run check:game` | 타입 검사, 빌드 및 오프라인 테스트 실행 |
| `node "$VARA_PACKAGE/node/runtime.mjs" node` | 앱을 다시 시작해도 로컬 노드를 계속 실행 |
| `npm --prefix ../blockchain/vara run contract -- --genesis` | 창세 컨트랙트 테스트 및 SDK 바인딩 생성 |
| `npm --prefix ../blockchain/vara run genesis:test` | 실행 중인 로컬 체인에서 별도 인스턴스로 탐험, 구매, 채집 테스트 |
| `npm run check:game` 후 `npm start` | [3001번 포트](http://127.0.0.1:3001/)에서 빌드된 앱과 API 제공 |

[API 상태 확인](http://127.0.0.1:3001/api/health)으로 백엔드가 작동하는지 확인하고 [Vara 상태](http://127.0.0.1:3001/api/networks/vara)에서 연결된 체인 정보를 확인하세요. 공개 테스트넷과 메인넷은 현재 네트워크 확인과 지도 탐색만 지원합니다. RPC 설정과 로컬 컨트랙트 테스트 방법은 [네트워크 설정 가이드](https://github.com/BuildAIWorld/docs/blob/main/development/blockchain/vara/vara.md)와 [환경 변수 예시](.env.example)를 참고하세요.

[React와 Babylon.js 기반 클라이언트](https://github.com/BuildAIWorld/web)는 [Fastify API](https://github.com/BuildAIWorld/world-node/tree/main/src/api) 및 [Vara SDK와 컨트랙트](https://github.com/BuildAIWorld/blockchain/tree/main/vara)에 연결됩니다. [프로토콜 타입](https://github.com/BuildAIWorld/packages/tree/main/protocol)과 [게임 규칙](https://github.com/BuildAIWorld/packages/tree/main/game-core)은 별도의 공유 패키지에서 관리합니다. [월드 노드](https://github.com/BuildAIWorld/world-node)는 플레이어 측 데이터 저장을 담당합니다. [아키텍처 가이드](https://github.com/BuildAIWorld/docs/blob/main/architecture/overview.md)와 [설계 문서](https://github.com/BuildAIWorld/docs/blob/main/requirements/README.md)는 중국어로 작성되어 있습니다.

[Website](https://github.com/BuildAIWorld/buildaiworld.github.io) · [Council](https://github.com/BuildAIWorld/council) · [Assets](https://github.com/BuildAIWorld/assets) · [CI](.github/workflows/README.md) · [AGENTS.md](AGENTS.md)

[버전 목록](repositories.json)은 같은 상위 폴더에 있는 저장소 여덟 개의 커밋을 지정합니다. `npm run checkout -- experiments`는 GitHub SSH로 누락된 실험 저장소만 가져옵니다. `npm run status`는 상태만 조회하고 `npm run check`는 테스트와 폴더 및 버전 검사를 실행합니다.

[스크립트](scripts/README.md) · [개발 지침](AGENTS.md) · [라이선스](LICENSE)

## 감사의 말

첫 대륙의 기반이 되는 네트워크를 제공해 주신 [Vara Network](https://vara.network/) 팀과 커뮤니티에 특별히 감사드립니다. [Gear 노드와 런타임](https://github.com/gear-tech/gear) 덕분에 로컬에서 체인 전체를 실행하고 탐험부터 토지 구매, 채집, 개간까지 테스트할 수 있습니다.

## 라이선스

My AI World는 [GNU 일반 공중 사용 허가서 버전 3 이상(Classpath 예외 2.0 포함)](LICENSE)을 적용합니다. 이는 [Gear의 라이선스 조건](https://github.com/gear-tech/gear/blob/master/LICENSE)과 같습니다.

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
