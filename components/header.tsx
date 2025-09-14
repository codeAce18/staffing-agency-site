import { Button } from "@/components/ui/button"
import { Phone, Mail } from "lucide-react"
import Image from "next/image"

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 py-3 px-6 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Image
            src="/eshigoto-logo.png"
            alt="e仕事 by NIKKEN TOTAL SOURCING"
            width={180}
            height={60}
            className="h-12 w-auto rounded-lg"
          />
        </div>

        <div className="hidden lg:flex items-center space-x-8">
          <div className="flex items-center space-x-2 text-sm font-medium text-primary">
            <Phone className="w-4 h-4" />
            <span>0120-84-5709</span>
          </div>
          <div className="flex items-center space-x-2 text-sm font-medium text-primary">
            <Mail className="w-4 h-4" />
            <span>今すぐWeb応募</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="hidden md:block text-right">
            <div className="text-sm font-bold text-primary">手に職つけて正社員！</div>
            <div className="text-xs text-secondary font-medium">ミライの「主役」へ！</div>
          </div>
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-white font-bold px-6 py-3 rounded-full shadow-lg"
          >
            今すぐ応募
          </Button>
        </div>
      </div>
    </header>
  )
}
