# My AI World

[English](README.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · **한국어**

![설산과 열대 해안 사이에서 나무다리가 두 마을을 잇습니다.](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**My AI World**는 블록체인 하나가 대륙 하나를 이루는 시뮬레이션 게임입니다. 첫 번째 대륙은 Vara입니다. 로컬 Vara DEV 환경에서 미개척지를 탐험하고 테스트 토큰으로 땅을 사서 목재와 광석을 모을 수 있습니다.

[공식 사이트](https://buildaiworld.github.io/) · [게임 실행 방법](#game) · [프로젝트 문서](https://github.com/BuildAIWorld/docs)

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
