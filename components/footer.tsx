import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
                한
              </div>
              <span className="text-lg font-bold">한길세무회계</span>
            </Link>
            <p className="mt-4 text-sm text-secondary-foreground/80 leading-relaxed">
              정확한 세무 서비스로 고객의 성공적인 사업을 지원합니다. 
              20년 이상의 경험으로 신뢰할 수 있는 파트너가 되겠습니다.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/60">
              서비스
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/#services" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  기장대리
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  세무신고
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  법인세무
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  세무조사 대응
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/60">
              바로가기
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/about" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  사무소 소개
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  세무 인사이트
                </Link>
              </li>
              <li>
                <Link href="/about#contact" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  상담 신청
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/60">
              연락처
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span className="text-sm text-secondary-foreground/80">
                  서울특별시 강남구 테헤란로 123<br />
                  한길빌딩 5층
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                <a href="tel:02-1234-5678" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  02-1234-5678
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                <a href="mailto:contact@hangil.kr" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  contact@hangil.kr
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-secondary-foreground/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-secondary-foreground/60">
              &copy; {new Date().getFullYear()} 한길세무회계. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm text-secondary-foreground/60 hover:text-primary transition-colors">
                개인정보처리방침
              </Link>
              <Link href="#" className="text-sm text-secondary-foreground/60 hover:text-primary transition-colors">
                이용약관
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
