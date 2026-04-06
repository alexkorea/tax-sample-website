"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  ArrowRight,
  Calendar,
  Clock,
  Search,
  ChevronRight,
  ChevronLeft,
  BookOpen,
} from "lucide-react"

const categories = [
  { id: "all", name: "전체", count: 24 },
  { id: "tax-guide", name: "세무 가이드", count: 8 },
  { id: "tax-saving", name: "절세 전략", count: 6 },
  { id: "corporate", name: "법인 세무", count: 5 },
  { id: "startup", name: "창업 세무", count: 3 },
  { id: "news", name: "세법 뉴스", count: 2 },
]

const featuredPost = {
  category: "세무 가이드",
  categoryId: "tax-guide",
  title: "2025년 달라지는 세법 개정안 핵심 정리",
  excerpt:
    "올해 적용되는 주요 세법 개정 내용과 사업자가 반드시 알아야 할 변경사항을 상세히 정리했습니다. 소득세율 조정, 공제 항목 변경, 신규 세액공제 신설 등 핵심 내용을 확인하세요.",
  date: "2025.03.15",
  readTime: "8분",
  author: "김한길 세무사",
}

const blogPosts = [
  {
    id: 1,
    category: "절세 전략",
    categoryId: "tax-saving",
    title: "소규모 사업자를 위한 절세 체크리스트",
    excerpt:
      "연말정산 시즌, 놓치기 쉬운 공제 항목과 절세 포인트를 확인하세요. 경비처리 방법부터 세액공제까지 꼼꼼히 정리했습니다.",
    date: "2025.03.08",
    readTime: "6분",
    author: "박서연 세무사",
  },
  {
    id: 2,
    category: "법인 세무",
    categoryId: "corporate",
    title: "법인 설립 시 알아야 할 세무 기초",
    excerpt:
      "법인 설립을 준비하는 예비 창업자를 위한 필수 세무 지식을 안내합니다. 법인세 구조, 결산 일정, 필수 신고 사항을 확인하세요.",
    date: "2025.02.28",
    readTime: "7분",
    author: "이정민 세무사",
  },
  {
    id: 3,
    category: "세법 뉴스",
    categoryId: "news",
    title: "국세청 발표: 2025년 세무조사 중점 분야",
    excerpt:
      "국세청이 발표한 올해 세무조사 중점 분야와 사전 대비 방안을 안내합니다. 고위험 업종과 주요 점검 항목을 미리 확인하세요.",
    date: "2025.02.20",
    readTime: "5분",
    author: "김한길 세무사",
  },
  {
    id: 4,
    category: "창업 세무",
    categoryId: "startup",
    title: "스타트업 대표가 알아야 할 세금 상식",
    excerpt:
      "창업 초기부터 알아두면 좋은 세금 상식과 절세 전략을 소개합니다. 벤처기업 인증, 투자유치 시 세무 이슈 등을 다룹니다.",
    date: "2025.02.15",
    readTime: "8분",
    author: "박서연 세무사",
  },
  {
    id: 5,
    category: "세무 가이드",
    categoryId: "tax-guide",
    title: "부가가치세 신고 완벽 가이드",
    excerpt:
      "부가가치세 신고 절차와 주의사항을 상세히 안내합니다. 매입세액 공제 요건, 신고 시 흔한 실수와 해결 방법을 정리했습니다.",
    date: "2025.02.10",
    readTime: "9분",
    author: "이정민 세무사",
  },
  {
    id: 6,
    category: "절세 전략",
    categoryId: "tax-saving",
    title: "개인사업자 필수 경비처리 항목",
    excerpt:
      "개인사업자가 반드시 챙겨야 할 경비처리 항목과 증빙 방법을 안내합니다. 합법적인 절세를 위한 기본 원칙을 확인하세요.",
    date: "2025.02.05",
    readTime: "6분",
    author: "박서연 세무사",
  },
  {
    id: 7,
    category: "법인 세무",
    categoryId: "corporate",
    title: "법인세 중간예납 준비 가이드",
    excerpt:
      "법인세 중간예납 시기와 절차, 계산 방법을 상세히 안내합니다. 예납 부담을 줄이는 전략도 함께 확인하세요.",
    date: "2025.01.28",
    readTime: "5분",
    author: "이정민 세무사",
  },
  {
    id: 8,
    category: "세무 가이드",
    categoryId: "tax-guide",
    title: "원천세 신고 시 주의사항",
    excerpt:
      "매월 진행하는 원천세 신고 시 자주 발생하는 오류와 주의사항을 정리했습니다. 정확한 신고를 위한 체크리스트를 제공합니다.",
    date: "2025.01.20",
    readTime: "5분",
    author: "김한길 세무사",
  },
  {
    id: 9,
    category: "창업 세무",
    categoryId: "startup",
    title: "프리랜서 세금 신고 A to Z",
    excerpt:
      "프리랜서로 활동하면서 알아야 할 세금 신고 방법과 절세 전략을 총정리했습니다. 3.3% 원천징수부터 종합소득세 신고까지 다룹니다.",
    date: "2025.01.15",
    readTime: "7분",
    author: "박서연 세무사",
  },
]

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === "all" || post.categoryId === activeCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-secondary-foreground sm:text-5xl">
                세무 인사이트
              </h1>
              <p className="mt-4 text-lg text-secondary-foreground/80">
                최신 세법 정보와 실무 노하우를 공유합니다
              </p>
            </div>

            {/* Search Bar */}
            <div className="mx-auto mt-8 max-w-xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="검색어를 입력하세요"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-input bg-card px-12 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Card className="overflow-hidden border-border bg-card">
              <CardContent className="grid gap-6 p-0 lg:grid-cols-2">
                <div className="flex items-center justify-center bg-primary/10 p-8 lg:p-12">
                  <div className="text-center">
                    <BookOpen className="mx-auto h-24 w-24 text-primary opacity-80" />
                    <p className="mt-4 text-sm font-medium text-primary">
                      Featured Article
                    </p>
                  </div>
                </div>
                <div className="flex flex-col justify-center p-6 lg:p-10">
                  <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {featuredPost.category}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold text-card-foreground lg:text-3xl">
                    {featuredPost.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {featuredPost.excerpt}
                  </p>
                  <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredPost.readTime} 읽기
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {featuredPost.author}
                  </p>
                  <Button className="mt-6 w-fit">
                    자세히 보기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Categories & Posts */}
        <section className="border-t border-border bg-muted/30 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Category Filters */}
            <div className="mb-10 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground border border-border"
                  }`}
                >
                  {category.name}
                  <span className="ml-1.5 text-xs opacity-70">
                    ({category.count})
                  </span>
                </button>
              ))}
            </div>

            {/* Blog Grid */}
            {filteredPosts.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.map((post) => (
                  <Card
                    key={post.id}
                    className="group border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg"
                  >
                    <CardContent className="flex h-full flex-col p-6">
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {post.readTime}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {post.author}
                      </p>
                      <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                        자세히 보기
                        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Search className="h-12 w-12 text-muted-foreground/50" />
                <p className="mt-4 text-lg font-medium text-muted-foreground">
                  검색 결과가 없습니다
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  다른 검색어나 카테고리를 선택해 보세요
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setActiveCategory("all")
                  }}
                >
                  전체 글 보기
                </Button>
              </div>
            )}

            {/* Pagination */}
            {filteredPosts.length > 0 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                <Button variant="outline" size="icon" disabled>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <Button variant="outline" size="icon">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="bg-primary py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl">
                세무 뉴스레터 구독
              </h2>
              <p className="mt-4 text-primary-foreground/80">
                최신 세법 정보와 절세 팁을 이메일로 받아보세요
              </p>
              <form className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-2">
                <input
                  type="email"
                  placeholder="이메일 주소를 입력하세요"
                  className="flex-1 rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-foreground/20"
                />
                <Button variant="secondary" size="lg">
                  구독하기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
              <p className="mt-4 text-xs text-primary-foreground/60">
                구독은 무료이며, 언제든 해지할 수 있습니다
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
