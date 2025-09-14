import { Button } from "@/components/ui/button"
import { Phone, Mail } from "lucide-react"

export function DramaticCTA() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-primary mb-4">なぜ無料で学べるうえに、お金までもらえるの？？</h2>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            <div className="bg-gray-100 p-6 rounded-lg">
              <p className="text-sm mb-4">今、日本では国を挙げて世界情勢に注目しているのを ご存じでしょうか。</p>
              <p className="text-sm mb-4">
                半導体を製造する工場でロボットエンジニアが不足しており、 国からの要請が来ています。
              </p>
              <p className="text-sm mb-4">
                そこで当社では、先行投資をしても、 ロボットエンジニアを育てていきたいと考えているのです。
              </p>
              <p className="text-orange-600 font-bold">将来性のある業界で、あなたも活躍してください！</p>
            </div>
            <div className="flex justify-center">
              <img
                src="/anime-girl-in-school-uniform-with-confident-expres.jpg"
                alt="Confident anime character"
                className="w-48 h-60 object-contain"
              />
            </div>
          </div>

          <div className="manga-burst text-center py-12 rounded-lg relative">
            <div className="relative z-10">
              <div className="bg-white rounded-lg p-4 inline-block mb-4">
                <p className="text-lg mb-2">
                  いま、"無料"と申し上げましたが、
                  <br />
                  実はこの学校、
                  <br />
                  逆に<span className="text-orange-600 font-bold text-xl">お金</span>がもらえるんです。
                </p>
              </div>
              <div className="text-6xl font-black text-white mb-4 drop-shadow-lg">月給23万円!!</div>
            </div>
          </div>

          <div className="text-center mt-8">
            <h3 className="text-2xl font-bold text-primary mb-4">そんなうまい話があるわけな〜い！！</h3>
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
    </section>
  )
}
