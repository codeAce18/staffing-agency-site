import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Phone, Mail } from "lucide-react"

export function SalarySection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">エンジニアになると良いこと、3つ！</h2>
          <div className="bg-primary text-white rounded-lg p-4 inline-block mb-8">
            <span className="text-xl font-bold">1</span>
            <span className="ml-4 text-lg">ロボットエンジニアの収入って？</span>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-secondary text-center mb-8">
            未経験入社でも、3年後には年収500万円も可能！
          </h3>

          <Card className="bg-green-700 text-white p-8 relative overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h4 className="text-xl font-bold mb-6 text-yellow-300">未経験から始められる正社員年収比較</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>ロボットエンジニア:</span>
                    <span className="font-bold">480万円</span>
                  </div>
                  <div className="flex justify-between">
                    <span>タクシードライバー:</span>
                    <span>350万円</span>
                  </div>
                  <div className="flex justify-between">
                    <span>飲食店スタッフ:</span>
                    <span>375万円</span>
                  </div>
                  <div className="flex justify-between">
                    <span>倉庫作業員:</span>
                    <span>332万円</span>
                  </div>
                  <div className="flex justify-between">
                    <span>自動車ディーラー営業:</span>
                    <span>365万円</span>
                  </div>
                  <div className="flex justify-between">
                    <span>警備スタッフ:</span>
                    <span>327万円</span>
                  </div>
                  <div className="flex justify-between">
                    <span>アパレル店スタッフ:</span>
                    <span>355万円</span>
                  </div>
                  <div className="flex justify-between">
                    <span>事務スタッフ:</span>
                    <span>302万円</span>
                  </div>
                </div>
                <p className="text-xs mt-4 opacity-80">※大手求人サイトの調査より引用</p>
              </div>
              <div className="flex justify-center">
                <img
                  src="/anime-girl-in-work-uniform-pointing-up-cheerfully.jpg"
                  alt="Cheerful anime character"
                  className="w-32 h-48 object-contain"
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-secondary mb-8">
            国家資格を取得し経験を積めば、年収1,000万円も実現可能！
          </h3>

          <Card className="bg-amber-100 p-8 relative">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="bg-primary text-white p-4 rounded-lg">
                <h4 className="font-bold mb-4">資格の取得実績</h4>
                <ul className="space-y-2 text-sm">
                  <li>• 機械保全技能士1級（国家資格）</li>
                  <li>• 半導体製品製造技能士1級（国家資格）</li>
                  <li>• 第一種電気主任技術者（国家資格）</li>
                  <li>• エネルギー管理士（国家資格）</li>
                  <li>• 産業用ロボット特別教育（ロボットの学校で取得可能）</li>
                </ul>
              </div>
              <div className="flex justify-center">
                <img
                  src="/professional-woman-in-business-attire-holding-cert.jpg"
                  alt="Professional with certificate"
                  className="w-48 h-48 object-cover rounded-lg"
                />
              </div>
            </div>
          </Card>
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
