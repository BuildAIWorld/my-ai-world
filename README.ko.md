# My AI World

[English](README.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · **한국어**

![설산과 열대 해안 사이에서 나무다리가 두 마을을 잇습니다.](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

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

## 개발 시작하기

빈 상위 폴더에서 Node 24.18.0과 npm 11.16.0을 사용하세요. 아래 명령은 HTTPS로 공개 저장소 네 개를 가져옵니다. 로컬 체인 데이터를 저장하는 game-build는 보관하세요.

Git, Node.js 24, npm을 준비하고 저장소를 모아 둘 상위 폴더에서 다음 명령을 실행하세요.

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

<a id="game"></a>

## 게임 실행 방법

```sh
npm run checkout:game
npm run setup:game -- "$PWD/../game-build"
npm run check:game
export VARA_PACKAGE="$PWD/../game-build/vara"
npm start
```

[Vara DEV](http://127.0.0.1:3001/vara)를 엽니다. 처음 실행할 때 Gear를 내려받아 검증합니다. 새 체인에서 플레이하려면 [제네시스 프로그램 배포](https://github.com/BuildAIWorld/blockchain/tree/main/vara)가 필요합니다. 다시 시작할 때는 VARA_PACKAGE를 설정하고 `npm start`를 실행하세요. 개발 모드는 `npm run dev`로 실행하며 포트 5173을 사용합니다.

[버전 목록](repositories.json)은 같은 상위 폴더에 있는 저장소 여덟 개의 커밋을 지정합니다. `npm run checkout -- experiments`는 GitHub SSH로 누락된 실험 저장소만 가져옵니다. `npm run status`는 상태만 조회하고 `npm run check`는 테스트와 폴더 및 버전 검사를 실행합니다.

[스크립트](scripts/README.md) · [개발 지침](AGENTS.md) · [라이선스](LICENSE)
