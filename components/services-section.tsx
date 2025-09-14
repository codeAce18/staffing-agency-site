import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Laptop, Factory, Truck, TrendingUp } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Laptop,
      title: "IT・エンジニア",
      description: "未経験からプログラマー、システムエンジニアへ。高収入を目指せる成長分野。",
      color: "bg-secondary/10 text-secondary",
    },
    {
      icon: Factory,
      title: "製造・技術職",
      description: "ものづくりの現場で技術を身につけ、手に職をつけて安定収入を実現。",
      color: "bg-accent/10 text-accent",
    },
    {
      icon: Truck,
      title: "物流・ドライバー",
      description: "需要拡大中の物流業界。大型免許取得支援あり、高収入も可能。",
      color: "bg-chart-1/10 text-primary",
    },
    {
      icon: TrendingUp,
      title: "正社員登用制度",
      description: "派遣から正社員へのステップアップ。昇進・昇格で年収アップを実現。",
      color: "bg-primary/10 text-primary",
    },
  ]

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">{"成長業界で確実にキャリアアップ"}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            {"未経験でも大丈夫！充実した研修制度で、あなたを即戦力に育てます。"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center mb-4`}>
                  <service.icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{service.description}</CardDescription>
                <Button variant="ghost" size="sm" className="mt-4 p-0 h-auto text-secondary hover:text-secondary/80">
                  {"詳しく見る →"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
