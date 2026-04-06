import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import {
  Target,
  Eye,
  Award,
  Users,
  Building,
  Briefcase,
  Factory,
  ShoppingBag,
  Laptop,
  Truck,
  HeartPulse,
  GraduationCap,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
} from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "사무소 소개 | 한길세무회계",
  description: "20년 이상의 경험과 전문성을 바탕으로 고객의 사업 성장을 지원하는 한길세무회계입니다.",
}

const strengths = [
  {
    icon: Target,
    title: "정확성",
    description: "꼼꼼한 세무 검토와 철저한 신고로 오류 없는 세무 서비스를 제공합니다.",
  },
  {
    icon: Eye,
    title: "투명성",
    description: "모든 업무 진행 과정을 고객에게 투명하게 공개하고 소통합니다.",
  },
  {
    icon: Users,
    title: "전문성",
    description: "각 분야별 전문 세무사가 고객의 업종에 맞는 서비스를 제공합니다.",
  },
  {
    icon: Award,
    title: "신뢰성",
    description: "20년간 쌓아온 고객과의 신뢰를 바탕으로 장기적인 파트너십을 추구합니다.",
  },
]

const team = [
  {
    name: "김한길",
    role: "대표 세무사",
    credentials: ["세무사", "경영학 박사", "국세청 출신"],
    description: "25년간 세무 분야에서 활동하며 500개 이상의 기업 세무를 담당했습니다. 국세청 15년 근무 경험을 바탕으로 세무조사 대응에 특화되어 있습니다.",
  },
  {
    name: "이정민",
    role: "파트너 세무사",
    credentials: ["세무사", "회계사", "법인세 전문"],
    description: "대기업 및 중견기업 법인세 자문 경험이 풍부합니다. 복잡한 법인세 이슈 해결과 세무 리스크 관리를 전문으로 합니다.",
  },
  {
    name: "박서연",
    role: "수석 세무사",
    credentials: ["세무사", "부가세 전문", "창업 세무"],
    description: "스타트업과 소규모 사업자의 세무를 전문으로 담당합니다. 창업 초기 단계부터 성장 단계까지 맞춤 세무 서비스를 제공합니다.",
  },
]

const industries = [
  { icon: Building, name: "부동산", count: "80+" },
  { icon: Briefcase, name: "전문서비스", count: "120+" },
  { icon: Factory, name: "제조업", count: "90+" },
  { icon: ShoppingBag, name: "유통/도소매", count: "150+" },
  { icon: Laptop, name: "IT/스타트업", count: "100+" },
  { icon: Truck, name: "물류/운송", count: "60+" },
  { icon: HeartPulse, name: "의료/헬스케어", count: "40+" },
  { icon: GraduationCap, name: "교육", count: "50+" },
]

