"use client";

import {
  FaBed,
  FaHome,
  FaHotel,
  FaMapMarkedAlt,
  FaRegClock,
  FaShoppingCart,
  FaStore,
  FaThLarge,
  FaUmbrellaBeach,
} from "react-icons/fa";
import { WireframeBox } from "@/components/ui/WireframeBox";

/** 목 카드 썸네일용 아이콘 (실데이터 연동 시 숙소 이미지로 교체) */
const lodgingPreviewIcons = [FaHotel, FaHome, FaUmbrellaBeach, FaBed, FaMapMarkedAlt, FaHotel];

/** API 연동 전: 숙소 특가 목록 와이어프레임 (가격은 1박 기준 예시) */
const lodgingDeals = [
  {
    title: "[서울] 명동 인근 호텔 스탠다드 트윈 / 무료 Wi-Fi",
    original: "₩190,000",
    sale: "₩95,000",
    discount: "50% 할인",
    desc: "지하철 도보 5분 · 남산 케이블카 인근",
    timer: "05:30:00",
    store: "야놀자",
  },
  {
    title: "[양양] 서핑 거리 프라이빗 게스트하우스 더블",
    original: "₩140,000",
    sale: "₩77,000",
    discount: "45% 할인",
    desc: "서핑샵 할인 쿠폰 제공 · 주차 가능",
    timer: "10:15:30",
    store: "에어비앤비",
  },
  {
    title: "[경주] 보문단지 인근 한옥스테이 1박 (2인 조식)",
    original: "₩320,000",
    sale: "₩160,000",
    discount: "50% 할인",
    badges: ["신규"],
    desc: "테라스 · 전통찻잔 체험 포함",
    timer: "18:45:00",
    store: "여기어때",
  },
  {
    title: "[여수] 밤바다 야경룸 오션뷰 호텔",
    original: "₩210,000",
    sale: "₩136,500",
    discount: "35% 할인",
    desc: "이순신대교 전망 · 연박 할인",
    timer: "20:00:00",
    store: "호텔스닷컴",
  },
  {
    title: "[설악] 케이블카 인근 리조트 패밀리룸",
    original: "₩450,000",
    sale: "₩270,000",
    discount: "40% 할인",
    desc: "실내 수영장 이용권 포함",
    timer: "03:20:15",
    store: "아고다",
  },
  {
    title: "[포천] 산림욕장 인근 캠핑장 글램핑 2인",
    original: "₩180,000",
    sale: "₩108,000",
    discount: "40% 할인",
    badges: ["타임딜"],
    desc: "개별 화장실 · 바비큐 그릴 대여",
    timer: "01:30:00",
    store: "직예약",
  },
];

