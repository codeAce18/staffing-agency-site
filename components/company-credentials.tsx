import { Card } from "@/components/ui/card"

export function CompanyCredentials() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">そんなうまい話があるわけな〜い！！</h2>
        </div>

        <Card className="bg-white p-8 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src="/professional-japanese-woman-in-work-uniform-smilin.jpg"
                alt="Professional staff member"
                className="w-48 h-64 object-cover rounded-lg mx-auto"
              />
            </div>
            <div>
              <p className="text-lg mb-6">
                と思われるかもしれませんが、この学校を運営する
                <span className="bg-yellow-200 px-2 py-1 rounded font-bold">日研トータルソーシング</span>は
              </p>

              <div className="bg-orange-100 border-2 border-orange-300 rounded-2xl p-6">
                <ul className="space-y-3 text-lg">
                  <li>
                    • <strong>技術者を育てて、約40年</strong>
                  </li>
                  <li>
                    • <strong>トヨタをはじめとする大手メーカー5,500社と取引</strong>
                  </li>
                  <li>
                    • <strong>全国210拠点、従業員数約23,000名</strong>
                  </li>
                </ul>
              </div>

              <p className="mt-6 text-sm text-gray-600">
                を誇る、業界トップクラスの大手企業なので安心をしつつ、 ロボットの学校と、「テクノセンター」は
                <span className="text-orange-600 font-bold">厚生労働省で定める3基準</span>
                に適合している認定職業訓練校です。
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
