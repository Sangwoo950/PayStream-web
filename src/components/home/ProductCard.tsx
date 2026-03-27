import { FaImage, FaStore } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa";
import { WireframeBox } from "@/components/ui/WireframeBox";

type Props = {
  discount: string;
  badges?: { text: string; color: string }[];
  title: string;
  original: string;
  sale: string;
  timer: string;
  /** 예약·가격 출처(OTA·직예약 등). API 필드명 확정 시 이름만 맞추면 됨 */
  seller: string;
};

export function ProductCard({ discount, badges = [], title, original, sale, timer, seller }: Props) {
  return (
    <WireframeBox label="상품 카드" className="product-card cursor-pointer rounded-xl bg-white p-4">
      <div className="mb-3 mt-6 flex aspect-square items-center justify-center rounded-lg bg-gray-200">
        <FaImage className="text-4xl text-gray-400" />
      </div>
      <div className="mb-2">
        <span className="rounded bg-red-500 px-2 py-1 text-xs text-white">{discount}</span>
        {badges.map((b) => (
          <span key={b.text} className={`ml-1 rounded px-2 py-1 text-xs text-white ${b.color}`}>
            {b.text}
          </span>
        ))}
      </div>
      <h3 className="mb-2 line-clamp-2 text-sm font-semibold">{title}</h3>
      <div className="mb-2">
        <span className="text-sm text-gray-400 line-through">{original}</span>
        <span className="ml-2 text-xl font-bold text-red-600">{sale}</span>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>
          <FaRegClock className="inline" /> {timer}
        </span>
        <span>
          <FaStore className="inline" /> {seller}
        </span>
      </div>
    </WireframeBox>
  );
}
