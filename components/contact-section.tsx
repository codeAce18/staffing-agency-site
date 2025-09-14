import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  return (
    <section className="py-20 px-6 bg-accent/10">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance mb-6">
            {"このページにたどり着いたあなたには、ズバリ"}
          </h2>
          <div className="relative inline-block">
            <div className="bg-chart-1 text-primary px-8 py-4 rounded-2xl text-2xl font-bold transform -rotate-2">
              {"「運」があります。"}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-center">{"お気軽にお問い合わせください"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <Input placeholder="お名前" />
                <Input placeholder="フリガナ" />
              </div>
              <Input placeholder="メールアドレス" type="email" />
              <Input placeholder="電話番号" type="tel" />
              <Textarea placeholder="ご質問・ご相談内容" rows={4} />

              <Button className="w-full bg-secondary hover:bg-secondary/90 text-lg py-6">
                <Mail className="w-5 h-5 mr-2" />
                {"らくらく30秒！今すぐWeb応募"}
              </Button>

              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">{"お急ぎの方はお電話で"}</p>
                <div className="flex items-center justify-center space-x-2 text-2xl font-bold text-secondary">
                  <Phone className="w-6 h-6" />
                  <span>0120-84-5709</span>
                </div>
                <p className="text-sm text-muted-foreground">{"スマホからも無料！"}</p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-secondary mt-1" />
                  <div>
                    <h4 className="font-bold mb-2">{"本社所在地"}</h4>
                    <p className="text-sm text-muted-foreground">
                      {"〒144-0051"}
                      <br />
                      {"東京都大田区西蒲田7-23-3"}
                      <br />
                      {"日研トータルソーシング株式会社"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-secondary mt-1" />
                  <div>
                    <h4 className="font-bold mb-2">{"受付時間"}</h4>
                    <p className="text-sm text-muted-foreground">
                      {"平日 9:00〜18:00"}
                      <br />
                      {"土日祝日も対応可能"}
                      <br />
                      {"（事前予約制）"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-gradient-to-r from-secondary/20 to-accent/20 rounded-2xl p-6">
              <h4 className="font-bold text-lg mb-4">{"まずはお気軽にご相談を！"}</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {
                  "専門学校や通信講座、職業訓練校に通う予定の方にアドバイスです。せっかく時間もお金も使うなら、どうか将来なくならない仕事や資格を選んでください！"
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