const timeline = [
  { year: "2005", event: "한길세무사사무소 설립", description: "서울 강남구에서 개업" },
  { year: "2010", event: "법인세무팀 확장", description: "중견기업 세무 서비스 본격화" },
  { year: "2015", event: "한길세무회계로 확장", description: "파트너 세무사 합류, 종합 세무 서비스 체계 구축" },
  { year: "2018", event: "세무조사대응팀 신설", description: "전문 세무조사 대응 서비스 시작" },
  { year: "2020", event: "디지털 서비스 도입", description: "온라인 상담 및 실시간 세무 모니터링 시스템 구축" },
  { year: "2024", event: "누적 고객사 500개 돌파", description: "다양한 업종의 신뢰받는 세무 파트너로 성장" },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-secondary py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-secondary-foreground sm:text-5xl">
                사무소 소개
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-secondary-foreground/80">
                한길세무회계는 20년 이상의 경험과 전문성을 바탕으로
                <br className="hidden sm:block" />
                고객의 사업 성장을 지원하는 신뢰받는 세무 파트너입니다.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                  Our Mission
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  정확한 세무 서비스로
                  <br />
                  고객의 성공을 지원합니다
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  {"'"}한길{"'"} 이라는 이름처럼, 저희는 세무 분야의 한 길만을 걸어왔습니다. 
                  고객의 사업이 건강하게 성장할 수 있도록 정확하고 투명한 세무 서비스를 제공하며, 
                  단순한 업무 대행을 넘어 신뢰할 수 있는 사업 파트너가 되겠습니다.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  변화하는 세법과 경영 환경 속에서도 고객의 이익을 최우선으로 생각하며, 
                  전문성과 성실함으로 최선의 세무 솔루션을 제안해 드리겠습니다.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {strengths.map((item) => (
                  <Card key={item.title} className="border-border bg-card">
                    <CardContent className="p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-4 font-semibold text-card-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="border-y border-border bg-muted/50 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Our Team
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                전문 세무사 팀
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                경험 풍부한 전문가들이 고객의 세무를 책임집니다
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {team.map((member) => (
                <Card key={member.name} className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-2xl font-bold text-secondary-foreground">
                      {member.name.charAt(0)}
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-card-foreground">
                      {member.name}
                    </h3>
                    <p className="text-primary">{member.role}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {member.credentials.map((credential) => (
                        <span
                          key={credential}
                          className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {credential}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Industry Expertise
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                업종별 전문 세무 서비스
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                다양한 업종의 특성을 이해하고 맞춤 서비스를 제공합니다
              </p>
            </div>

            <div className="mt-16 grid gap-4 grid-cols-2 md:grid-cols-4">
              {industries.map((industry) => (
                <Card key={industry.name} className="border-border bg-card text-center">
                  <CardContent className="p-6">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <industry.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-3 font-semibold text-card-foreground">
                      {industry.name}
                    </h3>
                    <p className="mt-1 text-2xl font-bold text-primary">
                      {industry.count}
                    </p>
                    <p className="text-xs text-muted-foreground">고객사</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="bg-secondary py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Our Journey
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-secondary-foreground sm:text-4xl">
                한길의 발자취
              </h2>
              <p className="mt-4 text-lg text-secondary-foreground/80">
                20년간 한 길을 걸어온 성장의 역사
              </p>
            </div>

            <div className="mt-16">
              <div className="relative">
                <div className="absolute left-4 top-0 h-full w-0.5 bg-primary/20 md:left-1/2 md:-translate-x-1/2" />
                
                <div className="space-y-8">
                  {timeline.map((item, index) => (
                    <div
                      key={item.year}
                      className={`relative flex items-start gap-6 md:items-center ${
                        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                    >
                      <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"} hidden md:block`}>
                        <div className={`${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                          <span className="text-sm font-semibold text-primary">{item.year}</span>
                          <h3 className="mt-1 text-lg font-semibold text-secondary-foreground">
                            {item.event}
                          </h3>
                          <p className="mt-1 text-sm text-secondary-foreground/70">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      
                      <div className="absolute left-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground md:static md:left-auto md:z-10">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      
                      <div className="flex-1 pl-12 md:hidden">
                        <span className="text-sm font-semibold text-primary">{item.year}</span>
                        <h3 className="mt-1 text-lg font-semibold text-secondary-foreground">
                          {item.event}
                        </h3>
                        <p className="mt-1 text-sm text-secondary-foreground/70">
                          {item.description}
                        </p>
                      </div>

                      <div className="hidden flex-1 md:block" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section id="contact" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                  Contact Us
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  상담 신청
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  세무 관련 문의사항이 있으시면 언제든 연락 주세요.
                  <br />
                  전문 세무사가 친절하게 상담해 드립니다.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">전화 상담</p>
                      <a
                        href="tel:02-1234-5678"
                        className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
                      >
                        02-1234-5678
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">이메일 문의</p>
                      <a
                        href="mailto:contact@hangil.kr"
                        className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
                      >
                        contact@hangil.kr
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">오시는 길</p>
                      <p className="text-lg font-semibold text-foreground">
                        서울특별시 강남구 테헤란로 123
                      </p>
                      <p className="text-sm text-muted-foreground">
                        한길빌딩 5층 (강남역 5번 출구 도보 3분)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="text-sm text-muted-foreground">운영 시간</p>
                  <p className="mt-1 font-medium text-foreground">
                    평일 09:00 - 18:00 (점심시간 12:00 - 13:00)
                  </p>
                </div>
              </div>

              <Card className="border-border bg-card">
                <CardContent className="p-6 lg:p-8">
                  <h3 className="text-xl font-semibold text-card-foreground">
                    온라인 상담 신청
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    아래 양식을 작성해 주시면 빠른 시일 내에 연락드리겠습니다.
                  </p>

                  <form className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-medium text-card-foreground"
                        >
                          성함 <span className="text-destructive">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                          placeholder="홍길동"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-sm font-medium text-card-foreground"
                        >
                          연락처 <span className="text-destructive">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                          placeholder="010-1234-5678"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-card-foreground"
                      >
                        이메일
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        placeholder="example@email.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="business"
                        className="mb-2 block text-sm font-medium text-card-foreground"
                      >
                        사업 형태
                      </label>
                      <select
                        id="business"
                        name="business"
                        className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="">선택해 주세요</option>
                        <option value="개인사업자">개인사업자</option>
                        <option value="법인사업자">법인사업자</option>
                        <option value="프리랜서">프리랜서</option>
                        <option value="예비창업자">예비창업자</option>
                        <option value="기타">기타</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="mb-2 block text-sm font-medium text-card-foreground"
                      >
                        관심 서비스
                      </label>
                      <select
                        id="service"
                        name="service"
                        className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="">선택해 주세요</option>
                        <option value="기장대리">기장대리</option>
                        <option value="세무신고">세무신고</option>
                        <option value="법인세무">법인세무</option>
                        <option value="세무조사대응">세무조사 대응</option>
                        <option value="세무자문">세무자문</option>
                        <option value="종합상담">종합 상담</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-card-foreground"
                      >
                        문의 내용
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="w-full resize-none rounded-lg border border-input bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        placeholder="문의하실 내용을 자유롭게 작성해 주세요."
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      상담 신청하기
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      신청 후 영업일 기준 24시간 내에 연락드립니다
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
