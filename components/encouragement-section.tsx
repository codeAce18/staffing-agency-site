import { Button } from "@/components/ui/button"
import { Phone, Mail } from "lucide-react"

export function EncouragementSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <img
                src="/two-people-in-blue-work-uniforms-working-with-indu.jpg"
                alt="Training with robots"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            <div>
              <img
                src="/professional-japanese-woman-in-work-uniform-pointi.jpg"
                alt="Professional instructor"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>

          <div className="text-center mb-8">
            <p className="text-lg text-secondary font-bold mb-4">
              専門学校や通信講座、
              <br />
              職業訓練校に通う予定の方に
              <br />
              アドバイスです。
            </p>

            <div className="speech-bubble max-w-md mx-auto mb-8">
              <p className="text-lg font-bold">
                せっかく時間もお金も使うなら、
                <br />
                どうか将来なくならない
                <br />
                仕事や資格を選んでください！
              </p>
            </div>

            <p className="text-lg mb-8">でもなんか難しそう？自分には無理なんじゃ・・・。</p>
          </div>

          <div className="bg-secondary text-white py-12 px-8 rounded-lg text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">そんなことはありません！</h3>
            <p className="text-xl mb-4">
              理由があって未経験でも
              <br />
              大丈夫なんです！
            </p>

            <div className="grid md:grid-cols-2 gap-8 items-center mt-8">
              <div>
                <img
                  src="/happy-young-man-and-woman-in-blue-work-uniforms-sm.jpg"
                  alt="Happy workers"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="text-left">
                <p className="text-lg">まずは、当社が運営する「ロボットの学校」で、イチから基礎を学んでください！</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white px-8 py-4">
              <Mail className="mr-2 h-5 w-5" />
              らくらく30秒！今すぐWeb応募
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary px-8 py-4 bg-transparent">
              <Phone className="mr-2 h-5 w-5" />
              スマホからも無料！0120-84-5709
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
