import ExcelViewer from "@/components/excel-viewer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="mb-8 text-center">
          <h1 className="mb-3 font-sans text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Excel ファイルビューア
          </h1>
          <p className="text-lg text-muted-foreground">Excelファイルをアップロードして、複数シートの内容を表示します</p>
        </div>
        <ExcelViewer />
      </div>
    </main>
  )
}
