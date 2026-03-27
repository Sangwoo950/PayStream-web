"use client";

import type { ComponentType } from "react";
import {
  FaBell,
  FaBox,
  FaChartLine,
  FaCheck,
  FaCheckDouble,
  FaExclamation,
  FaInfo,
  FaListAlt,
  FaPlus,
  FaShoppingCart,
  FaSync,
  FaSyncAlt,
  FaTachometerAlt,
} from "react-icons/fa";
import { WireframeBox } from "@/components/ui/WireframeBox";
import type { AdminSection } from "@/stores/ui-store";
import { useUiStore } from "@/stores/ui-store";

function AdminNavBtn({
  id,
  label,
  icon: Icon,
}: {
  id: AdminSection;
  label: string;
  icon: ComponentType<{ className?: string }>;
}) {
  const { adminSection, setAdminSection } = useUiStore();
  const active = adminSection === id;
  return (
    <button
      type="button"
      onClick={() => setAdminSection(id)}
      className={`w-full rounded-lg px-4 py-3 text-left font-semibold ${
        active ? "bg-blue-500 text-white" : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <Icon className="inline" /> {label}
    </button>
  );
}

export function AdminPage() {
  const { adminSection } = useUiStore();

  return (
    <>
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold text-gray-800">관리자</h1>
        <p className="text-gray-600">시스템 관리 및 모니터링</p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-3">
          <WireframeBox label="관리자 메뉴" className="sticky top-24 rounded-xl bg-white p-4">
            <div className="mt-4 space-y-2">
              <AdminNavBtn id="dashboard" label="대시보드" icon={FaTachometerAlt} />
              <AdminNavBtn id="products" label="상품 관리" icon={FaBox} />
              <AdminNavBtn id="refresh" label="갱신 플랫폼" icon={FaSync} />
              <AdminNavBtn id="logs" label="갱신 로그" icon={FaListAlt} />
              <AdminNavBtn id="notifications" label="이벤트 알림" icon={FaBell} />
            </div>
          </WireframeBox>
        </div>

        <div className="col-span-9">
          {adminSection === "dashboard" && (
            <>
              <div className="mb-6 grid grid-cols-4 gap-4">
                {[
                  { label: "총 상품", value: "1,234", color: "text-blue-600" },
                  { label: "진행중 핫딜", value: "89", color: "text-red-600" },
                  { label: "오늘 주문", value: "456", color: "text-green-600" },
                  { label: "활성 사용자", value: "8,921", color: "text-purple-600" },
                ].map((s) => (
                  <WireframeBox key={s.label} label="통계" className="rounded-xl bg-white p-6">
                    <div className="mt-4">
                      <p className="mb-2 text-sm text-gray-600">{s.label}</p>
                      <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
                    </div>
                  </WireframeBox>
                ))}
              </div>
              <WireframeBox label="실시간 활동" className="mb-6 rounded-xl bg-white p-6">
                <h3 className="mb-4 mt-2 text-xl font-bold">
                  <FaChartLine className="inline" /> 실시간 활동
                </h3>
                <div className="flex h-64 items-center justify-center rounded-lg bg-gray-100 text-gray-400">
                  Chart.js / ECharts 영역
                </div>
              </WireframeBox>
              <WireframeBox label="최근 주문" className="rounded-xl bg-white p-6">
                <h3 className="mb-4 mt-2 text-xl font-bold">
                  <FaShoppingCart className="inline" /> 최근 주문
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left">주문번호</th>
                        <th className="px-4 py-3 text-left">고객명</th>
                        <th className="px-4 py-3 text-left">상태</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="px-4 py-3">#ORD-12345</td>
                        <td className="px-4 py-3">홍길동</td>
                        <td className="px-4 py-3">
                          <span className="rounded bg-green-100 px-2 py-1 text-xs text-green-600">결제완료</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </WireframeBox>
            </>
          )}

          {adminSection === "products" && (
            <WireframeBox label="상품 관리" className="rounded-xl bg-white p-6">
              <div className="mb-6 mt-2 flex items-center justify-between">
                <h3 className="text-xl font-bold">
                  <FaBox className="inline" /> 상품 관리
                </h3>
                <button type="button" className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                  <FaPlus className="inline" /> 새 상품 등록
                </button>
              </div>
              <p className="text-gray-600">상품 테이블은 API 연동 후 표시됩니다.</p>
            </WireframeBox>
          )}

          {adminSection === "refresh" && (
            <WireframeBox label="갱신 플랫폼" className="rounded-xl bg-white p-6">
              <h3 className="mb-4 mt-2 text-xl font-bold">
                <FaSync className="inline" /> 갱신 플랫폼
              </h3>
              <p className="mb-6 text-gray-600">외부 소스로부터 핫딜 정보를 자동으로 갱신합니다.</p>
              <button
                type="button"
                className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
              >
                <FaSyncAlt className="inline" /> 지금 갱신하기
              </button>
            </WireframeBox>
          )}

          {adminSection === "logs" && (
            <WireframeBox label="갱신 로그" className="rounded-xl bg-white p-6">
              <h3 className="mb-4 mt-2 text-xl font-bold">
                <FaListAlt className="inline" /> 갱신 로그
              </h3>
              <p className="text-gray-600">갱신 이력은 API 연동 후 표시됩니다.</p>
            </WireframeBox>
          )}

          {adminSection === "notifications" && (
            <WireframeBox label="이벤트 알림" className="rounded-xl bg-white p-6">
              <div className="mb-6 mt-2 flex items-center justify-between">
                <h3 className="text-xl font-bold">
                  <FaBell className="inline" /> 이벤트 알림
                </h3>
                <button type="button" className="rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300">
                  <FaCheckDouble className="inline" /> 모두 읽음 처리
                </button>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 rounded-lg border-l-4 border-red-500 bg-red-50 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-red-500 text-white">
                    <FaExclamation />
                  </div>
                  <div>
                    <p className="font-semibold text-red-800">긴급: API 연결 실패</p>
                    <p className="text-sm text-red-700">외부 API 확인이 필요합니다.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 rounded-lg border-l-4 border-green-500 bg-green-50 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                    <FaCheck />
                  </div>
                  <div>
                    <p className="font-semibold text-green-800">성공: 갱신 완료</p>
                    <p className="text-sm text-green-700">새 상품이 반영되었습니다.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 rounded-lg border-l-4 border-blue-500 bg-blue-50 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-500 text-white">
                    <FaInfo />
                  </div>
                  <div>
                    <p className="font-semibold text-blue-800">정보: 새로운 주문</p>
                    <p className="text-sm text-blue-700">주문 알림은 백엔드 연동 후 표시됩니다.</p>
                  </div>
                </div>
              </div>
            </WireframeBox>
          )}
        </div>
      </div>
    </>
  );
}
