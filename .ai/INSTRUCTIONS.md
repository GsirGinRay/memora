# Memora — 專案規則（Claude Code / Codex 共用正本）

類 Anki 的間隔重複單字 App（Next.js 16 + next-intl + NextAuth + PostgreSQL/Drizzle）。

## 部署

正式環境在 main 主機 `/srv/apps/memora` 的 Docker Compose（服務 `app`），網址 https://memora.dreamerstart.com。
主機不連 GitHub，**push 不會自動部署**；push `master` 後在本機執行：

```bash
python D:\ops\deploy.py memora             # 從 origin/master 打包 → 上傳 → 健康檢查，失敗自動退回上一版
python D:\ops\deploy.py memora --rollback  # 退回上一版
python D:\ops\deploy.py --status          # 各服務線上版本 vs GitHub
```

只會部署已 push 的 commit。環境變數在主機 `/srv/apps/memora/.env`（不進 Git，不要印出值）。repo 沒有 Dockerfile，打包用 `D:\ops\dockerfiles\memora\Dockerfile`。完整流程見 `vps-deploy` skill。
