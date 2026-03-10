"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";
import { toast } from "sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function ComponentsPage() {
  const [inputValue, setInputValue] = useState("");
  const [switchEnabled, setSwitchEnabled] = useState(false);
  const [checkedItems, setCheckedItems] = useState([false, false, false]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <Container>
          <div className="space-y-12">
            {/* 타이틀 */}
            <section>
              <h1 className="text-4xl font-bold mb-2">컴포넌트 쇼케이스</h1>
              <p className="text-muted-foreground">
                모든 shadcn/ui 컴포넌트와 기본 UI 요소들을 한눈에 확인하세요.
              </p>
            </section>

            {/* Buttons */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">버튼</h2>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Button>기본 버튼</Button>
                    <Button variant="secondary">보조 버튼</Button>
                    <Button variant="outline">테두리 버튼</Button>
                    <Button variant="ghost">유령 버튼</Button>
                    <Button variant="destructive">삭제 버튼</Button>
                    <Button variant="link">링크 버튼</Button>
                  </div>
                  <div className="pt-4 border-t space-y-3">
                    <p className="text-sm font-medium">크기</p>
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm">작음</Button>
                      <Button size="default">기본</Button>
                      <Button size="lg">큼</Button>
                      <Button size="icon">+</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Badges */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">배지</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-wrap gap-2">
                    <Badge>기본</Badge>
                    <Badge variant="secondary">보조</Badge>
                    <Badge variant="outline">테두리</Badge>
                    <Badge variant="destructive">삭제</Badge>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Forms */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">폼 요소</h2>
              <Card>
                <CardContent className="pt-6 space-y-6">
                  {/* Input */}
                  <div className="space-y-2">
                    <Label htmlFor="input">입력창</Label>
                    <Input
                      id="input"
                      placeholder="텍스트 입력..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                    />
                  </div>

                  {/* Textarea */}
                  <div className="space-y-2">
                    <Label htmlFor="textarea">텍스트 영역</Label>
                    <Textarea
                      id="textarea"
                      placeholder="여러 줄의 텍스트를 입력하세요..."
                      rows={4}
                    />
                  </div>

                  {/* Checkbox */}
                  <div className="space-y-3">
                    <Label>체크박스</Label>
                    <div className="space-y-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <Checkbox
                            id={`checkbox-${i}`}
                            checked={checkedItems[i - 1]}
                            onCheckedChange={(checked) => {
                              const newItems = [...checkedItems];
                              newItems[i - 1] = checked as boolean;
                              setCheckedItems(newItems);
                            }}
                          />
                          <Label htmlFor={`checkbox-${i}`} className="cursor-pointer">
                            옵션 {i}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Switch */}
                  <div className="flex items-center justify-between">
                    <Label htmlFor="switch">토글 스위치</Label>
                    <Switch
                      id="switch"
                      checked={switchEnabled}
                      onCheckedChange={setSwitchEnabled}
                    />
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Alerts */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">알림</h2>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <Alert>
                    <Info aria-hidden="true" className="h-4 w-4" />
                    <AlertTitle>정보</AlertTitle>
                    <AlertDescription>
                      이것은 정보 알림 메시지입니다.
                    </AlertDescription>
                  </Alert>

                  <Alert variant="default">
                    <CheckCircle aria-hidden="true" className="h-4 w-4" />
                    <AlertTitle>성공</AlertTitle>
                    <AlertDescription>
                      작업이 성공적으로 완료되었습니다.
                    </AlertDescription>
                  </Alert>

                  <Alert variant="destructive">
                    <AlertTriangle aria-hidden="true" className="h-4 w-4" />
                    <AlertTitle>경고</AlertTitle>
                    <AlertDescription>
                      주의가 필요한 경고 메시지입니다.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </section>

            {/* Tabs */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">탭</h2>
              <Card>
                <CardContent className="pt-6">
                  <Tabs defaultValue="tab1" className="w-full">
                    <TabsList>
                      <TabsTrigger value="tab1">탭 1</TabsTrigger>
                      <TabsTrigger value="tab2">탭 2</TabsTrigger>
                      <TabsTrigger value="tab3">탭 3</TabsTrigger>
                    </TabsList>
                    <TabsContent value="tab1" className="mt-4">
                      <p className="text-muted-foreground">
                        첫 번째 탭의 콘텐츠입니다.
                      </p>
                    </TabsContent>
                    <TabsContent value="tab2" className="mt-4">
                      <p className="text-muted-foreground">
                        두 번째 탭의 콘텐츠입니다.
                      </p>
                    </TabsContent>
                    <TabsContent value="tab3" className="mt-4">
                      <p className="text-muted-foreground">
                        세 번째 탭의 콘텐츠입니다.
                      </p>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </section>

            {/* Tooltips */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">툴팁</h2>
              <Card>
                <CardContent className="pt-6">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline">
                        여기에 마우스를 올려보세요
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>이것은 툴팁입니다!</p>
                    </TooltipContent>
                  </Tooltip>
                </CardContent>
              </Card>
            </section>

            {/* Toast */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">토스트 알림</h2>
              <Card>
                <CardContent className="pt-6 flex flex-wrap gap-2">
                  <Button
                    onClick={() =>
                      toast.success("성공! 작업이 완료되었습니다.")
                    }
                  >
                    성공 토스트
                  </Button>
                  <Button
                    onClick={() =>
                      toast.error("에러! 문제가 발생했습니다.")
                    }
                  >
                    에러 토스트
                  </Button>
                  <Button
                    onClick={() =>
                      toast.info("정보: 이것은 정보성 메시지입니다.")
                    }
                  >
                    정보 토스트
                  </Button>
                  <Button
                    onClick={() =>
                      toast.promise(
                        new Promise((resolve) => {
                          setTimeout(() => resolve("완료"), 2000);
                        }),
                        {
                          loading: "로딩중...",
                          success: "완료되었습니다!",
                          error: "에러가 발생했습니다.",
                        }
                      )
                    }
                  >
                    프로미스 토스트
                  </Button>
                </CardContent>
              </Card>
            </section>

            {/* Cards */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">카드</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <Card key={`card-${i}`}>
                    <CardHeader>
                      <CardTitle>카드 {i}</CardTitle>
                      <CardDescription>카드 설명 텍스트</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        이것은 카드 컴포넌트의 콘텐츠입니다.
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
