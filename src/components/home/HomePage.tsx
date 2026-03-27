import { FaBolt, FaFire, FaHome, FaHotel, FaImage, FaUmbrellaBeach } from "react-icons/fa";
import { WireframeBox } from "@/components/ui/WireframeBox";
import { ProductCard } from "./ProductCard";
import { TimeSaleTimer } from "./TimeSaleTimer";

/** API 연동 전: 숙소(1박 기준) 와이어프레임용 목 데이터 */
const previewLodgingDeals = [
  {
    discount: "45% 할인",
    badges: [{ text: "타임딜", color: "bg-blue-500" }],
    title: "[강릉] 오션뷰 호텔 디럭스 더블 / 조식 포함 (2인)",
    original: "₩220,000",
    sale: "₩121,000",
    timer: "12:45:30",
    seller: "야놀자",
  },
  {
    discount: "35% 할인",
    badges: [],
    title: "[제주] 성산 일출뷰 펜션 스탠다드룸 1박",
    original: "₩180,000",
    sale: "₩117,000",
    timer: "08:20:15",
    seller: "여기어때",
  },
  {
    discount: "52% 할인",
    badges: [{ text: "신규", color: "bg-orange-500" }],
    title: "[부산] 해운대 근처 비즈니스 호템 트윈",
    original: "₩160,000",
    sale: "₩76,800",
    timer: "23:59:59",
    seller: "아고다",
  },
  {
    discount: "28% 할인",
    badges: [],
    title: "[가평] 수상레저 인근 글램핑 1박 패키지",
    original: "₩290,000",
    sale: "₩208,800",
    timer: "15:30:00",
    seller: "캠핑장 직거래",
  },
];

export function HomePage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold text-gray-800">
          <FaFire className="inline text-red-500" /> 실시간 핫딜
        </h1>
        <p className="text-gray-600">제휴 숙소·플랫폼 특가를 한곳에서 비교해 보세요.</p>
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
            <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold">
              <FaBolt className="text-yellow-200" aria-hidden /> 타임 세일
            </h2>
            <p className="text-white/80">마감 임박 1박 특가만 모았어요.</p>
          </div>
          <div className="text-center">
            <div className="mb-2 text-sm">남은 시간</div>
            <TimeSaleTimer />
          </div>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-3 gap-4">
        {[
          { icon: FaHotel, label: "호텔", color: "text-blue-500" },
          { icon: FaHome, label: "펜션·민박", color: "text-green-500" },
          { icon: FaUmbrellaBeach, label: "리조트·글램핑", color: "text-purple-500" },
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
        {previewLodgingDeals.map((p) => (
          <ProductCard key={p.title} {...p} />
        ))}
      </div>
    </>
  );
}
