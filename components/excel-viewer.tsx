"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, FileSpreadsheet, X, Download } from "lucide-react"
import * as XLSX from "xlsx"

type SheetData = {
  name: string
  data: (string | number)[][]
}

export default function ExcelViewer() {
  const [sheets, setSheets] = useState<SheetData[]>([])
  const [fileName, setFileName] = useState<string>("")
  const [isDragging, setIsDragging] = useState(false)

  const processFile = useCallback((file: File) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const data = e.target?.result
        const workbook = XLSX.read(data, { type: "array" })

        const sheetsData: SheetData[] = workbook.SheetNames.map((sheetName) => {
          const worksheet = workbook.Sheets[sheetName]
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as (string | number)[][]

          return {
            name: sheetName,
            data: jsonData,
          }
        })

        setSheets(sheetsData)
        setFileName(file.name)
      } catch (error) {
        console.error("[v0] Error processing Excel file:", error)
        alert("ファイルの読み込みに失敗しました。正しいExcelファイルを選択してください。")
      }
    }

    reader.readAsArrayBuffer(file)
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      processFile(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files?.[0]
    if (file && (file.name.endsWith(".xlsx") || file.name.endsWith(".xlsm") || file.name.endsWith(".xls"))) {
      processFile(file)
    } else {
      alert("Excelファイル（.xlsx, .xlsm または .xls）を選択してください。")
    }
  }

  const handleClear = () => {
    setSheets([])
    setFileName("")
  }

  const downloadSheetAsJson = (sheetData: SheetData) => {
    const jsonString = JSON.stringify(sheetData.data, null, 2)
    const blob = new Blob([jsonString], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${fileName.replace(/\.[^/.]+$/, "")}-${sheetData.name}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const downloadAllSheetsAsJson = () => {
    const allSheetsData: Record<string, (string | number)[][]> = {}
    sheets.forEach((sheet) => {
      allSheetsData[sheet.name] = sheet.data
    })
    const jsonString = JSON.stringify(allSheetsData, null, 2)
    const blob = new Blob([jsonString], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${fileName.replace(/\.[^/.]+$/, "")}-all-sheets.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto max-w-7xl">
      {sheets.length === 0 ? (
        <Card className="border-2 border-dashed">
          <CardContent className="pt-6">
            <div
              className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 transition-colors ${
                isDragging ? "border-primary bg-primary/5" : "border-border bg-muted/30"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="mb-4 rounded-full bg-primary/10 p-4">
                <Upload className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Excelファイルをアップロード</h3>
              <p className="mb-6 text-center text-muted-foreground">
                ファイルをドラッグ&ドロップするか、
                <br />
                ボタンをクリックしてファイルを選択してください
              </p>
              <label htmlFor="file-upload">
                <Button asChild>
                  <span className="cursor-pointer">
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    ファイルを選択
                  </span>
                </Button>
              </label>
              <input id="file-upload" type="file" accept=".xlsx,.xls" onChange={handleFileChange} className="hidden" />
              <p className="mt-4 text-sm text-muted-foreground">対応形式: .xlsx, .xlsm, .xls</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FileSpreadsheet className="h-5 w-5 text-primary" />
                  {fileName}
                </CardTitle>
                <CardDescription className="mt-2">{sheets.length}個のシートが見つかりました</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={downloadAllSheetsAsJson}
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  全シートをダウンロード
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleClear}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue={sheets[0]?.name} className="w-full">
              <TabsList className="mb-4 w-full justify-start overflow-x-auto">
                {sheets.map((sheet) => (
                  <TabsTrigger key={sheet.name} value={sheet.name} className="whitespace-nowrap">
                    {sheet.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              {sheets.map((sheet) => (
                <TabsContent key={sheet.name} value={sheet.name}>
                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => downloadSheetAsJson(sheet)}
                        className="flex items-center gap-2"
                      >
                        <Download className="h-4 w-4" />
                        このシートをダウンロード
                      </Button>
                    </div>
                    <SheetTable data={sheet.data} />
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function SheetTable({ data }: { data: (string | number)[][] }) {
  if (data.length === 0) {
    return <div className="py-8 text-center text-muted-foreground">このシートにはデータがありません</div>
  }

  const headers = data[0]
  const rows = data.slice(1)

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-muted/50">
            {headers.map((header, index) => (
              <th
                key={index}
                className="border-b border-border px-4 py-3 text-left text-sm font-semibold text-foreground"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="transition-colors hover:bg-muted/30">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="border-b border-border px-4 py-3 text-sm text-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <div className="py-8 text-center text-muted-foreground">データ行がありません</div>}
    </div>
  )
}
