import { FaFire, FaImage, FaTv, FaTshirt, FaUtensils } from "react-icons/fa";
import { WireframeBox } from "@/components/ui/WireframeBox";
import { ProductCard } from "./ProductCard";
import { TimeSaleTimer } from "./TimeSaleTimer";

const previewProducts = [
  {
    discount: "75% 할인",
    badges: [{ text: "타임딜", color: "bg-blue-500" }],
    title: "상품 제목 (2줄까지 표시)",
    original: "₩120,000",
    sale: "₩30,000",
    timer: "12:45:30",
    seller: "판매자",
  },
  {
    discount: "60% 할인",
    badges: [],
    title: "상품 제목 예시",
    original: "₩80,000",
    sale: "₩32,000",
    timer: "08:20:15",
    seller: "판매자",
  },
  {
    discount: "85% 할인",
    badges: [{ text: "신규", color: "bg-orange-500" }],
    title: "상품 제목 텍스트",
    original: "₩150,000",
    sale: "₩22,500",
    timer: "23:59:59",
    seller: "판매자",
  },
  {
    discount: "50% 할인",
    badges: [],
    title: "상품명 샘플",
    original: "₩100,000",
    sale: "₩50,000",
    timer: "15:30:00",
    seller: "판매자",
  },
];

export function HomePage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold text-gray-800">
          <FaFire className="inline text-red-500" /> 실시간 핫딜
        </h1>
        <p className="text-gray-600">지금 놓치면 후회할 최고의 할인 상품들!</p>
      </div>

      <WireframeBox
        label="메인 배너"
        className="mb-8 flex h-64 items-center justify-center rounded-xl p-8"
      >
        <div className="text-center">
          <FaImage className="mb-4 text-6xl text-gray-300" />
          <p className="text-lg text-gray-500">1920 x 480px 배너 이미지</p>
          <p className="mt-2 text-sm text-gray-400">슬라이드 배너 (자동 전환)</p>
        </div>
      </WireframeBox>

      <div className="mb-8 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="mb-2 text-2xl font-bold">⚡ 타임 세일</h2>
            <p className="text-white/80">특별한 시간, 특별한 가격!</p>
          </div>
          <div className="text-center">
            <div className="mb-2 text-sm">남은 시간</div>
            <TimeSaleTimer />
          </div>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-3 gap-4">
        {[
          { icon: FaTv, label: "가전", color: "text-blue-500" },
          { icon: FaUtensils, label: "식품", color: "text-green-500" },
          { icon: FaTshirt, label: "패션", color: "text-purple-500" },
        ].map(({ icon: Icon, label, color }) => (
          <WireframeBox
            key={label}
            label="카테고리"
            className="cursor-pointer rounded-lg p-6 text-center hover:shadow-lg"
          >
            <Icon className={`mb-3 mt-4 text-4xl ${color}`} />
            <p className="font-semibold text-gray-700">{label}</p>
          </WireframeBox>
        ))}
      </div>

      <h2 className="mb-4 text-2xl font-bold text-gray-800">
        <FaFire /> 지금 가장 핫한 딜
      </h2>
      <div className="grid grid-cols-4 gap-6">
        {previewProducts.map((p) => (
          <ProductCard key={p.title} {...p} />
        ))}
      </div>
    </>
  );
}
