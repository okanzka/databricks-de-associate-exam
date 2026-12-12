window.NOTES = {
  intro: {
    tr: "<b>Sınav taktikleri:</b> Sorular senaryo tabanlı; her zaman <b>en güncel, en yönetilen (managed), en az kod gerektiren</b> Databricks özelliğini seçen şık genelde doğrudur (serverless, Unity Catalog, Lakeflow, Auto Loader, Liquid Clustering). DBFS root, Hive metastore, mount noktaları, manuel dosya kopyalama gibi eski yöntemler çoğunlukla çeldiricidir. Ürün adlarının eski hallerini bil: DLT → Lakeflow (Spark) Declarative Pipelines, Workflows → Lakeflow Jobs, Repos → Git folders, Asset Bundles → Declarative Automation Bundles.",
    en: "<b>Exam tactics:</b> Questions are scenario-based; the option that uses the <b>most current, most managed, least-code</b> Databricks feature is usually right (serverless, Unity Catalog, Lakeflow, Auto Loader, Liquid Clustering). Legacy approaches — DBFS root, Hive metastore, mounts, manual file copies — are usually distractors. Know old names too: DLT → Lakeflow (Spark) Declarative Pipelines, Workflows → Lakeflow Jobs, Repos → Git folders, Asset Bundles → Declarative Automation Bundles."
  },
  sections: {
    1: {
      tr: `<h3>Mimari</h3><ul>
<li><b>Control plane</b> (Databricks hesabında): web UI, notebook'lar, job scheduler, Unity Catalog metadata. <b>Compute plane</b>: classic → senin bulut hesabında; serverless → Databricks hesabında.</li>
<li><b>Delta Lake</b>: Parquet + <code>_delta_log</code> transaction log → ACID, time travel (<code>VERSION AS OF</code>, <code>TIMESTAMP AS OF</code>, <code>RESTORE</code>), schema enforcement, <code>MERGE</code>, <code>DESCRIBE HISTORY</code>.</li>
<li><b>Unity Catalog</b>: hesap seviyesinde tek yönetişim — <code>catalog.schema.table</code>, erişim kontrolü, lineage, audit, volumes, system tables.</li></ul>
<h3>Compute seçimi</h3><ul>
<li><b>SQL warehouse (serverless)</b>: BI/ad-hoc SQL, çok kullanıcı, hızlı başlatma, otomatik ölçekleme → analistler için doğru cevap.</li>
<li><b>Jobs compute</b>: zamanlanmış üretim işleri; iş bitince kapanır, all-purpose'tan ucuz DBU.</li>
<li><b>All-purpose</b>: interaktif geliştirme, paylaşımlı notebook çalışması; pahalı, auto-termination ayarla.</li>
<li><b>Serverless (notebook/jobs/pipelines)</b>: altyapı yönetimi yok, saniyeler içinde başlar; özel init script/Spark config kısıtlı.</li>
<li><b>Single node</b>: küçük veri, geliştirme, ML denemeleri. <b>Cluster policies</b>: maliyet/konfigürasyon kısıtları. <b>Photon</b>: SQL/DataFrame için vektörize motor.</li>
<li>Maliyet = DBU × süre (+ classic'te bulut VM maliyeti). Access mode: <b>Standard</b> (eski adı shared) ve <b>Dedicated</b> (single user) UC uyumlu.</li></ul>`,
      en: `<h3>Architecture</h3><ul>
<li><b>Control plane</b> (Databricks account): web UI, notebooks, job scheduler, Unity Catalog metadata. <b>Compute plane</b>: classic → your cloud account; serverless → Databricks' account.</li>
<li><b>Delta Lake</b>: Parquet + <code>_delta_log</code> transaction log → ACID, time travel (<code>VERSION AS OF</code>, <code>TIMESTAMP AS OF</code>, <code>RESTORE</code>), schema enforcement, <code>MERGE</code>, <code>DESCRIBE HISTORY</code>.</li>
<li><b>Unity Catalog</b>: account-level governance — <code>catalog.schema.table</code>, access control, lineage, audit, volumes, system tables.</li></ul>
<h3>Choosing compute</h3><ul>
<li><b>SQL warehouse (serverless)</b>: BI/ad-hoc SQL, many concurrent users, fast start, autoscaling → right answer for analysts.</li>
<li><b>Jobs compute</b>: scheduled production jobs; terminates when done, cheaper DBU than all-purpose.</li>
<li><b>All-purpose</b>: interactive development, collaborative notebooks; pricier, set auto-termination.</li>
<li><b>Serverless (notebooks/jobs/pipelines)</b>: no infra to manage, starts in seconds; limited custom init scripts/Spark configs.</li>
<li><b>Single node</b>: small data, dev, ML experiments. <b>Cluster policies</b>: limit cost/config. <b>Photon</b>: vectorized engine for SQL/DataFrames.</li>
<li>Cost = DBUs × time (+ cloud VM cost on classic). Access modes <b>Standard</b> (formerly shared) and <b>Dedicated</b> (single user) are UC-compatible.</li></ul>`
    },
    2: {
      tr: `<h3>Yöntem seçimi</h3><ul>
<li><b>Lakeflow Connect managed connectors</b>: SaaS (Salesforce, Workday, ServiceNow…) ve veritabanları (SQL Server CDC…) — kodsuz, artımlı, UC'ye yazar, serverless.</li>
<li><b>Standard connectors</b>: bulut depolama (Auto Loader), Kafka/Kinesis gibi kaynaklar — daha çok kontrol, kod gerekir.</li>
<li><b>Auto Loader</b>: bulut depolamada sürekli gelen <b>çok sayıda</b> dosya, şema evrimi, ölçeklenebilir. <b>COPY INTO</b>: SQL, idempotent, binlerce dosyaya kadar basit toplu yükleme.</li>
<li><b>Local file upload</b> (UI "Create or modify table"): küçük tek seferlik dosyalar. <b>JDBC/REST</b> notebook'ta → Lakeflow Jobs ile zamanla. <b>Partner Connect</b> (Fivetran vb.): Databricks'in native connector'ı yoksa.</li></ul>
<h3>COPY INTO</h3><pre class="code">COPY INTO main.bronze.orders
FROM 's3://bucket/orders/'
FILEFORMAT = JSON
FORMAT_OPTIONS ('inferSchema'='true')
COPY_OPTIONS ('mergeSchema'='true');</pre><ul>
<li>Yüklenen dosyaları hatırlar → tekrar çalıştırınca <b>atlanır</b> (idempotent). Yeniden yüklemek için <code>'force'='true'</code>.</li>
<li>Hedef tablo şemasız boş Delta tablo olabilir (<code>CREATE TABLE t;</code>) + mergeSchema.</li></ul>
<h3>Auto Loader</h3><pre class="code">(spark.readStream.format("cloudFiles")
  .option("cloudFiles.format", "json")
  .option("cloudFiles.schemaLocation", ckpt)
  .load(path)
 .writeStream.option("checkpointLocation", ckpt)
  .trigger(availableNow=True)      # batch gibi: hepsini işle, dur
  .toTable("main.bronze.events"))</pre><ul>
<li><code>schemaEvolutionMode</code>: <b>addNewColumns</b> (varsayılan; yeni kolon gelince stream durur, şema güncellenir, yeniden başlatınca devam), <b>rescue</b> (şema değişmez, yeni veri <code>_rescued_data</code>'ya), <b>failOnNewColumns</b>, <b>none</b>.</li>
<li><code>_rescued_data</code>: tipi uymayan/beklenmeyen alanlar. <code>cloudFiles.schemaHints</code>: belirli kolon tiplerini zorla.</li>
<li>Dosya keşfi: <b>directory listing</b> (varsayılan, kurulum yok) vs <b>file notification / file events</b> (çok büyük dizinler, kuyruk servisi).</li>
<li>Exactly-once: checkpoint'te işlenen dosyalar RocksDB'de tutulur.</li></ul>
<h3>Yarı yapılandırılmış veri</h3><ul>
<li>JSON string kolon: <code>raw:customer.address.city</code> (colon syntax), <code>from_json(col, schema)</code>, <code>schema_of_json</code>, <b>VARIANT</b> tipi + <code>parse_json</code>.</li>
<li>Struct alanı: <code>col.field</code>; dizi: <code>explode()</code>; ikili dosya: <code>format("binaryFile")</code>.</li></ul>`,
      en: `<h3>Choosing a method</h3><ul>
<li><b>Lakeflow Connect managed connectors</b>: SaaS (Salesforce, Workday, ServiceNow…) and databases (SQL Server CDC…) — no-code, incremental, writes to UC, serverless.</li>
<li><b>Standard connectors</b>: cloud storage (Auto Loader), Kafka/Kinesis etc. — more control, needs code.</li>
<li><b>Auto Loader</b>: <b>many</b> files continuously landing in cloud storage, schema evolution, scalable. <b>COPY INTO</b>: SQL, idempotent, simple batch loads up to thousands of files.</li>
<li><b>Local file upload</b> (UI "Create or modify table"): small one-off files. <b>JDBC/REST</b> in a notebook → schedule with Lakeflow Jobs. <b>Partner Connect</b> (Fivetran etc.): when no native connector exists.</li></ul>
<h3>COPY INTO</h3><pre class="code">COPY INTO main.bronze.orders
FROM 's3://bucket/orders/'
FILEFORMAT = JSON
FORMAT_OPTIONS ('inferSchema'='true')
COPY_OPTIONS ('mergeSchema'='true');</pre><ul>
<li>Tracks loaded files → re-running <b>skips</b> them (idempotent). Use <code>'force'='true'</code> to reload.</li>
<li>Target can be a schemaless empty Delta table (<code>CREATE TABLE t;</code>) + mergeSchema.</li></ul>
<h3>Auto Loader</h3><pre class="code">(spark.readStream.format("cloudFiles")
  .option("cloudFiles.format", "json")
  .option("cloudFiles.schemaLocation", ckpt)
  .load(path)
 .writeStream.option("checkpointLocation", ckpt)
  .trigger(availableNow=True)      # batch-style: process all, then stop
  .toTable("main.bronze.events"))</pre><ul>
<li><code>schemaEvolutionMode</code>: <b>addNewColumns</b> (default; stream stops on new column, schema updated, continues on restart), <b>rescue</b> (schema fixed, new data → <code>_rescued_data</code>), <b>failOnNewColumns</b>, <b>none</b>.</li>
<li><code>_rescued_data</code>: mismatched/unexpected fields. <code>cloudFiles.schemaHints</code>: force specific column types.</li>
<li>File discovery: <b>directory listing</b> (default, no setup) vs <b>file notification / file events</b> (huge directories, queue service).</li>
<li>Exactly-once: processed files tracked in the checkpoint (RocksDB).</li></ul>
<h3>Semi-structured data</h3><ul>
<li>JSON string column: <code>raw:customer.address.city</code> (colon syntax), <code>from_json(col, schema)</code>, <code>schema_of_json</code>, <b>VARIANT</b> type + <code>parse_json</code>.</li>
<li>Struct field: <code>col.field</code>; arrays: <code>explode()</code>; binary files: <code>format("binaryFile")</code>.</li></ul>`
    },
    3: {
      tr: `<h3>Bronze → Silver temizlik</h3><ul>
<li><code>df.na.fill({"qty":0})</code>, <code>dropna(subset=[...])</code>, <code>col("x").cast("int")</code>, <code>to_date</code>, <code>to_timestamp</code>, <code>trim</code>, <code>lower</code>, <code>coalesce</code>.</li>
<li><code>withColumn</code> (ekle/değiştir), <code>withColumnRenamed</code>, <code>drop</code>, <code>split(col, ",")</code> → dizi, <code>explode</code> → her eleman yeni satır (<code>explode_outer</code> null/boş dizileri korur).</li></ul>
<h3>Join & Union</h3><ul>
<li><code>a.join(b, ["id","date"], "left")</code> — çoklu anahtar; <code>broadcast(b)</code> küçük tabloyu tüm executor'lara gönderir, shuffle yok. <code>crossJoin</code> = kartezyen.</li>
<li><code>union</code>/<code>unionAll</code> (DataFrame'de ikisi aynı: tekrarları <b>silmez</b>, kolon <b>sırasına</b> göre eşler). <code>unionByName(allowMissingColumns=True)</code> isme göre. SQL'de <code>UNION</code> tekrarları siler, <code>UNION ALL</code> silmez.</li></ul>
<h3>Dedup & aggregate</h3><ul>
<li><code>dropDuplicates(["id"])</code>, <code>distinct()</code>; en güncel kaydı tutmak için <code>row_number() over (partition by id order by ts desc) = 1</code>.</li>
<li><code>count</code>, <code>countDistinct</code>, <code>approx_count_distinct</code> (HyperLogLog, hızlı, ~%5 hata), <code>avg/mean</code>, <code>df.summary()</code> / <code>describe()</code> (count, mean, stddev, min, max, yüzdelikler).</li></ul>
<h3>Tuning</h3><ul>
<li><code>spark.sql.shuffle.partitions</code> (varsayılan 200) — shuffle sonrası partition sayısı (AQE otomatik birleştirir). <code>spark.default.parallelism</code> — RDD işlemleri.</li>
<li><code>spark.sql.autoBroadcastJoinThreshold</code> (varsayılan 10MB; -1 = kapalı). <code>spark.executor.memory</code> / <code>spark.driver.memory</code> — OOM için. Değiştir → <b>tekrar ölç</b> (Spark UI).</li></ul>
<h3>Gold nesneleri</h3><ul>
<li><b>View</b>: saklanmaz, her sorguda hesaplanır. <b>Materialized view</b>: sonucu saklar, refresh ile (mümkünse artımlı) güncellenir → BI agregasyonları. <b>Streaming table</b>: append-only/artımlı kaynaklar, her kayıt bir kez işlenir. <b>Table</b>: sen yazarsın (MERGE, INSERT).</li></ul>
<h3>Veri kalitesi</h3><pre class="code">CREATE OR REFRESH STREAMING TABLE silver_orders(
  CONSTRAINT valid_id EXPECT (order_id IS NOT NULL) ON VIOLATION DROP ROW,
  CONSTRAINT pos_amt  EXPECT (amount > 0)            -- sadece uyar (metrik)
) AS SELECT * FROM STREAM(bronze_orders);</pre><ul>
<li>Expectations: varsayılan = <b>uyar</b> (kayıt kalır), <b>DROP ROW</b>, <b>FAIL UPDATE</b>. Python: <code>@dp.expect</code>, <code>@dp.expect_or_drop</code>, <code>@dp.expect_or_fail</code>, <code>@dp.expect_all…</code>.</li>
<li>Delta: <code>ALTER TABLE t ADD CONSTRAINT c CHECK (amount &gt; 0)</code>, <code>NOT NULL</code> → ihlal eden yazma <b>tamamen başarısız</b> olur.</li></ul>`,
      en: `<h3>Bronze → Silver cleaning</h3><ul>
<li><code>df.na.fill({"qty":0})</code>, <code>dropna(subset=[...])</code>, <code>col("x").cast("int")</code>, <code>to_date</code>, <code>to_timestamp</code>, <code>trim</code>, <code>lower</code>, <code>coalesce</code>.</li>
<li><code>withColumn</code> (add/replace), <code>withColumnRenamed</code>, <code>drop</code>, <code>split(col, ",")</code> → array, <code>explode</code> → one row per element (<code>explode_outer</code> keeps null/empty arrays).</li></ul>
<h3>Joins & unions</h3><ul>
<li><code>a.join(b, ["id","date"], "left")</code> — multiple keys; <code>broadcast(b)</code> ships the small table to every executor, no shuffle. <code>crossJoin</code> = Cartesian.</li>
<li><code>union</code>/<code>unionAll</code> (same in DataFrames: <b>keep</b> duplicates, match by column <b>position</b>). <code>unionByName(allowMissingColumns=True)</code> matches by name. In SQL <code>UNION</code> removes duplicates, <code>UNION ALL</code> keeps them.</li></ul>
<h3>Dedup & aggregate</h3><ul>
<li><code>dropDuplicates(["id"])</code>, <code>distinct()</code>; keep latest record with <code>row_number() over (partition by id order by ts desc) = 1</code>.</li>
<li><code>count</code>, <code>countDistinct</code>, <code>approx_count_distinct</code> (HyperLogLog, fast, ~5% error), <code>avg/mean</code>, <code>df.summary()</code> / <code>describe()</code> (count, mean, stddev, min, max, percentiles).</li></ul>
<h3>Tuning</h3><ul>
<li><code>spark.sql.shuffle.partitions</code> (default 200) — partitions after a shuffle (AQE coalesces automatically). <code>spark.default.parallelism</code> — RDD operations.</li>
<li><code>spark.sql.autoBroadcastJoinThreshold</code> (default 10MB; -1 = disabled). <code>spark.executor.memory</code> / <code>spark.driver.memory</code> — for OOM. Change → <b>re-measure</b> (Spark UI).</li></ul>
<h3>Gold objects</h3><ul>
<li><b>View</b>: not stored, computed at query time. <b>Materialized view</b>: stores results, updated on refresh (incrementally when possible) → BI aggregates. <b>Streaming table</b>: append-only/incremental sources, each record processed once. <b>Table</b>: you write it (MERGE, INSERT).</li></ul>
<h3>Data quality</h3><pre class="code">CREATE OR REFRESH STREAMING TABLE silver_orders(
  CONSTRAINT valid_id EXPECT (order_id IS NOT NULL) ON VIOLATION DROP ROW,
  CONSTRAINT pos_amt  EXPECT (amount > 0)            -- warn only (metrics)
) AS SELECT * FROM STREAM(bronze_orders);</pre><ul>
<li>Expectations: default = <b>warn</b> (row kept), <b>DROP ROW</b>, <b>FAIL UPDATE</b>. Python: <code>@dp.expect</code>, <code>@dp.expect_or_drop</code>, <code>@dp.expect_or_fail</code>, <code>@dp.expect_all…</code>.</li>
<li>Delta: <code>ALTER TABLE t ADD CONSTRAINT c CHECK (amount &gt; 0)</code>, <code>NOT NULL</code> → a violating write <b>fails entirely</b>.</li></ul>`
    },
    4: {
      tr: `<h3>Görevler ve DAG</h3><ul>
<li>Task tipleri: Notebook, Python script/wheel, SQL (query/file/alert), <b>Dashboard</b>, <b>Pipeline</b> (Declarative Pipeline), dbt, <b>Run Job</b> (başka job'ı tetikle), <b>If/else condition</b>, <b>For each</b>.</li>
<li><code>depends_on</code> ile DAG. <b>Run if</b>: All succeeded (varsayılan), At least one succeeded, None failed, All done, At least one failed, All failed → örn. hata bildirimi/temizlik görevi için "At least one failed" veya "All done".</li>
<li><b>Task values</b>: <code>dbutils.jobs.taskValues.set("k", v)</code> → sonraki görevde <code>{{tasks.t1.values.k}}</code>. <b>Job parameters</b>: tüm görevlere iletilir; dinamik: <code>{{job.start_time.iso_date}}</code>, <code>{{job.run_id}}</code>.</li>
<li><b>If/else</b>: <code>{{tasks.check.values.rows}} &gt; 0</code> gibi karşılaştırma → true/false dalları. <b>For each</b>: liste üzerinde iç görevi (paralellik ayarlı) döngüyle çalıştırır.</li></ul>
<h3>Hata yönetimi</h3><ul>
<li>Görev bazında <b>retries</b> (sayı + aralık), timeout, "retry on timeout". <b>Repair run</b>: sadece başarısız + bağımlı görevleri tekrar çalıştırır (baştan değil).</li>
<li>Bildirimler: e-posta/Slack/webhook — start, success, failure, duration warning (süre eşiği).</li></ul>
<h3>Tetikleyiciler</h3><ul>
<li><b>Scheduled</b> (cron + timezone): veri sabit saatte hazırsa. <b>File arrival</b>: UC volume/external location'a yeni dosya gelince. <b>Table update</b>: kaynak tablo(lar) güncellenince → upstream bağımlılık. <b>Continuous</b>: hep bir run aktif.</li>
<li>Veri gelişi düzensizse → <b>data-driven</b> (file arrival / table update); sabit SLA/takvim → <b>time-based</b>.</li>
<li>Max concurrent runs, queueing; üretim job'larını <b>service principal</b> olarak çalıştır (run as).</li></ul>`,
      en: `<h3>Tasks and the DAG</h3><ul>
<li>Task types: Notebook, Python script/wheel, SQL (query/file/alert), <b>Dashboard</b>, <b>Pipeline</b> (Declarative Pipeline), dbt, <b>Run Job</b> (trigger another job), <b>If/else condition</b>, <b>For each</b>.</li>
<li>DAG via <code>depends_on</code>. <b>Run if</b>: All succeeded (default), At least one succeeded, None failed, All done, At least one failed, All failed → e.g. "At least one failed" or "All done" for alerting/cleanup tasks.</li>
<li><b>Task values</b>: <code>dbutils.jobs.taskValues.set("k", v)</code> → downstream <code>{{tasks.t1.values.k}}</code>. <b>Job parameters</b>: pushed to all tasks; dynamic: <code>{{job.start_time.iso_date}}</code>, <code>{{job.run_id}}</code>.</li>
<li><b>If/else</b>: comparison like <code>{{tasks.check.values.rows}} &gt; 0</code> → true/false branches. <b>For each</b>: loops a nested task over a list (configurable concurrency).</li></ul>
<h3>Failure handling</h3><ul>
<li>Per-task <b>retries</b> (count + interval), timeout, retry on timeout. <b>Repair run</b>: re-runs only failed + dependent tasks (not from scratch).</li>
<li>Notifications: email/Slack/webhook — start, success, failure, duration warning threshold.</li></ul>
<h3>Triggers</h3><ul>
<li><b>Scheduled</b> (cron + timezone): data ready at fixed times. <b>File arrival</b>: new files in a UC volume/external location. <b>Table update</b>: source table(s) updated → upstream dependency. <b>Continuous</b>: always one active run.</li>
<li>Irregular data arrival → <b>data-driven</b> (file arrival / table update); fixed SLA/calendar → <b>time-based</b>.</li>
<li>Max concurrent runs, queueing; run production jobs <b>as a service principal</b>.</li></ul>`
    },
    5: {
      tr: `<h3>Git folders (eski adı Repos)</h3><ul>
<li>Workspace UI'dan: repo clone, <b>branch oluştur/değiştir</b>, değişiklikleri gör, <b>commit &amp; push</b>, pull, merge/rebase, conflict çözme.</li>
<li><b>Pull request</b> Git sağlayıcısında (GitHub, Azure DevOps, GitLab…) açılır/onaylanır; Databricks UI bağlantı verir. Kimlik: Git credential (PAT/OAuth GitHub App).</li>
<li>Üretim için: ana branch'e merge → CI/CD (bundle deploy) — prod'da elle notebook düzenleme yok.</li></ul>
<h3>Declarative Automation Bundles (eski adı Databricks Asset Bundles)</h3><pre class="code">bundle:
  name: sales_etl
variables:
  catalog:
    default: dev_catalog
resources:
  jobs:
    nightly:
      name: nightly-\${bundle.target}
      tasks:
        - task_key: ingest
          notebook_task:
            notebook_path: ./src/ingest.ipynb
            base_parameters: { catalog: \${var.catalog} }
targets:
  dev:
    mode: development
    default: true
  prod:
    mode: production
    variables:
      catalog: prod_catalog
    run_as:
      service_principal_name: 1234-abcd</pre><ul>
<li>Tek kod tabanı, ortam farkları <b>targets</b> içindeki <b>override</b>/variables ile. <code>mode: development</code>: kaynak adlarına <code>[dev kullanıcı]</code> öneki, schedule'lar duraklatılmış. <code>mode: production</code>: doğrulamalar (run_as, git branch vb.).</li>
<li>Değişken: <code>\${var.name}</code>; CLI ile <code>--var="catalog=x"</code> ya da <code>BUNDLE_VAR_catalog</code> env.</li></ul>
<h3>Databricks CLI</h3><ul>
<li><code>databricks bundle init</code> (şablon) → <code>validate</code> (YAML/şema kontrol) → <code>deploy -t prod</code> → <code>run -t prod nightly</code> → <code>destroy</code>. <code>bundle summary</code>.</li>
<li>CI (GitHub Actions vb.): <b>service principal</b> + OAuth (M2M) ile kimlik doğrula; PAT kişisel kullanıcıya bağlı → tercih edilmez.</li></ul>`,
      en: `<h3>Git folders (formerly Repos)</h3><ul>
<li>In the workspace UI: clone a repo, <b>create/switch branches</b>, view diffs, <b>commit &amp; push</b>, pull, merge/rebase, resolve conflicts.</li>
<li><b>Pull requests</b> are opened/approved in the Git provider (GitHub, Azure DevOps, GitLab…); Databricks UI links to it. Auth: Git credential (PAT/OAuth GitHub App).</li>
<li>For production: merge to main → CI/CD (bundle deploy) — no manual notebook edits in prod.</li></ul>
<h3>Declarative Automation Bundles (formerly Databricks Asset Bundles)</h3><pre class="code">bundle:
  name: sales_etl
variables:
  catalog:
    default: dev_catalog
resources:
  jobs:
    nightly:
      name: nightly-\${bundle.target}
      tasks:
        - task_key: ingest
          notebook_task:
            notebook_path: ./src/ingest.ipynb
            base_parameters: { catalog: \${var.catalog} }
targets:
  dev:
    mode: development
    default: true
  prod:
    mode: production
    variables:
      catalog: prod_catalog
    run_as:
      service_principal_name: 1234-abcd</pre><ul>
<li>One codebase; environment differences via <b>overrides</b>/variables inside <b>targets</b>. <code>mode: development</code>: resources prefixed <code>[dev user]</code>, schedules paused. <code>mode: production</code>: extra validation (run_as, git branch etc.).</li>
<li>Variables: <code>\${var.name}</code>; set from CLI <code>--var="catalog=x"</code> or env <code>BUNDLE_VAR_catalog</code>.</li></ul>
<h3>Databricks CLI</h3><ul>
<li><code>databricks bundle init</code> (template) → <code>validate</code> (YAML/schema check) → <code>deploy -t prod</code> → <code>run -t prod nightly</code> → <code>destroy</code>. <code>bundle summary</code>.</li>
<li>In CI (GitHub Actions etc.): authenticate as a <b>service principal</b> with OAuth (M2M); PATs tied to a person are discouraged.</li></ul>`
    },
    6: {
      tr: `<h3>Lakeflow Jobs izleme</h3><ul>
<li><b>Runs</b> sekmesi / matrix görünümü: her run'ın görev bazında süre ve durumu → geçmiş ortalamaya göre yavaşlayan görevi bul. Durumlar: Succeeded, Failed, Skipped (upstream fail), Upstream failed, Timed out, Canceled.</li>
<li>DAG görünümünde kırmızı görev = blocker; downstream'ler "Upstream failed". Duration warning bildirimi ile SLA takibi. System tables (<code>system.lakeflow.*</code>) ile başarısızlık oranı analizi.</li></ul>
<h3>Spark UI</h3><ul>
<li><b>Skew</b>: Stage task özetinde <b>Max ≫ Median</b> (süre/shuffle read) → tek görev uzun sürer. Çözüm: AQE skew join, <b>salting</b>, skewed anahtarı ayrı işle, broadcast.</li>
<li><b>Spill</b> (memory/disk): partition belleğe sığmıyor → daha fazla partition, daha büyük bellekli instance, skew düzelt.</li>
<li><b>Shuffle</b>: geniş dönüşümler (groupBy, join, distinct) → broadcast join, filtreyi erken uygula, gereksiz repartition yapma.</li>
<li>Çok küçük görevler/çok fazla partition → overhead; az partition → paralellik düşük.</li></ul>
<h3>Liquid Clustering & Predictive Optimization</h3><ul>
<li><code>CREATE TABLE … CLUSTER BY (col)</code> / <code>ALTER TABLE … CLUSTER BY (yeni)</code> — anahtar değiştirmek yeniden yazma gerektirmez; <b>partitioning ve ZORDER yerine</b> önerilir. <code>CLUSTER BY AUTO</code>: sorgu desenine göre anahtar seçer. <code>OPTIMIZE</code> artımlı kümeleme yapar.</li>
<li><b>Predictive optimization</b>: UC <b>managed</b> tablolarda OPTIMIZE, VACUUM, ANALYZE'ı otomatik çalıştırır (serverless, kullanım verisine göre).</li></ul>
<h3>Teşhis</h3><ul>
<li><b>Cluster başlamıyor</b>: bulut kotası/instance yok, init script hatası, network/VPC, yetki (policy). Event log'a bak.</li>
<li><b>Kütüphane çakışması</b>: versiyon sabitle, notebook-scoped <code>%pip install</code>, cluster kütüphanesi ile Databricks Runtime içindeki sürüm çakışması.</li>
<li><b>OOM</b>: driver → <code>collect()</code>/<code>toPandas()</code> büyük veri, büyük broadcast; executor → skew, çok büyük partition, bellek ayarı.</li></ul>`,
      en: `<h3>Monitoring Lakeflow Jobs</h3><ul>
<li><b>Runs</b> tab / matrix view: per-task duration and status for each run → spot the task slowing vs historical baseline. Statuses: Succeeded, Failed, Skipped, Upstream failed, Timed out, Canceled.</li>
<li>Red task in the DAG = blocker; downstream tasks show "Upstream failed". Duration-warning notifications for SLAs. System tables (<code>system.lakeflow.*</code>) for failure-rate analysis.</li></ul>
<h3>Spark UI</h3><ul>
<li><b>Skew</b>: stage task summary shows <b>Max ≫ Median</b> (duration/shuffle read) → one straggler task. Fix: AQE skew join, <b>salting</b>, handle hot keys separately, broadcast.</li>
<li><b>Spill</b> (memory/disk): partitions don't fit in memory → more partitions, bigger-memory instances, fix skew.</li>
<li><b>Shuffle</b>: wide transformations (groupBy, join, distinct) → broadcast join, filter early, avoid needless repartition.</li>
<li>Too many tiny tasks → overhead; too few partitions → low parallelism.</li></ul>
<h3>Liquid Clustering & Predictive Optimization</h3><ul>
<li><code>CREATE TABLE … CLUSTER BY (col)</code> / <code>ALTER TABLE … CLUSTER BY (new)</code> — changing keys needs no rewrite; recommended <b>instead of partitioning and ZORDER</b>. <code>CLUSTER BY AUTO</code>: picks keys from query patterns. <code>OPTIMIZE</code> clusters incrementally.</li>
<li><b>Predictive optimization</b>: automatically runs OPTIMIZE, VACUUM, ANALYZE on UC <b>managed</b> tables (serverless, usage-driven).</li></ul>
<h3>Diagnosis</h3><ul>
<li><b>Cluster won't start</b>: cloud quota/instance unavailable, init script failure, network/VPC, permissions (policy). Check the event log.</li>
<li><b>Library conflicts</b>: pin versions, notebook-scoped <code>%pip install</code>, cluster library vs version bundled in Databricks Runtime.</li>
<li><b>OOM</b>: driver → <code>collect()</code>/<code>toPandas()</code> on big data, huge broadcast; executor → skew, huge partitions, memory settings.</li></ul>`
    },
    7: {
      tr: `<h3>Managed vs External</h3><ul>
<li><b>Managed</b>: veri UC'nin yönettiği konumda (metastore/catalog/schema managed location). <code>DROP TABLE</code> → veri de silinir (7 gün içinde <code>UNDROP TABLE</code>). Predictive optimization, otomatik bakım → <b>önerilen</b>.</li>
<li><b>External</b>: <code>LOCATION 's3://…'</code>, veri senin yönettiğin yolda; <code>DROP</code> sadece metadata'yı siler. Gerekenler: <b>storage credential</b> + <b>external location</b> + <code>CREATE EXTERNAL TABLE</code> yetkisi.</li>
<li>External → managed: <code>ALTER TABLE t SET MANAGED</code>. <code>DESCRIBE EXTENDED t</code> → Type: MANAGED/EXTERNAL. <b>Volumes</b>: tablo olmayan dosyalar için (managed/external), yol <code>/Volumes/cat/sch/vol/</code>.</li></ul>
<h3>Yetkiler</h3><pre class="code">GRANT USE CATALOG ON CATALOG main TO \`analysts\`;
GRANT USE SCHEMA  ON SCHEMA  main.sales TO \`analysts\`;
GRANT SELECT      ON TABLE   main.sales.orders TO \`analysts\`;
REVOKE MODIFY     ON TABLE   main.sales.orders FROM \`analysts\`;
SHOW GRANTS ON TABLE main.sales.orders;</pre><ul>
<li>Hiyerarşi: metastore → catalog → schema → table/view/volume/function. Bir tabloyu okumak için <b>USE CATALOG + USE SCHEMA + SELECT</b> üçü de gerekir.</li>
<li>Üst seviyede verilen yetki <b>alt nesnelere miras</b> geçer (ör. schema'da SELECT → tüm tablolar, gelecekte oluşturulanlar dahil).</li>
<li>Principal: kullanıcı, <b>grup</b> (tercih edilen), <b>service principal</b> (otomasyon). Owner her şeyi yapabilir; <code>ALTER … OWNER TO</code>.</li>
<li><b>DENY</b>: Unity Catalog'da yok — eski Hive metastore table ACL'lerinde vardı. UC'de erişimi kısıtlamak için yetkiyi vermezsin/REVOKE edersin, ya da row filter/column mask/ABAC kullanırsın.</li></ul>
<h3>Satır/kolon güvenliği</h3><pre class="code">CREATE FUNCTION mask_ssn(ssn STRING) RETURN
  CASE WHEN is_account_group_member('hr') THEN ssn ELSE '***' END;
ALTER TABLE emp ALTER COLUMN ssn SET MASK mask_ssn;

CREATE FUNCTION region_f(r STRING) RETURN
  is_account_group_member('admins') OR r = 'EU';
ALTER TABLE sales SET ROW FILTER region_f ON (region);</pre><ul>
<li><b>Dynamic view</b>: view içinde <code>is_account_group_member()</code> / <code>current_user()</code> ile filtre/maske — eski yöntem, hâlâ geçerli.</li>
<li><b>ABAC</b>: <b>governed tags</b> (ör. <code>pii=ssn</code>) + catalog/schema seviyesinde <b>policy</b> → etiketli tüm kolonlara/tablolara otomatik mask/row filter. Tablo tablo uğraşmadan merkezi yönetim.</li></ul>
<h3>Denetim</h3><ul><li>Lineage (tablo/kolon), <code>system.access.audit</code>, Catalog Explorer'dan izinler ve lineage.</li></ul>`,
      en: `<h3>Managed vs external</h3><ul>
<li><b>Managed</b>: data in a UC-managed location (metastore/catalog/schema managed location). <code>DROP TABLE</code> → data deleted too (<code>UNDROP TABLE</code> within 7 days). Predictive optimization, automatic maintenance → <b>recommended</b>.</li>
<li><b>External</b>: <code>LOCATION 's3://…'</code>, data in a path you manage; <code>DROP</code> removes metadata only. Needs a <b>storage credential</b> + <b>external location</b> + <code>CREATE EXTERNAL TABLE</code> privilege.</li>
<li>External → managed: <code>ALTER TABLE t SET MANAGED</code>. <code>DESCRIBE EXTENDED t</code> → Type: MANAGED/EXTERNAL. <b>Volumes</b>: non-tabular files (managed/external), path <code>/Volumes/cat/sch/vol/</code>.</li></ul>
<h3>Privileges</h3><pre class="code">GRANT USE CATALOG ON CATALOG main TO \`analysts\`;
GRANT USE SCHEMA  ON SCHEMA  main.sales TO \`analysts\`;
GRANT SELECT      ON TABLE   main.sales.orders TO \`analysts\`;
REVOKE MODIFY     ON TABLE   main.sales.orders FROM \`analysts\`;
SHOW GRANTS ON TABLE main.sales.orders;</pre><ul>
<li>Hierarchy: metastore → catalog → schema → table/view/volume/function. Reading a table needs <b>USE CATALOG + USE SCHEMA + SELECT</b>.</li>
<li>Privileges granted higher up are <b>inherited</b> by child objects (e.g. SELECT on a schema → all its tables, including future ones).</li>
<li>Principals: users, <b>groups</b> (preferred), <b>service principals</b> (automation). Owners can do everything; <code>ALTER … OWNER TO</code>.</li>
<li><b>DENY</b>: not in Unity Catalog — it existed in legacy Hive metastore table ACLs. In UC you restrict by not granting/REVOKE, or with row filters/column masks/ABAC.</li></ul>
<h3>Row/column security</h3><pre class="code">CREATE FUNCTION mask_ssn(ssn STRING) RETURN
  CASE WHEN is_account_group_member('hr') THEN ssn ELSE '***' END;
ALTER TABLE emp ALTER COLUMN ssn SET MASK mask_ssn;

CREATE FUNCTION region_f(r STRING) RETURN
  is_account_group_member('admins') OR r = 'EU';
ALTER TABLE sales SET ROW FILTER region_f ON (region);</pre><ul>
<li><b>Dynamic view</b>: filter/mask inside a view with <code>is_account_group_member()</code> / <code>current_user()</code> — older approach, still valid.</li>
<li><b>ABAC</b>: <b>governed tags</b> (e.g. <code>pii=ssn</code>) + <b>policies</b> at catalog/schema level → masks/row filters applied automatically to every tagged column/table. Central control without per-table work.</li></ul>
<h3>Auditing</h3><ul><li>Lineage (table/column), <code>system.access.audit</code>, permissions and lineage in Catalog Explorer.</li></ul>`
    }
  },
  plan: [
    { secs: [], exam: true, title: { tr: "Gün 1 — Seviye tespiti", en: "Day 1 — Baseline" }, body: { tr: "Özet notlardaki sınav taktiklerini oku, ardından hiç çalışmadan <b>1 tam deneme</b> çöz. Sonuç ekranında bölüm bazlı skorlarını not et: plan bu zayıf noktalara göre şekillenecek.", en: "Read the exam tactics, then take <b>1 full mock exam</b> cold. Note your per-section scores on the result screen — they drive the rest of the plan." } },
    { secs: [1, 7], title: { tr: "Gün 2 — Platform + Governance (%21)", en: "Day 2 — Platform + Governance (21%)" }, body: { tr: "Bölüm 1 ve 7 notları. Managed vs external, GRANT hiyerarşisi, row filter/column mask, ABAC. Free Edition'da bir tabloya mask uygula. Her bölümden 15+ pratik soru.", en: "Sections 1 and 7 notes. Managed vs external, GRANT hierarchy, row filters/column masks, ABAC. Apply a mask in Free Edition. 15+ practice Qs per section." } },
    { secs: [2], title: { tr: "Gün 3 — Ingestion I (%21)", en: "Day 3 — Ingestion I (21%)" }, body: { tr: "COPY INTO vs Auto Loader vs Lakeflow Connect karar tablosu. schemaEvolutionMode modlarını ezberle. Free Edition'da bir volume'a JSON yükle, Auto Loader ile <code>availableNow</code> çalıştır.", en: "COPY INTO vs Auto Loader vs Lakeflow Connect decision table. Memorize schemaEvolutionMode modes. In Free Edition upload JSON to a volume and run Auto Loader with <code>availableNow</code>." } },
    { secs: [2], title: { tr: "Gün 4 — Ingestion II + yarı yapılandırılmış veri", en: "Day 4 — Ingestion II + semi-structured" }, body: { tr: "JSON/VARIANT, colon syntax, explode, JDBC/REST'ten veri çekme. Bölüm 2'den tüm soruları bitir; yanlışlarını Hatalarım'dan tekrar çöz.", en: "JSON/VARIANT, colon syntax, explode, JDBC/REST pulls. Finish all Section 2 questions; redo mistakes from My Mistakes." } },
    { secs: [3], title: { tr: "Gün 5 — Transformation I (%22)", en: "Day 5 — Transformation I (22%)" }, body: { tr: "Join tipleri, union vs unionByName, dedup (row_number), approx_count_distinct, summary(). Bir notebook'ta bronze→silver temizliği yaz.", en: "Join types, union vs unionByName, dedup (row_number), approx_count_distinct, summary(). Write a bronze→silver cleanup in a notebook." } },
    { secs: [3], title: { tr: "Gün 6 — Transformation II: Gold + kalite", en: "Day 6 — Transformation II: Gold + quality" }, body: { tr: "MV vs view vs streaming table vs table farkı; expectations (warn/drop/fail), CHECK constraint. Tuning parametreleri. Küçük bir Declarative Pipeline kur.", en: "MV vs view vs streaming table vs table; expectations (warn/drop/fail), CHECK constraints. Tuning parameters. Build a small Declarative Pipeline." } },
    { secs: [4], title: { tr: "Gün 7 — Lakeflow Jobs (%16)", en: "Day 7 — Lakeflow Jobs (16%)" }, body: { tr: "Run if koşulları, If/else, For each, task values, retries, repair run, trigger tipleri. Free Edition'da 3 görevli bir job + file arrival trigger kur.", en: "Run-if conditions, If/else, For each, task values, retries, repair run, trigger types. Build a 3-task job with a file-arrival trigger in Free Edition." } },
    { secs: [5, 6], title: { tr: "Gün 8 — CI/CD + Optimizasyon (%20)", en: "Day 8 — CI/CD + Optimization (20%)" }, body: { tr: "databricks.yml yapısı, targets/variables/mode, CLI komut sırası. Spark UI'da skew/spill okuma, Liquid Clustering, predictive optimization, OOM teşhisi.", en: "databricks.yml structure, targets/variables/mode, CLI command order. Reading skew/spill in Spark UI, Liquid Clustering, predictive optimization, OOM diagnosis." } },
    { secs: [], exam: true, title: { tr: "Gün 9 — 2 tam deneme", en: "Day 9 — 2 full mocks" }, body: { tr: "Sabah 1, öğleden sonra 1 tam deneme (gerçek koşullarda: telefon yok, ara yok). Her denemeden sonra tüm yanlışların açıklamalarını oku. Hedef: ikisinde de %80+.", en: "One mock in the morning, one in the afternoon (real conditions: no phone, no breaks). Read every wrong-answer explanation. Target: 80%+ on both." } },
    { secs: [], title: { tr: "Gün 10 — Son tekrar", en: "Day 10 — Final review" }, body: { tr: "Sadece Hatalarım listesini sıfırla ve özet notları baştan sona oku. Yeni konu çalışma. Sınav öncesi: kimlik, sessiz oda, webcam, sistem kontrolü (online proctored).", en: "Clear your My Mistakes list and reread the cheat sheet. No new topics. Before the exam: ID, quiet room, webcam, system check (online proctored)." } }
  ],
  about: {
    sections: [
      {
        title: { tr: "Sınav hakkında", en: "About the exam" },
        body: {
          tr: `<p>Bilgiler resmi sınav rehberinden alınmıştır: <a href="https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf" target="_blank" rel="noopener">rehber 6 Ağustos 2026'da güncellendi</a>, sınav sürümü <b>4 Mayıs 2026</b>'da yayına girdi.</p>
<table>
<tr><td>Puanlanan soru</td><td><b>45</b> çoktan seçmeli soru</td></tr>
<tr><td>Puanlanmayan soru</td><td>En fazla <b>10</b> deneme sorusu eklenebilir. Hangileri olduğu belli değildir ve skoru etkilemez.</td></tr>
<tr><td>Süre</td><td><b>90 dakika</b> (puanlanmayan sorular için gereken ek süre dahil)</td></tr>
<tr><td>Ücret</td><td>200 USD + vergiler</td></tr>
<tr><td>Yöntem</td><td>Online gözetimli (online proctored) veya test merkezi</td></tr>
<tr><td>Diller</td><td>İngilizce, Japonca, Brezilya Portekizcesi, Korece. <b>Türkçe yok</b>, sınava İngilizce gireceksin.</td></tr>
<tr><td>Yardımcı materyal</td><td>Hiçbiri yok (doküman, not, ikinci ekran yasak)</td></tr>
<tr><td>Geçerlilik</td><td>2 yıl. Yenilemek için Renewal sınavı (25 soru / 60 dk) ya da güncel tam sınav.</td></tr>
<tr><td>Geçme notu</td><td>Rehberde açıklanmıyor. Bu sitede hedef <b>%70+</b>; güvenli olmak için denemelerde <b>%80+</b> hedefle.</td></tr>
</table>
<h3>Bölümler ve ağırlıklar</h3>
<ul><li>1. Databricks Intelligence Platform: %6</li><li>2. Data Ingestion and Loading: %21</li><li>3. Data Transformation and Modeling: %22</li><li>4. Working with Lakeflow Jobs: %16</li><li>5. Implementing CI/CD: %10</li><li>6. Troubleshooting, Monitoring, and Optimization: %10</li><li>7. Governance and Security: %15</li></ul>`,
          en: `<p>Facts are taken from the official exam guide: <a href="https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf" target="_blank" rel="noopener">guide updated August 6, 2026</a>; the exam version went live <b>May 4, 2026</b>.</p>
<table>
<tr><td>Scored items</td><td><b>45</b> multiple-choice questions</td></tr>
<tr><td>Unscored items</td><td>Up to <b>10</b> trial items may be added. You can't tell which ones they are, and they don't affect your score.</td></tr>
<tr><td>Time</td><td><b>90 minutes</b> (extra time for unscored items already included)</td></tr>
<tr><td>Fee</td><td>USD 200 + taxes</td></tr>
<tr><td>Delivery</td><td>Online proctored or test center</td></tr>
<tr><td>Languages</td><td>English, Japanese, Brazilian Portuguese, Korean</td></tr>
<tr><td>Test aids</td><td>None allowed (no docs, notes or second screen)</td></tr>
<tr><td>Validity</td><td>2 years. To renew, take the Renewal exam (25 Qs / 60 min) or the current full exam.</td></tr>
<tr><td>Passing score</td><td>Not published in the guide. This site targets <b>70%+</b>; aim for <b>80%+</b> on mocks to be safe.</td></tr>
</table>
<h3>Sections and weights</h3>
<ul><li>1. Databricks Intelligence Platform: 6%</li><li>2. Data Ingestion and Loading: 21%</li><li>3. Data Transformation and Modeling: 22%</li><li>4. Working with Lakeflow Jobs: 16%</li><li>5. Implementing CI/CD: 10%</li><li>6. Troubleshooting, Monitoring, and Optimization: 10%</li><li>7. Governance and Security: 15%</li></ul>`
        }
      },
      {
        stats: true,
        title: { tr: "Soruların kaynağı", en: "Where the questions come from" },
        body: {
          tr: `<p>Her sorunun üstünde kaynağını gösteren bir etiket, açıklamanın altında da ayrıntılı bir kaynak satırı var:</p>
<ul>
<li><span class="pill src gen">✎ Üretilmiş soru · Ağustos 2026</span>: Orijinal soru. Claude, Ağustos 2026 rehberindeki o bölümün hedeflerine göre yazdı. Açıklamanın altında rehber bölümü ve konuyla ilgili Databricks dokümanının linki var.</li>
<li><span class="pill src past">★ Çıkmış soru · Ay Yıl</span>: Belirli bir ayda sınavda çıktığı doğrulanmış soru. <b>Şu an bankada böyle soru yok.</b></li>
<li><span class="pill src sample">◆ Resmi örnek soru</span>: Databricks'in sınav rehberinde yayımladığı örnek sorular için ayrılmış etiket. Bu sorular kopyalanmadı; rehber PDF'inin sonunda cevaplarıyla birlikte ücretsiz olarak bulunuyor. Mutlaka çöz.</li>
</ul>
<div class="tip"><b>Neden gerçek "çıkmış sorular" yok?</b> Gerçek sınav soruları gizlidir. İnternetteki "dump" siteleri Databricks sertifika sözleşmesine aykırı olarak sızdırılmış içerik yayınlıyor. Bu içeriği kullanmak sertifikanın iptal edilmesine ve sınav yasağına yol açabilir. Ayrıca bu sorular çoğunlukla 4 Mayıs 2026 öncesi eski sınav sürümüne ait: DLT, Workflows, Repos gibi eski adlar ve hatalı cevaplar içeriyorlar. Buradaki sorular güncel sürümün hedeflerine birebir eşlendi.</div>`,
          en: `<p>Each question has a label above it showing its source, and a detailed source line under the explanation:</p>
<ul>
<li><span class="pill src gen">✎ Generated · August 2026</span>: Original question written by Claude against that section's objectives in the August 2026 guide. The line under the explanation links the guide section and the relevant Databricks docs page.</li>
<li><span class="pill src past">★ Past exam · Month Year</span>: A question verified to have appeared on the exam in a given month. <b>The bank currently has none.</b></li>
<li><span class="pill src sample">◆ Official sample</span>: Label reserved for the sample questions Databricks publishes in the exam guide. They are not copied here; they're free, with answers, at the end of the guide PDF. Do them.</li>
</ul>
<div class="tip"><b>Why no real "past questions"?</b> Real exam items are confidential. "Dump" sites publish content leaked in breach of the Databricks certification agreement, and using it can get your certification revoked and you banned from testing. Dumps also mostly target the version before May 4, 2026: old names like DLT, Workflows and Repos, plus wrong answers. The questions here map directly to the current version's objectives.</div>`
        }
      },
      {
        title: { tr: "Dikkat edilmesi gerekenler", en: "Things to watch out for" },
        body: {
          tr: `<h3>Soru okurken</h3><ul>
<li><b>Anahtar kelimeleri yakala:</b> "en az operasyonel yük", "en düşük maliyet", "en az kod", "artımlı (incremental)", "yönetişim (governance)", "çok kullanıcılı". Doğru şık genelde bu kısıta en iyi uyan <b>yönetilen (managed) / serverless</b> özelliktir.</li>
<li><b>Eski yöntem şıklarına dikkat:</b> DBFS root, mount noktaları, Hive metastore, elle dosya kopyalama, ZORDER + partitioning, kişisel PAT ile CI. Bunlar genelde çeldiricidir.</li>
<li><b>Yeni ve eski adları birlikte bil:</b> DLT → Lakeflow (Spark) Declarative Pipelines; Workflows → Lakeflow Jobs; Repos → Git folders; Databricks Asset Bundles → Declarative Automation Bundles.</li>
<li><b>Kod sorularında</b> sözdizimini kontrol et: <code>cloudFiles.schemaLocation</code>, <code>trigger(availableNow=True)</code>, <code>ON VIOLATION DROP ROW</code>, <code>SET ROW FILTER … ON (col)</code>, <code>databricks bundle deploy -t prod</code>.</li>
<li>İki şık doğru görünüyorsa sorunun <b>son cümlesini</b> tekrar oku: "ilk adım" mı, "en iyi çözüm" mü soruluyor?</li></ul>
<h3>Zaman yönetimi</h3><ul>
<li>45 puanlı soruya ek olarak en fazla 10 deneme sorusu olabilir. 90 dakikada 55 soru, soru başına yaklaşık 1,6 dakika eder.</li>
<li>Emin olmadığın soruyu işaretle ve geç. Boş bırakma, yanlış cevap eksi puan götürmez.</li>
<li>Son 10 dakikayı işaretli soruları gözden geçirmeye ayır.</li></ul>
<h3>Sınav günü (online proctored)</h3><ul>
<li>Geçerli bir kimlik, sessiz ve boş bir oda, temiz bir masa. Kamera ve mikrofon açık olacak, ikinci monitörü çıkar.</li>
<li>Sistem kontrolünü bir gün önceden yap ve sınava 15 dakika erken giriş yap.</li>
<li>Rehber, sınav sürümünün değişip değişmediğini görmek için <b>sınavdan 2 hafta önce</b> güncel rehbere bakmanı öneriyor.</li></ul>`,
          en: `<h3>Reading the question</h3><ul>
<li><b>Spot the keywords:</b> "least operational overhead", "most cost-effective", "least code", "incremental", "governance", "many concurrent users". The right option is usually the <b>managed / serverless</b> feature that best fits that constraint.</li>
<li><b>Watch for legacy options:</b> DBFS root, mounts, Hive metastore, manual file copies, ZORDER + partitioning, CI using a personal PAT. These are usually distractors.</li>
<li><b>Know new and old names:</b> DLT → Lakeflow (Spark) Declarative Pipelines; Workflows → Lakeflow Jobs; Repos → Git folders; Databricks Asset Bundles → Declarative Automation Bundles.</li>
<li><b>In code questions</b> check the syntax: <code>cloudFiles.schemaLocation</code>, <code>trigger(availableNow=True)</code>, <code>ON VIOLATION DROP ROW</code>, <code>SET ROW FILTER … ON (col)</code>, <code>databricks bundle deploy -t prod</code>.</li>
<li>If two options look right, reread the <b>last sentence</b>: is it asking for the "first step" or the "best solution"?</li></ul>
<h3>Time management</h3><ul>
<li>Up to 10 unscored items may come on top of the 45 scored ones. 55 questions in 90 minutes is about 1.6 minutes per question.</li>
<li>Flag a question you're unsure of and move on. Never leave one blank: wrong answers aren't penalized.</li>
<li>Save the last 10 minutes to review flagged questions.</li></ul>
<h3>Exam day (online proctored)</h3><ul>
<li>Valid ID, a quiet and empty room, a clear desk. Camera and microphone on; unplug any second monitor.</li>
<li>Run the system check the day before and log in 15 minutes early.</li>
<li>The guide recommends checking the current guide <b>2 weeks before your exam</b> to make sure the exam version hasn't changed.</li></ul>`
        }
      },
      {
        title: { tr: "Resmi kaynaklar", en: "Official resources" },
        body: {
          tr: `<ul>
<li><a href="https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf" target="_blank" rel="noopener">Resmi sınav rehberi (Ağustos 2026)</a>: tüm hedefler ve cevaplı resmi örnek sorular</li>
<li><a href="https://www.databricks.com/learn/certification/data-engineer-associate" target="_blank" rel="noopener">Sertifika sayfası ve kayıt</a></li>
<li><a href="https://www.databricks.com/learn/training" target="_blank" rel="noopener">Databricks Academy</a>: rehberin önerdiği kurslar: Data Ingestion with Lakeflow Connect, Deploy Workloads with Lakeflow Jobs, DevOps Essentials for Data Engineering, Build Data Pipelines with Apache Spark Declarative Pipelines, Getting started with Governance</li>
<li><a href="https://www.databricks.com/learn/free-edition" target="_blank" rel="noopener">Databricks Free Edition</a>: uygulamalı pratik için ücretsiz ortam</li>
<li><a href="https://docs.databricks.com/" target="_blank" rel="noopener">docs.databricks.com</a>: en güncel ve yetkili kaynak. Her sorunun altında ilgili sayfanın linki var.</li></ul>`,
          en: `<ul>
<li><a href="https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf" target="_blank" rel="noopener">Official exam guide (August 2026)</a>: all objectives plus official sample questions with answers</li>
<li><a href="https://www.databricks.com/learn/certification/data-engineer-associate" target="_blank" rel="noopener">Certification page and registration</a></li>
<li><a href="https://www.databricks.com/learn/training" target="_blank" rel="noopener">Databricks Academy</a>: courses the guide recommends: Data Ingestion with Lakeflow Connect, Deploy Workloads with Lakeflow Jobs, DevOps Essentials for Data Engineering, Build Data Pipelines with Apache Spark Declarative Pipelines, Getting started with Governance</li>
<li><a href="https://www.databricks.com/learn/free-edition" target="_blank" rel="noopener">Databricks Free Edition</a>: free environment for hands-on practice</li>
<li><a href="https://docs.databricks.com/" target="_blank" rel="noopener">docs.databricks.com</a>: the most current, authoritative source. Every question links the relevant page.</li></ul>`
        }
      }
    ]
  }
};
