# My AI World

[English](README.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · **한국어**

![설산과 열대 해안 사이에서 나무다리가 두 마을을 잇습니다.](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**My AI World**는 블록체인 하나가 대륙 하나를 이루는 시뮬레이션 게임입니다. 첫 번째 대륙은 Vara입니다. 로컬 Vara DEV 환경에서 미개척지를 탐험하고 테스트 토큰으로 땅을 사서 목재와 광석을 모을 수 있습니다.

[공식 사이트](https://buildaiworld.github.io/) · [게임 실행 방법](https://github.com/devilyouwei/my-ai-world/blob/main/README.ko.md#빠른-시작) · [프로젝트 문서](https://github.com/BuildAIWorld/docs)

## 개발 시작하기

이 저장소는 My AI World의 개발 진입점입니다. 여러 저장소의 버전을 관리하고 개발 환경을 확인합니다. 게임 코드는 기존 게임 프로젝트에 있습니다. 두 저장소의 기본 폴더 이름이 모두 `my-ai-world`이므로 서로 다른 위치에 두세요.

Git, Node.js 24, npm을 준비하고 저장소를 모아 둘 상위 폴더에서 다음 명령을 실행하세요.

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

[버전 목록](repositories.json)은 같은 상위 폴더에 있는 저장소 다섯 개의 커밋을 지정합니다. `npm run checkout -- experiments`는 GitHub SSH로 누락된 실험 저장소만 가져옵니다. `npm run status`는 상태만 조회하고 `npm run check`는 테스트와 폴더 및 버전 검사를 실행합니다.

`npm run dev`와 `npm start`는 상위 폴더에 설치된 기존 게임 프로젝트의 명령을 호출합니다. web, assets, world-node가 필요합니다. 도구 테스트는 게임을 실행하지 않아도 됩니다.

[스크립트](scripts/README.md) · [개발 지침](AGENTS.md) · [라이선스](LICENSE)
