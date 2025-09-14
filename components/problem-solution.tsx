import { Card } from "@/components/ui/card"

export function ProblemSolution() {
  return (
    <section className="py-16 bg-green-700 text-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <img
              src="/industrial-robot-with-orange-and-black-colors.jpg"
              alt="Industrial robot"
              className="w-48 h-48 object-contain bg-gray-200 rounded-lg"
            />
          </div>
          <p className="text-lg mb-4">結論から申し上げます。</p>
          <p className="text-lg mb-4">ある仕事とはズバリ、、</p>
          <h2 className="text-4xl font-bold text-yellow-300 mb-4">ロボットを扱う仕事です。</h2>

          <div className="absolute top-10 right-10 w-8 h-8 bg-yellow-300 rounded-full"></div>
          <div className="absolute bottom-10 left-10 w-6 h-6 bg-orange-400 rounded-full"></div>
          <div className="absolute top-1/2 right-20 w-4 h-4 bg-red-400 rounded-full"></div>
        </div>
      </div>

      <div className="bg-white text-black py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary mb-4">文系・理系関係なし！</h2>
            <h3 className="text-2xl font-bold text-secondary mb-8">未経験から"誰でも"できる！</h3>

            <p className="text-lg mb-8">
              いまサービス業・物流・製造業を中心に、ある変化が起きていることをご存じでしょうか？
              <br />
              AIやロボットによる自動化が進み、人間の仕事が失われつつあるのです。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div className="flex justify-center">
              <img
                src="/anime-girl-in-school-uniform-explaining-with-speec.jpg"
                alt="Anime character explaining"
                className="w-48 h-60 object-contain"
              />
            </div>
            <div className="flex justify-center">
              <img
                src="/person-working-with-industrial-robot-in-factory-se.jpg"
                alt="Person working with robot"
                className="w-80 h-60 object-cover rounded-lg"
              />
            </div>
          </div>

          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-secondary mb-8">
              世の中には知らないと損をすることがたくさんあります。
            </h3>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="bg-gray-100 p-6">
                <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mb-4">
                  1
                </div>
                <p className="text-sm">未経験からロボットに携われる仕事があるなんて、普通は知りません。</p>
              </Card>
              <Card className="bg-gray-100 p-6">
                <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mb-4">
                  2
                </div>
                <p className="text-sm">知らないから、目指す人がいません。</p>
              </Card>
              <Card className="bg-gray-100 p-6">
                <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mb-4">
                  3
                </div>
                <p className="text-sm">目指す人がいないから企業からの人材ニーズが高まります。</p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
