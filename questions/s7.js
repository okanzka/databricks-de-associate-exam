window.QB = window.QB || [];
window.QB.push(
  {
    id: "s7-001",
    section: 7,
    topic: "Managed vs external tables",
    difficulty: "easy",
    q: {
      en: "A data engineer runs DROP TABLE on a Unity Catalog managed table main.sales.orders_tmp. What happens to the table's underlying data files?",
      tr: "Bir data engineer, Unity Catalog managed tablosu main.sales.orders_tmp üzerinde DROP TABLE çalıştırıyor. Tablonun altındaki veri dosyalarına ne olur?"
    },
    options: [
      { en: "Unity Catalog deletes them from managed storage after a recovery window", tr: "Unity Catalog bunları bir kurtarma süresinin ardından managed storage'dan siler" },
      { en: "They stay in cloud storage until someone deletes them manually", tr: "Biri elle silene kadar cloud storage'da kalırlar" },
      { en: "They are moved to the workspace DBFS root as a backup copy", tr: "Yedek kopya olarak workspace DBFS root'una taşınırlar" },
      { en: "They are kept forever and can be restored with RESTORE TABLE", tr: "Süresiz saklanırlar ve RESTORE TABLE ile geri yüklenebilirler" }
    ],
    answer: 0,
    explanation: {
      en: "For managed tables Unity Catalog owns both metadata and data, so DROP removes the table and the data files are deleted from managed storage once the recovery period (default 7 days, during which UNDROP works) passes. Files remaining until manual deletion is the behaviour of external tables. Nothing is copied to the DBFS root, and RESTORE TABLE only works on an existing table's history, not on a dropped one.",
      tr: "Managed tablolarda Unity Catalog hem metadata'yı hem veriyi yönetir; bu nedenle DROP tabloyu kaldırır ve veri dosyaları kurtarma süresi (varsayılan 7 gün, bu sürede UNDROP çalışır) dolduktan sonra managed storage'dan silinir. Dosyaların elle silinene kadar kalması external tabloların davranışıdır. DBFS root'una hiçbir şey kopyalanmaz; RESTORE TABLE ise yalnızca var olan bir tablonun geçmişi üzerinde çalışır, silinmiş tablo üzerinde değil."
    },
    ref: "https://docs.databricks.com/aws/en/tables/managed"
  },
  {
    id: "s7-002",
    section: 7,
    topic: "Managed vs external tables",
    difficulty: "easy",
    q: {
      en: "A partner system writes Delta files to an S3 path that is registered in Unity Catalog as the external table main.partner.shipments. The team drops the table to recreate it with a new definition. What is the state of the Delta files after the DROP?",
      tr: "Bir partner sistemi, Unity Catalog'da main.partner.shipments external tablosu olarak kayıtlı bir S3 yoluna Delta dosyaları yazıyor. Ekip, tabloyu yeni bir tanımla yeniden oluşturmak için drop ediyor. DROP sonrasında Delta dosyalarının durumu nedir?"
    },
    options: [
      { en: "They are deleted immediately because Unity Catalog governs the path", tr: "Yol Unity Catalog tarafından yönetildiği için hemen silinirler" },
      { en: "They remain in S3; only the table metadata is removed from the catalog", tr: "S3'te kalırlar; yalnızca tablo metadata'sı katalogdan kaldırılır" },
      { en: "They are deleted after 7 days unless UNDROP is run first", tr: "Önce UNDROP çalıştırılmazsa 7 gün sonra silinirler" },
      { en: "They are converted to managed storage so the data is not lost", tr: "Veri kaybolmasın diye managed storage'a dönüştürülürler" }
    ],
    answer: 1,
    explanation: {
      en: "Dropping an external table removes only its registration in Unity Catalog; the data files at the external location are left untouched, so the table can be recreated on the same path. Immediate or delayed deletion of data files applies to managed tables, not external ones. DROP never converts data into managed storage; conversion is done explicitly with ALTER TABLE ... SET MANAGED.",
      tr: "Bir external tabloyu drop etmek yalnızca Unity Catalog'daki kaydını kaldırır; external location'daki veri dosyalarına dokunulmaz, bu yüzden tablo aynı yol üzerinde yeniden oluşturulabilir. Veri dosyalarının hemen ya da gecikmeli silinmesi managed tablolar için geçerlidir. DROP veriyi asla managed storage'a dönüştürmez; dönüşüm ALTER TABLE ... SET MANAGED ile açıkça yapılır."
    },
    ref: "https://docs.databricks.com/aws/en/tables/external"
  },
  {
    id: "s7-003",
    section: 7,
    topic: "UNDROP",
    difficulty: "medium",
    q: {
      en: "Yesterday an engineer accidentally dropped the managed table main.finance.invoices. The output below confirms it is listed as dropped. Which statement recovers the table with its data and grants?",
      tr: "Dün bir mühendis yanlışlıkla main.finance.invoices managed tablosunu drop etti. Aşağıdaki çıktı tablonun dropped olarak listelendiğini doğruluyor. Hangi ifade tabloyu verisi ve yetkileriyle birlikte geri getirir?"
    },
    code: "SHOW TABLES DROPPED IN main.finance;\n-- tableName: invoices | tableType: MANAGED | deletedAt: 2026-12-11 16:42",
    options: [
      { en: "RESTORE TABLE main.finance.invoices TO VERSION AS OF 0;", tr: "RESTORE TABLE main.finance.invoices TO VERSION AS OF 0;" },
      { en: "CREATE TABLE main.finance.invoices DEEP CLONE invoices@v0;", tr: "CREATE TABLE main.finance.invoices DEEP CLONE invoices@v0;" },
      { en: "UNDROP TABLE main.finance.invoices;", tr: "UNDROP TABLE main.finance.invoices;" },
      { en: "RECOVER TABLE main.finance.invoices FROM TRASH;", tr: "RECOVER TABLE main.finance.invoices FROM TRASH;" }
    ],
    answer: 2,
    explanation: {
      en: "UNDROP TABLE restores a dropped Unity Catalog table within the recovery window (7 days by default), including its metadata such as privileges; WITH ID can be used if several dropped tables share the name. RESTORE TABLE and time-travel clones need an existing table to read history from, so they fail on a dropped table. RECOVER TABLE ... FROM TRASH is not Databricks SQL syntax.",
      tr: "UNDROP TABLE, drop edilmiş bir Unity Catalog tablosunu kurtarma süresi içinde (varsayılan 7 gün) yetkiler gibi metadata'sıyla birlikte geri yükler; aynı adı taşıyan birden çok silinmiş tablo varsa WITH ID kullanılabilir. RESTORE TABLE ve time travel ile clone, geçmişi okumak için var olan bir tabloya ihtiyaç duyar; bu yüzden silinmiş tabloda başarısız olur. RECOVER TABLE ... FROM TRASH geçerli bir Databricks SQL sözdizimi değildir."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-undrop-table"
  },
  {
    id: "s7-004",
    section: 7,
    topic: "Convert external to managed",
    difficulty: "medium",
    q: {
      en: "A team wants its external Delta table main.ops.events to benefit from predictive optimization and managed storage, while keeping the same table name, history and grants with minimal downtime for readers. Which statement should the data engineer run?",
      tr: "Bir ekip, external Delta tablosu main.ops.events'in predictive optimization ve managed storage avantajlarından yararlanmasını, aynı zamanda tablo adı, geçmişi ve yetkilerinin korunmasını ve okuyucular için kesintinin minimum olmasını istiyor. Data engineer hangi ifadeyi çalıştırmalı?"
    },
    options: [
      { en: "CREATE TABLE main.ops.events_m AS SELECT * FROM main.ops.events;", tr: "CREATE TABLE main.ops.events_m AS SELECT * FROM main.ops.events;" },
      { en: "CONVERT TO DELTA main.ops.events MANAGED;", tr: "CONVERT TO DELTA main.ops.events MANAGED;" },
      { en: "ALTER TABLE main.ops.events SET LOCATION NULL;", tr: "ALTER TABLE main.ops.events SET LOCATION NULL;" },
      { en: "ALTER TABLE main.ops.events SET MANAGED;", tr: "ALTER TABLE main.ops.events SET MANAGED;" }
    ],
    answer: 3,
    explanation: {
      en: "ALTER TABLE ... SET MANAGED converts a Unity Catalog external Delta table into a managed table in place, preserving its name, history and permissions with minimal reader/writer downtime (a rollback window is kept). CTAS creates a new table with a different name, loses history and requires re-granting. CONVERT TO DELTA turns Parquet/Iceberg files into Delta and has no MANAGED option, and SET LOCATION NULL is not valid syntax.",
      tr: "ALTER TABLE ... SET MANAGED, bir Unity Catalog external Delta tablosunu yerinde managed tabloya dönüştürür; adı, geçmişi ve yetkileri korunur, okuyucu/yazıcılar için kesinti minimumdur (geri alma için bir süre tanınır). CTAS farklı adlı yeni bir tablo oluşturur, geçmişi kaybeder ve yetkilerin yeniden verilmesini gerektirir. CONVERT TO DELTA Parquet/Iceberg dosyalarını Delta'ya çevirir ve MANAGED seçeneği yoktur; SET LOCATION NULL ise geçerli bir sözdizimi değildir."
    },
    ref: "https://docs.databricks.com/aws/en/tables/convert-external-managed"
  },
  {
    id: "s7-005",
    section: 7,
    topic: "External locations",
    difficulty: "medium",
    q: {
      en: "An admin has created a storage credential and an external location covering abfss://raw@corpdata.dfs.core.windows.net/erp. A data engineer, who already has USE CATALOG, USE SCHEMA and CREATE TABLE on the target schema, must create an external table on a sub-path of that location. Which additional privilege does the engineer need?",
      tr: "Bir admin, abfss://raw@corpdata.dfs.core.windows.net/erp yolunu kapsayan bir storage credential ve external location oluşturdu. Hedef şemada zaten USE CATALOG, USE SCHEMA ve CREATE TABLE yetkileri olan bir data engineer, bu location'ın alt yolunda bir external tablo oluşturmalı. Mühendisin hangi ek yetkiye ihtiyacı var?"
    },
    options: [
      { en: "CREATE EXTERNAL TABLE on the external location", tr: "External location üzerinde CREATE EXTERNAL TABLE" },
      { en: "READ FILES on the external location", tr: "External location üzerinde READ FILES" },
      { en: "Ownership of the storage credential", tr: "Storage credential'ın sahipliği (ownership)" },
      { en: "CREATE MANAGED STORAGE on the external location", tr: "External location üzerinde CREATE MANAGED STORAGE" }
    ],
    answer: 0,
    explanation: {
      en: "Registering an external table on a path governed by an external location requires CREATE EXTERNAL TABLE on that external location, in addition to the schema-level privileges. READ FILES only allows reading files directly by path, not registering tables. Owning the storage credential is unnecessary because the external location already wraps it, and CREATE MANAGED STORAGE is for using the location as managed storage for a catalog or schema.",
      tr: "External location tarafından yönetilen bir yolda external tablo kaydetmek için şema düzeyindeki yetkilere ek olarak o external location üzerinde CREATE EXTERNAL TABLE gerekir. READ FILES yalnızca dosyaların yol üzerinden doğrudan okunmasına izin verir, tablo kaydına değil. External location zaten credential'ı sarmaladığı için storage credential sahipliği gerekmez; CREATE MANAGED STORAGE ise location'ı bir katalog veya şema için managed storage olarak kullanmaya yöneliktir."
    },
    ref: "https://docs.databricks.com/aws/en/connect/unity-catalog/cloud-storage/external-locations"
  },
  {
    id: "s7-006",
    section: 7,
    topic: "Volumes",
    difficulty: "easy",
    q: {
      en: "A legal team needs to upload thousands of contract PDFs so that a notebook can process them, with access controlled by Unity Catalog and no existing cloud path to reuse. Which object should the data engineer create?",
      tr: "Bir hukuk ekibi, bir notebook'un işleyebilmesi için binlerce sözleşme PDF'ini yüklemek istiyor; erişim Unity Catalog ile kontrol edilmeli ve yeniden kullanılacak mevcut bir cloud yolu yok. Data engineer hangi nesneyi oluşturmalı?"
    },
    options: [
      { en: "A folder in the DBFS root shared with the team", tr: "Ekiple paylaşılan DBFS root'ta bir klasör" },
      { en: "A managed volume, accessed via /Volumes/catalog/schema/volume/", tr: "/Volumes/catalog/schema/volume/ ile erişilen bir managed volume" },
      { en: "A managed table with a BINARY column for each PDF", tr: "Her PDF için BINARY sütunlu bir managed tablo" },
      { en: "An external table pointing at the user's local folder", tr: "Kullanıcının yerel klasörünü gösteren bir external tablo" }
    ],
    answer: 1,
    explanation: {
      en: "Volumes are the Unity Catalog object for governing non-tabular files; a managed volume stores files in the schema's managed storage and exposes them at /Volumes/<catalog>/<schema>/<volume>/. The DBFS root is not governed by Unity Catalog and is discouraged for data. Packing PDFs into a BINARY table column is awkward for file-based processing, and external tables cannot point at a user's local machine.",
      tr: "Volume'lar, tablo dışı dosyaları yönetmek için kullanılan Unity Catalog nesnesidir; managed volume dosyaları şemanın managed storage alanında tutar ve /Volumes/<catalog>/<schema>/<volume>/ yolunda sunar. DBFS root Unity Catalog ile yönetilmez ve veri için önerilmez. PDF'leri bir tablodaki BINARY sütuna koymak dosya tabanlı işleme için zahmetlidir; external tablolar da kullanıcının yerel makinesini gösteremez."
    },
    ref: "https://docs.databricks.com/aws/en/volumes/"
  },
  {
    id: "s7-007",
    section: 7,
    topic: "Volumes",
    difficulty: "medium",
    q: {
      en: "A vendor's SFTP bridge already writes CSV and image files to s3://acme-landing/vendor_x/, and other non-Databricks tools also read that path. The team wants Unity Catalog-governed access to these files from notebooks without moving them. What should the data engineer create?",
      tr: "Bir tedarikçinin SFTP köprüsü CSV ve görüntü dosyalarını zaten s3://acme-landing/vendor_x/ yoluna yazıyor ve Databricks dışındaki başka araçlar da bu yolu okuyor. Ekip, dosyaları taşımadan notebook'lardan Unity Catalog ile yönetilen erişim istiyor. Data engineer ne oluşturmalı?"
    },
    options: [
      { en: "A managed volume and a job that copies the files into it", tr: "Bir managed volume ve dosyaları içine kopyalayan bir job" },
      { en: "A mount point with dbutils.fs.mount using the access keys", tr: "Erişim anahtarlarıyla dbutils.fs.mount kullanan bir mount noktası" },
      { en: "An external volume on that path within an external location", tr: "Bir external location içinde bu yol üzerinde bir external volume" },
      { en: "A managed table created with LOCATION 's3://acme-landing/vendor_x/'", tr: "LOCATION 's3://acme-landing/vendor_x/' ile oluşturulan bir managed tablo" }
    ],
    answer: 2,
    explanation: {
      en: "An external volume registers an existing cloud storage directory (inside an external location) in Unity Catalog, so files stay where other tools write and read them while access is governed by UC privileges. A managed volume would require copying and duplicating data. Mount points are a legacy pattern not governed by Unity Catalog, and a table with a LOCATION clause is by definition external, not managed, and is meant for tabular data.",
      tr: "External volume, mevcut bir cloud storage dizinini (bir external location içinde) Unity Catalog'a kaydeder; böylece dosyalar diğer araçların yazıp okuduğu yerde kalır ve erişim UC yetkileriyle yönetilir. Managed volume, verinin kopyalanmasını ve çoğaltılmasını gerektirir. Mount noktaları Unity Catalog ile yönetilmeyen eski (legacy) bir yöntemdir; LOCATION ifadesi olan bir tablo tanımı gereği managed değil external'dır ve tablo verisi içindir."
    },
    ref: "https://docs.databricks.com/aws/en/volumes/"
  },
  {
    id: "s7-008",
    section: 7,
    topic: "Managed vs external tables",
    difficulty: "easy",
    q: {
      en: "A platform team recommends creating new Delta tables as Unity Catalog managed tables. Which statement correctly describes a managed table?",
      tr: "Bir platform ekibi, yeni Delta tabloların Unity Catalog managed tablo olarak oluşturulmasını öneriyor. Hangi ifade managed tabloyu doğru şekilde tanımlar?"
    },
    options: [
      { en: "It must be created with an explicit LOCATION clause", tr: "Açık bir LOCATION ifadesiyle oluşturulmalıdır" },
      { en: "Its data files are readable only by the Spark driver", tr: "Veri dosyaları yalnızca Spark driver tarafından okunabilir" },
      { en: "It is stored in the workspace's local Hive metastore", tr: "Workspace'in yerel Hive metastore'unda saklanır" },
      { en: "UC manages its storage location and lifecycle, enabling predictive optimization", tr: "Depolama konumunu ve yaşam döngüsünü UC yönetir; predictive optimization mümkün olur" }
    ],
    answer: 3,
    explanation: {
      en: "Managed tables store data in managed storage defined at the metastore, catalog or schema level; Unity Catalog controls the location and lifecycle and can apply predictive optimization (automatic OPTIMIZE, VACUUM, ANALYZE). Specifying LOCATION creates an external table instead. Driver-only access is not a property of any table type, and UC managed tables live in the Unity Catalog metastore, not the legacy workspace Hive metastore.",
      tr: "Managed tablolar veriyi metastore, katalog veya şema düzeyinde tanımlanan managed storage'da tutar; konumu ve yaşam döngüsünü Unity Catalog kontrol eder ve predictive optimization (otomatik OPTIMIZE, VACUUM, ANALYZE) uygulayabilir. LOCATION belirtmek bunun yerine external tablo oluşturur. Yalnızca driver erişimi hiçbir tablo türünün özelliği değildir; UC managed tablolar eski workspace Hive metastore'unda değil, Unity Catalog metastore'unda yer alır."
    },
    ref: "https://docs.databricks.com/aws/en/tables/managed"
  },
  {
    id: "s7-009",
    section: 7,
    topic: "Privilege hierarchy",
    difficulty: "easy",
    q: {
      en: "An analyst was granted SELECT on main.finance.ledger, but SELECT * FROM main.finance.ledger still fails with a permission error. What is most likely missing?",
      tr: "Bir analiste main.finance.ledger üzerinde SELECT yetkisi verildi, ancak SELECT * FROM main.finance.ledger hâlâ yetki hatasıyla başarısız oluyor. Büyük olasılıkla eksik olan nedir?"
    },
    code: "SELECT * FROM main.finance.ledger;\n-- Error: PERMISSION_DENIED",
    options: [
      { en: "USE CATALOG on main and USE SCHEMA on main.finance", tr: "main üzerinde USE CATALOG ve main.finance üzerinde USE SCHEMA" },
      { en: "MODIFY on main.finance.ledger", tr: "main.finance.ledger üzerinde MODIFY" },
      { en: "BROWSE on the main catalog", tr: "main kataloğu üzerinde BROWSE" },
      { en: "CREATE TABLE on main.finance", tr: "main.finance üzerinde CREATE TABLE" }
    ],
    answer: 0,
    explanation: {
      en: "In Unity Catalog, reading a table requires SELECT on the table plus USE CATALOG on its catalog and USE SCHEMA on its schema; without the parent usage privileges the table cannot be accessed. MODIFY is for writes, not reads. BROWSE only lets users discover metadata and request access, and CREATE TABLE is for creating new tables.",
      tr: "Unity Catalog'da bir tabloyu okumak için tabloda SELECT, ayrıca kataloğunda USE CATALOG ve şemasında USE SCHEMA gerekir; üst nesnelerdeki kullanım yetkileri olmadan tabloya erişilemez. MODIFY okuma değil yazma içindir. BROWSE yalnızca metadata'nın keşfedilmesine ve erişim talep edilmesine izin verir; CREATE TABLE ise yeni tablo oluşturmak içindir."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/manage-privileges/privileges"
  },
  {
    id: "s7-010",
    section: 7,
    topic: "Privilege inheritance",
    difficulty: "medium",
    q: {
      en: "The analysts group already has USE CATALOG on main and USE SCHEMA on main.sales. An admin runs the statement below. Next week a pipeline creates a new table main.sales.returns. Can members of analysts query it?",
      tr: "analysts grubunun main üzerinde USE CATALOG ve main.sales üzerinde USE SCHEMA yetkisi zaten var. Bir admin aşağıdaki ifadeyi çalıştırıyor. Gelecek hafta bir pipeline yeni bir main.sales.returns tablosu oluşturuyor. analysts üyeleri bu tabloyu sorgulayabilir mi?"
    },
    code: "GRANT SELECT ON SCHEMA main.sales TO `analysts`;",
    options: [
      { en: "No, schema grants only cover tables that existed at grant time", tr: "Hayır, şema yetkileri yalnızca yetki verildiği anda var olan tabloları kapsar" },
      { en: "Yes, SELECT on a schema is inherited by current and future tables", tr: "Evet, şemadaki SELECT mevcut ve gelecekteki tablolara miras kalır" },
      { en: "Only if the table owner also runs GRANT SELECT on the new table", tr: "Yalnızca tablo sahibi yeni tablo için de GRANT SELECT çalıştırırsa" },
      { en: "Only after the admin re-runs the GRANT with WITH GRANT OPTION", tr: "Yalnızca admin GRANT'i WITH GRANT OPTION ile yeniden çalıştırırsa" }
    ],
    answer: 1,
    explanation: {
      en: "Unity Catalog privileges are inherited downward: SELECT granted on a schema applies to all current and future tables and views in that schema. There is no need to re-grant on each new table. WITH GRANT OPTION is not part of Unity Catalog's GRANT syntax; the ability to grant comes from ownership or MANAGE.",
      tr: "Unity Catalog yetkileri aşağı doğru miras alınır: bir şemada verilen SELECT, o şemadaki mevcut ve gelecekteki tüm tablo ve view'lara uygulanır. Her yeni tablo için yeniden yetki vermek gerekmez. WITH GRANT OPTION, Unity Catalog GRANT sözdiziminin parçası değildir; yetki verme yeteneği sahiplikten (ownership) veya MANAGE'den gelir."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/manage-privileges/"
  },
  {
    id: "s7-011",
    section: 7,
    topic: "GRANT privileges",
    difficulty: "medium",
    q: {
      en: "The data_engineers group must be able to create new tables in the existing schema main.staging, but must not create schemas or modify other teams' tables. Which set of grants follows least privilege?",
      tr: "data_engineers grubu mevcut main.staging şemasında yeni tablolar oluşturabilmeli, ancak şema oluşturmamalı veya diğer ekiplerin tablolarını değiştirmemeli. Hangi yetki seti en az yetki (least privilege) ilkesine uyar?"
    },
    options: [
      { en: "CREATE SCHEMA on main, and MODIFY on main.staging", tr: "main üzerinde CREATE SCHEMA ve main.staging üzerinde MODIFY" },
      { en: "ALL PRIVILEGES on the metastore", tr: "Metastore üzerinde ALL PRIVILEGES" },
      { en: "USE CATALOG on main; USE SCHEMA and CREATE TABLE on main.staging", tr: "main üzerinde USE CATALOG; main.staging üzerinde USE SCHEMA ve CREATE TABLE" },
      { en: "USE CATALOG on main, and MODIFY on main.staging", tr: "main üzerinde USE CATALOG ve main.staging üzerinde MODIFY" }
    ],
    answer: 2,
    explanation: {
      en: "Creating a table requires CREATE TABLE and USE SCHEMA on the schema plus USE CATALOG on the catalog, which is exactly the minimum needed. CREATE SCHEMA would let them create schemas, and MODIFY on the schema would let them write to every table in it, both beyond the requirement. ALL PRIVILEGES on the metastore is far too broad.",
      tr: "Tablo oluşturmak için şemada CREATE TABLE ve USE SCHEMA, katalogda ise USE CATALOG gerekir; bu tam olarak gereken minimumdur. CREATE SCHEMA şema oluşturmalarına, şemadaki MODIFY ise içindeki tüm tablolara yazmalarına izin verir; ikisi de gereksinimin ötesindedir. Metastore üzerinde ALL PRIVILEGES ise çok geniştir."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/manage-privileges/privileges"
  },
  {
    id: "s7-012",
    section: 7,
    topic: "GRANT privileges",
    difficulty: "easy",
    q: {
      en: "A service principal that runs a nightly MERGE already has USE CATALOG, USE SCHEMA and SELECT on the target table. Which privilege must be added so it can insert, update and delete rows in that existing table?",
      tr: "Her gece MERGE çalıştıran bir service principal'ın hedef tabloda zaten USE CATALOG, USE SCHEMA ve SELECT yetkileri var. Bu mevcut tabloya satır ekleyip güncelleyip silebilmesi için hangi yetki eklenmelidir?"
    },
    options: [
      { en: "CREATE TABLE on the schema", tr: "Şema üzerinde CREATE TABLE" },
      { en: "WRITE FILES on the table", tr: "Tablo üzerinde WRITE FILES" },
      { en: "APPLY TAG on the table", tr: "Tablo üzerinde APPLY TAG" },
      { en: "MODIFY on the table", tr: "Tablo üzerinde MODIFY" }
    ],
    answer: 3,
    explanation: {
      en: "MODIFY is the Unity Catalog privilege for adding, updating and deleting data in a table. CREATE TABLE only allows creating new tables in a schema. WRITE FILES applies to volumes and external locations, not tables, and APPLY TAG only allows adding tags to the object.",
      tr: "MODIFY, bir tabloda veri ekleme, güncelleme ve silme için kullanılan Unity Catalog yetkisidir. CREATE TABLE yalnızca şemada yeni tablo oluşturmaya izin verir. WRITE FILES tablolar için değil, volume ve external location'lar için geçerlidir; APPLY TAG ise yalnızca nesneye etiket eklemeye izin verir."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/manage-privileges/privileges"
  },
  {
    id: "s7-013",
    section: 7,
    topic: "REVOKE",
    difficulty: "easy",
    q: {
      en: "The contractors group was granted SELECT directly on main.hr.employees. Their engagement ended and the grant must be removed. Which statement is correct?",
      tr: "contractors grubuna main.hr.employees üzerinde doğrudan SELECT yetkisi verilmişti. Sözleşmeleri sona erdi ve bu yetki kaldırılmalı. Hangi ifade doğrudur?"
    },
    code: "SHOW GRANTS ON TABLE main.hr.employees;\n-- principal: contractors | actionType: SELECT | objectType: TABLE",
    options: [
      { en: "REVOKE SELECT ON TABLE main.hr.employees FROM `contractors`;", tr: "REVOKE SELECT ON TABLE main.hr.employees FROM `contractors`;" },
      { en: "REVOKE SELECT ON TABLE main.hr.employees TO `contractors`;", tr: "REVOKE SELECT ON TABLE main.hr.employees TO `contractors`;" },
      { en: "GRANT NONE ON TABLE main.hr.employees TO `contractors`;", tr: "GRANT NONE ON TABLE main.hr.employees TO `contractors`;" },
      { en: "ALTER TABLE main.hr.employees DROP GRANT `contractors`;", tr: "ALTER TABLE main.hr.employees DROP GRANT `contractors`;" }
    ],
    answer: 0,
    explanation: {
      en: "The syntax is REVOKE <privilege> ON <securable> FROM <principal>. REVOKE ... TO mixes in GRANT syntax and fails to parse. GRANT NONE and ALTER TABLE ... DROP GRANT do not exist in Databricks SQL.",
      tr: "Sözdizimi REVOKE <privilege> ON <securable> FROM <principal> şeklindedir. REVOKE ... TO, GRANT sözdizimini karıştırır ve ayrıştırılamaz. GRANT NONE ve ALTER TABLE ... DROP GRANT, Databricks SQL'de mevcut değildir."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/security-revoke"
  },
  {
    id: "s7-014",
    section: 7,
    topic: "DENY (legacy vs Unity Catalog)",
    difficulty: "hard",
    q: {
      en: "In the legacy Hive metastore with table access control, a team used GRANT SELECT on a schema plus DENY SELECT on its salaries table. After migrating to Unity Catalog, analysts hold SELECT on schema main.hr, which also contains salaries. How should the engineer keep analysts out of salaries while they keep access to the other tables?",
      tr: "Table access control kullanılan eski Hive metastore'da bir ekip, bir şemada GRANT SELECT ile birlikte salaries tablosunda DENY SELECT kullanıyordu. Unity Catalog'a geçişten sonra analistlerin, salaries tablosunu da içeren main.hr şemasında SELECT yetkisi var. Mühendis, analistlerin diğer tablolara erişimi sürerken salaries'e erişmesini nasıl engellemeli?"
    },
    options: [
      { en: "Run DENY SELECT ON TABLE main.hr.salaries TO `analysts`", tr: "DENY SELECT ON TABLE main.hr.salaries TO `analysts` çalıştırmak" },
      { en: "Move salaries to a schema where analysts have no SELECT grant", tr: "salaries'i analistlerin SELECT yetkisi olmadığı bir şemaya taşımak" },
      { en: "Run REVOKE SELECT ON TABLE main.hr.salaries FROM `analysts`", tr: "REVOKE SELECT ON TABLE main.hr.salaries FROM `analysts` çalıştırmak" },
      { en: "Transfer ownership of salaries to the hr_admins group", tr: "salaries tablosunun sahipliğini hr_admins grubuna devretmek" }
    ],
    answer: 1,
    explanation: {
      en: "Unity Catalog has no DENY statement: DENY existed only in legacy Hive metastore table ACLs, and in UC access is simply denied unless granted. Because SELECT on main.hr is inherited by every table in it, the fix is to restructure grants, for example moving salaries to a separate schema (or replacing the schema-level grant with table-level grants). REVOKE on the table does nothing here because there is no direct table grant to remove; the inherited schema grant still applies. Changing ownership also leaves the inherited SELECT in place.",
      tr: "Unity Catalog'da DENY ifadesi yoktur: DENY yalnızca eski Hive metastore table ACL'lerinde vardı; UC'de ise yetki verilmedikçe erişim zaten reddedilir. main.hr üzerindeki SELECT içindeki her tabloya miras kaldığı için çözüm yetkileri yeniden yapılandırmaktır; örneğin salaries'i ayrı bir şemaya taşımak (ya da şema düzeyindeki yetkiyi tablo düzeyinde yetkilerle değiştirmek). Tablodaki REVOKE burada işe yaramaz, çünkü kaldırılacak doğrudan bir tablo yetkisi yoktur; miras alınan şema yetkisi geçerli kalır. Sahipliği değiştirmek de miras alınan SELECT'i ortadan kaldırmaz."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/table-acls/object-privileges"
  },
  {
    id: "s7-015",
    section: 7,
    topic: "MANAGE and ALL PRIVILEGES",
    difficulty: "hard",
    q: {
      en: "A team lead holds ALL PRIVILEGES on schema main.marketing but gets an error when granting SELECT on it to a new group. The catalog owner wants the lead to manage grants on this schema without transferring ownership. What should the catalog owner grant?",
      tr: "Bir ekip lideri main.marketing şemasında ALL PRIVILEGES yetkisine sahip, ancak yeni bir gruba bu şemada SELECT verirken hata alıyor. Katalog sahibi, sahipliği devretmeden liderin bu şemadaki yetkileri yönetebilmesini istiyor. Katalog sahibi ne vermeli?"
    },
    options: [
      { en: "ALL PRIVILEGES on main.marketing WITH GRANT OPTION", tr: "main.marketing üzerinde WITH GRANT OPTION ile ALL PRIVILEGES" },
      { en: "MODIFY on every table in main.marketing", tr: "main.marketing içindeki her tabloda MODIFY" },
      { en: "MANAGE on the schema main.marketing", tr: "main.marketing şeması üzerinde MANAGE" },
      { en: "CREATE SCHEMA on the main catalog", tr: "main kataloğu üzerinde CREATE SCHEMA" }
    ],
    answer: 2,
    explanation: {
      en: "In Unity Catalog, ALL PRIVILEGES does not include MANAGE or ownership, so it does not allow granting privileges to others. MANAGE on the schema lets the holder manage privileges, transfer ownership and drop the object without being the owner. WITH GRANT OPTION is not supported in UC, MODIFY only allows writing data, and CREATE SCHEMA only allows creating new schemas.",
      tr: "Unity Catalog'da ALL PRIVILEGES, MANAGE veya sahipliği içermez; bu yüzden başkalarına yetki vermeye izin vermez. Şemadaki MANAGE, sahibi olmadan yetkileri yönetmeye, sahipliği devretmeye ve nesneyi drop etmeye izin verir. WITH GRANT OPTION UC'de desteklenmez, MODIFY yalnızca veri yazmaya izin verir, CREATE SCHEMA ise yalnızca yeni şema oluşturmaya izin verir."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/manage-privileges/privileges"
  },
  {
    id: "s7-016",
    section: 7,
    topic: "Ownership",
    difficulty: "medium",
    q: {
      en: "An engineer who owns several production tables is leaving the company. The team wants ownership of main.sales.orders held by the data_platform_admins group instead of an individual. Which statement achieves this?",
      tr: "Birkaç üretim tablosunun sahibi olan bir mühendis şirketten ayrılıyor. Ekip, main.sales.orders sahipliğinin bir kişide değil data_platform_admins grubunda olmasını istiyor. Hangi ifade bunu sağlar?"
    },
    options: [
      { en: "GRANT OWNERSHIP ON TABLE main.sales.orders TO `data_platform_admins`;", tr: "GRANT OWNERSHIP ON TABLE main.sales.orders TO `data_platform_admins`;" },
      { en: "GRANT ALL PRIVILEGES ON TABLE main.sales.orders TO `data_platform_admins`;", tr: "GRANT ALL PRIVILEGES ON TABLE main.sales.orders TO `data_platform_admins`;" },
      { en: "ALTER SCHEMA main.sales OWNER TO `data_platform_admins` CASCADE;", tr: "ALTER SCHEMA main.sales OWNER TO `data_platform_admins` CASCADE;" },
      { en: "ALTER TABLE main.sales.orders OWNER TO `data_platform_admins`;", tr: "ALTER TABLE main.sales.orders OWNER TO `data_platform_admins`;" }
    ],
    answer: 3,
    explanation: {
      en: "Ownership in Unity Catalog is transferred with ALTER <securable> ... OWNER TO <principal>, and assigning a group as owner avoids depending on one person. GRANT OWNERSHIP is Snowflake-style syntax, not Databricks SQL. ALL PRIVILEGES does not confer ownership, and changing a schema's owner does not change the owner of tables inside it (there is no CASCADE option).",
      tr: "Unity Catalog'da sahiplik ALTER <securable> ... OWNER TO <principal> ile devredilir; bir grubu sahip yapmak tek bir kişiye bağımlılığı ortadan kaldırır. GRANT OWNERSHIP, Databricks SQL değil Snowflake tarzı bir sözdizimidir. ALL PRIVILEGES sahiplik vermez; bir şemanın sahibini değiştirmek içindeki tabloların sahibini değiştirmez (CASCADE seçeneği yoktur)."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/manage-privileges/ownership"
  },
  {
    id: "s7-017",
    section: 7,
    topic: "Principals",
    difficulty: "medium",
    q: {
      en: "A production Lakeflow Jobs pipeline currently runs as an individual engineer and breaks whenever that person's access changes. What is the recommended way to give the job stable access to Unity Catalog tables?",
      tr: "Bir üretim Lakeflow Jobs iş akışı şu anda bir mühendisin kimliğiyle çalışıyor ve o kişinin erişimi değiştiğinde bozuluyor. Job'a Unity Catalog tablolarına kararlı erişim sağlamanın önerilen yolu nedir?"
    },
    options: [
      { en: "Run the job as a service principal granted only the privileges it needs", tr: "Job'ı yalnızca ihtiyaç duyduğu yetkilere sahip bir service principal olarak çalıştırmak" },
      { en: "Give the engineer metastore admin so the access never changes", tr: "Erişim hiç değişmesin diye mühendise metastore admin yetkisi vermek" },
      { en: "Grant ALL PRIVILEGES on the catalog to the account users group", tr: "Katalog üzerinde ALL PRIVILEGES yetkisini account users grubuna vermek" },
      { en: "Store a personal access token in the notebook and use it to query", tr: "Bir personal access token'ı notebook'ta saklayıp sorgularda kullanmak" }
    ],
    answer: 0,
    explanation: {
      en: "Service principals are identities for automated workloads; setting the job's run-as to a service principal with least-privilege grants decouples production from individual users. Making a person metastore admin violates least privilege and still ties the job to that person. Granting ALL PRIVILEGES to all account users exposes data to everyone, and embedding personal tokens in notebooks is insecure.",
      tr: "Service principal'lar otomatik iş yükleri için kullanılan kimliklerdir; job'ın run-as kimliğini en az yetkiye sahip bir service principal yapmak üretimi bireysel kullanıcılardan ayırır. Bir kişiyi metastore admin yapmak least privilege ilkesini ihlal eder ve job'ı yine o kişiye bağlar. ALL PRIVILEGES'ı tüm account users'a vermek veriyi herkese açar; personal token'ları notebook'a gömmek ise güvensizdir."
    },
    ref: "https://docs.databricks.com/aws/en/admin/users-groups/service-principals"
  },
  {
    id: "s7-018",
    section: 7,
    topic: "Row filters",
    difficulty: "medium",
    q: {
      en: "A SQL UDF main.sec.region_filter(region STRING) RETURNS BOOLEAN has been created. The data engineer must apply it to main.sales.orders so every query is filtered by the region column, without creating a view. Which statement should be used?",
      tr: "Bir SQL UDF main.sec.region_filter(region STRING) RETURNS BOOLEAN oluşturuldu. Data engineer, view oluşturmadan her sorgunun region sütununa göre filtrelenmesi için bunu main.sales.orders tablosuna uygulamalı. Hangi ifade kullanılmalı?"
    },
    options: [
      { en: "ALTER TABLE main.sales.orders ADD ROW FILTER main.sec.region_filter(region);", tr: "ALTER TABLE main.sales.orders ADD ROW FILTER main.sec.region_filter(region);" },
      { en: "ALTER TABLE main.sales.orders SET ROW FILTER main.sec.region_filter ON (region);", tr: "ALTER TABLE main.sales.orders SET ROW FILTER main.sec.region_filter ON (region);" },
      { en: "CREATE ROW FILTER main.sec.region_filter ON main.sales.orders(region);", tr: "CREATE ROW FILTER main.sec.region_filter ON main.sales.orders(region);" },
      { en: "ALTER TABLE main.sales.orders ALTER COLUMN region SET FILTER main.sec.region_filter;", tr: "ALTER TABLE main.sales.orders ALTER COLUMN region SET FILTER main.sec.region_filter;" }
    ],
    answer: 1,
    explanation: {
      en: "A row filter is attached with ALTER TABLE <table> SET ROW FILTER <function> ON (<columns>), and the boolean UDF is evaluated for every row at query time. ADD ROW FILTER and CREATE ROW FILTER are not valid statements. ALTER COLUMN ... SET is the pattern for column masks (SET MASK), and there is no SET FILTER clause.",
      tr: "Row filter, ALTER TABLE <table> SET ROW FILTER <function> ON (<columns>) ile eklenir ve boolean UDF sorgu anında her satır için değerlendirilir. ADD ROW FILTER ve CREATE ROW FILTER geçerli ifadeler değildir. ALTER COLUMN ... SET, column mask'ler (SET MASK) için kullanılan kalıptır ve SET FILTER diye bir ifade yoktur."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/"
  },
  {
    id: "s7-019",
    section: 7,
    topic: "Row filters",
    difficulty: "hard",
    q: {
      en: "The row filter below is applied to main.sales.orders. A user who belongs only to the apac_sales group (not global_sales) runs SELECT * FROM main.sales.orders. What does the user see?",
      tr: "Aşağıdaki row filter main.sales.orders tablosuna uygulanmış. Yalnızca apac_sales grubuna üye olan (global_sales'e değil) bir kullanıcı SELECT * FROM main.sales.orders çalıştırıyor. Kullanıcı ne görür?"
    },
    code: "CREATE FUNCTION main.sec.region_filter(region STRING)\nRETURN is_account_group_member('global_sales') OR region = 'EMEA';\n\nALTER TABLE main.sales.orders\n  SET ROW FILTER main.sec.region_filter ON (region);",
    options: [
      { en: "All rows, because the user has SELECT on the table", tr: "Tüm satırlar, çünkü kullanıcının tabloda SELECT yetkisi var" },
      { en: "No rows, because the user is not in global_sales", tr: "Hiç satır, çünkü kullanıcı global_sales grubunda değil" },
      { en: "Only rows where region = 'EMEA'", tr: "Yalnızca region = 'EMEA' olan satırlar" },
      { en: "An error, because the user lacks EXECUTE on the filter function", tr: "Bir hata, çünkü kullanıcının filtre fonksiyonunda EXECUTE yetkisi yok" }
    ],
    answer: 2,
    explanation: {
      en: "For a non-member of global_sales, the function reduces to region = 'EMEA', so every such user, including APAC users, sees only EMEA rows; the filter is not tailored per group. SELECT on the table does not bypass a row filter. The OR condition still returns EMEA rows, so the result is not empty, and querying users do not need EXECUTE on the filter function because it is applied by the table.",
      tr: "global_sales üyesi olmayan biri için fonksiyon region = 'EMEA' ifadesine indirgenir; bu yüzden APAC kullanıcıları dahil bu tür her kullanıcı yalnızca EMEA satırlarını görür, filtre gruba göre özelleştirilmemiştir. Tablodaki SELECT row filter'ı atlatmaz. OR koşulu yine EMEA satırlarını döndürdüğü için sonuç boş değildir; filtre tablo tarafından uygulandığından sorgulayan kullanıcıların fonksiyonda EXECUTE yetkisine ihtiyacı yoktur."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/"
  },
  {
    id: "s7-020",
    section: 7,
    topic: "Column masks",
    difficulty: "medium",
    q: {
      en: "The masking function below should hide email addresses in main.crm.customers for everyone outside the support_leads group. Which statement attaches it to the email column?",
      tr: "Aşağıdaki maskeleme fonksiyonu, support_leads grubu dışındaki herkes için main.crm.customers tablosundaki e-posta adreslerini gizlemeli. Hangi ifade bunu email sütununa bağlar?"
    },
    code: "CREATE FUNCTION main.sec.mask_email(email STRING)\nRETURN CASE WHEN is_account_group_member('support_leads')\n            THEN email ELSE '***@***' END;",
    options: [
      { en: "ALTER TABLE main.crm.customers SET COLUMN MASK main.sec.mask_email ON (email);", tr: "ALTER TABLE main.crm.customers SET COLUMN MASK main.sec.mask_email ON (email);" },
      { en: "ALTER TABLE main.crm.customers SET ROW FILTER main.sec.mask_email ON (email);", tr: "ALTER TABLE main.crm.customers SET ROW FILTER main.sec.mask_email ON (email);" },
      { en: "GRANT MASK main.sec.mask_email ON COLUMN main.crm.customers.email;", tr: "GRANT MASK main.sec.mask_email ON COLUMN main.crm.customers.email;" },
      { en: "ALTER TABLE main.crm.customers ALTER COLUMN email SET MASK main.sec.mask_email;", tr: "ALTER TABLE main.crm.customers ALTER COLUMN email SET MASK main.sec.mask_email;" }
    ],
    answer: 3,
    explanation: {
      en: "Column masks are applied per column with ALTER TABLE ... ALTER COLUMN <col> SET MASK <function>; the function receives the column value and returns a value of the same type. SET COLUMN MASK ... ON is not valid syntax. A row filter must return BOOLEAN and removes rows rather than masking values, and GRANT MASK does not exist.",
      tr: "Column mask'ler sütun bazında ALTER TABLE ... ALTER COLUMN <col> SET MASK <function> ile uygulanır; fonksiyon sütun değerini alır ve aynı tipte bir değer döndürür. SET COLUMN MASK ... ON geçerli bir sözdizimi değildir. Row filter BOOLEAN döndürmelidir ve değerleri maskelemek yerine satırları çıkarır; GRANT MASK ise mevcut değildir."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/"
  },
  {
    id: "s7-021",
    section: 7,
    topic: "Dynamic views",
    difficulty: "hard",
    q: {
      en: "A team exposes main.hr.employees to analysts through a dynamic view main.hr_shared.employees_v that redacts salary using is_account_group_member(). To make sure analysts cannot bypass the redaction, which privileges should the analysts group receive (besides USE CATALOG/USE SCHEMA on the view's catalog and schema)?",
      tr: "Bir ekip main.hr.employees tablosunu analistlere, maaşı is_account_group_member() ile gizleyen main.hr_shared.employees_v dinamik view'ı üzerinden sunuyor. Analistlerin gizlemeyi atlatamamasını sağlamak için analysts grubuna (view'ın kataloğu ve şemasındaki USE CATALOG/USE SCHEMA dışında) hangi yetkiler verilmeli?"
    },
    options: [
      { en: "SELECT on the view only, with no SELECT on main.hr.employees", tr: "Yalnızca view üzerinde SELECT; main.hr.employees üzerinde SELECT yok" },
      { en: "SELECT on both the view and main.hr.employees", tr: "Hem view hem main.hr.employees üzerinde SELECT" },
      { en: "SELECT on main.hr.employees only, since the view reads from it", tr: "View ondan okuduğu için yalnızca main.hr.employees üzerinde SELECT" },
      { en: "MODIFY on the view so the redaction logic can run", tr: "Gizleme mantığı çalışabilsin diye view üzerinde MODIFY" }
    ],
    answer: 0,
    explanation: {
      en: "In Unity Catalog a user querying a view needs SELECT on the view (plus usage on its parents); access to the underlying table is checked against the view owner, so analysts need no table grant. Granting SELECT on the base table would let them query it directly and see unredacted salaries. Table-only access does not let them query the view, and MODIFY is a write privilege unrelated to evaluating view logic.",
      tr: "Unity Catalog'da bir view'ı sorgulayan kullanıcının view üzerinde SELECT (ve üst nesnelerde kullanım yetkisi) olması gerekir; alttaki tabloya erişim view sahibine göre kontrol edildiğinden analistlerin tablo yetkisine ihtiyacı yoktur. Temel tabloda SELECT vermek onu doğrudan sorgulayıp maaşları gizlenmemiş görmelerine izin verir. Yalnızca tablo erişimi view'ın sorgulanmasını sağlamaz; MODIFY ise view mantığının değerlendirilmesiyle ilgisi olmayan bir yazma yetkisidir."
    },
    ref: "https://docs.databricks.com/aws/en/views/dynamic"
  },
  {
    id: "s7-022",
    section: 7,
    topic: "Dynamic views",
    difficulty: "medium",
    q: {
      en: "A dynamic view in Unity Catalog must show full card numbers only to members of the account-level group fraud_ops. Which function should be used in the view's CASE expression?",
      tr: "Unity Catalog'daki bir dinamik view, tam kart numaralarını yalnızca hesap düzeyindeki fraud_ops grubunun üyelerine göstermeli. View'ın CASE ifadesinde hangi fonksiyon kullanılmalı?"
    },
    options: [
      { en: "is_member('fraud_ops')", tr: "is_member('fraud_ops')" },
      { en: "is_account_group_member('fraud_ops')", tr: "is_account_group_member('fraud_ops')" },
      { en: "current_user() = 'fraud_ops'", tr: "current_user() = 'fraud_ops'" },
      { en: "has_tag('fraud_ops')", tr: "has_tag('fraud_ops')" }
    ],
    answer: 1,
    explanation: {
      en: "is_account_group_member() checks membership in account-level groups, which are the groups Unity Catalog uses, so it is the recommended function for dynamic views, row filters and column masks. is_member() checks workspace-local groups and can give inconsistent results across workspaces. current_user() returns a user identity, not a group, and has_tag() is used in ABAC policy conditions, not to test group membership.",
      tr: "is_account_group_member(), Unity Catalog'un kullandığı hesap düzeyindeki gruplara üyeliği kontrol eder; bu yüzden dinamik view, row filter ve column mask'ler için önerilen fonksiyondur. is_member() workspace'e özgü yerel grupları kontrol eder ve workspace'ler arasında tutarsız sonuç verebilir. current_user() grup değil kullanıcı kimliği döndürür; has_tag() ise grup üyeliğini test etmek için değil ABAC policy koşullarında kullanılır."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/is_account_group_member"
  },
  {
    id: "s7-023",
    section: 7,
    topic: "ABAC policies",
    difficulty: "medium",
    q: {
      en: "A company has hundreds of tables across many schemas in catalog prod, and new tables appear weekly. Any column containing personal data must be masked for non-privileged users, including in tables created later, without per-table ALTER statements. Which approach should the data engineer use?",
      tr: "Bir şirketin prod kataloğunda birçok şemaya yayılmış yüzlerce tablo var ve her hafta yeni tablolar ekleniyor. Kişisel veri içeren her sütun, sonradan oluşturulan tablolar dahil, tablo bazında ALTER ifadeleri olmadan yetkisiz kullanıcılar için maskelenmeli. Data engineer hangi yaklaşımı kullanmalı?"
    },
    options: [
      { en: "Run ALTER COLUMN ... SET MASK on each sensitive column in a scheduled job", tr: "Zamanlanmış bir job'da her hassas sütunda ALTER COLUMN ... SET MASK çalıştırmak" },
      { en: "Create one dynamic view per table and revoke access to all base tables", tr: "Her tablo için bir dinamik view oluşturup tüm temel tablolarda erişimi kaldırmak" },
      { en: "Tag columns with a governed tag and attach an ABAC column mask policy to the catalog", tr: "Sütunları governed tag ile etiketleyip kataloğa bir ABAC column mask policy bağlamak" },
      { en: "Revoke SELECT on the sensitive columns using column-level REVOKE", tr: "Sütun düzeyinde REVOKE kullanarak hassas sütunlarda SELECT'i kaldırmak" }
    ],
    answer: 2,
    explanation: {
      en: "Attribute-based access control lets you define a column mask policy once at the catalog (or schema) level that matches columns by governed tag, so it automatically applies to all current and future tables carrying the tag. Per-column SET MASK and per-table dynamic views do not scale and miss new tables until someone updates them. Unity Catalog has no column-level GRANT/REVOKE, so masking is done with masks or policies.",
      tr: "Attribute-based access control (ABAC), sütunları governed tag ile eşleştiren bir column mask policy'yi katalog (veya şema) düzeyinde bir kez tanımlamanızı sağlar; böylece policy etiketi taşıyan mevcut ve gelecekteki tüm tablolara otomatik uygulanır. Sütun bazında SET MASK ve tablo bazında dinamik view'lar ölçeklenmez ve biri güncelleyene kadar yeni tabloları kaçırır. Unity Catalog'da sütun düzeyinde GRANT/REVOKE yoktur; maskeleme mask'ler veya policy'lerle yapılır."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/"
  },
  {
    id: "s7-024",
    section: 7,
    topic: "ABAC policies",
    difficulty: "hard",
    q: {
      en: "A governance engineer creates the policy below. Columns are tagged with the governed tag pii, using values such as ssn and email. What is the effect of this policy?",
      tr: "Bir yönetişim mühendisi aşağıdaki policy'yi oluşturuyor. Sütunlar, ssn ve email gibi değerlerle governed tag pii ile etiketlenmiş. Bu policy'nin etkisi nedir?"
    },
    code: "CREATE POLICY mask_ssn\nON CATALOG prod\nCOLUMN MASK prod.gov.mask_ssn\nTO `account users`\nEXCEPT `pii_readers`\nFOR TABLES\nMATCH COLUMNS has_tag_value('pii', 'ssn') AS c\nON COLUMN c;",
    options: [
      { en: "It masks only columns literally named ssn, in tables that already exist", tr: "Yalnızca adı tam olarak ssn olan sütunları, zaten var olan tablolarda maskeler" },
      { en: "It masks pii=ssn columns only for members of pii_readers", tr: "pii=ssn sütunlarını yalnızca pii_readers üyeleri için maskeler" },
      { en: "It has no effect until each table runs ALTER COLUMN ... SET MASK", tr: "Her tabloda ALTER COLUMN ... SET MASK çalıştırılana kadar etkisi olmaz" },
      { en: "It masks every pii=ssn column in prod, now and later, except for pii_readers", tr: "prod'daki tüm pii=ssn sütunlarını, şimdi ve gelecekte, pii_readers dışındaki herkes için maskeler" }
    ],
    answer: 3,
    explanation: {
      en: "The policy is attached to catalog prod and evaluates all descendant tables; MATCH COLUMNS selects columns whose governed tag pii has value ssn, regardless of column name, and ON COLUMN applies the mask UDF to them. TO `account users` EXCEPT `pii_readers` means everyone is masked except pii_readers, which is the opposite of the second option. ABAC policies apply automatically, including to new tables, without per-table ALTER statements.",
      tr: "Policy prod kataloğuna bağlıdır ve tüm alt tabloları değerlendirir; MATCH COLUMNS, sütun adından bağımsız olarak governed tag pii değeri ssn olan sütunları seçer ve ON COLUMN maskeleme UDF'ini bunlara uygular. TO `account users` EXCEPT `pii_readers`, pii_readers dışındaki herkesin maskelendiği anlamına gelir; bu ikinci seçeneğin tersidir. ABAC policy'leri tablo bazında ALTER ifadeleri olmadan, yeni tablolar dahil otomatik olarak uygulanır."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/policies"
  },
  {
    id: "s7-025",
    section: 7,
    topic: "Lineage",
    difficulty: "easy",
    q: {
      en: "Before changing a silver table, a data engineer wants to see which downstream gold tables and dashboards read from it. Where can this be found with Unity Catalog?",
      tr: "Bir silver tabloyu değiştirmeden önce data engineer, ondan okuyan aşağı akıştaki (downstream) gold tabloları ve dashboard'ları görmek istiyor. Unity Catalog ile bu bilgi nerede bulunur?"
    },
    options: [
      { en: "The Lineage tab in Catalog Explorer, or the system.access.table_lineage table", tr: "Catalog Explorer'daki Lineage sekmesi veya system.access.table_lineage tablosu" },
      { en: "DESCRIBE HISTORY on the silver table", tr: "Silver tablo üzerinde DESCRIBE HISTORY" },
      { en: "The SQL tab of the Spark UI on the last cluster used", tr: "Son kullanılan cluster'daki Spark UI'ın SQL sekmesi" },
      { en: "information_schema.tables in the silver table's catalog", tr: "Silver tablonun kataloğundaki information_schema.tables" }
    ],
    answer: 0,
    explanation: {
      en: "Unity Catalog automatically captures runtime lineage, which is shown in the Catalog Explorer Lineage tab (tables, notebooks, jobs, dashboards) and is queryable in the system.access.table_lineage and column_lineage system tables. DESCRIBE HISTORY lists write operations on the table itself, not its consumers. The Spark UI only shows a single cluster's query plans, and information_schema.tables lists table metadata without dependencies.",
      tr: "Unity Catalog çalışma zamanı lineage bilgisini otomatik olarak toplar; bu bilgi Catalog Explorer'ın Lineage sekmesinde (tablolar, notebook'lar, job'lar, dashboard'lar) gösterilir ve system.access.table_lineage ile column_lineage system tablolarından sorgulanabilir. DESCRIBE HISTORY tablonun tüketicilerini değil, tablonun kendisindeki yazma işlemlerini listeler. Spark UI yalnızca tek bir cluster'ın sorgu planlarını gösterir; information_schema.tables ise bağımlılık bilgisi olmadan tablo metadata'sını listeler."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/data-lineage"
  },
  {
    id: "s7-026",
    section: 7,
    topic: "System tables and audit logs",
    difficulty: "medium",
    q: {
      en: "A security auditor asks who changed the permissions on main.finance.ledger last month and when. Which source should the data engineer query?",
      tr: "Bir güvenlik denetçisi, geçen ay main.finance.ledger üzerindeki yetkileri kimin ve ne zaman değiştirdiğini soruyor. Data engineer hangi kaynağı sorgulamalı?"
    },
    options: [
      { en: "SHOW GRANTS ON TABLE main.finance.ledger", tr: "SHOW GRANTS ON TABLE main.finance.ledger" },
      { en: "The system.access.audit system table", tr: "system.access.audit system tablosu" },
      { en: "DESCRIBE HISTORY main.finance.ledger", tr: "DESCRIBE HISTORY main.finance.ledger" },
      { en: "main.information_schema.table_privileges", tr: "main.information_schema.table_privileges" }
    ],
    answer: 1,
    explanation: {
      en: "The system.access.audit table records audit events, including Unity Catalog permission changes, with the acting identity, time and request details, so it answers who and when. SHOW GRANTS and information_schema.table_privileges show only the current grants, not their change history. DESCRIBE HISTORY shows Delta data and table operations such as writes and OPTIMIZE, not grant changes.",
      tr: "system.access.audit tablosu, Unity Catalog yetki değişiklikleri dahil denetim olaylarını işlemi yapan kimlik, zaman ve istek ayrıntılarıyla kaydeder; bu nedenle kim ve ne zaman sorusunu yanıtlar. SHOW GRANTS ve information_schema.table_privileges yalnızca mevcut yetkileri gösterir, değişiklik geçmişini değil. DESCRIBE HISTORY yazma ve OPTIMIZE gibi Delta veri ve tablo işlemlerini gösterir, yetki değişikliklerini değil."
    },
    ref: "https://docs.databricks.com/aws/en/admin/system-tables/audit-logs"
  }
);
