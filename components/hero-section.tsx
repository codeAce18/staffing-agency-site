import { Button } from "@/components/ui/button"
import { Phone, Mail, ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary/5 via-accent/10 to-secondary/5 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-black text-primary leading-tight">
                手に職つけて
                <span className="text-secondary">正社員</span>！
                <br />
                ミライの「主役」へ！
              </h1>

              <p className="text-xl text-gray-700 leading-relaxed">
                経験・学歴不問！未経験から始められる
                <br />
                <span className="font-bold text-secondary">高収入・安定職</span>への道
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-4">
              <Button
                size="lg"
                className="w-full lg:w-auto bg-secondary hover:bg-secondary/90 text-white font-bold py-6 px-12 text-xl rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <Mail className="w-6 h-6 mr-3" />
                今すぐ無料相談・応募
                <ArrowRight className="w-6 h-6 ml-3" />
              </Button>

              <div className="flex items-center space-x-4 text-lg">
                <Phone className="w-5 h-5 text-primary" />
                <span className="font-bold text-primary">0120-84-5709</span>
                <span className="text-gray-600">（通話無料・スマホOK）</span>
              </div>
            </div>

            {/* Key benefits */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="bg-white p-4 rounded-xl shadow-md border-l-4 border-secondary">
                <div className="font-bold text-primary">未経験OK</div>
                <div className="text-sm text-gray-600">研修制度充実</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-md border-l-4 border-accent">
                <div className="font-bold text-primary">高収入</div>
                <div className="text-sm text-gray-600">月収25万円〜</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-md border-l-4 border-secondary">
                <div className="font-bold text-primary">正社員</div>
                <div className="text-sm text-gray-600">安定雇用</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-md border-l-4 border-accent">
                <div className="font-bold text-primary">全国対応</div>
                <div className="text-sm text-gray-600">210拠点</div>
              </div>
            </div>
          </div>

          {/* Right content - Hero image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/diverse-group-of-happy-professionals-in-modern-off.jpg"
                alt="Happy professionals in modern office environment"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>

            {/* Floating stats */}
            <div className="absolute -top-6 -right-6 bg-secondary text-white p-6 rounded-2xl shadow-xl z-20">
              <div className="text-2xl font-bold">23,000名</div>
              <div className="text-sm">従業員数</div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-accent text-white p-6 rounded-2xl shadow-xl z-20">
              <div className="text-2xl font-bold">5,500社</div>
              <div className="text-sm">取引企業</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