export function ProductsPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold text-gray-800">숙소 특가</h1>
        <p className="text-gray-600">호텔·펜션·캠핑 등 1박 기준 최저가 딜을 한눈에 보세요.</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2 rounded-xl bg-white p-2 shadow-sm">
        <button
          type="button"
          className="flex-1 min-w-[5.5rem] rounded-lg bg-blue-500 py-3 font-semibold text-white"
        >
          <FaThLarge className="inline" /> 전체
        </button>
        <button type="button" className="flex-1 min-w-[5.5rem] rounded-lg py-3 font-semibold text-gray-700 hover:bg-gray-100">
          <FaHotel className="inline" /> 호텔
        </button>
        <button type="button" className="flex-1 min-w-[5.5rem] rounded-lg py-3 font-semibold text-gray-700 hover:bg-gray-100">
          <FaHome className="inline" /> 펜션·민박
        </button>
        <button type="button" className="flex-1 min-w-[5.5rem] rounded-lg py-3 font-semibold text-gray-700 hover:bg-gray-100">
          <FaUmbrellaBeach className="inline" /> 리조트·글램핑
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-3">
          <WireframeBox label="필터" className="sticky top-24 rounded-xl bg-white p-6">
            <h3 className="mb-4 mt-4 text-lg font-bold">
              필터
            </h3>
            <div className="mb-6">
              <h4 className="mb-3 font-semibold text-gray-700">가격 범위</h4>
              <div className="space-y-2 text-sm">
                {["5만원 미만/박", "5만~10만원/박", "10만~20만원/박", "20만원 이상/박"].map((t) => (
                  <label key={t} className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    {t}
                  </label>
                ))}
              </div>
            </div>
            <hr className="my-4" />
            <div className="mb-6">
              <h4 className="mb-3 font-semibold text-gray-700">할인율</h4>
              <div className="space-y-2 text-sm">
                {["50% 이상", "60% 이상", "70% 이상", "80% 이상"].map((t) => (
                  <label key={t} className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    {t}
                  </label>
                ))}
              </div>
            </div>
            <hr className="my-4" />
            <div>
              <h4 className="mb-3 font-semibold text-gray-700">정렬</h4>
              <select className="w-full rounded-lg border px-3 py-2 text-sm">
                <option>신규 등록순</option>
                <option>실시간 핫딜</option>
                <option>남은 시간 순</option>
                <option>할인율 높은 순</option>
                <option>가격 낮은 순</option>
                <option>가격 높은 순</option>
              </select>
            </div>
            <button type="button" className="mt-4 w-full rounded-lg bg-blue-500 py-2 text-white hover:bg-blue-600">
              필터 적용
            </button>
          </WireframeBox>
        </div>

        <div className="col-span-9">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-gray-600">
              <span className="font-bold text-blue-600">428</span>개의 숙소 특가
            </p>
            <div className="flex space-x-2">
              <button type="button" className="rounded bg-blue-500 px-3 py-1 text-white">
                그리드
              </button>
              <button type="button" className="rounded bg-gray-200 px-3 py-1">
                리스트
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {lodgingDeals.map((p, i) => {
              const Icon = lodgingPreviewIcons[i % lodgingPreviewIcons.length];
              return (
                <WireframeBox
                  key={p.title}
                  label="상품 카드"
                  className="product-card cursor-pointer rounded-xl bg-white p-4"
                >
                  <div className="mb-3 mt-6 flex aspect-square items-center justify-center rounded-lg bg-gray-200">
                    <Icon className="text-5xl text-gray-400" />
                  </div>
                  <div className="mb-2">
                    <span className="rounded bg-red-500 px-2 py-1 text-xs text-white">{p.discount}</span>
                    {p.badges?.map((b) => (
                      <span key={b} className="ml-1 rounded bg-orange-500 px-2 py-1 text-xs text-white">
                        {b}
                      </span>
                    ))}
                  </div>
                  <h3 className="mb-2 text-sm font-semibold">{p.title}</h3>
                  <div className="mb-2">
                    <span className="text-sm text-gray-400 line-through">{p.original}</span>
                    <span className="ml-2 text-xl font-bold text-red-600">{p.sale}</span>
                  </div>
                  <p className="mb-2 line-clamp-2 text-xs text-gray-500">{p.desc}</p>
                  <div className="mb-2 flex items-center justify-between text-xs text-gray-500">
                    <span>
                      <FaRegClock className="inline" /> {p.timer}
                    </span>
                    <span>
                      <FaStore className="inline" /> {p.store}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="w-full rounded-lg bg-blue-500 py-2 text-sm text-white hover:bg-blue-600"
                  >
                    <FaShoppingCart className="inline" /> 예약·결제
                  </button>
                </WireframeBox>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center space-x-2">
            <button type="button" className="rounded bg-gray-200 px-3 py-2 hover:bg-gray-300">
              ‹
            </button>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className={`rounded px-4 py-2 ${n === 1 ? "bg-blue-500 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
              >
                {n}
              </button>
            ))}
            <button type="button" className="rounded bg-gray-200 px-3 py-2 hover:bg-gray-300">
              ›
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
