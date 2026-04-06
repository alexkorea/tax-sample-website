import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import {
  FileText,
  Calculator,
  Building2,
  FileCheck,
  Receipt,
  Shield,
  ArrowRight,
  CheckCircle2,
  Users,
  Award,
  Clock,
  TrendingUp,
  ChevronRight,
} from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "기장대리",
    description: "정확한 장부 작성과 체계적인 회계 관리로 사업의 재무 건전성을 유지합니다.",
  },
  {
    icon: Calculator,
    title: "세무신고",
    description: "종합소득세, 원천세, 부가가치세 등 각종 세무신고를 정확하게 대행합니다.",
  },
  {
    icon: Building2,
    title: "법인세무",
    description: "법인 설립부터 세무 관리까지 기업 성장을 위한 종합 세무 서비스를 제공합니다.",
  },
  {
    icon: Receipt,
    title: "부가가치세",
    description: "부가가치세 신고 및 환급, 세액 최적화를 통해 사업 운영 효율을 높입니다.",
  },
  {
    icon: FileCheck,
    title: "세무조사 대응",
    description: "세무조사 사전 준비부터 조사 대응, 사후 관리까지 전문적으로 지원합니다.",
  },
  {
    icon: Shield,
    title: "세무자문",
    description: "경영 의사결정에 필요한 절세 전략과 세무 리스크 관리 방안을 제시합니다.",
  },
]

const stats = [
  { value: "20+", label: "년 업력", icon: Clock },
  { value: "500+", label: "누적 고객사", icon: Users },
  { value: "98%", label: "고객 만족도", icon: TrendingUp },
  { value: "50+", label: "산업 분야 경험", icon: Award },
]

const processSteps = [
  {
    step: "01",
    title: "상담 신청",
    description: "전화 또는 온라인으로 편리하게 상담을 신청하세요.",
  },
  {
    step: "02",
    title: "현황 분석",
    description: "사업 현황과 세무 상태를 면밀히 분석합니다.",
  },
  {
    step: "03",
    title: "맞춤 제안",
    description: "분석 결과를 바탕으로 최적의 세무 전략을 제안합니다.",
  },
  {
    step: "04",
    title: "서비스 실행",
    description: "전문 세무사가 직접 담당하여 서비스를 진행합니다.",
  },
]

const whyChooseUs = [
  {
    title: "전문 세무사 직접 담당",
    description: "경험 풍부한 세무사가 직접 고객사를 담당하여 일관된 서비스를 제공합니다.",
  },
  {
    title: "신속하고 정확한 대응",
    description: "세무 이슈 발생 시 빠른 커뮤니케이션과 정확한 해결책을 제시합니다.",
  },
  {
    title: "합리적인 수수료 체계",
    description: "사업 규모와 서비스 범위에 맞는 투명하고 합리적인 수수료를 적용합니다.",
  },
  {
    title: "지속적인 세무 모니터링",
    description: "정기적인 세무 점검을 통해 잠재적 리스크를 사전에 예방합니다.",
  },
]

const insights = [
  {
    category: "세무 가이드",
    title: "2025년 달라지는 세법 개정안 핵심 정리",
    excerpt: "올해 적용되는 주요 세법 개정 내용과 사업자가 알아야 할 변경사항을 정리했습니다.",
    date: "2025.03.15",
  },
  {
    category: "절세 전략",
    title: "소규모 사업자를 위한 절세 체크리스트",
    excerpt: "연말정산 시즌, 놓치기 쉬운 공제 항목과 절세 포인트를 확인하세요.",
    date: "2025.03.08",
  },
  {
    category: "법인 세무",
    title: "법인 설립 시 알아야 할 세무 기초",
    excerpt: "법인 설립을 준비하는 예비 창업자를 위한 필수 세무 지식을 안내합니다.",
    date: "2025.02.28",
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-secondary py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                신뢰와 정확성의 세무 파트너
              </p>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-secondary-foreground sm:text-5xl lg:text-6xl">
                사업의 성공을 위한
                <span className="block text-primary">정확한 세무 솔루션</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-secondary-foreground/80">
                20년 이상의 경험을 바탕으로 기장대리, 세무신고, 세무조사 대응까지
                <br className="hidden sm:block" />
                고객의 사업 성장을 위한 맞춤형 세무 서비스를 제공합니다.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/about#contact">
                    무료 상담 신청
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/5">
                  <Link href="/about">사무소 소개</Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5" />
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Services
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                전문 세무 서비스
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                사업 규모와 업종에 맞는 맞춤형 세무 서비스를 제공합니다
              </p>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card
                  key={service.title}
                  className="group border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg"
                >
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <service.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-card-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-border bg-muted/50 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <p className="text-4xl font-bold text-foreground">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Process
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                업무 진행 프로세스
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                체계적인 프로세스로 정확하고 신속한 서비스를 제공합니다
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((item, index) => (
                <div key={item.step} className="relative">
                  {index < processSteps.length - 1 && (
                    <div className="absolute left-1/2 top-8 hidden h-px w-full bg-border lg:block" />
                  )}
                  <div className="relative flex flex-col items-center text-center">
                    <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                      {item.step}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="bg-secondary py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                  Why Choose Us
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-secondary-foreground sm:text-4xl">
                  한길세무회계를
                  <br />
                  선택해야 하는 이유
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-secondary-foreground/80">
                  20년 이상 축적된 전문성과 고객 중심의 서비스로 
                  사업의 든든한 세무 파트너가 되겠습니다.
                </p>
                <Button className="mt-8" asChild>
                  <Link href="/about">
                    사무소 자세히 보기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {whyChooseUs.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-card p-6 shadow-sm"
                  >
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <h3 className="mt-4 font-semibold text-card-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Insights Preview Section */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                  Insights
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  세무 인사이트
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  최신 세법 정보와 절세 전략을 확인하세요
                </p>
              </div>
              <Button variant="ghost" asChild className="hidden sm:flex">
                <Link href="/blog">
                  전체 보기
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {insights.map((post) => (
                <Link key={post.title} href="/blog" className="group">
                  <Card className="h-full border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg">
                    <CardContent className="flex h-full flex-col p-6">
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                          {post.category}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {post.date}
                        </span>
                      </div>
                      <h3 className="mt-4 font-semibold text-card-foreground group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                      <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                        자세히 보기
                        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="mt-8 text-center sm:hidden">
              <Button variant="outline" asChild>
                <Link href="/blog">전체 보기</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-primary py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
                지금 바로 상담을 신청하세요
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80">
                전문 세무사가 사업에 최적화된 세무 솔루션을 제안해 드립니다
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  variant="secondary"
                  asChild
                >
                  <Link href="/about#contact">
                    무료 상담 신청
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <a
                  href="tel:02-1234-5678"
                  className="flex items-center gap-2 text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                >
                  <span className="text-lg font-semibold">02-1234-5678</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
