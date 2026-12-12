window.QB = window.QB || [];
window.QB.push(
  {
    id: "s6-001",
    section: 6,
    topic: "Spark UI: data skew",
    difficulty: "easy",
    q: {
      en: "In the Spark UI, a slow join stage shows these task summary metrics: median duration 15 s, 75th percentile 18 s, max 22 min; max shuffle read is about 100 times the median. What is the most likely cause?",
      tr: "Spark UI'da yavaş bir join stage'i şu task özet metriklerini gösteriyor: medyan süre 15 sn, 75. yüzdelik 18 sn, maksimum 22 dk; maksimum shuffle read medyanın yaklaşık 100 katı. En olası neden nedir?"
    },
    options: [
      { en: "Data skew: a few partitions hold far more data than the rest", tr: "Data skew: birkaç partition diğerlerinden çok daha fazla veri tutuyor" },
      { en: "The driver is too small to schedule the tasks", tr: "Driver, task'ları zamanlamak için çok küçük" },
      { en: "The cluster has too many executors for the stage", tr: "Cluster'da stage için çok fazla executor var" },
      { en: "The input files are stored in the wrong format", tr: "Girdi dosyaları yanlış formatta saklanıyor" }
    ],
    answer: 0,
    explanation: {
      en: "When the max task time and shuffle read are far above the median, a few partitions carry most of the data, which is the classic signature of skew. A small driver or too many executors would not make one task 100 times bigger than the others, and file format affects scan speed rather than uneven shuffle partitions.",
      tr: "Maksimum task süresi ve shuffle read medyanın çok üzerinde olduğunda, verinin çoğunu birkaç partition taşıyordur; bu klasik skew belirtisidir. Küçük bir driver veya fazla executor bir task'ı diğerlerinden 100 kat büyük yapmaz; dosya formatı ise dengesiz shuffle partition'larını değil, okuma hızını etkiler."
    },
    ref: "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/one-spark-task"
  },
  {
    id: "s6-002",
    section: 6,
    topic: "Skew remedies",
    difficulty: "medium",
    q: {
      en: "A large clickstream table is aggregated by customer_id, but one bot account produces 40% of all rows, so a single task runs for an hour. Which technique spreads the hot key's work across many tasks?",
      tr: "Büyük bir clickstream tablosu customer_id'ye göre aggregate ediliyor, ancak tek bir bot hesabı tüm satırların %40'ını üretiyor ve tek bir task bir saat sürüyor. Hangi teknik bu sıcak anahtarın (hot key) işini birçok task'a yayar?"
    },
    options: [
      { en: "Call coalesce(1) before the aggregation", tr: "Aggregation'dan önce coalesce(1) çağırmak" },
      { en: "Cache the table in memory before grouping", tr: "Gruplamadan önce tabloyu belleğe cache'lemek" },
      { en: "Lower spark.sql.shuffle.partitions to reduce task overhead", tr: "Task yükünü azaltmak için spark.sql.shuffle.partitions değerini düşürmek" },
      { en: "Salt the key with a random suffix, aggregate partially, then aggregate again", tr: "Anahtara rastgele bir sonek ekleyerek salting yapmak, kısmi aggregate edip sonra tekrar aggregate etmek" }
    ],
    answer: 3,
    explanation: {
      en: "Salting adds a random component to the hot key so its rows are distributed across many partitions, and a second aggregation combines the partial results. coalesce(1) makes parallelism worse, caching does not change how rows are partitioned by key, and fewer shuffle partitions still send every row of the hot key to one task.",
      tr: "Salting, sıcak anahtara rastgele bir bileşen ekleyerek satırlarını birçok partition'a dağıtır; ikinci bir aggregation kısmi sonuçları birleştirir. coalesce(1) paralelliği kötüleştirir, cache'leme satırların anahtara göre bölümlenmesini değiştirmez, daha az shuffle partition ise sıcak anahtarın tüm satırlarını yine tek bir task'a gönderir."
    },
    ref: "https://docs.databricks.com/aws/en/optimizations/aqe"
  },
  {
    id: "s6-003",
    section: 6,
    topic: "Spark UI: spill",
    difficulty: "medium",
    q: {
      en: "A wide aggregation stage shows large Spill (Memory) and Spill (Disk) values on most tasks, while task durations are fairly even. Which change most directly reduces the spill?",
      tr: "Geniş bir aggregation stage'i, task süreleri oldukça dengeliyken, task'ların çoğunda büyük Spill (Memory) ve Spill (Disk) değerleri gösteriyor. Spill'i en doğrudan azaltan değişiklik hangisidir?"
    },
    options: [
      { en: "Increase spark.driver.memory", tr: "spark.driver.memory değerini artırmak" },
      { en: "Use more shuffle partitions so each task processes less data, or larger-memory workers", tr: "Her task daha az veri işlesin diye daha fazla shuffle partition veya daha fazla belleğe sahip worker kullanmak" },
      { en: "Call repartition(1) to avoid the shuffle", tr: "Shuffle'dan kaçınmak için repartition(1) çağırmak" },
      { en: "Convert the source table to CSV", tr: "Kaynak tabloyu CSV'ye dönüştürmek" }
    ],
    answer: 1,
    explanation: {
      en: "Spill happens when a task's data does not fit in executor memory, so smaller partitions (more shuffle partitions, or letting AQE size them) or more memory per core reduce it. Driver memory does not affect executor tasks, repartition(1) concentrates all data in one task, and CSV would only make reads slower.",
      tr: "Spill, bir task'ın verisi executor belleğine sığmadığında oluşur; bu yüzden daha küçük partition'lar (daha fazla shuffle partition ya da boyutlandırmayı AQE'ye bırakmak) veya çekirdek başına daha fazla bellek onu azaltır. Driver belleği executor task'larını etkilemez, repartition(1) tüm veriyi tek task'ta toplar, CSV ise yalnızca okumayı yavaşlatır."
    },
    ref: "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/spark-memory-issues"
  },
  {
    id: "s6-004",
    section: 6,
    topic: "Driver OOM",
    difficulty: "easy",
    q: {
      en: "A job fails with a driver out-of-memory error. The notebook loads 300 million rows and calls df.collect() to loop over them in Python before writing results. What is the best fix?",
      tr: "Bir job, driver out-of-memory hatasıyla başarısız oluyor. Notebook 300 milyon satır yüklüyor ve sonuçları yazmadan önce Python'da üzerlerinde dönmek için df.collect() çağırıyor. En iyi çözüm nedir?"
    },
    options: [
      { en: "Add more worker nodes to the cluster", tr: "Cluster'a daha fazla worker node eklemek" },
      { en: "Increase spark.sql.shuffle.partitions", tr: "spark.sql.shuffle.partitions değerini artırmak" },
      { en: "Rewrite the logic with DataFrame transformations and write the result directly to a table", tr: "Mantığı DataFrame dönüşümleriyle yeniden yazıp sonucu doğrudan bir tabloya yazmak" },
      { en: "Run df.cache() before collect()", tr: "collect()'ten önce df.cache() çalıştırmak" }
    ],
    answer: 2,
    explanation: {
      en: "collect() pulls every row to the driver, so the fix is to keep the work distributed with DataFrame operations and write results from the executors. More workers or shuffle partitions do not change how much data is sent to the driver, and caching keeps data on executors but collect() still moves all of it to the driver.",
      tr: "collect() tüm satırları driver'a çeker; çözüm, işi DataFrame işlemleriyle dağıtık tutmak ve sonuçları executor'lardan yazmaktır. Daha fazla worker veya shuffle partition driver'a gönderilen veri miktarını değiştirmez; cache veriyi executor'larda tutar ama collect() yine hepsini driver'a taşır."
    },
    ref: "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/spark-driver-overloaded"
  },
  {
    id: "s6-005",
    section: 6,
    topic: "Liquid Clustering",
    difficulty: "easy",
    q: {
      en: "A new Unity Catalog managed table will be filtered mostly by customer_id and event_date. The team wants Liquid Clustering instead of Hive-style partitioning. Which statement creates the table correctly?",
      tr: "Yeni bir Unity Catalog managed tablo çoğunlukla customer_id ve event_date ile filtrelenecek. Ekip, Hive tarzı partitioning yerine Liquid Clustering istiyor. Tabloyu doğru şekilde hangi ifade oluşturur?"
    },
    options: [
      { en: "CREATE TABLE events (...) PARTITIONED BY (customer_id) ZORDER BY (event_date)", tr: "CREATE TABLE events (...) PARTITIONED BY (customer_id) ZORDER BY (event_date)" },
      { en: "CREATE TABLE events (...) PARTITIONED BY (event_date) CLUSTER BY (customer_id)", tr: "CREATE TABLE events (...) PARTITIONED BY (event_date) CLUSTER BY (customer_id)" },
      { en: "CREATE TABLE events (...) CLUSTER BY (customer_id, event_date)", tr: "CREATE TABLE events (...) CLUSTER BY (customer_id, event_date)" },
      { en: "CREATE TABLE events (...) TBLPROPERTIES ('delta.zorder' = 'customer_id,event_date')", tr: "CREATE TABLE events (...) TBLPROPERTIES ('delta.zorder' = 'customer_id,event_date')" }
    ],
    answer: 2,
    explanation: {
      en: "Liquid Clustering is enabled with CLUSTER BY and the clustering columns. It replaces partitioning and ZORDER and cannot be combined with PARTITIONED BY; ZORDER is not a CREATE TABLE clause, and delta.zorder is not a valid table property.",
      tr: "Liquid Clustering, CLUSTER BY ve kümeleme sütunlarıyla etkinleştirilir. Partitioning ve ZORDER'ın yerini alır ve PARTITIONED BY ile birlikte kullanılamaz; ZORDER bir CREATE TABLE ifadesi değildir, delta.zorder ise geçerli bir tablo özelliği değildir."
    },
    ref: "https://docs.databricks.com/aws/en/delta/clustering"
  },
  {
    id: "s6-006",
    section: 6,
    topic: "Liquid Clustering",
    difficulty: "medium",
    q: {
      en: "Query patterns on a 20 TB liquid-clustered table have shifted from filtering by customer_id to filtering by region. The data engineer runs the statement below. What happens?",
      tr: "20 TB'lık liquid-clustered bir tablodaki sorgu desenleri customer_id ile filtrelemekten region ile filtrelemeye kaydı. Data engineer aşağıdaki ifadeyi çalıştırıyor. Ne olur?"
    },
    code: "ALTER TABLE sales CLUSTER BY (region);",
    options: [
      { en: "The new keys apply to future clustering; existing data is not rewritten immediately", tr: "Yeni anahtarlar gelecekteki kümelemeye uygulanır; mevcut veri hemen yeniden yazılmaz" },
      { en: "The whole table is rewritten synchronously before the command returns", tr: "Komut dönmeden önce tüm tablo senkron olarak yeniden yazılır" },
      { en: "The command fails because clustering keys cannot be changed", tr: "Kümeleme anahtarları değiştirilemediği için komut başarısız olur" },
      { en: "The table is converted to partitioning by region", tr: "Tablo region'a göre partitioning'e dönüştürülür" }
    ],
    answer: 0,
    explanation: {
      en: "With Liquid Clustering, keys can be changed with ALTER TABLE ... CLUSTER BY without rewriting existing data; new writes and subsequent OPTIMIZE runs use the new keys. That flexibility is one of its main advantages over partitioning, and it never converts the table to partitions.",
      tr: "Liquid Clustering'de anahtarlar, mevcut veri yeniden yazılmadan ALTER TABLE ... CLUSTER BY ile değiştirilebilir; yeni yazmalar ve sonraki OPTIMIZE çalışmaları yeni anahtarları kullanır. Bu esneklik, partitioning'e göre başlıca avantajlarından biridir ve tablo asla partition'lara dönüştürülmez."
    },
    ref: "https://docs.databricks.com/aws/en/delta/clustering"
  },
  {
    id: "s6-007",
    section: 6,
    topic: "Liquid Clustering",
    difficulty: "hard",
    q: {
      en: "After changing the clustering keys of a liquid-clustered table, the team wants all existing records, not only newly written data, to be reclustered by the new keys during a maintenance window. Which command should they run?",
      tr: "Liquid-clustered bir tablonun kümeleme anahtarları değiştirildikten sonra ekip, bir bakım penceresinde yalnızca yeni yazılan verilerin değil tüm mevcut kayıtların yeni anahtarlara göre yeniden kümelenmesini istiyor. Hangi komutu çalıştırmalıdırlar?"
    },
    code: "-- table: main.sales.orders (Liquid Clustering, keys just changed)",
    options: [
      { en: "OPTIMIZE main.sales.orders ZORDER BY (region)", tr: "OPTIMIZE main.sales.orders ZORDER BY (region)" },
      { en: "VACUUM main.sales.orders RETAIN 0 HOURS", tr: "VACUUM main.sales.orders RETAIN 0 HOURS" },
      { en: "ANALYZE TABLE main.sales.orders COMPUTE STATISTICS", tr: "ANALYZE TABLE main.sales.orders COMPUTE STATISTICS" },
      { en: "OPTIMIZE main.sales.orders FULL", tr: "OPTIMIZE main.sales.orders FULL" }
    ],
    answer: 3,
    explanation: {
      en: "OPTIMIZE ... FULL forces reclustering of all records in a liquid-clustered table, which is useful after changing keys; plain OPTIMIZE is incremental. ZORDER cannot be used on liquid-clustered tables, VACUUM only removes unreferenced files, and ANALYZE only collects statistics.",
      tr: "OPTIMIZE ... FULL, liquid-clustered bir tablodaki tüm kayıtların yeniden kümelenmesini zorlar ve anahtar değişikliğinden sonra kullanışlıdır; düz OPTIMIZE ise artımlıdır (incremental). ZORDER liquid-clustered tablolarda kullanılamaz, VACUUM yalnızca referans verilmeyen dosyaları siler, ANALYZE ise yalnızca istatistik toplar."
    },
    ref: "https://docs.databricks.com/aws/en/delta/clustering"
  },
  {
    id: "s6-008",
    section: 6,
    topic: "Liquid Clustering",
    difficulty: "medium",
    q: {
      en: "A team does not know which columns analysts will filter on most, and query patterns change over time. They want Databricks to choose and adapt clustering keys for a Unity Catalog managed table automatically. What should they use?",
      tr: "Bir ekip, analistlerin en çok hangi sütunlarla filtreleme yapacağını bilmiyor ve sorgu desenleri zamanla değişiyor. Bir Unity Catalog managed tablo için kümeleme anahtarlarının Databricks tarafından otomatik seçilip uyarlanmasını istiyorlar. Ne kullanmalıdırlar?"
    },
    options: [
      { en: "PARTITIONED BY on every frequently used column", tr: "Sık kullanılan her sütunda PARTITIONED BY" },
      { en: "CLUSTER BY AUTO with predictive optimization enabled", tr: "Predictive optimization etkinken CLUSTER BY AUTO" },
      { en: "A nightly OPTIMIZE ZORDER BY over all columns", tr: "Tüm sütunlar üzerinde gece çalışan OPTIMIZE ZORDER BY" },
      { en: "CLUSTER BY NONE so the optimizer can decide", tr: "Optimizer karar verebilsin diye CLUSTER BY NONE" }
    ],
    answer: 1,
    explanation: {
      en: "Automatic liquid clustering (CLUSTER BY AUTO) lets Databricks select and evolve clustering keys based on the table's query history; it requires predictive optimization on Unity Catalog managed tables. Over-partitioning creates small files, ZORDER on many columns loses effectiveness, and CLUSTER BY NONE turns clustering off.",
      tr: "Otomatik liquid clustering (CLUSTER BY AUTO), Databricks'in tablonun sorgu geçmişine göre kümeleme anahtarlarını seçip geliştirmesini sağlar; Unity Catalog managed tablolarda predictive optimization gerektirir. Aşırı partitioning küçük dosyalar oluşturur, çok sütunlu ZORDER etkinliğini kaybeder, CLUSTER BY NONE ise kümelemeyi kapatır."
    },
    ref: "https://docs.databricks.com/aws/en/delta/clustering"
  },
  {
    id: "s6-009",
    section: 6,
    topic: "Predictive optimization",
    difficulty: "easy",
    q: {
      en: "A platform team wants to stop scheduling manual maintenance jobs for its Unity Catalog managed tables. Which statement correctly describes what predictive optimization does?",
      tr: "Bir platform ekibi, Unity Catalog managed tabloları için manuel bakım job'ları zamanlamayı bırakmak istiyor. Predictive optimization'ın ne yaptığını hangi ifade doğru şekilde açıklar?"
    },
    options: [
      { en: "It automatically tunes Spark configs such as shuffle partitions for every notebook", tr: "Her notebook için shuffle partitions gibi Spark ayarlarını otomatik olarak optimize eder" },
      { en: "It automatically runs OPTIMIZE, VACUUM and ANALYZE on UC managed tables when beneficial", tr: "Faydalı olduğunda UC managed tablolarda OPTIMIZE, VACUUM ve ANALYZE'ı otomatik olarak çalıştırır" },
      { en: "It runs OPTIMIZE and VACUUM on both managed and external tables in any metastore", tr: "Herhangi bir metastore'daki hem managed hem de external tablolarda OPTIMIZE ve VACUUM çalıştırır" },
      { en: "It caches frequently queried tables in SQL warehouse memory", tr: "Sık sorgulanan tabloları SQL warehouse belleğinde cache'ler" }
    ],
    answer: 1,
    explanation: {
      en: "Predictive optimization identifies Unity Catalog managed tables that benefit from maintenance and runs OPTIMIZE, VACUUM and ANALYZE automatically on serverless compute. It does not apply to external tables or Hive metastore tables, and it is not a Spark config tuner or a result cache.",
      tr: "Predictive optimization, bakımdan fayda görecek Unity Catalog managed tabloları belirler ve serverless compute üzerinde OPTIMIZE, VACUUM ve ANALYZE'ı otomatik çalıştırır. External tablolara veya Hive metastore tablolarına uygulanmaz; bir Spark ayar optimize edicisi ya da sonuç cache'i de değildir."
    },
    ref: "https://docs.databricks.com/aws/en/optimizations/predictive-optimization"
  },
  {
    id: "s6-010",
    section: 6,
    topic: "Predictive optimization",
    difficulty: "medium",
    q: {
      en: "Predictive optimization is not enabled account-wide, but the data engineer wants it for every managed table in the catalog sales, including tables created later. Which statement should they run?",
      tr: "Predictive optimization hesap genelinde etkin değil, ancak data engineer bunu sales catalog'undaki, sonradan oluşturulacaklar dahil tüm managed tablolar için istiyor. Hangi ifadeyi çalıştırmalıdır?"
    },
    code: "-- Unity Catalog, catalog: sales",
    options: [
      { en: "ALTER TABLE sales.* SET TBLPROPERTIES ('delta.autoOptimize.optimizeWrite' = 'true')", tr: "ALTER TABLE sales.* SET TBLPROPERTIES ('delta.autoOptimize.optimizeWrite' = 'true')" },
      { en: "SET spark.databricks.predictiveOptimization.enabled = true", tr: "SET spark.databricks.predictiveOptimization.enabled = true" },
      { en: "OPTIMIZE CATALOG sales AUTO", tr: "OPTIMIZE CATALOG sales AUTO" },
      { en: "ALTER CATALOG sales ENABLE PREDICTIVE OPTIMIZATION", tr: "ALTER CATALOG sales ENABLE PREDICTIVE OPTIMIZATION" }
    ],
    answer: 3,
    explanation: {
      en: "Predictive optimization is enabled or disabled with ALTER CATALOG or ALTER SCHEMA ... ENABLE | DISABLE | INHERIT PREDICTIVE OPTIMIZATION, and objects inherit the setting, including future tables. optimizeWrite is a different write-time feature and ALTER TABLE does not accept wildcards, a session config does not control it, and OPTIMIZE CATALOG is not valid syntax.",
      tr: "Predictive optimization, ALTER CATALOG veya ALTER SCHEMA ... ENABLE | DISABLE | INHERIT PREDICTIVE OPTIMIZATION ile açılıp kapatılır ve gelecekteki tablolar dahil nesneler bu ayarı miras alır. optimizeWrite farklı bir yazma zamanı özelliğidir ve ALTER TABLE joker karakter kabul etmez; bir oturum ayarı bunu kontrol etmez, OPTIMIZE CATALOG ise geçerli bir sözdizimi değildir."
    },
    ref: "https://docs.databricks.com/aws/en/optimizations/predictive-optimization"
  },
  {
    id: "s6-011",
    section: 6,
    topic: "Cluster start failures",
    difficulty: "medium",
    q: {
      en: "A job cluster fails to start. The compute event log shows a cloud provider launch failure stating that the requested instance type has insufficient capacity in the selected zone. What is the most appropriate action?",
      tr: "Bir job cluster başlatılamıyor. Compute event log, istenen instance türünün seçili zone'da yetersiz kapasiteye sahip olduğunu belirten bir cloud provider launch hatası gösteriyor. En uygun eylem nedir?"
    },
    options: [
      { en: "Choose another instance type or availability zone, or request more quota from the cloud provider", tr: "Başka bir instance türü veya availability zone seçmek ya da cloud provider'dan daha fazla kota istemek" },
      { en: "Reinstall the cluster's Python libraries", tr: "Cluster'ın Python kütüphanelerini yeniden yüklemek" },
      { en: "Increase spark.executor.memory in the Spark config", tr: "Spark config'de spark.executor.memory değerini artırmak" },
      { en: "Run OPTIMIZE on the tables the job reads", tr: "Job'ın okuduğu tablolarda OPTIMIZE çalıştırmak" }
    ],
    answer: 0,
    explanation: {
      en: "Capacity and quota errors come from the cloud provider, so the fix is to use a different instance type or zone, enable fallback options, or raise the quota (or use serverless compute). Libraries, Spark memory settings and table layout have no effect before the VMs are even provisioned.",
      tr: "Kapasite ve kota hataları cloud provider'dan gelir; çözüm farklı bir instance türü veya zone kullanmak, fallback seçeneklerini etkinleştirmek ya da kotayı artırmaktır (veya serverless compute kullanmak). Kütüphaneler, Spark bellek ayarları ve tablo düzeni, VM'ler henüz oluşturulmadan hiçbir etki yapmaz."
    },
    ref: "https://docs.databricks.com/aws/en/compute/troubleshooting/cluster-error-codes"
  },
  {
    id: "s6-012",
    section: 6,
    topic: "Init script failures",
    difficulty: "medium",
    q: {
      en: "After a teammate edited a cluster-scoped init script, the cluster terminates during startup with an init script failure. Where should the data engineer look first to find the error?",
      tr: "Bir ekip arkadaşı cluster-scoped bir init script'i düzenledikten sonra cluster, başlatma sırasında init script hatasıyla sonlanıyor. Data engineer hatayı bulmak için önce nereye bakmalıdır?"
    },
    options: [
      { en: "The Spark UI SQL tab for the failed query", tr: "Başarısız sorgu için Spark UI SQL sekmesi" },
      { en: "The Delta table history of the target table", tr: "Hedef tablonun Delta table history'si" },
      { en: "The init script's stdout/stderr logs, delivered via the cluster log destination, plus the event log", tr: "Cluster log hedefine iletilen init script stdout/stderr logları ve event log" },
      { en: "The job's notification settings", tr: "Job'ın bildirim ayarları" }
    ],
    answer: 2,
    explanation: {
      en: "Init scripts run before Spark starts, so their output is captured in init script logs (available through cluster log delivery) and the failure is recorded in the compute event log. The Spark UI and Delta history only exist once Spark is running and queries execute, and notification settings do not contain error details.",
      tr: "Init script'ler Spark başlamadan önce çalışır; çıktıları init script loglarında (cluster log delivery ile erişilebilir) tutulur ve hata compute event log'a kaydedilir. Spark UI ve Delta history ancak Spark çalışıp sorgular yürütüldüğünde oluşur, bildirim ayarları ise hata ayrıntısı içermez."
    },
    ref: "https://docs.databricks.com/aws/en/init-scripts/logs"
  },
  {
    id: "s6-013",
    section: 6,
    topic: "Library conflicts",
    difficulty: "medium",
    q: {
      en: "A shared all-purpose cluster has pandas installed as a cluster library. One notebook needs a different, specific pandas version, and other users of the cluster must not be affected. What should the data engineer do?",
      tr: "Paylaşılan bir all-purpose cluster'da pandas cluster library olarak yüklü. Bir notebook farklı ve belirli bir pandas sürümüne ihtiyaç duyuyor ve cluster'ın diğer kullanıcıları etkilenmemeli. Data engineer ne yapmalıdır?"
    },
    options: [
      { en: "Uninstall pandas from the cluster and restart it", tr: "pandas'ı cluster'dan kaldırıp cluster'ı yeniden başlatmak" },
      { en: "Add pandas to an init script so every node gets the new version", tr: "Her node yeni sürümü alsın diye pandas'ı bir init script'e eklemek" },
      { en: "Use spark.conf.set to choose the pandas version", tr: "pandas sürümünü seçmek için spark.conf.set kullanmak" },
      { en: "Install a pinned version with %pip install in that notebook (notebook-scoped library)", tr: "O notebook'ta %pip install ile sabitlenmiş (pinned) bir sürüm yüklemek (notebook-scoped library)" }
    ],
    answer: 3,
    explanation: {
      en: "Notebook-scoped libraries installed with %pip apply only to the current notebook session, so a pinned version can be used without changing the environment for other users. Uninstalling or using an init script changes the whole cluster, and Spark configs do not control Python package versions.",
      tr: "%pip ile yüklenen notebook-scoped kütüphaneler yalnızca mevcut notebook oturumuna uygulanır; böylece diğer kullanıcıların ortamı değişmeden sabitlenmiş bir sürüm kullanılabilir. Kaldırmak veya init script kullanmak tüm cluster'ı değiştirir, Spark config'leri ise Python paket sürümlerini kontrol etmez."
    },
    ref: "https://docs.databricks.com/aws/en/libraries/notebooks-python-libraries"
  },
  {
    id: "s6-014",
    section: 6,
    topic: "Library conflicts",
    difficulty: "hard",
    q: {
      en: "In the middle of a notebook, after requests had already been imported, the developer upgrades it as shown. Printing requests.__version__ still shows the old version. What should the developer do?",
      tr: "Bir notebook'un ortasında, requests zaten import edilmişken geliştirici onu gösterildiği gibi yükseltiyor. requests.__version__ yazdırıldığında hâlâ eski sürüm görünüyor. Geliştirici ne yapmalıdır?"
    },
    code: "%pip install requests==2.32.3\n\nimport requests\nprint(requests.__version__)",
    options: [
      { en: "Run %pip install again with the --force flag", tr: "%pip install'ı --force bayrağıyla tekrar çalıştırmak" },
      { en: "Restart the whole cluster from the compute UI", tr: "Compute UI'dan tüm cluster'ı yeniden başlatmak" },
      { en: "Call dbutils.library.restartPython() after the install, ideally placing %pip commands at the top of the notebook", tr: "Kurulumdan sonra dbutils.library.restartPython() çağırmak, tercihen %pip komutlarını notebook'un en üstüne koymak" },
      { en: "Use spark.sparkContext.addPyFile to reload the module", tr: "Modülü yeniden yüklemek için spark.sparkContext.addPyFile kullanmak" }
    ],
    answer: 2,
    explanation: {
      en: "The already-imported module stays loaded in the Python process, so the process must be restarted with dbutils.library.restartPython() to pick up the new version; putting %pip commands at the start of the notebook avoids the problem. Reinstalling does not reload the module, restarting the cluster is disruptive and would discard the notebook-scoped install, and addPyFile is for distributing files, not upgrading packages.",
      tr: "Zaten import edilmiş modül Python sürecinde yüklü kalır; yeni sürümü almak için süreç dbutils.library.restartPython() ile yeniden başlatılmalıdır; %pip komutlarını notebook'un başına koymak bu sorunu önler. Yeniden kurmak modülü yeniden yüklemez, cluster'ı yeniden başlatmak yıkıcıdır ve notebook-scoped kurulumu da siler, addPyFile ise paket yükseltmek için değil dosya dağıtmak içindir."
    },
    ref: "https://docs.databricks.com/aws/en/libraries/notebooks-python-libraries"
  },
  {
    id: "s6-015",
    section: 6,
    topic: "Job run monitoring",
    difficulty: "easy",
    q: {
      en: "A 12-task job has started failing intermittently over the past two weeks. The data engineer wants to see, at a glance, the status of every task across recent runs to spot which task fails repeatedly. Which view should they use?",
      tr: "12 task'lık bir job son iki haftadır aralıklı olarak başarısız olmaya başladı. Data engineer, hangi task'ın tekrar tekrar başarısız olduğunu fark etmek için son run'lar boyunca her task'ın durumunu bir bakışta görmek istiyor. Hangi görünümü kullanmalıdır?"
    },
    options: [
      { en: "The matrix view on the job's Runs tab", tr: "Job'ın Runs sekmesindeki matrix görünümü" },
      { en: "The Spark UI Executors tab", tr: "Spark UI Executors sekmesi" },
      { en: "The cluster's driver logs", tr: "Cluster'ın driver logları" },
      { en: "DESCRIBE HISTORY on the target table", tr: "Hedef tablo üzerinde DESCRIBE HISTORY" }
    ],
    answer: 0,
    explanation: {
      en: "The matrix view in the job's run history shows each task's status and duration for each run, making recurring failing tasks easy to spot. The Spark UI and driver logs cover one compute session at a time, and DESCRIBE HISTORY shows table versions, not task outcomes.",
      tr: "Job run geçmişindeki matrix görünümü, her run için her task'ın durumunu ve süresini gösterir; böylece tekrar eden başarısız task'lar kolayca fark edilir. Spark UI ve driver logları bir seferde tek bir compute oturumunu kapsar, DESCRIBE HISTORY ise task sonuçlarını değil tablo sürümlerini gösterir."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/monitor"
  },
  {
    id: "s6-016",
    section: 6,
    topic: "Job run monitoring",
    difficulty: "medium",
    q: {
      en: "A manager wants a SQL report comparing each job's run durations over the last 30 days with its historical baseline, across all jobs in the workspace. Which source should the data engineer query?",
      tr: "Bir yönetici, çalışma alanındaki tüm job'lar için her job'ın son 30 gündeki run sürelerini tarihsel referans değeriyle (baseline) karşılaştıran bir SQL raporu istiyor. Data engineer hangi kaynağı sorgulamalıdır?"
    },
    code: "SELECT job_id, period_start_time, period_end_time, result_state\nFROM ???\nWHERE period_start_time >= current_date() - INTERVAL 30 DAYS",
    options: [
      { en: "information_schema.tables", tr: "information_schema.tables" },
      { en: "system.lakeflow.job_run_timeline", tr: "system.lakeflow.job_run_timeline" },
      { en: "system.access.audit only", tr: "Yalnızca system.access.audit" },
      { en: "The Delta log of each target table", tr: "Her hedef tablonun Delta log'u" }
    ],
    answer: 1,
    explanation: {
      en: "The Lakeflow system tables, such as system.lakeflow.job_run_timeline (and job_task_run_timeline for tasks), record start/end times and result states for job runs and can be queried with SQL across jobs. information_schema describes catalog objects, the audit log focuses on user and service actions rather than run durations, and Delta logs only describe table changes.",
      tr: "system.lakeflow.job_run_timeline gibi Lakeflow system tabloları (task'lar için job_task_run_timeline), job run'larının başlangıç/bitiş zamanlarını ve sonuç durumlarını kaydeder ve tüm job'lar için SQL ile sorgulanabilir. information_schema catalog nesnelerini tanımlar, audit log run sürelerine değil kullanıcı ve servis eylemlerine odaklanır, Delta log'ları ise yalnızca tablo değişikliklerini açıklar."
    },
    ref: "https://docs.databricks.com/aws/en/admin/system-tables/jobs"
  },
  {
    id: "s6-017",
    section: 6,
    topic: "Task status and DAG",
    difficulty: "easy",
    q: {
      en: "In a job run's DAG view, the task build_gold shows the status Upstream failed and has no output or logs. What does this status indicate?",
      tr: "Bir job run'ın DAG görünümünde build_gold task'ı Upstream failed durumunu gösteriyor ve hiçbir çıktı veya log'u yok. Bu durum neyi gösterir?"
    },
    options: [
      { en: "build_gold started but crashed while reading upstream tables", tr: "build_gold başladı ancak upstream tabloları okurken çöktü" },
      { en: "The cluster for build_gold could not be started", tr: "build_gold için cluster başlatılamadı" },
      { en: "build_gold did not run because a task it depends on failed, so the root cause is upstream", tr: "build_gold çalışmadı çünkü bağlı olduğu bir task başarısız oldu; kök neden upstream'de" },
      { en: "build_gold timed out waiting for a file arrival trigger", tr: "build_gold bir file arrival trigger beklerken zaman aşımına uğradı" }
    ],
    answer: 2,
    explanation: {
      en: "Upstream failed means the task was never executed because a dependency failed and its Run if condition was not met, so the engineer should follow the DAG to the failed upstream task. A crash or cluster start error would be reported on build_gold itself, and triggers apply to the whole job, not individual tasks.",
      tr: "Upstream failed, bir bağımlılık başarısız olduğu ve Run if koşulu sağlanmadığı için task'ın hiç çalıştırılmadığı anlamına gelir; engineer DAG'i takip ederek başarısız upstream task'a gitmelidir. Bir çökme veya cluster başlatma hatası doğrudan build_gold üzerinde raporlanırdı; trigger'lar ise tek tek task'lara değil tüm job'a uygulanır."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/monitor"
  },
  {
    id: "s6-018",
    section: 6,
    topic: "Spark UI: GC time",
    difficulty: "hard",
    q: {
      en: "In the Spark UI Executors tab, GC Time is a large share of task time on most executors, and tasks slow down over the course of a stage without any skew. The job caches several large DataFrames it never reuses. What is the best first remedy?",
      tr: "Spark UI Executors sekmesinde GC Time, çoğu executor'da task süresinin büyük bir bölümünü oluşturuyor ve task'lar herhangi bir skew olmadan stage boyunca yavaşlıyor. Job, hiç yeniden kullanmadığı birkaç büyük DataFrame'i cache'liyor. En iyi ilk çözüm nedir?"
    },
    options: [
      { en: "Increase spark.driver.memory", tr: "spark.driver.memory değerini artırmak" },
      { en: "Add more cache() calls so data is read from memory", tr: "Veri bellekten okunsun diye daha fazla cache() çağrısı eklemek" },
      { en: "Apply salting to the join keys", tr: "Join anahtarlarına salting uygulamak" },
      { en: "Remove unneeded caching (or unpersist) and, if needed, use workers with more memory per core", tr: "Gereksiz cache'lemeyi kaldırmak (veya unpersist) ve gerekirse çekirdek başına daha fazla belleğe sahip worker'lar kullanmak" }
    ],
    answer: 3,
    explanation: {
      en: "High GC time signals executor memory pressure; freeing memory held by unused cached data and giving each core more memory reduces garbage collection. Driver memory does not relieve executors, extra caching increases the pressure, and salting addresses skew, which is not present here.",
      tr: "Yüksek GC süresi executor bellek baskısına işaret eder; kullanılmayan cache'lenmiş verinin tuttuğu belleği serbest bırakmak ve her çekirdeğe daha fazla bellek vermek garbage collection'ı azaltır. Driver belleği executor'ları rahatlatmaz, ek cache'leme baskıyı artırır, salting ise burada olmayan skew sorununu çözer."
    },
    ref: "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/spark-memory-issues"
  },
  {
    id: "s6-019",
    section: 6,
    topic: "Join optimization",
    difficulty: "medium",
    q: {
      en: "A 3 TB fact table is joined to a 40 MB country dimension table. The Spark UI shows a sort-merge join with a huge shuffle of the fact table. Which change best avoids shuffling the fact table?",
      tr: "3 TB'lık bir fact tablosu 40 MB'lık bir country boyut tablosuyla join ediliyor. Spark UI, fact tablosunun devasa bir shuffle'ı ile sort-merge join gösteriyor. Fact tablosunun shuffle edilmesini en iyi hangi değişiklik önler?"
    },
    code: "result = facts.join(countries, \"country_code\")",
    options: [
      { en: "facts.repartition(1).join(countries, \"country_code\")", tr: "facts.repartition(1).join(countries, \"country_code\")" },
      { en: "facts.join(broadcast(countries), \"country_code\")", tr: "facts.join(broadcast(countries), \"country_code\")" },
      { en: "facts.crossJoin(countries).filter(...)", tr: "facts.crossJoin(countries).filter(...)" },
      { en: "broadcast(facts).join(countries, \"country_code\")", tr: "broadcast(facts).join(countries, \"country_code\")" }
    ],
    answer: 1,
    explanation: {
      en: "Broadcasting the small dimension sends a copy to every executor, so the large fact table is joined locally without a shuffle; raising spark.sql.autoBroadcastJoinThreshold above the table size would have a similar effect. repartition(1) kills parallelism, a cross join explodes the row count, and broadcasting the 3 TB fact table would overload the driver and executors.",
      tr: "Küçük boyut tablosunu broadcast etmek her executor'a bir kopyasını gönderir; böylece büyük fact tablosu shuffle olmadan yerel olarak join edilir; spark.sql.autoBroadcastJoinThreshold değerini tablo boyutunun üstüne çıkarmak da benzer etki yapar. repartition(1) paralelliği yok eder, cross join satır sayısını patlatır, 3 TB'lık fact tablosunu broadcast etmek ise driver ve executor'ları aşırı yükler."
    },
    ref: "https://docs.databricks.com/aws/en/transform/join"
  },
  {
    id: "s6-020",
    section: 6,
    topic: "Liquid Clustering migration",
    difficulty: "hard",
    q: {
      en: "A managed Delta table is partitioned by customer_id, which has millions of distinct values. Queries are slow and the table has millions of tiny files. The team wants to fix the layout using current best practice. What should they do?",
      tr: "Bir managed Delta tablo, milyonlarca farklı değere sahip customer_id ile partition'lanmış. Sorgular yavaş ve tabloda milyonlarca küçük dosya var. Ekip, düzeni güncel en iyi uygulamayla düzeltmek istiyor. Ne yapmalıdırlar?"
    },
    options: [
      { en: "Recreate the table without partitioning using CLUSTER BY (customer_id), e.g. via CREATE OR REPLACE TABLE ... CLUSTER BY ... AS SELECT", tr: "Tabloyu partitioning olmadan CLUSTER BY (customer_id) ile yeniden oluşturmak, örn. CREATE OR REPLACE TABLE ... CLUSTER BY ... AS SELECT ile" },
      { en: "Run OPTIMIZE ... ZORDER BY (customer_id) on the existing partitioned table", tr: "Mevcut partition'lı tablo üzerinde OPTIMIZE ... ZORDER BY (customer_id) çalıştırmak" },
      { en: "Run ALTER TABLE ... CLUSTER BY (customer_id) while keeping the existing partitions", tr: "Mevcut partition'ları koruyarak ALTER TABLE ... CLUSTER BY (customer_id) çalıştırmak" },
      { en: "Add a second partition column such as event_date", tr: "event_date gibi ikinci bir partition sütunu eklemek" }
    ],
    answer: 0,
    explanation: {
      en: "Partitioning on a high-cardinality column creates tiny files; Liquid Clustering handles high-cardinality keys well, but it cannot be combined with partitioning, so the table must be rewritten without partitions using CLUSTER BY. ZORDER cannot fix per-partition small files across millions of partitions, ALTER TABLE ... CLUSTER BY is not allowed on a partitioned table, and adding another partition column makes the small-file problem worse.",
      tr: "Yüksek kardinaliteli bir sütunda partitioning küçük dosyalar oluşturur; Liquid Clustering yüksek kardinaliteli anahtarları iyi yönetir ancak partitioning ile birlikte kullanılamaz, bu yüzden tablo CLUSTER BY ile partition'sız olarak yeniden yazılmalıdır. ZORDER milyonlarca partition'daki küçük dosya sorununu çözemez, partition'lı bir tabloda ALTER TABLE ... CLUSTER BY'a izin verilmez, başka bir partition sütunu eklemek ise küçük dosya sorununu kötüleştirir."
    },
    ref: "https://docs.databricks.com/aws/en/delta/clustering"
  }
);
