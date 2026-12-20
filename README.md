# ポートフォリオサイト

このサイトは、私のプロフィール・スキル・制作物を紹介するために
作成したポートフォリオサイトです。  デザインや見やすさにこだわって制作しました。

公開URL: https://yuito-code.github.io/portfolio-site/

<img src="docs/screenshot.jpg" alt="ポートフォリオサイトのトップ画面" width="800">

## 🛠 使用技術
- HTML
- CSS
- JavaScript

## 📘 サイトの概要
シンプルで分かりやすい構成を意識し、初めて見る人でもスムーズに読み進められるようにデザインしました。
自己紹介、経歴、スキル、成果物、趣味、今後の目標を掲載しています。


## ✨ こだわった点
- レイアウトを整えて見やすさを重視
- 色の統一感を意識したデザイン
- 画像サイズの最適化で表示速度を改善
- スマートフォンでも見られるようにレスポンシブ対応（スマホではハンバーガーメニューに切り替え）
- スクロールに合わせて各セクションをふわっと表示


## 📂 ファイル構成

- index.html：ページの内容
- main.css：デザイン
- main.js：メニューの開閉、スクロール時の表示
- images：サイトで使う画像
- docs：READMEで使う画像

<br>

## 🚀　成果物

サイトでは、次の7つを紹介しています。

| 成果物 | 主な技術 | リンク |
| --- | --- | --- |
| ユーザー管理アプリ | React / TypeScript / Tailwind CSS / Vitest | [デモ](https://user-management-app-dpvh.vercel.app/) ・ [GitHub](https://github.com/yuito-code/user-management-app) |
| テスト・CI/CD 学習プロジェクト | React / TypeScript / Vitest / MSW / GitHub Actions | [デモ](https://testing-practice.vercel.app/) ・ [GitHub](https://github.com/yuito-code/testing-practice) |
| ユーザー管理API | Node.js / Express / TypeScript / PostgreSQL / Docker | [GitHub](https://github.com/yuito-code/express-pg-user-api) |
| Microposts（SNS風アプリ） | PHP / Laravel / MySQL / Docker | [GitHub](https://github.com/yuito-code/microposts-2) |
| すねるToDo（AIを活用して開発） | HTML / CSS / JavaScript | [デモ](https://yuito-code.github.io/suneru-todo/) ・ [GitHub](https://github.com/yuito-code/suneru-todo) |
| ゴールラッシュ・スタジアム（AIを活用して開発） | JavaScript / React / Canvas API | [遊ぶ](https://yuito-code.github.io/goal-rush-stadium/) ・ [GitHub](https://github.com/yuito-code/goal-rush-stadium) |
| ピリッと！めんたいスティック（AIを活用して開発） | JavaScript / React / Canvas API | [遊ぶ](https://yuito-code.github.io/mentai-stick/) ・ [GitHub](https://github.com/yuito-code/mentai-stick) |

<h1 align="left">user-management-app</h1>

<p align="left"> React + TypeScriptを使用して作成したユーザー管理Webアプリケーション </p>

<h2>📌 概要</h2>

<p> REST APIを利用して、ユーザー情報の取得・登録・更新・削除（CRUD）を実装したWebアプリケーションです。 </p>

<p> ReactでのAPI通信、状態管理、コンポーネント分割、カスタムフックなどを学習することを目的として開発しました。 </p>

<hr>

<img width="1440" height="1492" alt="image" src="https://github.com/user-attachments/assets/74fbcd12-6679-41b9-98ef-8b6c20b7940e" />

<h2>🚀 使用技術</h2>

<ul> <li><strong>React</strong>：UI開発</li> <li><strong>TypeScript</strong>：型安全な開発</li> <li><strong>Vite</strong>：開発環境・ビルド</li> <li><strong>Fetch API</strong>：API通信</li> <li><strong>REST API</strong>：ユーザーデータの取得・操作</li> <li><strong>Git / GitHub</strong>：バージョン管理</li> </ul>

<hr>

<h2>✨ 主な機能</h2>

<ul> <li>👤 ユーザー一覧の取得</li> <li>➕ ユーザー登録</li> <li>✏️ ユーザー情報の更新</li> <li>🗑️ ユーザー削除</li> <li>🔍 ユーザー検索</li> <li>⏳ ローディング表示</li> <li>⚠️ エラー表示</li> </ul>

<hr>

<h2>🛠️ 実装で意識した点</h2>

<h3>1. API処理の分離</h3>

<p> API通信の処理を <code>services/userApi.ts</code> にまとめ、UI側の処理と分離しました。 </p>

<pre> UI ↓ useUsers ↓ userApi ↓ REST API </pre>

<h3>2. コンポーネント分割</h3>

<p>画面の役割に応じてコンポーネントを分割しています。</p>

<ul> <li><code>UserList.tsx</code>：ユーザー一覧・更新・削除</li> <li><code>UserForm.tsx</code>：ユーザー登録フォーム</li> </ul>

<h3>3. カスタムフック</h3>

<p> <code>useUsers.ts</code> を作成し、ユーザー情報の状態管理やAPI処理をまとめています。 </p>

<h3>4. TypeScript</h3>

<p> ユーザー情報やコンポーネントのPropsに型を定義し、型安全性を意識して実装しています。 </p>

<hr>

<h2>🌐 API</h2>

<p> <strong>JSONPlaceholder</strong> のREST APIを使用しています。 </p>

<ul> <li><strong>GET</strong>：ユーザー取得</li> <li><strong>POST</strong>：ユーザー登録</li> <li><strong>PATCH</strong>：ユーザー更新</li> <li><strong>DELETE</strong>：ユーザー削除</li> </ul>

<hr>

<h2>📂 プロジェクト構成</h2>

<pre> src/ │ ├── components/ │ ├── UserForm.tsx │ └── UserList.tsx │ ├── hooks/ │ └── useUsers.ts │ ├── services/ │ └── userApi.ts │ ├── types/ │ └── index.ts │ └── App.tsx </pre>

<h3>各フォルダの役割</h3>

<ul> <li><strong>components</strong>：画面を構成するUIコンポーネント</li> <li><strong>hooks</strong>：カスタムフック・状態管理</li> <li><strong>services</strong>：API通信処理</li> <li><strong>types</strong>：TypeScriptの型定義</li> </ul>

<hr>

<h2>💻 開発環境</h2>

<pre> npm install npm run dev </pre>

<p> ローカル環境で起動後、ブラウザから表示されたURLにアクセスしてください。 </p>

<hr>

<h2>🔗 GitHub</h2>

<p> <a href="https://github.com/yuito-code/user-management-app"> https://github.com/yuito-code/user-management-app</a> </p>

<hr>
