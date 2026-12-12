window.QB = window.QB || [];
window.QB.push(
  {
    id: "s1-001",
    section: 1,
    topic: "Platform architecture",
    difficulty: "easy",
    q: {
      en: "A security reviewer asks where the main parts of a Databricks workspace that uses classic compute run. Which statement correctly describes the split between the control plane and the classic compute plane?",
      tr: "Bir güvenlik denetçisi, classic compute kullanan bir Databricks workspace'inin ana bileşenlerinin nerede çalıştığını soruyor. Control plane ile classic compute plane arasındaki ayrımı hangi ifade doğru şekilde tanımlar?"
    },
    options: [
      { en: "Classic clusters run in the customer's cloud account, while the web app and job scheduler are run by Databricks in the control plane.", tr: "Classic cluster'lar müşterinin bulut hesabında çalışır; web uygulaması ve job scheduler ise Databricks tarafından control plane'de çalıştırılır." },
      { en: "Classic clusters and the web app both run in the Databricks account, and only the raw data files stay in the customer's account.", tr: "Classic cluster'lar ve web uygulaması Databricks hesabında çalışır; müşterinin hesabında yalnızca ham veri dosyaları kalır." },
      { en: "The control plane runs inside the customer's VPC/VNet and executes Spark jobs, while the compute plane only hosts the notebook editor.", tr: "Control plane müşterinin VPC/VNet'i içinde çalışıp Spark job'larını yürütür; compute plane yalnızca notebook editörünü barındırır." },
      { en: "All table data is copied into the control plane on each query so that Unity Catalog can enforce permissions centrally.", tr: "Unity Catalog'un izinleri merkezi olarak uygulayabilmesi için her sorguda tüm tablo verisi control plane'e kopyalanır." }
    ],
    answer: 0,
    explanation: {
      en: "The control plane holds the backend services Databricks manages: the web application, job scheduling, notebook and job metadata, and Unity Catalog services. Classic compute resources run in the customer's own cloud account and process the data there. The control plane does not run Spark jobs inside the customer's network, classic clusters are not hosted in the Databricks account, and Unity Catalog enforces permissions without copying table data into the control plane.",
      tr: "Control plane, Databricks'in yönettiği backend servislerini içerir: web uygulaması, job zamanlama, notebook ve job metadata'sı ile Unity Catalog servisleri. Classic compute kaynakları müşterinin kendi bulut hesabında çalışır ve veriyi orada işler. Control plane müşteri ağında Spark job'ı çalıştırmaz, classic cluster'lar Databricks hesabında barındırılmaz ve Unity Catalog izinleri tablo verisini control plane'e kopyalamadan uygular."
    },
    ref: "https://docs.databricks.com/aws/en/getting-started/high-level-architecture"
  },
  {
    id: "s1-002",
    section: 1,
    topic: "Delta Lake",
    difficulty: "easy",
    q: {
      en: "Two Lakeflow Jobs write to the same Delta table at the same time, and a BI user reads it during the writes. Which Delta Lake component makes sure that readers never see a half-finished write?",
      tr: "İki Lakeflow Job aynı Delta tablosuna aynı anda yazıyor ve bir BI kullanıcısı bu sırada tabloyu okuyor. Okuyucuların yarım kalmış bir yazmayı asla görmemesini hangi Delta Lake bileşeni sağlar?"
    },
    options: [
      { en: "The Hive metastore partition list, which is updated before any data files are written", tr: "Herhangi bir veri dosyası yazılmadan önce güncellenen Hive metastore partition listesi" },
      { en: "The transaction log in the _delta_log directory, which records each commit atomically", tr: "Her commit'i atomik olarak kaydeden _delta_log dizinindeki transaction log" },
      { en: "The Parquet file footer, which locks the file until the writing cluster finishes", tr: "Yazan cluster işini bitirene kadar dosyayı kilitleyen Parquet dosya footer'ı" },
      { en: "The Photon engine, which serializes all writes to a table through one executor", tr: "Bir tabloya yapılan tüm yazmaları tek bir executor üzerinden sıraya koyan Photon motoru" }
    ],
    answer: 1,
    explanation: {
      en: "Delta Lake gives ACID guarantees through its transaction log (_delta_log). A write becomes visible only when its commit file is added to the log, so readers always see a consistent snapshot. Hive partition lists give no atomicity, Parquet footers do not lock files, and Photon is a query engine, not a concurrency control mechanism.",
      tr: "Delta Lake, ACID garantilerini transaction log (_delta_log) ile sağlar. Bir yazma, ancak commit dosyası log'a eklendiğinde görünür olur; bu nedenle okuyucular her zaman tutarlı bir snapshot görür. Hive partition listeleri atomiklik sağlamaz, Parquet footer'ları dosya kilitlemez ve Photon bir eşzamanlılık kontrol mekanizması değil, sorgu motorudur."
    },
    ref: "https://docs.databricks.com/aws/en/delta/"
  },
  {
    id: "s1-003",
    section: 1,
    topic: "Unity Catalog",
    difficulty: "easy",
    q: {
      en: "An analyst must query the orders table in the sales schema of the prod catalog, which is governed by Unity Catalog. Which object name should replace the placeholder?",
      tr: "Bir analistin, Unity Catalog tarafından yönetilen prod catalog'undaki sales şemasında bulunan orders tablosunu sorgulaması gerekiyor. Yer tutucunun yerine hangi nesne adı yazılmalıdır?"
    },
    code: "SELECT order_id, amount\nFROM <placeholder>\nWHERE order_date >= '2026-01-01';",
    options: [
      { en: "sales.prod.orders", tr: "sales.prod.orders" },
      { en: "hive_metastore.prod.sales.orders", tr: "hive_metastore.prod.sales.orders" },
      { en: "prod.sales.orders", tr: "prod.sales.orders" },
      { en: "prod/sales/orders", tr: "prod/sales/orders" }
    ],
    answer: 2,
    explanation: {
      en: "Unity Catalog uses a three-level namespace: catalog.schema.table, so the name is prod.sales.orders. sales.prod.orders puts the schema and catalog in the wrong order. hive_metastore is a separate legacy catalog and a four-part name is not valid here. Slash-separated paths are used for volumes and files, not table names.",
      tr: "Unity Catalog üç seviyeli bir namespace kullanır: catalog.schema.table; bu nedenle doğru ad prod.sales.orders'tır. sales.prod.orders şema ile catalog'u ters sıraya koyar. hive_metastore ayrı bir legacy catalog'dur ve burada dört parçalı ad geçerli değildir. Eğik çizgiyle ayrılmış yollar tablo adları için değil, volume ve dosyalar için kullanılır."
    },
    ref: "https://docs.databricks.com/aws/en/data-governance/unity-catalog/"
  },
  {
    id: "s1-004",
    section: 1,
    topic: "Jobs vs all-purpose compute",
    difficulty: "medium",
    q: {
      en: "A nightly ETL notebook is scheduled with a Lakeflow Job but runs on a shared all-purpose cluster that stays up all day. The team wants to lower cost without rewriting the notebook. What should the data engineer do?",
      tr: "Her gece çalışan bir ETL notebook'u Lakeflow Job ile zamanlanmış, ancak gün boyu açık kalan ortak bir all-purpose cluster üzerinde çalışıyor. Ekip, notebook'u yeniden yazmadan maliyeti düşürmek istiyor. Data engineer ne yapmalıdır?"
    },
    options: [
      { en: "Move the notebook to a larger all-purpose cluster with autoscaling so that it finishes faster", tr: "Notebook'u daha hızlı bitirmesi için autoscaling'li daha büyük bir all-purpose cluster'a taşımak" },
      { en: "Run the notebook on a Pro SQL warehouse, which bills only while queries are running", tr: "Notebook'u yalnızca sorgular çalışırken ücretlendiren bir Pro SQL warehouse üzerinde çalıştırmak" },
      { en: "Keep the all-purpose cluster but turn off auto termination to avoid restart costs", tr: "All-purpose cluster'ı korumak ama yeniden başlatma maliyetinden kaçınmak için auto termination'ı kapatmak" },
      { en: "Configure the job task to use jobs compute, which is billed at a lower rate and ends with the run", tr: "Job görevini, daha düşük ücretlendirilen ve çalıştırma bitince kapanan jobs compute kullanacak şekilde ayarlamak" }
    ],
    answer: 3,
    explanation: {
      en: "Jobs compute is created for the job run, terminated when the run ends, and billed at a lower DBU rate than all-purpose compute, so it is the standard choice for scheduled production workloads. A bigger all-purpose cluster still pays the higher rate. SQL warehouses run SQL, not general Python notebooks. Turning off auto termination makes idle cost worse.",
      tr: "Jobs compute, job çalıştırması için oluşturulur, çalıştırma bitince kapanır ve all-purpose compute'a göre daha düşük DBU ücretiyle faturalandırılır; bu nedenle zamanlanmış production iş yükleri için standart seçimdir. Daha büyük bir all-purpose cluster yine yüksek ücreti öder. SQL warehouse'lar genel Python notebook'larını değil SQL çalıştırır. Auto termination'ı kapatmak boşta kalma maliyetini artırır."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/compute"
  },
  {
    id: "s1-005",
    section: 1,
    topic: "Serverless compute limitations",
    difficulty: "medium",
    q: {
      en: "A team plans to move several notebooks from classic clusters to serverless compute for notebooks. Which notebook will need changes before it can run on serverless?",
      tr: "Bir ekip birkaç notebook'u classic cluster'lardan notebook'lar için serverless compute'a taşımayı planlıyor. Hangi notebook serverless üzerinde çalışabilmesi için değişiklik gerektirir?"
    },
    options: [
      { en: "A Python notebook that reads Unity Catalog tables with spark.read.table and writes a Delta table", tr: "Unity Catalog tablolarını spark.read.table ile okuyup bir Delta tablosuna yazan Python notebook'u" },
      { en: "A SQL notebook that runs MERGE INTO statements against Unity Catalog managed tables", tr: "Unity Catalog managed tablolarına karşı MERGE INTO ifadeleri çalıştıran SQL notebook'u" },
      { en: "A Python notebook that installs a PyPI library with %pip install at the top", tr: "En başta %pip install ile bir PyPI kütüphanesi kuran Python notebook'u" },
      { en: "A notebook that depends on a cluster-scoped init script to install an OS package", tr: "Bir işletim sistemi paketini kurmak için cluster-scoped init script'e bağımlı olan notebook" }
    ],
    answer: 3,
    explanation: {
      en: "Serverless compute does not support init scripts, so a notebook that relies on one must be changed (for example, by using a supported library mechanism or classic compute). Reading and writing Unity Catalog tables with Python or SQL, including MERGE INTO, works on serverless. Notebook-scoped libraries with %pip install (or the serverless environment panel) are also supported.",
      tr: "Serverless compute init script'leri desteklemez; bu nedenle init script'e dayanan bir notebook değiştirilmelidir (örneğin desteklenen bir kütüphane mekanizması ya da classic compute kullanılarak). Python veya SQL ile, MERGE INTO dahil, Unity Catalog tablolarını okumak ve yazmak serverless'ta çalışır. %pip install (veya serverless environment paneli) ile notebook-scoped kütüphaneler de desteklenir."
    },
    ref: "https://docs.databricks.com/aws/en/compute/serverless/limitations"
  },
  {
    id: "s1-006",
    section: 1,
    topic: "SQL warehouse types",
    difficulty: "medium",
    q: {
      en: "Business users open AI/BI dashboards at random times during the day, often with long idle periods in between. The team wants queries to start within seconds and does not want to pay for idle capacity or manage compute in their cloud account. Which SQL warehouse type fits best?",
      tr: "İş kullanıcıları AI/BI dashboard'larını gün içinde rastgele zamanlarda, araya çoğu zaman uzun boşluklar girerek açıyor. Ekip, sorguların saniyeler içinde başlamasını istiyor; boşta kapasite için ödeme yapmak veya kendi bulut hesabında compute yönetmek istemiyor. Hangi SQL warehouse türü en uygundur?"
    },
    options: [
      { en: "Serverless SQL warehouse", tr: "Serverless SQL warehouse" },
      { en: "Classic SQL warehouse", tr: "Classic SQL warehouse" },
      { en: "Pro SQL warehouse", tr: "Pro SQL warehouse" },
      { en: "All-purpose cluster with Photon", tr: "Photon'lu all-purpose cluster" }
    ],
    answer: 0,
    explanation: {
      en: "Serverless SQL warehouses run in the Databricks-managed serverless compute plane, start in seconds, scale quickly, and can stop shortly after going idle, which suits bursty BI use. Classic and Pro warehouses run in the customer's cloud account and take minutes to start. An all-purpose cluster is not the recommended compute for BI dashboards and also runs in the customer's account.",
      tr: "Serverless SQL warehouse'lar Databricks tarafından yönetilen serverless compute plane'de çalışır, saniyeler içinde başlar, hızlı ölçeklenir ve boşta kaldıktan kısa süre sonra durabilir; bu da düzensiz BI kullanımına uygundur. Classic ve Pro warehouse'lar müşterinin bulut hesabında çalışır ve başlamaları dakikalar sürer. All-purpose cluster, BI dashboard'ları için önerilen compute değildir ve o da müşteri hesabında çalışır."
    },
    ref: "https://docs.databricks.com/aws/en/compute/sql-warehouse/warehouse-types"
  },
  {
    id: "s1-007",
    section: 1,
    topic: "Single-node compute",
    difficulty: "easy",
    q: {
      en: "A data scientist explores a 200 MB CSV file with pandas and scikit-learn. No Spark distributed processing is needed, and the team wants the cheapest classic compute option. Which configuration should they choose?",
      tr: "Bir data scientist 200 MB'lık bir CSV dosyasını pandas ve scikit-learn ile inceliyor. Dağıtık Spark işlemesine gerek yok ve ekip en ucuz classic compute seçeneğini istiyor. Hangi yapılandırmayı seçmelidir?"
    },
    options: [
      { en: "A multi-node cluster with autoscaling from 2 to 8 workers", tr: "2 ile 8 worker arasında autoscaling yapan çok düğümlü bir cluster" },
      { en: "A single-node compute resource with only a driver", tr: "Yalnızca driver'dan oluşan single-node bir compute kaynağı" },
      { en: "A Pro SQL warehouse sized X-Small", tr: "X-Small boyutunda bir Pro SQL warehouse" },
      { en: "A multi-node cluster with Photon and spot workers", tr: "Photon ve spot worker'lı çok düğümlü bir cluster" }
    ],
    answer: 1,
    explanation: {
      en: "Single-node compute has a driver and no workers, so it is the cheapest classic choice for small data and single-machine libraries like pandas and scikit-learn. Multi-node clusters add worker cost that pandas cannot use. A SQL warehouse cannot run Python libraries such as scikit-learn.",
      tr: "Single-node compute'ta bir driver vardır ve worker yoktur; bu nedenle küçük veri ve pandas, scikit-learn gibi tek makinelik kütüphaneler için en ucuz classic seçenektir. Çok düğümlü cluster'lar, pandas'ın kullanamayacağı worker maliyeti ekler. SQL warehouse ise scikit-learn gibi Python kütüphanelerini çalıştıramaz."
    },
    ref: "https://docs.databricks.com/aws/en/compute/configure"
  },
  {
    id: "s1-008",
    section: 1,
    topic: "Cluster policies",
    difficulty: "medium",
    q: {
      en: "A workspace admin wants every cluster that analysts create to use only approved instance types, shut down after at most 60 minutes idle, and carry a cost-center tag. The admin writes the definition below. Which Databricks feature is this definition for?",
      tr: "Bir workspace admin'i, analistlerin oluşturduğu her cluster'ın yalnızca onaylı instance tiplerini kullanmasını, en fazla 60 dakika boşta kaldıktan sonra kapanmasını ve bir cost-center etiketi taşımasını istiyor. Admin aşağıdaki tanımı yazıyor. Bu tanım hangi Databricks özelliği içindir?"
    },
    code: "{\n  \"autotermination_minutes\": {\"type\": \"range\", \"maxValue\": 60, \"defaultValue\": 30},\n  \"node_type_id\": {\"type\": \"allowlist\", \"values\": [\"i3.xlarge\", \"i3.2xlarge\"]},\n  \"custom_tags.cost_center\": {\"type\": \"fixed\", \"value\": \"finance\"}\n}",
    options: [
      { en: "A cluster-scoped init script", tr: "Cluster-scoped bir init script" },
      { en: "An instance pool configuration", tr: "Bir instance pool yapılandırması" },
      { en: "A compute (cluster) policy", tr: "Bir compute (cluster) policy" },
      { en: "A Spark configuration file", tr: "Bir Spark yapılandırma dosyası" }
    ],
    answer: 2,
    explanation: {
      en: "Compute policies use JSON rules such as range, allowlist and fixed to limit the settings users can choose and to enforce tags. Users given access to a policy can only create compute that follows it. Init scripts run commands at node start, instance pools keep idle instances ready, and Spark configuration does not limit what users can select when creating compute.",
      tr: "Compute policy'leri, kullanıcıların seçebileceği ayarları sınırlamak ve etiketleri zorunlu kılmak için range, allowlist ve fixed gibi JSON kuralları kullanır. Bir policy'ye erişimi olan kullanıcılar yalnızca o policy'ye uyan compute oluşturabilir. Init script'ler düğüm açılırken komut çalıştırır, instance pool'lar boşta hazır instance tutar ve Spark yapılandırması kullanıcıların compute oluştururken neyi seçebileceğini sınırlamaz."
    },
    ref: "https://docs.databricks.com/aws/en/admin/clusters/policies"
  },
  {
    id: "s1-009",
    section: 1,
    topic: "Photon",
    difficulty: "medium",
    q: {
      en: "A team turns on Photon for a jobs cluster and wants to know which part of their workload will benefit the most. Which statement about Photon is correct?",
      tr: "Bir ekip bir jobs cluster için Photon'u etkinleştiriyor ve iş yükünün hangi kısmının en çok fayda göreceğini bilmek istiyor. Photon hakkında hangi ifade doğrudur?"
    },
    options: [
      { en: "It mainly speeds up row-by-row Python UDFs by compiling them into native code.", tr: "Esas olarak satır satır çalışan Python UDF'lerini native koda derleyerek hızlandırır." },
      { en: "It replaces Delta Lake as the storage format and stores tables in a columnar cache.", tr: "Depolama formatı olarak Delta Lake'in yerini alır ve tabloları sütunlu bir önbellekte saklar." },
      { en: "It is a vectorized engine that speeds up SQL and DataFrame work like joins, aggregations and writes.", tr: "Join, aggregation ve yazma gibi SQL ve DataFrame işlemlerini hızlandıran vektörel bir motordur." },
      { en: "It only works on single-node compute because it runs everything on the driver.", tr: "Her şeyi driver üzerinde çalıştırdığı için yalnızca single-node compute'ta çalışır." }
    ],
    answer: 2,
    explanation: {
      en: "Photon is a native, vectorized query engine that speeds up SQL and DataFrame operations such as scans, joins, aggregations and Delta writes. It does not compile Python UDFs; those parts run outside Photon. Photon is an execution engine, not a storage format, and it runs on multi-node compute and SQL warehouses.",
      tr: "Photon; scan, join, aggregation ve Delta yazmaları gibi SQL ve DataFrame işlemlerini hızlandıran native, vektörel bir sorgu motorudur. Python UDF'lerini derlemez; bu kısımlar Photon dışında çalışır. Photon bir depolama formatı değil yürütme motorudur ve çok düğümlü compute ile SQL warehouse'larda çalışır."
    },
    ref: "https://docs.databricks.com/aws/en/compute/photon"
  },
  {
    id: "s1-010",
    section: 1,
    topic: "Serverless compute plane",
    difficulty: "hard",
    q: {
      en: "A compliance officer asks how serverless compute for notebooks and jobs differs from classic compute in terms of where the compute runs. Which statement is accurate?",
      tr: "Bir uyum (compliance) sorumlusu, notebook ve job'lar için serverless compute'un, compute'un nerede çalıştığı açısından classic compute'tan nasıl farklı olduğunu soruyor. Hangi ifade doğrudur?"
    },
    options: [
      { en: "Serverless compute runs in the customer's cloud account, but Databricks pays for the virtual machines.", tr: "Serverless compute müşterinin bulut hesabında çalışır, ancak sanal makinelerin ücretini Databricks öder." },
      { en: "Serverless compute runs inside the control plane, next to the web app, so data never leaves the control plane.", tr: "Serverless compute, control plane içinde web uygulamasının yanında çalışır; bu yüzden veri control plane'den hiç çıkmaz." },
      { en: "Serverless compute moves the customer's table data into Databricks-owned storage before processing it.", tr: "Serverless compute, müşterinin tablo verisini işlemeden önce Databricks'e ait depolamaya taşır." },
      { en: "Serverless compute runs in a Databricks-managed compute plane, isolated per workload, and reads data from the customer's storage.", tr: "Serverless compute, iş yükleri arasında izole edilmiş, Databricks tarafından yönetilen bir compute plane'de çalışır ve veriyi müşterinin depolamasından okur." }
    ],
    answer: 3,
    explanation: {
      en: "Serverless compute runs in the serverless compute plane inside the Databricks account, with network and security boundaries between workloads. Data stays in the customer's storage and is read from there. Classic compute is the type that runs in the customer's account. The serverless compute plane is separate from the control plane, and data is not moved into Databricks-owned storage first.",
      tr: "Serverless compute, Databricks hesabı içindeki serverless compute plane'de, iş yükleri arasında ağ ve güvenlik sınırlarıyla çalışır. Veri müşterinin depolamasında kalır ve oradan okunur. Müşteri hesabında çalışan tür classic compute'tur. Serverless compute plane, control plane'den ayrıdır ve veri önce Databricks'e ait depolamaya taşınmaz."
    },
    ref: "https://docs.databricks.com/aws/en/getting-started/high-level-architecture"
  },
  {
    id: "s1-011",
    section: 1,
    topic: "Serverless pipelines",
    difficulty: "medium",
    q: {
      en: "A team runs several Lakeflow Spark Declarative Pipelines (formerly DLT) and spends a lot of time tuning worker counts and instance types. They want Databricks to handle compute sizing and scaling for the pipelines. What should the data engineer do?",
      tr: "Bir ekip birkaç Lakeflow Spark Declarative Pipeline (eski adıyla DLT) çalıştırıyor ve worker sayıları ile instance tiplerini ayarlamaya çok zaman harcıyor. Pipeline'lar için compute boyutlandırma ve ölçeklemenin Databricks tarafından yönetilmesini istiyorlar. Data engineer ne yapmalıdır?"
    },
    options: [
      { en: "Enable serverless for the pipelines so that Databricks manages and scales the compute", tr: "Compute'un Databricks tarafından yönetilip ölçeklenmesi için pipeline'larda serverless'ı etkinleştirmek" },
      { en: "Attach the pipelines to an existing all-purpose cluster that the whole team shares", tr: "Pipeline'ları tüm ekibin paylaştığı mevcut bir all-purpose cluster'a bağlamak" },
      { en: "Run the pipelines on a serverless SQL warehouse by selecting it in the pipeline settings", tr: "Pipeline ayarlarında seçerek pipeline'ları bir serverless SQL warehouse üzerinde çalıştırmak" },
      { en: "Switch each pipeline to single-node compute to remove the need for worker sizing", tr: "Worker boyutlandırma ihtiyacını ortadan kaldırmak için her pipeline'ı single-node compute'a geçirmek" }
    ],
    answer: 0,
    explanation: {
      en: "Serverless pipelines let Databricks provision, size and autoscale compute for the pipeline, so the team no longer manages instance types or worker counts. Pipelines create their own compute and cannot run on a shared all-purpose cluster or on a SQL warehouse chosen as the pipeline's compute. Single-node compute would limit throughput and still needs manual configuration.",
      tr: "Serverless pipeline'larda compute'u Databricks oluşturur, boyutlandırır ve otomatik ölçekler; böylece ekip instance tiplerini veya worker sayılarını yönetmek zorunda kalmaz. Pipeline'lar kendi compute'larını oluşturur; ortak bir all-purpose cluster'da veya pipeline compute'u olarak seçilmiş bir SQL warehouse üzerinde çalışamaz. Single-node compute ise verimi sınırlar ve yine manuel yapılandırma gerektirir."
    },
    ref: "https://docs.databricks.com/aws/en/dlt/serverless-dlt"
  },
  {
    id: "s1-012",
    section: 1,
    topic: "Jobs compute sharing",
    difficulty: "hard",
    q: {
      en: "A Lakeflow Job is defined in a bundle as shown. How is compute used when the job runs?",
      tr: "Bir Lakeflow Job, bir bundle içinde aşağıdaki gibi tanımlanmıştır. Job çalıştığında compute nasıl kullanılır?"
    },
    code: "resources:\n  jobs:\n    nightly_etl:\n      name: nightly_etl\n      job_clusters:\n        - job_cluster_key: etl_cluster\n          new_cluster:\n            spark_version: 15.4.x-scala2.12\n            node_type_id: i3.xlarge\n            num_workers: 4\n      tasks:\n        - task_key: ingest\n          job_cluster_key: etl_cluster\n          notebook_task:\n            notebook_path: ./ingest.py\n        - task_key: transform\n          depends_on:\n            - task_key: ingest\n          job_cluster_key: etl_cluster\n          notebook_task:\n            notebook_path: ./transform.py",
    options: [
      { en: "Each task creates its own 4-worker cluster, so two clusters start during every run.", tr: "Her görev kendi 4 worker'lı cluster'ını oluşturur; bu yüzden her çalıştırmada iki cluster başlar." },
      { en: "One jobs cluster is created for the run, both tasks share it, and it ends when the run finishes.", tr: "Çalıştırma için tek bir jobs cluster oluşturulur, iki görev de onu paylaşır ve çalıştırma bitince kapanır." },
      { en: "The cluster is created once and kept as an all-purpose cluster for the following nights.", tr: "Cluster bir kez oluşturulur ve sonraki geceler için all-purpose cluster olarak tutulur." },
      { en: "The tasks run on serverless compute because job_clusters only sets a size hint.", tr: "job_clusters yalnızca bir boyut ipucu verdiği için görevler serverless compute üzerinde çalışır." }
    ],
    answer: 1,
    explanation: {
      en: "A job cluster defined under job_clusters and referenced by job_cluster_key is created for the job run and can be shared by several tasks in that run, then terminated at the end. It is not one cluster per task and it does not persist as an all-purpose cluster. job_clusters defines classic jobs compute; it is not a hint for serverless.",
      tr: "job_clusters altında tanımlanıp job_cluster_key ile referans verilen bir job cluster, job çalıştırması için oluşturulur, o çalıştırmadaki birden fazla görev tarafından paylaşılabilir ve sonunda kapatılır. Görev başına ayrı cluster değildir ve all-purpose cluster olarak kalıcı olmaz. job_clusters classic jobs compute tanımlar; serverless için bir ipucu değildir."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/compute"
  },
  {
    id: "s1-013",
    section: 1,
    topic: "Instance pools",
    difficulty: "medium",
    q: {
      en: "A job on classic compute runs many short tasks, and cluster start-up takes longer than the actual processing. The team must stay on classic compute. Which option most directly cuts the start-up time?",
      tr: "Classic compute üzerinde çalışan bir job birçok kısa görev içeriyor ve cluster'ın açılması asıl işlemeden daha uzun sürüyor. Ekip classic compute'ta kalmak zorunda. Açılış süresini en doğrudan hangi seçenek kısaltır?"
    },
    options: [
      { en: "Back the job clusters with an instance pool that keeps idle, ready instances", tr: "Job cluster'larını boşta hazır instance tutan bir instance pool ile desteklemek" },
      { en: "Raise the autoscaling maximum so that more workers are requested", tr: "Daha fazla worker istenmesi için autoscaling üst sınırını yükseltmek" },
      { en: "Enable Photon so that the cluster boots with a native engine", tr: "Cluster'ın native bir motorla açılması için Photon'u etkinleştirmek" },
      { en: "Increase spark.sql.shuffle.partitions in the cluster Spark config", tr: "Cluster Spark config'inde spark.sql.shuffle.partitions değerini artırmak" }
    ],
    answer: 0,
    explanation: {
      en: "Instance pools keep a set of idle, ready cloud instances, so clusters that use the pool start and scale faster. More autoscaling workers do not speed up the first start. Photon speeds up query execution, not cluster boot. Shuffle partitions affect query parallelism, not how fast instances are obtained.",
      tr: "Instance pool'lar boşta hazır bekleyen bulut instance'ları tutar; böylece pool kullanan cluster'lar daha hızlı açılır ve ölçeklenir. Daha fazla autoscaling worker'ı ilk açılışı hızlandırmaz. Photon cluster açılışını değil sorgu yürütmeyi hızlandırır. Shuffle partition sayısı, instance'ların ne kadar hızlı alındığını değil sorgu paralelliğini etkiler."
    },
    ref: "https://docs.databricks.com/aws/en/compute/pool-index"
  },
  {
    id: "s1-014",
    section: 1,
    topic: "Access modes",
    difficulty: "hard",
    q: {
      en: "An engineer's notebook uses the low-level RDD API on data stored in Unity Catalog, as shown. It fails on the team's shared cluster. Which classic compute access mode should the engineer use to run it while keeping Unity Catalog governance?",
      tr: "Bir mühendisin notebook'u, aşağıda görüldüğü gibi Unity Catalog'da saklanan veri üzerinde düşük seviyeli RDD API'sini kullanıyor. Notebook ekibin ortak cluster'ında hata veriyor. Unity Catalog yönetişimini koruyarak çalıştırmak için hangi classic compute access mode'u kullanmalıdır?"
    },
    code: "df = spark.read.table('main.ml.features')\nrdd = spark.sparkContext.parallelize(range(1000))\nprint(rdd.map(lambda x: x * 2).sum())",
    options: [
      { en: "Standard access mode (formerly shared)", tr: "Standard access mode (eski adıyla shared)" },
      { en: "Dedicated access mode (formerly single user)", tr: "Dedicated access mode (eski adıyla single user)" },
      { en: "No isolation shared access mode", tr: "No isolation shared access mode" },
      { en: "Serverless compute for notebooks", tr: "Notebook'lar için serverless compute" }
    ],
    answer: 1,
    explanation: {
      en: "Dedicated access mode assigns compute to one user or group, supports Unity Catalog, and allows APIs such as RDDs and SparkContext. Standard access mode isolates users from each other and does not support the RDD API. No isolation shared is a legacy mode that cannot access Unity Catalog. Serverless compute also does not support the RDD API.",
      tr: "Dedicated access mode, compute'u tek bir kullanıcıya veya gruba atar, Unity Catalog'u destekler ve RDD ile SparkContext gibi API'lere izin verir. Standard access mode kullanıcıları birbirinden izole eder ve RDD API'sini desteklemez. No isolation shared, Unity Catalog'a erişemeyen bir legacy moddur. Serverless compute da RDD API'sini desteklemez."
    },
    ref: "https://docs.databricks.com/aws/en/compute/access-mode-limitations"
  },
  {
    id: "s1-015",
    section: 1,
    topic: "SQL warehouse scaling",
    difficulty: "medium",
    q: {
      en: "On Monday mornings, about 80 analysts run short dashboard queries at the same time on one SQL warehouse. Each query is fast on its own, but many wait in a queue. What change best reduces the queueing?",
      tr: "Pazartesi sabahları yaklaşık 80 analist aynı SQL warehouse üzerinde aynı anda kısa dashboard sorguları çalıştırıyor. Her sorgu tek başına hızlı, ancak birçoğu kuyrukta bekliyor. Kuyruğu en iyi hangi değişiklik azaltır?"
    },
    options: [
      { en: "Increase the warehouse size (T-shirt size) so that each cluster has more cores", tr: "Her cluster'da daha fazla çekirdek olması için warehouse boyutunu (T-shirt size) büyütmek" },
      { en: "Lower the auto stop time so that the warehouse restarts more often", tr: "Warehouse'un daha sık yeniden başlaması için auto stop süresini kısaltmak" },
      { en: "Raise the maximum number of clusters in the warehouse scaling settings", tr: "Warehouse ölçekleme ayarlarında maksimum cluster sayısını artırmak" },
      { en: "Switch the dashboards to run on a single-node all-purpose cluster", tr: "Dashboard'ları single-node bir all-purpose cluster üzerinde çalışacak şekilde değiştirmek" }
    ],
    answer: 2,
    explanation: {
      en: "SQL warehouses handle more concurrent queries by scaling out to more clusters, so raising the maximum cluster count reduces queueing. Bigger sizes mainly help single heavy queries go faster. A shorter auto stop only saves idle cost. A single-node cluster would handle less concurrency, not more.",
      tr: "SQL warehouse'lar daha fazla eşzamanlı sorguyu daha fazla cluster'a ölçeklenerek (scale out) karşılar; bu yüzden maksimum cluster sayısını artırmak kuyruğu azaltır. Daha büyük boyut esas olarak tek bir ağır sorgunun hızlanmasına yardım eder. Daha kısa auto stop yalnızca boşta kalma maliyetinden tasarruf sağlar. Single-node bir cluster daha fazla değil daha az eşzamanlılık kaldırır."
    },
    ref: "https://docs.databricks.com/aws/en/compute/sql-warehouse/warehouse-behavior"
  },
  {
    id: "s1-016",
    section: 1,
    topic: "Compute cost model",
    difficulty: "easy",
    q: {
      en: "A finance team compares bills for classic jobs compute and serverless jobs compute. Which statement correctly describes how they are charged?",
      tr: "Bir finans ekibi classic jobs compute ile serverless jobs compute faturalarını karşılaştırıyor. Nasıl ücretlendirildiklerini hangi ifade doğru tanımlar?"
    },
    options: [
      { en: "Both are billed only by the cloud provider for virtual machines; Databricks charges a flat monthly fee.", tr: "İkisi de yalnızca bulut sağlayıcısı tarafından sanal makineler için faturalandırılır; Databricks sabit bir aylık ücret alır." },
      { en: "Classic compute is billed per query run, while serverless is billed per hour whether used or not.", tr: "Classic compute çalıştırılan sorgu başına, serverless ise kullanılsın ya da kullanılmasın saat başına faturalandırılır." },
      { en: "Serverless compute adds the cloud provider VM cost on top of DBUs, while classic compute includes it.", tr: "Serverless compute, DBU'ların üzerine bulut sağlayıcısının VM maliyetini ekler; classic compute ise bunu içerir." },
      { en: "Classic compute charges DBUs plus separate cloud VM costs; serverless DBUs include the compute infrastructure.", tr: "Classic compute DBU'ya ek olarak ayrı bulut VM maliyeti çıkarır; serverless DBU'lar ise compute altyapısını içerir." }
    ],
    answer: 3,
    explanation: {
      en: "With classic compute, Databricks bills DBUs and the customer's cloud provider separately bills the VMs that run in the customer's account. With serverless, the compute runs in the Databricks account and its cost is included in the serverless DBU rate. Databricks does not charge a flat monthly fee for compute, and neither type is billed per query or charged hourly while unused.",
      tr: "Classic compute'ta Databricks DBU faturalandırır, müşterinin bulut sağlayıcısı ise müşteri hesabında çalışan VM'leri ayrıca faturalandırır. Serverless'ta compute Databricks hesabında çalışır ve maliyeti serverless DBU ücretine dahildir. Databricks compute için sabit aylık ücret almaz ve iki tür de sorgu başına ya da kullanılmadığı sürede saatlik olarak ücretlendirilmez."
    },
    ref: "https://docs.databricks.com/aws/en/compute/"
  }
);
