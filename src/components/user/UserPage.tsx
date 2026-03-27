"use client";

import type { ComponentType } from "react";
import {
  FaComment,
  FaGoogle,
  FaList,
  FaShoppingBag,
  FaSignInAlt,
  FaUserCircle,
  FaUserEdit,
  FaUserPlus,
} from "react-icons/fa";
import { WireframeBox } from "@/components/ui/WireframeBox";
import type { UserSection } from "@/stores/ui-store";
import { useUiStore } from "@/stores/ui-store";

function SectionBtn({
  id,
  label,
  icon: Icon,
}: {
  id: UserSection;
  label: string;
  icon: ComponentType<{ className?: string }>;
}) {
  const { userSection, setUserSection } = useUiStore();
  const active = userSection === id;
  return (
    <button
      type="button"
      onClick={() => setUserSection(id)}
      className={`w-full rounded-lg px-4 py-3 text-left font-semibold ${
        active ? "bg-blue-500 text-white" : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <Icon className="inline" /> {label}
    </button>
  );
}

export function UserPage() {
  const { userSection } = useUiStore();

  return (
    <>
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold text-gray-800">사용자</h1>
        <p className="text-gray-600">계정 관리 및 개인정보</p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-3">
          <WireframeBox label="메뉴" className="sticky top-24 rounded-xl bg-white p-4">
            <div className="mt-4 space-y-2">
              <SectionBtn id="login" label="로그인" icon={FaSignInAlt} />
              <SectionBtn id="signup" label="회원가입" icon={FaUserPlus} />
              <SectionBtn id="mypage" label="마이페이지" icon={FaUserCircle} />
            </div>
          </WireframeBox>
        </div>

        <div className="col-span-9">
          {userSection === "login" && (
            <WireframeBox label="로그인 폼" className="mx-auto max-w-md rounded-xl bg-white p-8">
              <h2 className="mb-6 mt-2 text-center text-2xl font-bold">
                <FaSignInAlt className="inline" /> 로그인
              </h2>
              <div className="mb-6 space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold">이메일</label>
                  <input type="email" placeholder="example@email.com" className="w-full rounded-lg border px-4 py-3" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">비밀번호</label>
                  <input type="password" placeholder="••••••••" className="w-full rounded-lg border px-4 py-3" />
                </div>
              </div>
              <button type="button" className="mb-4 w-full rounded-lg bg-blue-600 py-3 font-bold text-white hover:bg-blue-700">
                로그인
              </button>
              <div className="mb-6 flex justify-between text-sm text-gray-600">
                <a href="#" className="hover:text-blue-600">
                  아이디 찾기
                </a>
                <a href="#" className="hover:text-blue-600">
                  비밀번호 찾기
                </a>
                <a href="#" className="hover:text-blue-600">
                  회원가입
                </a>
              </div>
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white px-4 text-gray-500">또는</span>
                </div>
              </div>
              <div className="space-y-3">
                <button
                  type="button"
                  className="flex w-full items-center justify-center space-x-2 rounded-lg border-2 border-yellow-400 bg-yellow-400 py-3 font-semibold text-gray-800 hover:bg-yellow-500"
                >
                  <FaComment /> <span>카카오로 시작하기</span>
                </button>
                <button
                  type="button"
                  className="flex w-full items-center justify-center space-x-2 rounded-lg border-2 border-green-500 bg-green-500 py-3 font-semibold text-white hover:bg-green-600"
                >
                  <span className="font-black">N</span> <span>네이버로 시작하기</span>
                </button>
                <button
                  type="button"
                  className="flex w-full items-center justify-center space-x-2 rounded-lg border-2 border-gray-300 py-3 font-semibold hover:bg-gray-50"
                >
                  <FaGoogle /> <span>Google로 시작하기</span>
                </button>
              </div>
            </WireframeBox>
          )}

          {userSection === "signup" && (
            <WireframeBox label="회원가입 폼" className="mx-auto max-w-2xl rounded-xl bg-white p-8">
              <h2 className="mb-6 mt-2 text-center text-2xl font-bold">
                <FaUserPlus className="inline" /> 회원가입
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold">이메일 *</label>
                  <div className="flex space-x-2">
                    <input type="email" placeholder="example@email.com" className="flex-1 rounded-lg border px-4 py-2" />
                    <button type="button" className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
                      중복확인
                    </button>
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">비밀번호 *</label>
                  <input type="password" placeholder="8자 이상" className="w-full rounded-lg border px-4 py-2" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">비밀번호 확인 *</label>
                  <input type="password" placeholder="비밀번호 재입력" className="w-full rounded-lg border px-4 py-2" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">이름 *</label>
                  <input type="text" placeholder="홍길동" className="w-full rounded-lg border px-4 py-2" />
                </div>
                <button type="button" className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-bold text-white hover:bg-blue-700">
                  회원가입
                </button>
              </div>
            </WireframeBox>
          )}

          {userSection === "mypage" && (
            <div className="space-y-6">
              <WireframeBox label="프로필" className="rounded-xl bg-white p-6">
                <div className="mt-4 flex items-center space-x-6">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-200">
                    <FaUserCircle className="text-4xl text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-2xl font-bold">홍길동</h3>
                    <p className="text-gray-600">hong@email.com</p>
                    <div className="mt-3 flex space-x-4">
                      <span className="rounded bg-blue-100 px-3 py-1 text-sm text-blue-600">일반회원</span>
                      <span className="text-sm text-gray-600">가입일: 2024.01.15</span>
                    </div>
                  </div>
                  <button type="button" className="rounded-lg bg-gray-200 px-6 py-2 hover:bg-gray-300">
                    프로필 수정
                  </button>
                </div>
              </WireframeBox>

              <WireframeBox label="주문 현황" className="rounded-xl bg-white p-6">
                <h3 className="mb-4 mt-2 text-xl font-bold">
                  <FaShoppingBag className="inline" /> 주문 현황
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: "결제완료", n: 3, color: "text-blue-600" },
                    { label: "배송중", n: 2, color: "text-green-600" },
                    { label: "배송완료", n: 15, color: "text-gray-600" },
                    { label: "취소/반품", n: 1, color: "text-red-600" },
                  ].map((x) => (
                    <div key={x.label} className="rounded-lg bg-gray-50 p-4 text-center">
                      <p className="mb-2 text-sm text-gray-600">{x.label}</p>
                      <p className={`text-2xl font-bold ${x.color}`}>{x.n}</p>
                    </div>
                  ))}
                </div>
              </WireframeBox>

              <WireframeBox label="최근 주문" className="rounded-xl bg-white p-6">
                <div className="mb-4 mt-2 flex items-center justify-between">
                  <h3 className="text-xl font-bold">
                    <FaList className="inline" /> 최근 주문 내역
                  </h3>
                  <button type="button" className="text-sm text-blue-600 hover:underline">
                    전체보기 →
                  </button>
                </div>
                <p className="text-sm text-gray-500">주문 내역은 API 연동 후 표시됩니다.</p>
              </WireframeBox>

              <WireframeBox label="회원정보 수정" className="rounded-xl bg-white p-6">
                <h3 className="mb-4 mt-2 text-xl font-bold">
                  <FaUserEdit className="inline" /> 회원정보 수정
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-semibold">이름</label>
                    <input type="text" defaultValue="홍길동" className="w-full rounded-lg border px-4 py-2" />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold">이메일</label>
                    <input type="email" defaultValue="hong@email.com" disabled className="w-full rounded-lg border bg-gray-50 px-4 py-2" />
                  </div>
                  <div className="flex space-x-3 pt-4">
                    <button type="button" className="flex-1 rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
                      수정 완료
                    </button>
                    <button type="button" className="rounded-lg bg-gray-200 px-6 py-3 hover:bg-gray-300">
                      취소
                    </button>
                  </div>
                </div>
              </WireframeBox>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
