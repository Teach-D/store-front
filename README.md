# 🛍️ STORE - 쇼핑몰 Frontend Project

## 프로젝트 개요

**STORE**는 Spring Boot 기반 REST API 서버와 연동되는 프론트엔드 쇼핑몰 웹 애플리케이션


- **프로젝트 기간**: 2024.06
- **개발 인원**: 1인
- **배포 URL**: `http://localhost:3000` (개발 환경)


## 주요 기능

| 기능 | API 엔드포인트 | HTTP 메서드 | 설명 |
|------|---------------|------------|------|
| 회원가입 | `/members/signup` | POST | 이메일, 비밀번호, 이름 검증 |
| 로그인 | `/members/login` | POST | JWT 토큰 발급 및 저장 |
| 사용자 정보 조회 | `/members/info` | GET | Bearer 토큰 인증 |
| 상품 목록 조회 | `/products` | GET | 카테고리별 필터링 |
| 상품 상세 조회 | `/products/{id}` | GET | 이미지, 설명, 재고 표시 |
| 상품 등록 | `/products` | POST | Multipart 이미지 업로드 |
| 카테고리 등록 | `/categories` | POST | 관리자 기능 |
| 장바구니 추가 | `/cart/add/{productId}` | POST | 수량 선택 |
| 장바구니 조회 | `/cart` | GET | 담긴 상품 목록 |
| 배송지 등록 | `/deliveries/add` | POST | 주소, 연락처 입력 |
| 주문 내역 조회 | `/orders` | GET | 날짜 포맷팅 (YYYYMMDD → YYYY.MM.DD) |

## 시연 화면

### 회원가입
<img src="images/signup.png" alt="dd"/>

### 로그인
<img src="images/signin.png" alt="dd"/>

### 카테고리 추가
<img src="images/add-category.png" alt="dd"/>

### 상품 추가
<img src="images/add-product.png" alt="dd"/>

### 상품 목록 조회
<img src="images/product-list.png" alt="dd"/>

### 상품 상세 조회
<img src="images/product.png" alt="dd"/>

### 장바구니 조회
<img src="images/cart.png" alt="dd"/>

### 주문 내역 조회
<img src="images/order.png" alt="dd"/>