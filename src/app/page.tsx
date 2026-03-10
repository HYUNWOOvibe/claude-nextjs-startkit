import Link from "next/link";
import { ArrowRight, Zap, Code, Palette, Smartphone, Wind, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/layout/container";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  const features = [
    {
      icon: Zap,
      title: "고속 성능",
      description: "Next.js 16의 최신 최적화로 번개 같은 로딩 속도",
    },
    {
      icon: Code,
      title: "TypeScript 기본",
      description: "타입 안정성을 갖춘 견고한 개발 환경",
    },
    {
      icon: Palette,
      title: "Tailwind CSS",
      description: "유연한 디자인을 위한 유틸리티 우선 CSS",
    },
    {
      icon: Smartphone,
      title: "반응형 디자인",
      description: "모든 기기에서 완벽한 사용자 경험",
    },
    {
      icon: Wind,
      title: "다크 모드 지원",
      description: "next-themes를 통한 완전한 테마 전환",
    },
    {
      icon: Box,
      title: "shadcn/ui 통합",
      description: "즉시 사용 가능한 아름다운 UI 컴포넌트",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 sm:py-32 border-b border-border">
          <Container>
            <div className="text-center space-y-6">
              <div className="inline-flex items-center rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                새로운 프로젝트를 시작하세요 ✨
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                모던 <span className="text-primary">Next.js</span> 스타터킷
              </h1>
              <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
                어떤 웹 프로젝트에서도 즉시 시작할 수 있는 완성도 높은 스타터킷입니다.
                TypeScript, Tailwind CSS, shadcn/ui가 모두 포함되어 있습니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg">
                  <Link href="/components">
                    컴포넌트 보기 <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    GitHub에서 보기
                  </a>
                </Button>
              </div>
            </div>
          </Container>
        </section>

        {/* Features Section */}
        <section className="py-20 sm:py-32" id="features">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold">주요 기능</h2>
              <p className="mt-4 text-muted-foreground">
                프로덕션 준비가 된 모던한 스택
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="border-border">
                    <CardHeader>
                      <div className="mb-2">
                        <Icon aria-hidden="true" className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </Container>
        </section>

        {/* CTA Banner Section */}
        <section className="py-20 sm:py-32 border-t border-border bg-muted/40">
          <Container>
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold">시작할 준비가 되셨나요?</h2>
              <p className="text-muted-foreground text-lg">
                지금 바로 이 스타터킷을 사용하여 프로젝트를 시작하세요.
                모든 도구와 패턴이 미리 구성되어 있습니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                <Button asChild size="lg">
                  <Link href="/components">전체 컴포넌트 탐색</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer">
                    Next.js 문서
                  </a>
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
