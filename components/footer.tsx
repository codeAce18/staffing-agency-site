import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin } from "lucide-react"

import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
               <Image
                  src="/eshigoto-logo.png"
                  alt="e仕事 by NIKKEN TOTAL SOURCING"
                  width={180}
                  height={60}
                  className="h-12 w-auto rounded-lg"
                />
            </div>
            <p className="text-sm opacity-80">{"あなたの未来をつなぐ人材派遣サービス"}</p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold">{"サービス"}</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>{"人材派遣"}</li>
              <li>{"正社員紹介"}</li>
              <li>{"スキルアップ研修"}</li>
              <li>{"キャリア相談"}</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold">{"企業情報"}</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>{"会社概要"}</li>
              <li>{"採用情報"}</li>
              <li>{"プライバシーポリシー"}</li>
              <li>{"利用規約"}</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold">{"お問い合わせ"}</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>0120-84-5709</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@e仕事.jp</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>東京都大田区西蒲田7-23-3</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm opacity-60">{"© 2025 e仕事. All rights reserved."}</p>
            <Button className="bg-secondary hover:bg-secondary/90">
              <Phone className="w-4 h-4 mr-2" />
              {"今すぐ無料相談"}
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
