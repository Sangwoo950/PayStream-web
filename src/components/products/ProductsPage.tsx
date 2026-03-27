"use client";

import {
  FaBlender,
  FaCoffee,
  FaHeadphones,
  FaLaptop,
  FaMobileAlt,
  FaRegClock,
  FaShoePrints,
  FaShoppingCart,
  FaStore,
  FaThLarge,
  FaTshirt,
  FaTv,
  FaUtensils,
} from "react-icons/fa";
import { WireframeBox } from "@/components/ui/WireframeBox";

const icons = [FaLaptop, FaHeadphones, FaBlender, FaShoePrints, FaCoffee, FaMobileAlt];

const products = [
  {
    title: "노트북 게이밍 고성능 SSD 512GB",
    original: "₩2,000,000",
    sale: "₩600,000",
    discount: "70% 할인",
    desc: "고성능 게이밍 노트북, RTX 4060 탑재",
    timer: "05:30:00",
    store: "Tech Store",
  },
  {
    title: "무선 블루투스 헤드폰 노이즈캔슬링",
    original: "₩300,000",
    sale: "₩105,000",
    discount: "65% 할인",
    desc: "프리미엄 노이즈 캔슬링 기능",
    timer: "10:15:30",
    store: "Audio Plus",
  },
  {
    title: "스마트 믹서기 블렌더 10단계",
    original: "₩200,000",
    sale: "₩40,000",
    discount: "80% 할인",
    badges: ["신규"],
    desc: "강력한 모터, 10단계 속도 조절",
    timer: "18:45:00",
    store: "Home Mart",
  },
  {
    title: "운동화 런닝화 쿠션 경량 스니커즈",
    original: "₩150,000",
    sale: "₩67,500",
    discount: "55% 할인",
    desc: "최고의 쿠션감, 통기성 우수",
    timer: "20:00:00",
    store: "Sport Zone",
  },
  {
    title: "프리미엄 원두커피 세트 500g x 3",
    original: "₩60,000",
    sale: "₩15,000",
    discount: "75% 할인",
    desc: "갓 볶은 원두, 다양한 원산지",
    timer: "03:20:15",
    store: "Coffee Lab",
  },
  {
    title: "무선충전기 고속 충전 패드 15W",
    original: "₩50,000",
    sale: "₩20,000",
    discount: "60% 할인",
    badges: ["타임딜"],
    desc: "15W 고속충전, 모든 기기 호환",
    timer: "01:30:00",
    store: "Mobile Shop",
  },
];

export function ProductsPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold text-gray-800">전체 상품</h1>
        <p className="text-gray-600">모든 핫딜 상품을 한눈에 확인하세요</p>
      </div>

      <div className="mb-6 flex space-x-2 rounded-xl bg-white p-2 shadow-sm">
        <button
          type="button"
          className="flex-1 rounded-lg bg-blue-500 py-3 font-semibold text-white"
        >
          <FaThLarge className="inline" /> 전체
        </button>
        <button type="button" className="flex-1 rounded-lg py-3 font-semibold text-gray-700 hover:bg-gray-100">
          <FaTv className="inline" /> 가전
        </button>
        <button type="button" className="flex-1 rounded-lg py-3 font-semibold text-gray-700 hover:bg-gray-100">
          <FaUtensils className="inline" /> 식품
        </button>
        <button type="button" className="flex-1 rounded-lg py-3 font-semibold text-gray-700 hover:bg-gray-100">
          <FaTshirt className="inline" /> 패션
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
                {["1만원 미만", "1만원 ~ 5만원", "5만원 ~ 10만원", "10만원 이상"].map((t) => (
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
              <span className="font-bold text-blue-600">1,234</span>개의 핫딜 상품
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
            {products.map((p, i) => {
              const Icon = icons[i % icons.length];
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
                    <FaShoppingCart className="inline" /> 구매하기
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
