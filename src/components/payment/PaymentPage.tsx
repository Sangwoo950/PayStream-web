import {
  FaBarcode,
  FaCheckCircle,
  FaCreditCard,
  FaMobileAlt,
  FaReceipt,
  FaTruck,
  FaUniversity,
  FaWallet,
} from "react-icons/fa";
import { WireframeBox } from "@/components/ui/WireframeBox";

export function PaymentPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold text-gray-800">결제하기</h1>
        <p className="text-gray-600">안전하고 빠른 결제 시스템</p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8">
          <WireframeBox label="배송 정보" className="mb-6 rounded-xl bg-white p-6">
            <h3 className="mb-4 mt-2 text-xl font-bold">
              <FaTruck className="inline" /> 배송 정보
            </h3>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold">받는 사람</label>
                <input type="text" placeholder="홍길동" className="w-full rounded-lg border px-4 py-2" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">연락처</label>
                <input type="text" placeholder="010-1234-5678" className="w-full rounded-lg border px-4 py-2" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">배송 주소</label>
                <div className="mb-2 flex space-x-2">
                  <input type="text" placeholder="우편번호" className="flex-1 rounded-lg border px-4 py-2" />
                  <button type="button" className="rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300">
                    주소 검색
                  </button>
                </div>
                <input type="text" placeholder="기본 주소" className="mb-2 w-full rounded-lg border px-4 py-2" />
                <input type="text" placeholder="상세 주소" className="w-full rounded-lg border px-4 py-2" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">배송 메모</label>
                <textarea placeholder="배송 시 요청사항을 입력해주세요" className="h-20 w-full rounded-lg border px-4 py-2" />
              </div>
            </div>
          </WireframeBox>

          <WireframeBox label="결제 방법" className="rounded-xl bg-white p-6">
            <h3 className="mb-4 mt-2 text-xl font-bold">
              <FaWallet className="inline" /> 결제 수단
            </h3>
            <div className="space-y-3">
              <label className="flex cursor-pointer items-center rounded-lg border-2 border-blue-500 bg-blue-50 p-4">
                <input type="radio" name="payment" defaultChecked className="mr-3" />
                <FaCreditCard className="mr-3 text-xl text-blue-600" />
                <span className="font-semibold">신용카드</span>
              </label>
              <label className="flex cursor-pointer items-center rounded-lg border p-4 hover:border-gray-400">
                <input type="radio" name="payment" className="mr-3" />
                <FaUniversity className="mr-3 text-xl text-gray-600" />
                <span className="font-semibold">계좌이체</span>
              </label>
              <label className="flex cursor-pointer items-center rounded-lg border p-4 hover:border-gray-400">
                <input type="radio" name="payment" className="mr-3" />
                <FaMobileAlt className="mr-3 text-xl text-gray-600" />
                <span className="font-semibold">간편결제 (카카오페이, 네이버페이)</span>
              </label>
              <label className="flex cursor-pointer items-center rounded-lg border p-4 hover:border-gray-400">
                <input type="radio" name="payment" className="mr-3" />
                <FaBarcode className="mr-3 text-xl text-gray-600" />
                <span className="font-semibold">무통장입금</span>
              </label>
            </div>
          </WireframeBox>
        </div>

        <div className="col-span-4">
          <WireframeBox label="주문 요약" className="sticky top-24 rounded-xl bg-white p-6">
            <h3 className="mb-4 mt-2 text-xl font-bold">
              <FaReceipt className="inline" /> 주문 요약
            </h3>
            <div className="mb-4 border-b pb-4">
              <div className="mb-3 flex items-center space-x-3">
                <div className="flex h-16 w-16 items-center justify-center rounded bg-gray-200">
                  <span className="text-gray-400">💻</span>
                </div>
                <div className="flex-1">
                  <p className="line-clamp-2 text-sm font-semibold">노트북 게이밍 고성능</p>
                  <p className="text-xs text-gray-500">수량: 1개</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex h-16 w-16 items-center justify-center rounded bg-gray-200">
                  <span className="text-gray-400">🎧</span>
                </div>
                <div className="flex-1">
                  <p className="line-clamp-2 text-sm font-semibold">무선 블루투스 헤드폰</p>
                  <p className="text-xs text-gray-500">수량: 1개</p>
                </div>
              </div>
            </div>
            <div className="mb-4 space-y-3 border-b pb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">상품 금액</span>
                <span className="font-semibold">₩705,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">할인 금액</span>
                <span className="font-semibold text-red-600">-₩500,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">배송비</span>
                <span className="font-semibold">₩3,000</span>
              </div>
            </div>
            <div className="mb-6 flex items-center justify-between">
              <span className="text-lg font-bold">최종 결제 금액</span>
              <span className="text-2xl font-bold text-blue-600">₩208,000</span>
            </div>
            <div className="mb-4 space-y-2">
              <label className="flex items-start text-sm">
                <input type="checkbox" className="mr-2 mt-1" />
                전체 약관에 동의합니다
              </label>
              <label className="ml-5 flex items-start text-xs text-gray-600">
                <input type="checkbox" className="mr-2 mt-0.5" />
                구매조건 확인 및 결제진행 동의 (필수)
              </label>
              <label className="ml-5 flex items-start text-xs text-gray-600">
                <input type="checkbox" className="mr-2 mt-0.5" />
                개인정보 제공 동의 (필수)
              </label>
            </div>
            <button
              type="button"
              className="w-full rounded-lg bg-blue-600 py-4 text-lg font-bold text-white hover:bg-blue-700"
            >
              <FaCheckCircle className="inline" /> ₩208,000 결제하기
            </button>
            <p className="mt-4 text-center text-xs text-gray-500">안전한 결제 시스템</p>
          </WireframeBox>
        </div>
      </div>
    </>
  );
}
