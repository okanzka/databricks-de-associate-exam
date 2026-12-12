window.QB = window.QB || [];
window.QB.push(
  {
    id: "s2-001",
    section: 2,
    topic: "COPY INTO",
    difficulty: "easy",
    q: {
      en: "A nightly Lakeflow Jobs task runs the COPY INTO statement below against a landing folder that keeps all historical files. Yesterday's run loaded 40 files; today 5 new files arrived. What happens when today's run executes?",
      tr: "Gece çalışan bir Lakeflow Jobs görevi, tüm geçmiş dosyaları saklayan bir landing klasörüne karşı aşağıdaki COPY INTO ifadesini çalıştırıyor. Dünkü çalışma 40 dosya yükledi; bugün 5 yeni dosya geldi. Bugünkü çalışma yürütüldüğünde ne olur?"
    },
    code: "COPY INTO main.bronze.orders\nFROM '/Volumes/main/raw/landing/orders/'\nFILEFORMAT = CSV\nFORMAT_OPTIONS ('header' = 'true');",
    options: [
      { en: "All 45 files are loaded again, creating duplicates for the 40 old files", tr: "45 dosyanın tamamı yeniden yüklenir ve eski 40 dosya için kopyalar oluşur" },
      { en: "Only the 5 new files are loaded; already-loaded files are skipped", tr: "Yalnızca 5 yeni dosya yüklenir; daha önce yüklenen dosyalar atlanır" },
      { en: "The statement fails because the target table already contains data", tr: "Hedef tabloda zaten veri olduğu için ifade hata verir" },
      { en: "The table is truncated and all 45 files are reloaded from scratch", tr: "Tablo boşaltılır ve 45 dosyanın tamamı sıfırdan yeniden yüklenir" }
    ],
    answer: 1,
    explanation: {
      en: "COPY INTO is idempotent: it tracks which files have already been loaded into the target table and skips them on re-runs, so only the 5 new files are ingested. It does not reload old files (that requires the force option), it does not fail on non-empty tables, and it never truncates the target.",
      tr: "COPY INTO idempotent'tir: hedef tabloya hangi dosyaların yüklendiğini takip eder ve tekrar çalıştırmalarda bunları atlar; bu yüzden yalnızca 5 yeni dosya alınır. Eski dosyaları yeniden yüklemez (bunun için force seçeneği gerekir), dolu tablolarda hata vermez ve hedef tabloyu asla boşaltmaz."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  {
    id: "s2-002",
    section: 2,
    topic: "COPY INTO",
    difficulty: "medium",
    q: {
      en: "A data engineer discovered that a bug corrupted rows loaded by COPY INTO last week. After deleting those rows from the Delta table, they must re-ingest the same source files, which COPY INTO has already recorded as loaded. What should they add to the COPY INTO statement?",
      tr: "Bir veri mühendisi, geçen hafta COPY INTO ile yüklenen satırların bir hata nedeniyle bozulduğunu fark etti. Bu satırları Delta tablosundan sildikten sonra, COPY INTO'nun zaten yüklenmiş olarak kaydettiği aynı kaynak dosyaları yeniden almaları gerekiyor. COPY INTO ifadesine ne eklemeliler?"
    },
    options: [
      { en: "FORMAT_OPTIONS ('mergeSchema' = 'true')", tr: "FORMAT_OPTIONS ('mergeSchema' = 'true')" },
      { en: "FORMAT_OPTIONS ('ignoreCorruptFiles' = 'true')", tr: "FORMAT_OPTIONS ('ignoreCorruptFiles' = 'true')" },
      { en: "A VACUUM of the target table before the COPY INTO", tr: "COPY INTO'dan önce hedef tabloda bir VACUUM işlemi" },
      { en: "COPY_OPTIONS ('force' = 'true')", tr: "COPY_OPTIONS ('force' = 'true')" }
    ],
    answer: 3,
    explanation: {
      en: "Setting COPY_OPTIONS ('force' = 'true') disables idempotency so files are loaded regardless of whether they were loaded before. mergeSchema only controls schema merging, ignoreCorruptFiles skips unreadable files, and VACUUM removes old data files from the table but does not reset COPY INTO's file tracking.",
      tr: "COPY_OPTIONS ('force' = 'true') ayarı idempotency'yi devre dışı bırakır; dosyalar daha önce yüklenmiş olsa da yeniden yüklenir. mergeSchema yalnızca şema birleştirmeyi kontrol eder, ignoreCorruptFiles okunamayan dosyaları atlar, VACUUM ise tablodaki eski veri dosyalarını siler ama COPY INTO'nun dosya takibini sıfırlamaz."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  {
    id: "s2-003",
    section: 2,
    topic: "COPY INTO",
    difficulty: "medium",
    q: {
      en: "A vendor started adding a new column, loyalty_tier, to the Parquet files loaded into main.bronze.customers with COPY INTO. The engineer wants the target table to automatically gain the new column during the load. Which statement achieves this?",
      tr: "Bir tedarikçi, COPY INTO ile main.bronze.customers tablosuna yüklenen Parquet dosyalarına loyalty_tier adlı yeni bir sütun eklemeye başladı. Mühendis, yükleme sırasında hedef tablonun yeni sütunu otomatik olarak kazanmasını istiyor. Hangi ifade bunu sağlar?"
    },
    options: [
      { en: "COPY INTO main.bronze.customers FROM '/Volumes/main/raw/cust/' FILEFORMAT = PARQUET COPY_OPTIONS ('overwriteSchema' = 'true')", tr: "COPY INTO main.bronze.customers FROM '/Volumes/main/raw/cust/' FILEFORMAT = PARQUET COPY_OPTIONS ('overwriteSchema' = 'true')" },
      { en: "COPY INTO main.bronze.customers FROM '/Volumes/main/raw/cust/' FILEFORMAT = PARQUET FORMAT_OPTIONS ('inferSchema' = 'true')", tr: "COPY INTO main.bronze.customers FROM '/Volumes/main/raw/cust/' FILEFORMAT = PARQUET FORMAT_OPTIONS ('inferSchema' = 'true')" },
      { en: "COPY INTO main.bronze.customers FROM '/Volumes/main/raw/cust/' FILEFORMAT = PARQUET FORMAT_OPTIONS ('mergeSchema' = 'true') COPY_OPTIONS ('mergeSchema' = 'true')", tr: "COPY INTO main.bronze.customers FROM '/Volumes/main/raw/cust/' FILEFORMAT = PARQUET FORMAT_OPTIONS ('mergeSchema' = 'true') COPY_OPTIONS ('mergeSchema' = 'true')" },
      { en: "COPY INTO main.bronze.customers FROM '/Volumes/main/raw/cust/' FILEFORMAT = PARQUET COPY_OPTIONS ('force' = 'true')", tr: "COPY INTO main.bronze.customers FROM '/Volumes/main/raw/cust/' FILEFORMAT = PARQUET COPY_OPTIONS ('force' = 'true')" }
    ],
    answer: 2,
    explanation: {
      en: "In COPY INTO, FORMAT_OPTIONS ('mergeSchema' = 'true') merges schemas across the source files, and COPY_OPTIONS ('mergeSchema' = 'true') lets the target Delta table schema evolve to include new columns. overwriteSchema is not a COPY INTO copy option, inferSchema only affects type inference for formats like CSV, and force only reloads previously loaded files.",
      tr: "COPY INTO'da FORMAT_OPTIONS ('mergeSchema' = 'true') kaynak dosyalar arasındaki şemaları birleştirir, COPY_OPTIONS ('mergeSchema' = 'true') ise hedef Delta tablosunun şemasının yeni sütunları içerecek şekilde evrilmesine izin verir. overwriteSchema bir COPY INTO kopyalama seçeneği değildir, inferSchema yalnızca CSV gibi formatlarda tip çıkarımını etkiler, force ise yalnızca daha önce yüklenmiş dosyaları yeniden yükler."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  {
    id: "s2-004",
    section: 2,
    topic: "COPY INTO",
    difficulty: "medium",
    q: {
      en: "Raw CSV files land in an S3 bucket that an administrator has registered in Unity Catalog as the storage location of the external volume main.raw.landing. The team must load them with COPY INTO without configuring instance profiles or access keys on compute. Which FROM clause should the engineer use?",
      tr: "Ham CSV dosyaları, bir yöneticinin Unity Catalog'da main.raw.landing external volume'ünün depolama konumu olarak tanımladığı bir S3 bucket'ına düşüyor. Ekip, compute üzerinde instance profile veya erişim anahtarı yapılandırmadan bu dosyaları COPY INTO ile yüklemeli. Mühendis hangi FROM ifadesini kullanmalı?"
    },
    options: [
      { en: "FROM '/Volumes/main/raw/landing/invoices/'", tr: "FROM '/Volumes/main/raw/landing/invoices/'" },
      { en: "FROM 'dbfs:/mnt/landing/invoices/'", tr: "FROM 'dbfs:/mnt/landing/invoices/'" },
      { en: "FROM 'file:/tmp/landing/invoices/'", tr: "FROM 'file:/tmp/landing/invoices/'" },
      { en: "FROM main.raw.landing.invoices", tr: "FROM main.raw.landing.invoices" }
    ],
    answer: 0,
    explanation: {
      en: "Unity Catalog volumes expose governed cloud storage through the /Volumes/<catalog>/<schema>/<volume>/ path, and access is authorized by UC privileges (READ VOLUME) without per-cluster credentials. DBFS mounts are a legacy pattern outside UC governance, file:/ points to the local driver disk, and a three-level table-style name is not a valid file path for a volume.",
      tr: "Unity Catalog volume'leri, yönetilen bulut depolamayı /Volumes/<catalog>/<schema>/<volume>/ yolu üzerinden sunar ve erişim, cluster bazlı kimlik bilgileri olmadan UC yetkileriyle (READ VOLUME) yetkilendirilir. DBFS mount'ları UC yönetişimi dışındaki eski (legacy) bir yöntemdir, file:/ driver'ın yerel diskini gösterir, üç seviyeli tablo tarzı bir ad ise volume için geçerli bir dosya yolu değildir."
    },
    ref: "https://docs.databricks.com/aws/en/volumes/"
  },
  {
    id: "s2-005",
    section: 2,
    topic: "COPY INTO",
    difficulty: "easy",
    q: {
      en: "A landing folder contains files from several regions, such as sales_eu_2026-01-03.csv and sales_us_2026-01-03.csv. The engineer wants a COPY INTO load that only picks up the EU files. Which clause should be added?",
      tr: "Bir landing klasöründe sales_eu_2026-01-03.csv ve sales_us_2026-01-03.csv gibi birçok bölgeye ait dosya var. Mühendis yalnızca EU dosyalarını alan bir COPY INTO yüklemesi istiyor. Hangi ifade eklenmeli?"
    },
    code: "COPY INTO main.bronze.sales_eu\nFROM '/Volumes/main/raw/landing/sales/'\nFILEFORMAT = CSV\n-- ??? --\nFORMAT_OPTIONS ('header' = 'true');",
    options: [
      { en: "WHERE _metadata.file_name LIKE 'sales_eu_%'", tr: "WHERE _metadata.file_name LIKE 'sales_eu_%'" },
      { en: "COPY_OPTIONS ('fileFilter' = 'sales_eu_*')", tr: "COPY_OPTIONS ('fileFilter' = 'sales_eu_*')" },
      { en: "FORMAT_OPTIONS ('prefix' = 'sales_eu_')", tr: "FORMAT_OPTIONS ('prefix' = 'sales_eu_')" },
      { en: "PATTERN = 'sales_eu_*.csv'", tr: "PATTERN = 'sales_eu_*.csv'" }
    ],
    answer: 3,
    explanation: {
      en: "COPY INTO supports a PATTERN clause that takes a glob pattern to select which files in the source directory are loaded. COPY INTO has no WHERE clause, and fileFilter and prefix are not valid COPY_OPTIONS or FORMAT_OPTIONS keys.",
      tr: "COPY INTO, kaynak dizindeki hangi dosyaların yükleneceğini seçmek için glob deseni alan bir PATTERN ifadesini destekler. COPY INTO'da WHERE ifadesi yoktur; fileFilter ve prefix de geçerli COPY_OPTIONS veya FORMAT_OPTIONS anahtarları değildir."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  {
    id: "s2-006",
    section: 2,
    topic: "Choosing ingestion method",
    difficulty: "medium",
    q: {
      en: "A finance team of SQL analysts receives a few hundred CSV files per month in a Unity Catalog volume. They want to load new files on demand from a SQL warehouse, re-run the load safely without duplicates, and avoid managing streaming checkpoints. Which approach fits best?",
      tr: "SQL analistlerinden oluşan bir finans ekibi, ayda birkaç yüz CSV dosyasını bir Unity Catalog volume'ünde alıyor. Yeni dosyaları bir SQL warehouse üzerinden ihtiyaç anında yüklemek, yüklemeyi kopya oluşmadan güvenle tekrar çalıştırmak ve streaming checkpoint yönetmekten kaçınmak istiyorlar. Hangi yaklaşım en uygundur?"
    },
    options: [
      { en: "An Auto Loader stream in a notebook with file notification mode", tr: "Bir notebook'ta file notification modunda çalışan Auto Loader stream'i" },
      { en: "A COPY INTO statement run from the SQL warehouse", tr: "SQL warehouse üzerinden çalıştırılan bir COPY INTO ifadesi" },
      { en: "A Lakeflow Connect managed connector for the volume", tr: "Volume için bir Lakeflow Connect managed connector" },
      { en: "An INSERT INTO ... SELECT * FROM read_files() run each time", tr: "Her seferinde çalıştırılan INSERT INTO ... SELECT * FROM read_files()" }
    ],
    answer: 1,
    explanation: {
      en: "COPY INTO is a SQL command that works on SQL warehouses, is idempotent, and is well suited to thousands of files or fewer, without the streaming checkpoint management Auto Loader requires. Auto Loader is better for millions of files and continuous/incremental streams, managed connectors target SaaS apps and databases rather than files, and INSERT ... read_files() rereads all files each time and would create duplicates.",
      tr: "COPY INTO, SQL warehouse'larda çalışan, idempotent ve binlerce veya daha az dosya için uygun bir SQL komutudur; Auto Loader'ın gerektirdiği streaming checkpoint yönetimine ihtiyaç duymaz. Auto Loader milyonlarca dosya ve sürekli/artımlı (incremental) akışlar için daha uygundur, managed connector'lar dosyaları değil SaaS uygulamalarını ve veritabanlarını hedefler, INSERT ... read_files() ise her seferinde tüm dosyaları yeniden okur ve kopyalar oluşturur."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/copy-into/"
  },
  {
    id: "s2-007",
    section: 2,
    topic: "Auto Loader",
    difficulty: "easy",
    q: {
      en: "A data engineer needs to incrementally ingest new JSON files from a cloud storage path into a bronze Delta table using Auto Loader in Python. Which reader configuration is correct?",
      tr: "Bir veri mühendisi, Python'da Auto Loader kullanarak bir bulut depolama yolundaki yeni JSON dosyalarını artımlı olarak bronze bir Delta tablosuna almak istiyor. Hangi okuyucu (reader) yapılandırması doğrudur?"
    },
    options: [
      { en: "spark.readStream.format('cloudFiles').option('cloudFiles.format', 'json')", tr: "spark.readStream.format('cloudFiles').option('cloudFiles.format', 'json')" },
      { en: "spark.read.format('cloudFiles').option('cloudFiles.format', 'json')", tr: "spark.read.format('cloudFiles').option('cloudFiles.format', 'json')" },
      { en: "spark.readStream.format('json').option('autoLoader', 'true')", tr: "spark.readStream.format('json').option('autoLoader', 'true')" },
      { en: "spark.readStream.format('autoloader').option('format', 'json')", tr: "spark.readStream.format('autoloader').option('format', 'json')" }
    ],
    answer: 0,
    explanation: {
      en: "Auto Loader is a Structured Streaming source named cloudFiles, so it is used with spark.readStream.format('cloudFiles') and the file type is set with cloudFiles.format. It is not available through batch spark.read, there is no autoLoader option on the plain json source, and 'autoloader' is not a valid source name.",
      tr: "Auto Loader, cloudFiles adlı bir Structured Streaming kaynağıdır; bu yüzden spark.readStream.format('cloudFiles') ile kullanılır ve dosya tipi cloudFiles.format ile belirtilir. Batch spark.read ile kullanılamaz, düz json kaynağında autoLoader diye bir seçenek yoktur ve 'autoloader' geçerli bir kaynak adı değildir."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/"
  },
  {
    id: "s2-008",
    section: 2,
    topic: "Auto Loader",
    difficulty: "medium",
    q: {
      en: "An Auto Loader stream reads CSV files without a user-provided schema. What is the purpose of the cloudFiles.schemaLocation option in this setup?",
      tr: "Bir Auto Loader stream'i, kullanıcı tarafından verilmiş bir şema olmadan CSV dosyalarını okuyor. Bu kurulumda cloudFiles.schemaLocation seçeneğinin amacı nedir?"
    },
    options: [
      { en: "It stores the list of files already processed to guarantee exactly-once ingestion", tr: "Exactly-once alımı garanti etmek için işlenmiş dosyaların listesini saklar" },
      { en: "It defines where rows that fail schema validation are quarantined as files", tr: "Şema doğrulamasından geçemeyen satırların dosya olarak karantinaya alındığı yeri tanımlar" },
      { en: "It stores the inferred schema and its changes over time so the stream can track schema evolution", tr: "Çıkarılan şemayı ve zaman içindeki değişikliklerini saklar; böylece stream şema evrimini takip edebilir" },
      { en: "It points to a JSON file containing the schema the user must write manually", tr: "Kullanıcının elle yazması gereken şemayı içeren bir JSON dosyasını gösterir" }
    ],
    answer: 2,
    explanation: {
      en: "When Auto Loader infers the schema, it persists the inferred schema and subsequent versions in the schemaLocation directory, enabling schema inference across restarts and schema evolution. Tracking processed files is the job of the stream's checkpointLocation, malformed data goes to the _rescued_data column (or badRecordsPath), and schemaLocation is written by Auto Loader, not hand-authored.",
      tr: "Auto Loader şemayı çıkarırken, çıkarılan şemayı ve sonraki sürümlerini schemaLocation dizininde saklar; bu da yeniden başlatmalar arasında şema çıkarımını ve şema evrimini mümkün kılar. İşlenmiş dosyaları takip etmek stream'in checkpointLocation'ının işidir, hatalı veriler _rescued_data sütununa (veya badRecordsPath'e) gider ve schemaLocation elle yazılmaz, Auto Loader tarafından yazılır."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  {
    id: "s2-009",
    section: 2,
    topic: "Auto Loader schema evolution",
    difficulty: "medium",
    q: {
      en: "An Auto Loader stream uses schema inference with the default schema evolution mode. A new file arrives containing a column, discount_code, that is not in the current schema. What happens?",
      tr: "Bir Auto Loader stream'i, varsayılan şema evrimi modu ile şema çıkarımı kullanıyor. Mevcut şemada olmayan discount_code adlı bir sütun içeren yeni bir dosya geliyor. Ne olur?"
    },
    options: [
      { en: "The new column is silently dropped and the stream continues", tr: "Yeni sütun sessizce düşürülür ve stream devam eder" },
      { en: "The new column's values are written to _rescued_data and the schema never changes", tr: "Yeni sütunun değerleri _rescued_data'ya yazılır ve şema hiç değişmez" },
      { en: "The stream stops permanently until the schemaLocation directory is deleted", tr: "schemaLocation dizini silinene kadar stream kalıcı olarak durur" },
      { en: "The stream fails with an UnknownFieldException, the schema is updated, and a restart picks up the new column", tr: "Stream UnknownFieldException ile hata verir, şema güncellenir ve yeniden başlatmada yeni sütun alınır" }
    ],
    answer: 3,
    explanation: {
      en: "Without a provided schema the default mode is addNewColumns: Auto Loader stops the stream with an UnknownFieldException, adds the new column to the schema in schemaLocation, and the column is ingested after a restart (jobs with retries handle this automatically). Writing new columns to _rescued_data without evolving is rescue mode, ignoring them is none mode, and deleting the schemaLocation is never required.",
      tr: "Şema verilmediğinde varsayılan mod addNewColumns'tur: Auto Loader stream'i UnknownFieldException ile durdurur, yeni sütunu schemaLocation'daki şemaya ekler ve yeniden başlatmadan sonra sütun alınır (retry ayarlı job'lar bunu otomatik halleder). Yeni sütunları şemayı değiştirmeden _rescued_data'ya yazmak rescue modudur, onları yok saymak none modudur ve schemaLocation'ı silmek hiçbir zaman gerekmez."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  {
    id: "s2-010",
    section: 2,
    topic: "Auto Loader schema evolution",
    difficulty: "medium",
    q: {
      en: "An IoT team's Auto Loader stream must never fail because of unexpected fields, and the bronze table schema must stay fixed for downstream consumers. However, any unexpected fields must still be preserved for later analysis. Which cloudFiles.schemaEvolutionMode should be set?",
      tr: "Bir IoT ekibinin Auto Loader stream'i beklenmeyen alanlar yüzünden asla hata vermemeli ve bronze tablo şeması alt sistemler için sabit kalmalı. Ancak beklenmeyen alanlar daha sonra analiz edilmek üzere yine de korunmalı. Hangi cloudFiles.schemaEvolutionMode ayarlanmalı?"
    },
    options: [
      { en: "addNewColumns", tr: "addNewColumns" },
      { en: "rescue", tr: "rescue" },
      { en: "failOnNewColumns", tr: "failOnNewColumns" },
      { en: "none", tr: "none" }
    ],
    answer: 1,
    explanation: {
      en: "In rescue mode the schema is never evolved and the stream does not fail; all new columns are captured in the _rescued_data column. addNewColumns changes the schema and fails the stream once, failOnNewColumns stops the stream, and none ignores new columns without rescuing them unless a rescued data column is configured separately.",
      tr: "rescue modunda şema hiç evrilmez ve stream hata vermez; tüm yeni sütunlar _rescued_data sütununda yakalanır. addNewColumns şemayı değiştirir ve stream'i bir kez durdurur, failOnNewColumns stream'i durdurur, none ise ayrıca bir rescued data sütunu yapılandırılmadıkça yeni sütunları korumadan yok sayar."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  {
    id: "s2-011",
    section: 2,
    topic: "Auto Loader schema evolution",
    difficulty: "medium",
    q: {
      en: "A regulated pipeline must stop ingesting as soon as a source system adds an unapproved column, and must not change its schema until an engineer reviews the change and updates the schema. Which Auto Loader schema evolution mode meets this requirement?",
      tr: "Düzenlemeye tabi bir pipeline, kaynak sistem onaylanmamış bir sütun eklediği anda veri almayı durdurmalı ve bir mühendis değişikliği inceleyip şemayı güncelleyene kadar şemasını değiştirmemeli. Hangi Auto Loader şema evrimi modu bu gereksinimi karşılar?"
    },
    options: [
      { en: "failOnNewColumns", tr: "failOnNewColumns" },
      { en: "addNewColumns", tr: "addNewColumns" },
      { en: "rescue", tr: "rescue" },
      { en: "none", tr: "none" }
    ],
    answer: 0,
    explanation: {
      en: "failOnNewColumns makes the stream fail and keeps failing until the provided schema is updated or the offending file is removed; the schema is not evolved automatically. addNewColumns evolves the schema on its own after a restart, while rescue and none keep the stream running and therefore do not stop ingestion.",
      tr: "failOnNewColumns, stream'in hata vermesini sağlar ve verilen şema güncellenene veya sorunlu dosya kaldırılana kadar hata vermeye devam eder; şema otomatik olarak evrilmez. addNewColumns yeniden başlatmadan sonra şemayı kendiliğinden evriltir; rescue ve none ise stream'i çalışır tutar, dolayısıyla veri alımını durdurmaz."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  {
    id: "s2-012",
    section: 2,
    topic: "Auto Loader schema evolution",
    difficulty: "hard",
    q: {
      en: "The Auto Loader stream below supplies an explicit schema and sets no schema evolution or rescued data options. Later, source files start including an extra field, coupon. What happens to the coupon values?",
      tr: "Aşağıdaki Auto Loader stream'i açık (explicit) bir şema veriyor ve herhangi bir şema evrimi veya rescued data seçeneği ayarlamıyor. Daha sonra kaynak dosyalar ek bir coupon alanı içermeye başlıyor. coupon değerlerine ne olur?"
    },
    code: "schema = 'order_id BIGINT, amount DOUBLE, ts TIMESTAMP'\n(spark.readStream.format('cloudFiles')\n  .option('cloudFiles.format', 'json')\n  .schema(schema)\n  .load('/Volumes/main/raw/landing/orders/')\n  .writeStream\n  .option('checkpointLocation', '/Volumes/main/raw/chk/orders/')\n  .toTable('main.bronze.orders'))",
    options: [
      { en: "The stream fails with an UnknownFieldException and adds coupon to the schema", tr: "Stream UnknownFieldException ile hata verir ve coupon'u şemaya ekler" },
      { en: "The coupon values are captured automatically in a _rescued_data column", tr: "coupon değerleri otomatik olarak bir _rescued_data sütununda yakalanır" },
      { en: "The coupon field is ignored and the stream keeps running without rescuing it", tr: "coupon alanı yok sayılır ve stream onu korumadan çalışmaya devam eder" },
      { en: "The stream fails until cloudFiles.schemaLocation is added to the reader", tr: "Okuyucuya cloudFiles.schemaLocation eklenene kadar stream hata verir" }
    ],
    answer: 2,
    explanation: {
      en: "When a schema is provided, the default schemaEvolutionMode is none: new columns are ignored, the stream does not fail, and data is not rescued unless the rescuedDataColumn option is set. addNewColumns is only the default when no schema is provided, an automatic _rescued_data column is added when Auto Loader infers the schema, and schemaLocation is not required when an explicit schema is supplied.",
      tr: "Şema verildiğinde varsayılan schemaEvolutionMode none'dır: yeni sütunlar yok sayılır, stream hata vermez ve rescuedDataColumn seçeneği ayarlanmadıkça veri korunmaz. addNewColumns yalnızca şema verilmediğinde varsayılandır, otomatik _rescued_data sütunu Auto Loader şemayı çıkardığında eklenir ve açık şema verildiğinde schemaLocation zorunlu değildir."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  {
    id: "s2-013",
    section: 2,
    topic: "Auto Loader",
    difficulty: "medium",
    q: {
      en: "An Auto Loader stream with an inferred schema has amount typed as DOUBLE. One JSON record arrives with \"amount\": \"N/A\". What happens to this record by default?",
      tr: "Şeması çıkarılmış bir Auto Loader stream'inde amount sütunu DOUBLE tipinde. \"amount\": \"N/A\" değerine sahip bir JSON kaydı geliyor. Varsayılan olarak bu kayda ne olur?"
    },
    options: [
      { en: "The whole micro-batch fails with a cast error", tr: "Tüm micro-batch bir cast hatasıyla başarısız olur" },
      { en: "The row is loaded with amount as NULL and the original value is kept in _rescued_data", tr: "Satır amount NULL olarak yüklenir ve orijinal değer _rescued_data'da saklanır" },
      { en: "The row is silently dropped from the bronze table", tr: "Satır bronze tablodan sessizce düşürülür" },
      { en: "The amount column type is changed to STRING for the whole table", tr: "amount sütununun tipi tüm tablo için STRING olarak değiştirilir" }
    ],
    answer: 1,
    explanation: {
      en: "Auto Loader's rescued data column captures values that do not match the schema (such as type mismatches), so the row is still written with NULL in amount and the original value, along with the source file path, is stored in _rescued_data. The batch does not fail, the row is not dropped, and Auto Loader does not widen existing column types on its own.",
      tr: "Auto Loader'ın rescued data sütunu, şemaya uymayan değerleri (ör. tip uyuşmazlıkları) yakalar; bu nedenle satır amount NULL olarak yine yazılır ve orijinal değer, kaynak dosya yoluyla birlikte _rescued_data'da saklanır. Batch hata vermez, satır düşürülmez ve Auto Loader mevcut sütun tiplerini kendi başına genişletmez."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  {
    id: "s2-014",
    section: 2,
    topic: "Auto Loader",
    difficulty: "medium",
    q: {
      en: "An Auto Loader stream infers the schema of CSV files, but the engineer needs order_ts to be a TIMESTAMP and price to be DECIMAL(10,2), while all other columns should still be inferred. Which option should be added?",
      tr: "Bir Auto Loader stream'i CSV dosyalarının şemasını çıkarıyor; ancak mühendisin order_ts'nin TIMESTAMP, price'ın DECIMAL(10,2) olmasına ihtiyacı var ve diğer tüm sütunlar yine çıkarılmalı. Hangi seçenek eklenmeli?"
    },
    code: "(spark.readStream.format('cloudFiles')\n  .option('cloudFiles.format', 'csv')\n  .option('cloudFiles.schemaLocation', '/Volumes/main/raw/schemas/orders/')\n  # ??? \n  .load('/Volumes/main/raw/landing/orders/'))",
    options: [
      { en: ".schema('order_ts TIMESTAMP, price DECIMAL(10,2)')", tr: ".schema('order_ts TIMESTAMP, price DECIMAL(10,2)')" },
      { en: ".option('cloudFiles.inferColumnTypes', 'order_ts, price')", tr: ".option('cloudFiles.inferColumnTypes', 'order_ts, price')" },
      { en: ".option('cloudFiles.schemaEvolutionMode', 'order_ts TIMESTAMP')", tr: ".option('cloudFiles.schemaEvolutionMode', 'order_ts TIMESTAMP')" },
      { en: ".option('cloudFiles.schemaHints', 'order_ts TIMESTAMP, price DECIMAL(10,2)')", tr: ".option('cloudFiles.schemaHints', 'order_ts TIMESTAMP, price DECIMAL(10,2)')" }
    ],
    answer: 3,
    explanation: {
      en: "cloudFiles.schemaHints overrides the types of specific columns while Auto Loader still infers the rest. Passing .schema() with only two columns would replace inference entirely and drop all other columns, inferColumnTypes is a boolean flag, and schemaEvolutionMode accepts only mode names such as addNewColumns or rescue.",
      tr: "cloudFiles.schemaHints, belirli sütunların tiplerini geçersiz kılarken Auto Loader'ın geri kalanını çıkarmaya devam etmesini sağlar. Yalnızca iki sütunla .schema() vermek çıkarımı tamamen devre dışı bırakır ve diğer tüm sütunları dışarıda bırakır; inferColumnTypes boolean bir bayraktır, schemaEvolutionMode ise yalnızca addNewColumns veya rescue gibi mod adlarını kabul eder."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  {
    id: "s2-015",
    section: 2,
    topic: "Auto Loader",
    difficulty: "hard",
    q: {
      en: "After setting up Auto Loader with schema inference on JSON files, an engineer notices that every column in the bronze table, including numeric and boolean fields, has the STRING type. They want Auto Loader to infer real data types instead. What should they do?",
      tr: "JSON dosyalarında şema çıkarımlı Auto Loader kurduktan sonra bir mühendis, bronze tablodaki sayısal ve boolean alanlar dahil tüm sütunların STRING tipinde olduğunu fark ediyor. Auto Loader'ın gerçek veri tiplerini çıkarmasını istiyor. Ne yapmalı?"
    },
    options: [
      { en: "Set cloudFiles.inferColumnTypes to true", tr: "cloudFiles.inferColumnTypes değerini true yapmak" },
      { en: "Set cloudFiles.schemaEvolutionMode to addNewColumns", tr: "cloudFiles.schemaEvolutionMode değerini addNewColumns yapmak" },
      { en: "Switch from directory listing to file notification mode", tr: "Directory listing modundan file notification moduna geçmek" },
      { en: "Set the option multiLine to true on the reader", tr: "Okuyucuda multiLine seçeneğini true yapmak" }
    ],
    answer: 0,
    explanation: {
      en: "For text-based formats such as JSON and CSV, Auto Loader infers all top-level columns as strings by default to avoid type mismatch issues; setting cloudFiles.inferColumnTypes to true makes it infer exact types. The schema evolution mode only controls reaction to new columns, file detection mode only affects how new files are discovered, and multiLine controls whether a JSON record spans multiple lines.",
      tr: "JSON ve CSV gibi metin tabanlı formatlarda Auto Loader, tip uyuşmazlığı sorunlarını önlemek için varsayılan olarak tüm üst seviye sütunları string olarak çıkarır; cloudFiles.inferColumnTypes değerini true yapmak gerçek tiplerin çıkarılmasını sağlar. Şema evrimi modu yalnızca yeni sütunlara verilen tepkiyi, dosya algılama modu yalnızca yeni dosyaların nasıl bulunduğunu, multiLine ise bir JSON kaydının birden fazla satıra yayılıp yayılmadığını kontrol eder."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema"
  },
  {
    id: "s2-016",
    section: 2,
    topic: "Auto Loader",
    difficulty: "easy",
    q: {
      en: "Files arrive throughout the day, but the business only needs the bronze table refreshed every 2 hours. To save cost, the Auto Loader job should start on a schedule, process every new file available, and then shut down. Which trigger completes the code?",
      tr: "Dosyalar gün boyunca geliyor, ancak iş birimi bronze tablonun yalnızca 2 saatte bir güncellenmesine ihtiyaç duyuyor. Maliyetten tasarruf için Auto Loader job'ı zamanlanmış şekilde başlamalı, mevcut tüm yeni dosyaları işlemeli ve sonra kapanmalı. Kodu hangi trigger tamamlar?"
    },
    code: "(df.writeStream\n  .option('checkpointLocation', '/Volumes/main/raw/chk/events/')\n  .trigger(???)\n  .toTable('main.bronze.events'))",
    options: [
      { en: "processingTime='2 hours'", tr: "processingTime='2 hours'" },
      { en: "continuous='2 hours'", tr: "continuous='2 hours'" },
      { en: "availableNow=True", tr: "availableNow=True" },
      { en: "batch=True", tr: "batch=True" }
    ],
    answer: 2,
    explanation: {
      en: "trigger(availableNow=True) processes all data available when the query starts and then stops, which makes it ideal for scheduled incremental batch runs in Lakeflow Jobs. processingTime keeps the stream (and its compute) running indefinitely, continuous is a low-latency mode for an always-on query, and batch=True is not a valid trigger.",
      tr: "trigger(availableNow=True), sorgu başladığında mevcut olan tüm veriyi işler ve ardından durur; bu da onu Lakeflow Jobs'taki zamanlanmış artımlı batch çalışmaları için ideal kılar. processingTime stream'i (ve compute'u) süresiz çalışır tutar, continuous sürekli açık bir sorgu için düşük gecikmeli bir moddur, batch=True ise geçerli bir trigger değildir."
    },
    ref: "https://docs.databricks.com/aws/en/structured-streaming/triggers"
  },
  {
    id: "s2-017",
    section: 2,
    topic: "Auto Loader",
    difficulty: "hard",
    q: {
      en: "A legacy Auto Loader job uses trigger(once=True). After a long outage, 2 TB of files are waiting, and the single run fails with memory pressure even though cloudFiles.maxBytesPerTrigger is set. Why does replacing it with trigger(availableNow=True) help?",
      tr: "Eski bir Auto Loader job'ı trigger(once=True) kullanıyor. Uzun bir kesintiden sonra 2 TB dosya bekliyor ve cloudFiles.maxBytesPerTrigger ayarlı olmasına rağmen tek çalışma bellek baskısıyla başarısız oluyor. Bunu trigger(availableNow=True) ile değiştirmek neden yardımcı olur?"
    },
    options: [
      { en: "availableNow automatically enables Photon and doubles executor memory", tr: "availableNow otomatik olarak Photon'u etkinleştirir ve executor belleğini iki katına çıkarır" },
      { en: "availableNow processes the backlog in multiple micro-batches that respect rate limits, then stops", tr: "availableNow birikmiş veriyi rate limit'lere uyan birden fazla micro-batch'te işler, sonra durur" },
      { en: "availableNow skips files older than the last checkpoint to shrink the backlog", tr: "availableNow birikmiş veriyi küçültmek için son checkpoint'ten eski dosyaları atlar" },
      { en: "availableNow converts the stream into a COPY INTO statement under the hood", tr: "availableNow arka planda stream'i bir COPY INTO ifadesine dönüştürür" }
    ],
    answer: 1,
    explanation: {
      en: "trigger(once=True) processes everything in a single batch and ignores rate-limiting options, whereas availableNow splits the available data into multiple micro-batches honoring options like cloudFiles.maxFilesPerTrigger and maxBytesPerTrigger, then stops. Trigger.Once is deprecated in favor of availableNow. availableNow does not change compute settings, does not skip unprocessed files, and does not use COPY INTO.",
      tr: "trigger(once=True) her şeyi tek bir batch'te işler ve rate limit seçeneklerini yok sayar; availableNow ise mevcut veriyi cloudFiles.maxFilesPerTrigger ve maxBytesPerTrigger gibi seçeneklere uyan birden fazla micro-batch'e böler ve sonra durur. Trigger.Once, availableNow lehine kullanımdan kaldırılmıştır (deprecated). availableNow compute ayarlarını değiştirmez, işlenmemiş dosyaları atlamaz ve COPY INTO kullanmaz."
    },
    ref: "https://docs.databricks.com/aws/en/structured-streaming/triggers"
  },
  {
    id: "s2-018",
    section: 2,
    topic: "Auto Loader",
    difficulty: "medium",
    q: {
      en: "While cleaning up storage, an engineer deleted the checkpointLocation directory of a production Auto Loader stream but kept the target table and all source files. The stream is restarted with the same code. What is the most likely outcome?",
      tr: "Depolamayı temizlerken bir mühendis, üretimdeki bir Auto Loader stream'inin checkpointLocation dizinini sildi; ancak hedef tabloyu ve tüm kaynak dosyaları korudu. Stream aynı kodla yeniden başlatılıyor. En olası sonuç nedir?"
    },
    options: [
      { en: "Auto Loader reads the Delta transaction log of the target table and resumes exactly where it stopped", tr: "Auto Loader hedef tablonun Delta transaction log'unu okur ve tam kaldığı yerden devam eder" },
      { en: "The stream refuses to start until the original checkpoint is restored", tr: "Orijinal checkpoint geri yüklenene kadar stream başlamayı reddeder" },
      { en: "Only files that arrived after the deletion are processed", tr: "Yalnızca silme işleminden sonra gelen dosyalar işlenir" },
      { en: "All existing source files are treated as new and ingested again, creating duplicates", tr: "Mevcut tüm kaynak dosyalar yeni kabul edilir ve yeniden alınır; kopyalar oluşur" }
    ],
    answer: 3,
    explanation: {
      en: "Auto Loader tracks discovered and processed files in its checkpoint (a key-value store inside checkpointLocation), which is what provides exactly-once guarantees. With a fresh checkpoint it starts over and ingests all existing files again (unless options like includeExistingFiles say otherwise), duplicating data. It does not reconstruct state from the target table, it does not refuse to start, and by default it does not limit itself to only new arrivals.",
      tr: "Auto Loader, keşfettiği ve işlediği dosyaları checkpoint'inde (checkpointLocation içindeki bir key-value deposu) takip eder; exactly-once garantisini sağlayan budur. Yeni bir checkpoint ile baştan başlar ve (includeExistingFiles gibi seçenekler aksini söylemedikçe) mevcut tüm dosyaları yeniden alır, veri kopyalanır. Durumu hedef tablodan yeniden oluşturmaz, başlamayı reddetmez ve varsayılan olarak kendini yalnızca yeni gelen dosyalarla sınırlamaz."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/"
  },
  {
    id: "s2-019",
    section: 2,
    topic: "Auto Loader",
    difficulty: "medium",
    q: {
      en: "An Auto Loader stream monitors a bucket prefix that already holds tens of millions of files, with thousands more arriving every hour. Each micro-batch spends most of its time listing the directory. Which change most directly reduces this overhead?",
      tr: "Bir Auto Loader stream'i, halihazırda on milyonlarca dosya bulunan ve her saat binlercesi daha gelen bir bucket önekini izliyor. Her micro-batch zamanının çoğunu dizini listelemekle geçiriyor. Bu yükü en doğrudan hangi değişiklik azaltır?"
    },
    options: [
      { en: "Switch to file notification mode (or file events on the external location) instead of directory listing", tr: "Directory listing yerine file notification moduna (veya external location üzerindeki file events'e) geçmek" },
      { en: "Increase spark.sql.shuffle.partitions so listing runs in parallel", tr: "Listeleme paralel çalışsın diye spark.sql.shuffle.partitions değerini artırmak" },
      { en: "Replace Auto Loader with spark.readStream.format('json') on the same path", tr: "Aynı yolda Auto Loader yerine spark.readStream.format('json') kullanmak" },
      { en: "Set cloudFiles.schemaEvolutionMode to none", tr: "cloudFiles.schemaEvolutionMode değerini none yapmak" }
    ],
    answer: 0,
    explanation: {
      en: "File notification mode (and the newer managed file events on Unity Catalog external locations) uses cloud notification services to discover new files, avoiding repeated listing of very large directories. Shuffle partitions affect joins and aggregations rather than file discovery, the plain file streaming source lists directories even less efficiently, and schema evolution mode has nothing to do with file discovery.",
      tr: "File notification modu (ve Unity Catalog external location'larındaki daha yeni managed file events), yeni dosyaları keşfetmek için bulut bildirim servislerini kullanır ve çok büyük dizinlerin tekrar tekrar listelenmesini önler. Shuffle partition'ları dosya keşfini değil join ve aggregation'ları etkiler, düz dosya streaming kaynağı dizinleri daha da verimsiz listeler, şema evrimi modunun ise dosya keşfiyle ilgisi yoktur."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/file-detection-modes"
  },
  {
    id: "s2-020",
    section: 2,
    topic: "Lakeflow Connect",
    difficulty: "easy",
    q: {
      en: "A sales operations team wants Salesforce objects (Accounts, Opportunities) ingested into Unity Catalog tables every few hours with incremental updates, minimal custom code, and no third-party tool to license. Which option should the data engineer choose?",
      tr: "Bir satış operasyonları ekibi, Salesforce nesnelerinin (Accounts, Opportunities) birkaç saatte bir artımlı güncellemelerle, minimum özel kodla ve lisanslanacak üçüncü taraf bir araç olmadan Unity Catalog tablolarına alınmasını istiyor. Veri mühendisi hangi seçeneği seçmeli?"
    },
    options: [
      { en: "Export CSVs from Salesforce daily and load them with COPY INTO", tr: "Salesforce'tan her gün CSV dışa aktarıp COPY INTO ile yüklemek" },
      { en: "Point Auto Loader at the Salesforce instance URL", tr: "Auto Loader'ı Salesforce instance URL'ine yönlendirmek" },
      { en: "Use the Lakeflow Connect managed connector for Salesforce", tr: "Salesforce için Lakeflow Connect managed connector kullanmak" },
      { en: "Write a JDBC read against Salesforce in an all-purpose cluster notebook", tr: "All-purpose cluster notebook'unda Salesforce'a karşı bir JDBC okuması yazmak" }
    ],
    answer: 2,
    explanation: {
      en: "Lakeflow Connect managed connectors provide fully managed, incremental ingestion from SaaS applications like Salesforce into Unity Catalog, configured through the UI or API with no custom code. Manual CSV exports are fragile and not incremental, Auto Loader only reads files from cloud storage, and Salesforce is not a JDBC database that a notebook should be scraping.",
      tr: "Lakeflow Connect managed connector'ları, Salesforce gibi SaaS uygulamalarından Unity Catalog'a tamamen yönetilen, artımlı veri alımı sağlar ve özel kod olmadan UI veya API ile yapılandırılır. Elle CSV dışa aktarımı kırılgandır ve artımlı değildir, Auto Loader yalnızca bulut depolamadaki dosyaları okur, Salesforce ise bir notebook'tan JDBC ile çekilecek bir veritabanı değildir."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/"
  },
  {
    id: "s2-021",
    section: 2,
    topic: "Lakeflow Connect",
    difficulty: "hard",
    q: {
      en: "A company wants to replicate inserts, updates, and deletes from an on-premises SQL Server OLTP database into Unity Catalog using a Lakeflow Connect managed connector. Which statement correctly describes this setup?",
      tr: "Bir şirket, şirket içi (on-premises) bir SQL Server OLTP veritabanındaki insert, update ve delete işlemlerini Lakeflow Connect managed connector kullanarak Unity Catalog'a çoğaltmak istiyor. Hangi ifade bu kurulumu doğru tanımlar?"
    },
    options: [
      { en: "The connector reads full table snapshots over ODBC each run, so no source configuration is needed", tr: "Connector her çalışmada ODBC üzerinden tam tablo anlık görüntüleri okur, bu nedenle kaynakta yapılandırma gerekmez" },
      { en: "The connector requires the tables to be exported to Parquet files in a volume first", tr: "Connector, tabloların önce bir volume'de Parquet dosyalarına aktarılmasını gerektirir" },
      { en: "The connector writes directly into the SQL Server transaction log to mark replicated rows", tr: "Connector, çoğaltılan satırları işaretlemek için doğrudan SQL Server transaction log'una yazar" },
      { en: "An ingestion gateway extracts changes using CDC or change tracking on the source, and an ingestion pipeline applies them to streaming tables", tr: "Bir ingestion gateway kaynakta CDC veya change tracking kullanarak değişiklikleri çıkarır, bir ingestion pipeline da bunları streaming table'lara uygular" }
    ],
    answer: 3,
    explanation: {
      en: "Managed database connectors such as SQL Server use an ingestion gateway that connects to the source and captures changes (requiring CDC or change tracking to be enabled), staging them in a Unity Catalog volume, plus an ingestion pipeline that applies the changes to destination streaming tables. They are incremental rather than full snapshots each run, they do not require a manual Parquet export, and they only read from the source.",
      tr: "SQL Server gibi managed veritabanı connector'ları, kaynağa bağlanıp değişiklikleri yakalayan (CDC veya change tracking etkin olmalı) ve bunları bir Unity Catalog volume'ünde ara depolayan bir ingestion gateway ile değişiklikleri hedef streaming table'lara uygulayan bir ingestion pipeline kullanır. Her çalışmada tam snapshot değil artımlı çalışırlar, elle Parquet dışa aktarımı gerektirmezler ve kaynaktan yalnızca okurlar."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/sql-server-pipeline"
  },
  {
    id: "s2-022",
    section: 2,
    topic: "Lakeflow Connect",
    difficulty: "medium",
    q: {
      en: "A team is comparing Lakeflow Connect standard connectors with managed connectors. Which statement correctly describes the difference?",
      tr: "Bir ekip, Lakeflow Connect standard connector'larını managed connector'larla karşılaştırıyor. Hangi ifade farkı doğru tanımlar?"
    },
    options: [
      { en: "Standard connectors are only for batch loads, while managed connectors are only for streaming", tr: "Standard connector'lar yalnızca batch yüklemeler, managed connector'lar ise yalnızca streaming içindir" },
      { en: "Standard connectors (e.g., cloud storage via Auto Loader, Kafka) give more control and are used in your own pipelines; managed connectors are fully managed, UI-driven ingestion for SaaS apps and databases", tr: "Standard connector'lar (ör. Auto Loader ile bulut depolama, Kafka) daha fazla kontrol verir ve kendi pipeline'larınızda kullanılır; managed connector'lar SaaS uygulamaları ve veritabanları için tamamen yönetilen, UI odaklı veri alımıdır" },
      { en: "Standard connectors are third-party tools bought through Partner Connect, while managed connectors are built by Databricks", tr: "Standard connector'lar Partner Connect üzerinden satın alınan üçüncü taraf araçlardır, managed connector'lar ise Databricks tarafından geliştirilir" },
      { en: "Standard connectors bypass Unity Catalog, while managed connectors write to Unity Catalog tables", tr: "Standard connector'lar Unity Catalog'u atlar, managed connector'lar ise Unity Catalog tablolarına yazar" }
    ],
    answer: 1,
    explanation: {
      en: "Lakeflow Connect standard connectors cover sources like cloud object storage (Auto Loader), Kafka, Kinesis and similar, and are used within your own declarative pipelines or jobs with more customization. Managed connectors provide simple, fully managed ingestion from SaaS applications and databases. Both support incremental ingestion and Unity Catalog governance, and partner tools such as Fivetran are separate from Lakeflow Connect.",
      tr: "Lakeflow Connect standard connector'ları bulut nesne depolama (Auto Loader), Kafka, Kinesis ve benzeri kaynakları kapsar ve daha fazla özelleştirme ile kendi declarative pipeline'larınızda veya job'larınızda kullanılır. Managed connector'lar ise SaaS uygulamaları ve veritabanlarından basit, tamamen yönetilen veri alımı sağlar. Her ikisi de artımlı veri alımını ve Unity Catalog yönetişimini destekler; Fivetran gibi partner araçları ise Lakeflow Connect'ten ayrıdır."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/overview"
  },
  {
    id: "s2-023",
    section: 2,
    topic: "File upload",
    difficulty: "easy",
    q: {
      en: "An analyst has a small CSV file on their laptop with a one-time product category mapping and needs it as a Unity Catalog table for a join today. No recurring load is expected. What is the simplest approach?",
      tr: "Bir analistin dizüstü bilgisayarında tek seferlik ürün kategori eşlemesi içeren küçük bir CSV dosyası var ve bugün bir join için bunu bir Unity Catalog tablosu olarak kullanması gerekiyor. Tekrarlayan bir yükleme beklenmiyor. En basit yaklaşım nedir?"
    },
    options: [
      { en: "Use the workspace's file upload UI to create a table (or upload into a volume) from the CSV", tr: "Workspace'in dosya yükleme arayüzünü kullanarak CSV'den bir tablo oluşturmak (veya bir volume'e yüklemek)" },
      { en: "Configure a Lakeflow Connect managed connector pointing at the laptop", tr: "Dizüstü bilgisayarı gösteren bir Lakeflow Connect managed connector yapılandırmak" },
      { en: "Build an Auto Loader stream with file notification mode for the file", tr: "Dosya için file notification modunda bir Auto Loader stream'i kurmak" },
      { en: "Set up a Fivetran connector through Partner Connect", tr: "Partner Connect üzerinden bir Fivetran connector'ı kurmak" }
    ],
    answer: 0,
    explanation: {
      en: "For small, one-off local files, the built-in upload UI lets users create or modify a Delta table, or upload files into a Unity Catalog volume, in a few clicks. Managed connectors target SaaS apps and databases, Auto Loader is for recurring file arrival in cloud storage, and a partner ingestion tool is overkill for a single local file.",
      tr: "Küçük, tek seferlik yerel dosyalar için yerleşik yükleme arayüzü, kullanıcıların birkaç tıklamayla bir Delta tablosu oluşturmasına veya değiştirmesine ya da dosyaları bir Unity Catalog volume'üne yüklemesine olanak tanır. Managed connector'lar SaaS uygulamaları ve veritabanlarını hedefler, Auto Loader bulut depolamaya düzenli dosya gelişi içindir, partner bir veri alım aracı ise tek bir yerel dosya için gereğinden fazladır."
    },
    ref: "https://docs.databricks.com/aws/en/ingestion/file-upload/"
  },
  {
    id: "s2-024",
    section: 2,
    topic: "JDBC/REST from notebooks",
    difficulty: "medium",
    q: {
      en: "A notebook reads a 500-million-row PostgreSQL table over JDBC, but the Spark UI shows the read runs as a single task. The table has a numeric, evenly distributed primary key, id. What change parallelizes the read?",
      tr: "Bir notebook, 500 milyon satırlık bir PostgreSQL tablosunu JDBC üzerinden okuyor; ancak Spark UI okumanın tek bir task olarak çalıştığını gösteriyor. Tabloda sayısal ve eşit dağılmış bir birincil anahtar olan id var. Okumayı hangi değişiklik paralelleştirir?"
    },
    code: "df = (spark.read.format('jdbc')\n  .option('url', jdbc_url)\n  .option('dbtable', 'public.transactions')\n  .option('user', user)\n  .option('password', pwd)\n  .load())",
    options: [
      { en: "Call df.repartition(64) right after load()", tr: "load()'dan hemen sonra df.repartition(64) çağırmak" },
      { en: "Add .option('fetchsize', '64') only", tr: "Yalnızca .option('fetchsize', '64') eklemek" },
      { en: "Add partitionColumn='id', lowerBound, upperBound, and numPartitions options", tr: "partitionColumn='id', lowerBound, upperBound ve numPartitions seçeneklerini eklemek" },
      { en: "Set spark.sql.shuffle.partitions to 64 before reading", tr: "Okumadan önce spark.sql.shuffle.partitions değerini 64 yapmak" }
    ],
    answer: 2,
    explanation: {
      en: "Spark splits a JDBC read into parallel queries only when partitionColumn, lowerBound, upperBound, and numPartitions are specified together; the bounds define stride ranges over the partition column. Repartitioning after load still reads everything through one connection first, fetchsize only controls rows per round trip, and shuffle partitions apply to shuffles, not to source reads.",
      tr: "Spark, bir JDBC okumasını yalnızca partitionColumn, lowerBound, upperBound ve numPartitions birlikte belirtildiğinde paralel sorgulara böler; sınırlar, partition sütunu üzerindeki aralıkları belirler. load() sonrası repartition, veriyi önce yine tek bağlantıdan okur, fetchsize yalnızca her gidiş-dönüşteki satır sayısını kontrol eder, shuffle partition'ları ise kaynak okumalarını değil shuffle'ları etkiler."
    },
    ref: "https://docs.databricks.com/aws/en/connect/external-systems/jdbc"
  },
  {
    id: "s2-025",
    section: 2,
    topic: "JDBC/REST from notebooks",
    difficulty: "easy",
    q: {
      en: "A notebook scheduled as a Lakeflow Jobs task connects to an external MySQL database over JDBC. Security policy forbids storing the database password in code or job parameters. How should the notebook obtain the password?",
      tr: "Lakeflow Jobs görevi olarak zamanlanmış bir notebook, JDBC üzerinden harici bir MySQL veritabanına bağlanıyor. Güvenlik politikası, veritabanı parolasının kodda veya job parametrelerinde saklanmasını yasaklıyor. Notebook parolayı nasıl almalı?"
    },
    options: [
      { en: "Read it from a widget whose default value contains the password", tr: "Varsayılan değeri parolayı içeren bir widget'tan okumak" },
      { en: "Store it in a Delta table and SELECT it at runtime", tr: "Bir Delta tablosunda saklayıp çalışma zamanında SELECT ile almak" },
      { en: "Hard-code it in a separate notebook and use %run to import it", tr: "Ayrı bir notebook'a sabit yazıp %run ile içe aktarmak" },
      { en: "Retrieve it with dbutils.secrets.get(scope, key) from a secret scope", tr: "Bir secret scope'tan dbutils.secrets.get(scope, key) ile almak" }
    ],
    answer: 3,
    explanation: {
      en: "Databricks secrets store credentials in secret scopes with access control, and dbutils.secrets.get retrieves them at runtime while redacting the value in notebook output. Widget defaults, Delta tables, and hard-coded values in another notebook all expose the password in plain text to anyone who can read them.",
      tr: "Databricks secrets, kimlik bilgilerini erişim kontrollü secret scope'larda saklar; dbutils.secrets.get bunları çalışma zamanında alır ve notebook çıktısında değeri gizler (redact). Widget varsayılanları, Delta tabloları ve başka bir notebook'a sabit yazılmış değerler, parolayı okuyabilen herkese düz metin olarak açığa çıkarır."
    },
    ref: "https://docs.databricks.com/aws/en/security/secrets/"
  },
  {
    id: "s2-026",
    section: 2,
    topic: "JDBC/REST from notebooks",
    difficulty: "medium",
    q: {
      en: "A logistics partner exposes shipment status only through a paginated REST API (JSON responses); no Lakeflow Connect managed connector exists for it. The data must land in a bronze Delta table every hour with automatic retries on failure. Which design is most appropriate?",
      tr: "Bir lojistik ortağı, gönderi durumlarını yalnızca sayfalı (paginated) bir REST API (JSON yanıtlar) üzerinden sunuyor; bunun için bir Lakeflow Connect managed connector yok. Veri her saat, hata durumunda otomatik yeniden denemelerle bronze bir Delta tablosuna düşmeli. En uygun tasarım hangisidir?"
    },
    options: [
      { en: "Point Auto Loader with cloudFiles.format = 'json' directly at the API endpoint URL", tr: "cloudFiles.format = 'json' ile Auto Loader'ı doğrudan API endpoint URL'ine yönlendirmek" },
      { en: "A notebook that calls the API (credentials from secrets), builds a DataFrame and appends to Delta, scheduled hourly as a Lakeflow Jobs task with retries", tr: "API'yi çağıran (kimlik bilgileri secrets'tan), bir DataFrame oluşturup Delta'ya ekleyen ve retry ayarlı, saatlik bir Lakeflow Jobs görevi olarak zamanlanan bir notebook" },
      { en: "A COPY INTO statement with FROM 'https://api.partner.com/shipments'", tr: "FROM 'https://api.partner.com/shipments' içeren bir COPY INTO ifadesi" },
      { en: "A materialized view defined as SELECT * FROM the API URL", tr: "API URL'inden SELECT * olarak tanımlanmış bir materialized view" }
    ],
    answer: 1,
    explanation: {
      en: "For custom REST sources without a managed connector, a common pattern is a notebook (or Python script) that calls the API, handles pagination, converts the responses to a DataFrame, and writes to a Delta table, orchestrated by Lakeflow Jobs with schedules and retry policies. Auto Loader and COPY INTO read files from cloud storage paths, not HTTP APIs, and a materialized view cannot query a REST endpoint.",
      tr: "Managed connector'ı olmayan özel REST kaynakları için yaygın desen; API'yi çağıran, sayfalamayı yöneten, yanıtları DataFrame'e dönüştüren ve bir Delta tablosuna yazan bir notebook (veya Python script) ile bunun zamanlama ve retry politikalarıyla Lakeflow Jobs tarafından orkestre edilmesidir. Auto Loader ve COPY INTO, HTTP API'lerinden değil bulut depolama yollarındaki dosyalardan okur; materialized view ise bir REST endpoint'ini sorgulayamaz."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/"
  },
  {
    id: "s2-027",
    section: 2,
    topic: "Choosing ingestion method",
    difficulty: "medium",
    q: {
      en: "A marketing team needs data from a niche advertising SaaS platform that has no Lakeflow Connect managed connector. They prefer a hosted, low-code tool with a prebuilt connector over writing and maintaining API code. Which option fits best?",
      tr: "Bir pazarlama ekibinin, Lakeflow Connect managed connector'ı olmayan niş bir reklam SaaS platformundan veriye ihtiyacı var. API kodu yazıp bakımını yapmak yerine hazır connector'ı olan barındırılan, low-code bir aracı tercih ediyorlar. Hangi seçenek en uygundur?"
    },
    options: [
      { en: "Use a partner ingestion tool such as Fivetran, connected through Partner Connect", tr: "Partner Connect üzerinden bağlanan Fivetran gibi bir partner veri alım aracı kullanmak" },
      { en: "Use COPY INTO with FILEFORMAT = JSON against the SaaS login page", tr: "SaaS giriş sayfasına karşı FILEFORMAT = JSON ile COPY INTO kullanmak" },
      { en: "Use Auto Loader in file notification mode subscribed to the SaaS platform", tr: "SaaS platformuna abone olan file notification modunda Auto Loader kullanmak" },
      { en: "Use the Salesforce managed connector, since all SaaS sources share the same API", tr: "Tüm SaaS kaynakları aynı API'yi paylaştığı için Salesforce managed connector'ını kullanmak" }
    ],
    answer: 0,
    explanation: {
      en: "When no native managed connector exists and the team wants a hosted, prebuilt connector, partner ingestion tools such as Fivetran (easily connected through Partner Connect) are the intended choice. COPY INTO and Auto Loader only read files from cloud storage, and each managed connector is specific to its source, so the Salesforce connector cannot read other SaaS platforms.",
      tr: "Yerel bir managed connector olmadığında ve ekip barındırılan, hazır bir connector istediğinde, Fivetran gibi partner veri alım araçları (Partner Connect ile kolayca bağlanır) amaçlanan seçimdir. COPY INTO ve Auto Loader yalnızca bulut depolamadaki dosyaları okur; her managed connector kendi kaynağına özeldir, dolayısıyla Salesforce connector'ı başka SaaS platformlarını okuyamaz."
    },
    ref: "https://docs.databricks.com/aws/en/partner-connect/"
  },
  {
    id: "s2-028",
    section: 2,
    topic: "Semi-structured data",
    difficulty: "medium",
    q: {
      en: "The table main.bronze.events has a column payload of type VARIANT holding JSON such as {\"device\": {\"id\": \"A-17\", \"temp\": 21.5}}. Which query returns the device id as a STRING and the temperature as a DOUBLE?",
      tr: "main.bronze.events tablosunda {\"device\": {\"id\": \"A-17\", \"temp\": 21.5}} gibi JSON tutan VARIANT tipinde bir payload sütunu var. Hangi sorgu cihaz id'sini STRING, sıcaklığı DOUBLE olarak döndürür?"
    },
    code: "DESCRIBE main.bronze.events;\n-- event_id   BIGINT\n-- payload    VARIANT\n-- ingest_ts  TIMESTAMP",
    options: [
      { en: "SELECT payload->device->id AS id, payload->device->temp AS temp FROM main.bronze.events", tr: "SELECT payload->device->id AS id, payload->device->temp AS temp FROM main.bronze.events" },
      { en: "SELECT payload.device.id AS id, payload.device.temp AS temp FROM main.bronze.events", tr: "SELECT payload.device.id AS id, payload.device.temp AS temp FROM main.bronze.events" },
      { en: "SELECT payload:device.id::string AS id, payload:device.temp::double AS temp FROM main.bronze.events", tr: "SELECT payload:device.id::string AS id, payload:device.temp::double AS temp FROM main.bronze.events" },
      { en: "SELECT explode(payload).device.id AS id, explode(payload).device.temp AS temp FROM main.bronze.events", tr: "SELECT explode(payload).device.id AS id, explode(payload).device.temp AS temp FROM main.bronze.events" }
    ],
    answer: 2,
    explanation: {
      en: "Databricks SQL uses the colon operator to start a path into a VARIANT (or JSON string) column, dot notation for nested fields, and :: to cast the extracted value to a type. The -> operator is PostgreSQL syntax, plain dot notation without the colon is struct field access and does not navigate a VARIANT, and explode is for arrays and maps, not for navigating an object.",
      tr: "Databricks SQL, VARIANT (veya JSON string) sütununda bir yol başlatmak için iki nokta (:) operatörünü, iç içe alanlar için nokta notasyonunu ve çıkarılan değeri bir tipe dönüştürmek için :: operatörünü kullanır. -> operatörü PostgreSQL söz dizimidir, iki nokta olmadan düz nokta notasyonu struct alan erişimidir ve bir VARIANT içinde gezinmez, explode ise bir nesnede gezinmek için değil diziler ve map'ler içindir."
    },
    ref: "https://docs.databricks.com/aws/en/semi-structured/variant"
  },
  {
    id: "s2-029",
    section: 2,
    topic: "Semi-structured data",
    difficulty: "hard",
    q: {
      en: "A bronze table stores raw JSON in a STRING column named raw. The engineer wants to convert it into a typed STRUCT column without typing the schema by hand, deriving it from a representative sample record. Which expression is correct?",
      tr: "Bir bronze tablo, ham JSON'u raw adlı bir STRING sütununda saklıyor. Mühendis, şemayı elle yazmadan, temsili bir örnek kayıttan türeterek bunu tipli bir STRUCT sütununa dönüştürmek istiyor. Hangi ifade doğrudur?"
    },
    code: "-- sample record:\n-- {\"order_id\": 1, \"items\": [{\"sku\": \"X1\", \"qty\": 2}]}\nSELECT ??? AS order\nFROM main.bronze.orders_raw;",
    options: [
      { en: "from_json(raw, schema_of_json(raw))", tr: "from_json(raw, schema_of_json(raw))" },
      { en: "to_json(raw, schema_of_json('{\"order_id\": 1, \"items\": [{\"sku\": \"X1\", \"qty\": 2}]}'))", tr: "to_json(raw, schema_of_json('{\"order_id\": 1, \"items\": [{\"sku\": \"X1\", \"qty\": 2}]}'))" },
      { en: "parse_json(raw, schema_of_json('{\"order_id\": 1, \"items\": [{\"sku\": \"X1\", \"qty\": 2}]}'))", tr: "parse_json(raw, schema_of_json('{\"order_id\": 1, \"items\": [{\"sku\": \"X1\", \"qty\": 2}]}'))" },
      { en: "from_json(raw, schema_of_json('{\"order_id\": 1, \"items\": [{\"sku\": \"X1\", \"qty\": 2}]}'))", tr: "from_json(raw, schema_of_json('{\"order_id\": 1, \"items\": [{\"sku\": \"X1\", \"qty\": 2}]}'))" }
    ],
    answer: 3,
    explanation: {
      en: "from_json parses a JSON string into a STRUCT using a schema, and schema_of_json derives a DDL schema from a sample JSON string, which must be a constant literal rather than a column reference. Passing the raw column to schema_of_json fails because the argument is not foldable, to_json does the opposite conversion (struct to string), and parse_json returns a VARIANT and does not take a schema.",
      tr: "from_json, bir şema kullanarak JSON string'ini STRUCT'a dönüştürür; schema_of_json ise örnek bir JSON string'inden DDL şeması türetir ve bu argüman bir sütun referansı değil sabit bir literal olmalıdır. raw sütununu schema_of_json'a vermek, argüman sabit (foldable) olmadığı için hata verir; to_json ters dönüşümü (struct'tan string'e) yapar, parse_json ise bir VARIANT döndürür ve şema almaz."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/schema_of_json"
  },
  {
    id: "s2-030",
    section: 2,
    topic: "Semi-structured data",
    difficulty: "easy",
    q: {
      en: "A silver DataFrame has one row per order with a column items of type ARRAY<STRUCT<sku: STRING, qty: INT>>. The analytics team needs one row per item, keeping order_id. Which PySpark code produces this?",
      tr: "Silver bir DataFrame'de her sipariş için bir satır ve ARRAY<STRUCT<sku: STRING, qty: INT>> tipinde bir items sütunu var. Analitik ekibinin order_id korunarak her ürün kalemi için bir satıra ihtiyacı var. Hangi PySpark kodu bunu üretir?"
    },
    code: "df.printSchema()\n# root\n#  |-- order_id: long\n#  |-- items: array\n#  |    |-- element: struct\n#  |    |    |-- sku: string\n#  |    |    |-- qty: integer",
    options: [
      { en: "df.select('order_id', F.explode('items').alias('item'))", tr: "df.select('order_id', F.explode('items').alias('item'))" },
      { en: "df.select('order_id', F.flatten('items').alias('item'))", tr: "df.select('order_id', F.flatten('items').alias('item'))" },
      { en: "df.select('order_id', F.split('items', ',').alias('item'))", tr: "df.select('order_id', F.split('items', ',').alias('item'))" },
      { en: "df.groupBy('order_id').agg(F.collect_list('items').alias('item'))", tr: "df.groupBy('order_id').agg(F.collect_list('items').alias('item'))" }
    ],
    answer: 0,
    explanation: {
      en: "explode returns a new row for each element of an array, repeating the other selected columns such as order_id. flatten merges an array of arrays into a single array without creating rows, split works on strings rather than arrays, and collect_list does the reverse operation by aggregating rows into an array.",
      tr: "explode, bir dizinin her elemanı için order_id gibi diğer seçilen sütunları tekrarlayarak yeni bir satır döndürür. flatten, dizilerden oluşan bir diziyi satır oluşturmadan tek bir diziye birleştirir, split diziler üzerinde değil string'ler üzerinde çalışır, collect_list ise satırları bir dizide toplayarak ters işlemi yapar."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/explode"
  },
  {
    id: "s2-031",
    section: 2,
    topic: "Semi-structured data",
    difficulty: "hard",
    q: {
      en: "After exploding the items array of each order, the row count of distinct order_id values drops: orders whose items array is empty or NULL disappear. The team must keep those orders with NULL item columns. Which function should replace explode?",
      tr: "Her siparişin items dizisi explode edildikten sonra farklı order_id sayısı düşüyor: items dizisi boş veya NULL olan siparişler kayboluyor. Ekip bu siparişleri NULL ürün sütunlarıyla korumalı. explode yerine hangi fonksiyon kullanılmalı?"
    },
    options: [
      { en: "posexplode", tr: "posexplode" },
      { en: "explode_outer", tr: "explode_outer" },
      { en: "inline", tr: "inline" },
      { en: "array_compact", tr: "array_compact" }
    ],
    answer: 1,
    explanation: {
      en: "explode_outer behaves like explode but produces a row with NULLs when the array is NULL or empty, so those orders are preserved. posexplode adds an element position but still drops empty/NULL arrays, inline explodes an array of structs into columns but also drops empty/NULL arrays, and array_compact only removes NULL elements from an array without creating rows.",
      tr: "explode_outer, explode gibi çalışır ancak dizi NULL veya boş olduğunda NULL değerli bir satır üretir; böylece bu siparişler korunur. posexplode eleman pozisyonunu ekler ama boş/NULL dizileri yine düşürür, inline struct dizisini sütunlara açar ama boş/NULL dizileri de düşürür, array_compact ise satır oluşturmadan yalnızca diziden NULL elemanları kaldırır."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/explode_outer"
  },
  {
    id: "s2-032",
    section: 2,
    topic: "Semi-structured data",
    difficulty: "medium",
    q: {
      en: "An insurance company uploads scanned claim PDFs and photos to cloud storage. A data engineer must incrementally ingest each file's raw bytes together with its path, size, and modification time into a Delta table for a downstream document AI process. Which approach is correct?",
      tr: "Bir sigorta şirketi, taranmış hasar PDF'lerini ve fotoğrafları bulut depolamaya yüklüyor. Bir veri mühendisi, her dosyanın ham baytlarını yolu, boyutu ve değişiklik zamanıyla birlikte, sonraki bir doküman AI süreci için artımlı olarak bir Delta tablosuna almalı. Hangi yaklaşım doğrudur?"
    },
    options: [
      { en: "Auto Loader with cloudFiles.format = 'text', which returns one row per line of each PDF", tr: "Her PDF'in her satırı için bir satır döndüren cloudFiles.format = 'text' ile Auto Loader" },
      { en: "COPY INTO with FILEFORMAT = JSON and FORMAT_OPTIONS ('multiLine' = 'true')", tr: "FILEFORMAT = JSON ve FORMAT_OPTIONS ('multiLine' = 'true') ile COPY INTO" },
      { en: "Auto Loader with cloudFiles.format = 'binaryFile', producing path, modificationTime, length, and content columns", tr: "path, modificationTime, length ve content sütunlarını üreten cloudFiles.format = 'binaryFile' ile Auto Loader" },
      { en: "Parse each file with parse_json and store the result in a VARIANT column", tr: "Her dosyayı parse_json ile ayrıştırıp sonucu bir VARIANT sütununda saklamak" }
    ],
    answer: 2,
    explanation: {
      en: "The binaryFile format reads each whole file as one record with path, modificationTime, length, and content (the raw bytes), and Auto Loader supports it via cloudFiles.format = 'binaryFile' for incremental ingestion of unstructured data. The text format splits files into lines and corrupts binary content, JSON parsing does not apply to PDFs or images, and parse_json only works on JSON strings.",
      tr: "binaryFile formatı, her dosyanın tamamını path, modificationTime, length ve content (ham baytlar) sütunlarıyla tek bir kayıt olarak okur; Auto Loader da yapılandırılmamış verinin artımlı alımı için bunu cloudFiles.format = 'binaryFile' ile destekler. text formatı dosyaları satırlara böler ve ikili içeriği bozar, JSON ayrıştırma PDF'lere veya görüntülere uygulanmaz, parse_json ise yalnızca JSON string'lerinde çalışır."
    },
    ref: "https://docs.databricks.com/aws/en/query/formats/binary"
  }
);
