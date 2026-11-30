仕訳クエスト PWA版（全16ステージ・各10問）

GitHub Pagesへ公開する場合は、このフォルダの中身をリポジトリ直下へアップロードしてください。
index.html / manifest.webmanifest / sw.js / icons フォルダを同じ階層に置きます。
ZIPファイル自体をアップロードせず、解凍した中身をアップロードしてください。
更新時は index.html と sw.js を含む全ファイルを置き換えてください。

今回の更新：全8ステージから全16ステージへ拡張。各ステージは10問、合計160問です。
既存のセーブデータのEXP・コイン・キャラクター育成・既存ステージクリア記録は保持する設計です。


【アカウント・クラウド同期の初期設定】
1. Supabaseでプロジェクトを作成する。
2. SQL Editorで同梱の supabase_setup.sql を実行する。
3. Project Settings > API Keys から Project URL と Publishable key（sb_publishable_で始まる公開キー）を取得する。
4. index.html 内の window.SHIWAKE_SUPABASE_CONFIG = null; を次の形式に変更する。
   window.SHIWAKE_SUPABASE_CONFIG = { url: 'https://YOUR_PROJECT.supabase.co', anonKey: 'YOUR_PUBLISHABLE_KEY' };
5. Supabase AuthenticationのEmail設定を確認し、必要ならSite URLとRedirect URLsにGitHub PagesのURLを登録する。
※service_role keyは絶対にHTMLへ入れない。anon/public keyのみ使用する。
※初回ログイン時は端末データとクラウドデータの更新日時で同期先を判断するため、登録前に必ずバックアップを保存する。


【自動同期の動作】
・ゲーム内のsave()が呼ばれるたびに、約0.9秒後にクラウドへ自動保存します。
・ログイン時はクラウドと端末の更新時刻を比較し、新しい方を採用します。
・オフライン中は端末内へ保存し、オンライン復帰後に同期を再試行します。
・同期できない場合も端末内のセーブデータは消去しません。
※初回接続前に、ゲーム内のバックアップ機能でJSONバックアップを保存してください。
