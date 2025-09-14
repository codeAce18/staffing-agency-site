import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "田中 美咲さん",
      age: "28歳",
      job: "製造業 → IT関連",
      image: "/smiling-japanese-woman-professional-headshot.jpg",
      content: "未経験からでもしっかりとサポートしてもらえて、今では正社員として働いています！",
      rating: 5,
    },
    {
      name: "佐藤 健太さん",
      age: "35歳",
      job: "フリーター → 技術職",
      image: "/smiling-japanese-man-professional-headshot.jpg",
      content: "フリーターから技術職へ転身。研修制度が充実していて安心でした。",
      rating: 5,
    },
    {
      name: "山田 花子さん",
      age: "24歳",
      job: "学生 → 正社員",
      image: "/smiling-young-japanese-woman-professional-headshot.jpg",
      content: "学生時代から派遣で働いて、卒業と同時に正社員になれました！",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 px-6 bg-primary text-primary-foreground">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance mb-6">{"そんなうまい話があるわけない！！"}</h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto text-pretty">
            {"と思われるかもしれませんが、この学校を運営する"}
            <span className="text-chart-1 font-bold">{"日研トータルソーシング"}</span>
            {"は"}
          </p>

          <div className="mt-8 bg-primary-foreground/10 rounded-3xl p-8 max-w-2xl mx-auto">
            <div className="space-y-4 text-lg">
              <div>{"• 技術者を育てて、約40年"}</div>
              <div>{"• トヨタをはじめとする大手メーカー5,500社と取引"}</div>
              <div>{"• 全国210拠点、従業員数約23,000名"}</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-primary-foreground text-card-foreground">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.age}</p>
                    <p className="text-sm text-secondary font-medium">{testimonial.job}</p>
                  </div>
                </div>

                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-chart-1 text-chart-1" />
                  ))}
                </div>

                <p className="text-sm leading-relaxed">{testimonial.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
