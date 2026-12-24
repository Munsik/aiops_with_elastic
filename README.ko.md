[English](README.md) · **한국어**

# Agentic AIOps with Elastic

[워크숍 슬라이드 열기](https://munsik.github.io/aiops_with_elastic/workflows_agentbuilder_workshop.html)

Elastic Workflows, Agent Builder, Context Engine을 다루는 L200/L300 워크숍입니다. 주문 API에서 HTTP 504 오류가 급증하는 가상의 장애를 첫 로그 쿼리부터 승인을 거친 조치까지 따라갑니다.

슬라이드는 한국어이고 모두 109장입니다. 8개 파트, 실습 5개, 부록으로 구성했습니다.

| 파트 | 주제 | 실습 |
|---|---|---|
| 1 | 로그: ES\|QL, 쿼리 시점 파싱, View | 1 |
| 2 | 메트릭: time series data stream, Prometheus, PromQL | 2 |
| 3 | Workflows와 Agent Builder를 이용한 원인 분석 | 3 |
| 4 | Workflow, agent, tool 설계와 평가 | |
| 5 | 담당자 승인을 거치는 조치 | 4 |
| 6 | Context Engine으로 컨텍스트 만들기 | 5 |
| 7 | 운영, 보안 검토, 거버넌스 | |
| 8 | 첫 시나리오 고르기와 Q&A | |

실습 순서는 슬라이드에 있습니다. 실습 환경은 워크숍 때 따로 제공합니다.

> [!IMPORTANT]
> 워크숍 참가자를 위한 자료입니다. GitHub Pages로 슬라이드를 제공하려고 저장소를 공개했지만 오픈소스는 아닙니다. [이용 조건](LICENSE)을 확인해 주세요.

## 슬라이드 보는 법

오프라인에서 복습하려면 [HTML 파일](docs/workflows_agentbuilder_workshop.html)을 저장해 브라우저로 여세요. `→` 또는 `Space`로 다음 장, `←`로 이전 장으로 이동합니다. `G`는 목차, `F`는 전체 화면입니다. 휴대폰과 태블릿에서는 좌우로 밀어 넘기고, 오른쪽 위 슬라이드 번호를 누르면 목차가 열립니다.

[Engineering Notes](https://munsik.github.io/engineering-notes/) · [Agent Builder와 Workflows 운영](https://munsik.github.io/engineering-notes/search/09-agents-in-production/) · [워크숍 안내](https://munsik.github.io/engineering-notes/workshops/#aiops)

## 이용 조건

참가자는 개인적인 비상업 학습과 복습을 위해 자료를 열람하고 로컬 사본을 보관할 수 있습니다. 출처를 밝힌 짧은 인용도 가능합니다. 일부라도 복제, 재게시, 재배포, 번역, 편집하거나 교육·세미나·영업·AI 학습에 쓰려면 저자의 사전 서면 허가가 필요합니다.

장애 사례, 서비스명, IP 주소와 수치는 모두 가상입니다. 사용 중인 Elastic Cloud Hosted나 self-managed 버전에서 기능이 GA인지는 [Elastic 공식 문서](https://www.elastic.co/docs)에서 확인하세요.

직접 준비한 교육 자료이며 Elastic 공식 문서는 아닙니다. Elastic, Elasticsearch, Kibana와 관련 로고는 미국 및 기타 국가에서 Elastic N.V.의 상표입니다.

**문의** · 김문식 (Munsik Kim), Principal Solutions Architect, Elastic Korea
