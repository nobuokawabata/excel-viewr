import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment
from datetime import datetime

# 新しいワークブックを作成
wb = openpyxl.Workbook()

# デフォルトのシートを削除
wb.remove(wb.active)

# シート1: 顧客プロフィール
ws1 = wb.create_sheet("顧客プロフィール")

# ヘッダー行のスタイル
header_fill = PatternFill(start_color="1e3a8a", end_color="1e3a8a", fill_type="solid")
header_font = Font(color="FFFFFF", bold=True)

# ヘッダー
headers1 = ["顧客ID", "氏名", "会社名", "メールアドレス", "電話番号", "住所", "登録日"]
ws1.append(headers1)

# ヘッダーのスタイルを適用
for cell in ws1[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal="center", vertical="center")

# サンプルデータ
customer_data = [
    ["C001", "山田太郎", "株式会社ABC商事", "yamada@abc.co.jp", "03-1234-5678", "東京都千代田区丸の内1-1-1", "2024-01-15"],
    ["C002", "佐藤花子", "XYZ株式会社", "sato@xyz.co.jp", "03-2345-6789", "東京都港区六本木2-2-2", "2024-02-20"],
    ["C003", "鈴木一郎", "テクノロジー株式会社", "suzuki@tech.co.jp", "03-3456-7890", "東京都渋谷区渋谷3-3-3", "2024-03-10"],
    ["C004", "田中美咲", "グローバル商事", "tanaka@global.co.jp", "03-4567-8901", "東京都新宿区新宿4-4-4", "2024-04-05"],
    ["C005", "伊藤健太", "イノベーション株式会社", "ito@innovation.co.jp", "03-5678-9012", "東京都品川区大崎5-5-5", "2024-05-12"],
    ["C006", "渡辺由美", "ソリューションズ株式会社", "watanabe@solutions.co.jp", "03-6789-0123", "東京都中央区銀座6-6-6", "2024-06-18"],
    ["C007", "中村誠", "エンタープライズ株式会社", "nakamura@enterprise.co.jp", "03-7890-1234", "東京都江東区豊洲7-7-7", "2024-07-22"],
    ["C008", "小林麻衣", "デジタル株式会社", "kobayashi@digital.co.jp", "03-8901-2345", "東京都目黒区目黒8-8-8", "2024-08-30"],
]

for row in customer_data:
    ws1.append(row)

# 列幅を調整
ws1.column_dimensions['A'].width = 12
ws1.column_dimensions['B'].width = 15
ws1.column_dimensions['C'].width = 25
ws1.column_dimensions['D'].width = 30
ws1.column_dimensions['E'].width = 18
ws1.column_dimensions['F'].width = 35
ws1.column_dimensions['G'].width = 15

# シート2: 財務諸表
ws2 = wb.create_sheet("財務諸表")

# ヘッダー
headers2 = ["年度", "売上高（百万円）", "営業利益（百万円）", "経常利益（百万円）", "純利益（百万円）", "総資産（百万円）", "自己資本比率（%）"]
ws2.append(headers2)

# ヘッダーのスタイルを適用
for cell in ws2[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal="center", vertical="center")

# サンプルデータ
financial_data = [
    ["2019年度", 15000, 1200, 1150, 800, 25000, 45.5],
    ["2020年度", 16500, 1350, 1300, 900, 27000, 47.2],
    ["2021年度", 18200, 1500, 1450, 1000, 29500, 48.8],
    ["2022年度", 20100, 1800, 1750, 1250, 32000, 50.3],
    ["2023年度", 22500, 2100, 2050, 1500, 35500, 52.1],
    ["2024年度（予測）", 25000, 2400, 2350, 1750, 39000, 53.5],
]

for row in financial_data:
    ws2.append(row)

# 列幅を調整
ws2.column_dimensions['A'].width = 18
ws2.column_dimensions['B'].width = 20
ws2.column_dimensions['C'].width = 22
ws2.column_dimensions['D'].width = 22
ws2.column_dimensions['E'].width = 20
ws2.column_dimensions['F'].width = 20
ws2.column_dimensions['G'].width = 20

# 数値のセルに桁区切りを適用
for row in ws2.iter_rows(min_row=2, max_row=ws2.max_row, min_col=2, max_col=6):
    for cell in row:
        cell.number_format = '#,##0'

# パーセンテージのセルにフォーマットを適用
for row in ws2.iter_rows(min_row=2, max_row=ws2.max_row, min_col=7, max_col=7):
    for cell in row:
        cell.number_format = '0.0'

# ファイルを保存
output_path = "sample-data.xlsx"
wb.save(output_path)

print(f"[v0] サンプルExcelファイルを作成しました: {output_path}")
print(f"[v0] シート1: 顧客プロフィール（{len(customer_data)}件のデータ）")
print(f"[v0] シート2: 財務諸表（{len(financial_data)}件のデータ）")
