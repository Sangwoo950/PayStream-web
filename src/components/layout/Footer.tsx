import Link from "next/link";
import { FaFacebook, FaFire, FaInstagram, FaTwitter } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="mt-16 bg-gray-800 py-8 text-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 grid grid-cols-4 gap-8">
          <div>
            <h4 className="mb-4 text-lg font-bold">
              <FaFire className="inline" /> Paystream
            </h4>
            <p className="text-sm text-gray-400">숙소 최저가·특가 비교</p>
          </div>
          <div>
            <h5 className="mb-3 font-semibold">고객센터</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="#" className="hover:text-white">
                  공지사항
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  1:1 문의
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="mb-3 font-semibold">정보</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="#" className="hover:text-white">
                  회사소개
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  이용약관
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  개인정보처리방침
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="mb-3 font-semibold">연결하기</h5>
            <div className="flex space-x-4 text-2xl">
              <Link href="#" className="text-gray-400 hover:text-white">
                <FaFacebook />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <FaInstagram />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <FaTwitter />
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Paystream. All rights reserved. | Wireframe Design</p>
        </div>
      </div>
    </footer>
  );
}
