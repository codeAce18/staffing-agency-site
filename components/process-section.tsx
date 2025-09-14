import { ArrowRight } from "lucide-react"

export function ProcessSection() {
  const steps = [
    {
      number: "1",
      title: "未経験からロボットに携われる仕事があるなんて、普通は知りません。",
      color: "bg-secondary",
    },
    {
      number: "2",
      title: "知らないから、目指す人がいません。",
      color: "bg-accent",
    },
    {
      number: "3",
      title: "目指す人がいないから企業からの人材ニーズが高まります。",
      color: "bg-chart-1 text-primary",
    },
  ]

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance mb-6">{"なぜ今、技術系のお仕事なのか？"}</h2>
          <p className="text-xl text-muted-foreground">
            {"結論から申し上げます。ある仕事とはズバリ、"}
            <span className="text-secondary font-bold text-2xl">{"ロボットを扱う仕事"}</span>
            {"です。"}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="relative">
                  <div
                    className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center text-white text-2xl font-bold mb-6`}
                  >
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="absolute -right-12 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground hidden md:block" />
                  )}
                </div>
                <div className="bg-muted rounded-2xl p-6 text-center h-full">
                  <p className="text-sm leading-relaxed">{step.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-accent/20 to-secondary/20 rounded-3xl p-8 max-w-2xl mx-auto">
            <img
              src="/industrial-robot-in-modern-factory-setting.jpg"
              alt="Industrial robot"
              className="w-full max-w-md mx-auto rounded-2xl shadow-lg mb-6"
            />
            <p className="text-lg font-medium">{"これからは、ロボットを扱う側の仕事が重要なのです！"}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
