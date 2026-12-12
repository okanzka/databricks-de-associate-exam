window.QB = window.QB || [];
window.QB.push(
  {
    id: "s4-001",
    section: 4,
    topic: "Retries",
    difficulty: "easy",
    q: {
      en: "A notebook task in a Lakeflow Jobs job calls an external REST API that occasionally returns transient 503 errors. The team wants the task to be retried automatically up to 3 times, waiting 5 minutes between attempts. What should the data engineer configure?",
      tr: "Bir Lakeflow Jobs job'ındaki notebook task, zaman zaman geçici 503 hataları döndüren harici bir REST API'yi çağırıyor. Ekip, task'ın denemeler arasında 5 dakika bekleyerek en fazla 3 kez otomatik olarak yeniden denenmesini istiyor. Data engineer neyi yapılandırmalıdır?"
    },
    options: [
      { en: "Set the job's maximum concurrent runs to 3", tr: "Job'ın maksimum eşzamanlı çalışma (max concurrent runs) sayısını 3 yapmak" },
      { en: "Add a Run Job task that re-triggers the same job on failure", tr: "Hata durumunda aynı job'ı yeniden tetikleyen bir Run Job task eklemek" },
      { en: "A task retry policy with 3 retries and a 5-minute minimum interval", tr: "3 yeniden deneme ve 5 dakikalık minimum aralık içeren bir task retry policy" },
      { en: "Switch the job to a continuous trigger so it restarts after failures", tr: "Hatalardan sonra yeniden başlaması için job'ı continuous trigger'a geçirmek" }
    ],
    answer: 2,
    explanation: {
      en: "Each task can have a retry policy that defines the maximum number of retries and the minimum interval between attempts, which is exactly what transient failures need. Max concurrent runs controls parallel runs of the whole job, not retries. A self-triggering Run Job task adds complexity and reruns everything, and a continuous trigger is meant for always-on workloads, not for retrying a single task.",
      tr: "Her task için, maksimum yeniden deneme sayısını ve denemeler arasındaki minimum aralığı tanımlayan bir retry policy ayarlanabilir; geçici hatalar için tam olarak gereken budur. Max concurrent runs, yeniden denemeleri değil job'ın paralel çalışmalarını kontrol eder. Kendini tetikleyen bir Run Job task karmaşıklık ekler ve her şeyi yeniden çalıştırır; continuous trigger ise tek bir task'ı yeniden denemek için değil, sürekli çalışan iş yükleri içindir."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/configure-task"
  },
  {
    id: "s4-002",
    section: 4,
    topic: "Run if dependencies",
    difficulty: "medium",
    q: {
      en: "A job ends with a cleanup task that drops temporary staging tables. The cleanup must run after its upstream tasks finish, regardless of whether they succeeded or failed. Which Run if condition should the cleanup task use?",
      tr: "Bir job, geçici staging tablolarını silen bir cleanup task ile bitiyor. Cleanup, upstream task'lar başarılı ya da başarısız olmasından bağımsız olarak, onlar tamamlandıktan sonra çalışmalıdır. Cleanup task hangi Run if koşulunu kullanmalıdır?"
    },
    options: [
      { en: "All done", tr: "All done" },
      { en: "All succeeded", tr: "All succeeded" },
      { en: "None failed", tr: "None failed" },
      { en: "At least one succeeded", tr: "At least one succeeded" }
    ],
    answer: 0,
    explanation: {
      en: "All done runs the task once all dependencies have completed, whatever their outcome. All succeeded (the default) would skip cleanup when an upstream task fails, None failed would also skip it after a failure, and At least one succeeded would skip it if every upstream task failed.",
      tr: "All done, tüm bağımlılıklar sonuçları ne olursa olsun tamamlandığında task'ı çalıştırır. Varsayılan olan All succeeded, bir upstream task başarısız olursa cleanup'ı atlar; None failed da bir hata sonrasında atlar; At least one succeeded ise tüm upstream task'lar başarısız olursa cleanup'ı atlar."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  {
    id: "s4-003",
    section: 4,
    topic: "Run if dependencies",
    difficulty: "medium",
    q: {
      en: "Three ingestion tasks run in parallel. A downstream notebook task should open an incident ticket only when one or more of the three ingestion tasks fail. Which Run if condition should the downstream task use?",
      tr: "Üç ingestion task paralel çalışıyor. Downstream bir notebook task, yalnızca bu üç ingestion task'tan bir veya daha fazlası başarısız olduğunda bir incident kaydı açmalıdır. Downstream task hangi Run if koşulunu kullanmalıdır?"
    },
    options: [
      { en: "All failed", tr: "All failed" },
      { en: "None failed", tr: "None failed" },
      { en: "All done", tr: "All done" },
      { en: "At least one failed", tr: "At least one failed" }
    ],
    answer: 3,
    explanation: {
      en: "At least one failed triggers the task when any dependency fails, which matches the requirement. All failed would only run if all three failed, None failed runs only when there are no failures, and All done would open tickets even after fully successful runs.",
      tr: "At least one failed, herhangi bir bağımlılık başarısız olduğunda task'ı çalıştırır ve gereksinimle örtüşür. All failed yalnızca üçü de başarısız olursa çalışır, None failed yalnızca hiç hata yokken çalışır, All done ise tamamen başarılı çalışmalardan sonra bile kayıt açar."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  {
    id: "s4-004",
    section: 4,
    topic: "If/else condition task",
    difficulty: "medium",
    q: {
      en: "A notebook task named validate publishes the number of invalid rows as shown below. A following If/else condition task must branch on this value. What should be entered as the condition's left operand?",
      tr: "validate adlı bir notebook task, geçersiz satır sayısını aşağıdaki gibi yayınlıyor. Ardından gelen If/else condition task bu değere göre dallanmalıdır. Koşulun sol operandı olarak ne girilmelidir?"
    },
    code: "bad = df.filter(\"amount < 0\").count()\ndbutils.jobs.taskValues.set(key=\"bad_rows\", value=bad)",
    options: [
      { en: "{{job.parameters.bad_rows}}", tr: "{{job.parameters.bad_rows}}" },
      { en: "{{tasks.validate.values.bad_rows}}", tr: "{{tasks.validate.values.bad_rows}}" },
      { en: "{{tasks.validate.bad_rows}}", tr: "{{tasks.validate.bad_rows}}" },
      { en: "${tasks.validate.values.bad_rows}", tr: "${tasks.validate.values.bad_rows}" }
    ],
    answer: 1,
    explanation: {
      en: "Task values are referenced with the dynamic value reference {{tasks.<task_name>.values.<key>}}. job.parameters refers to job-level parameters, not task values; omitting the values segment is not a valid reference; and the ${...} syntax is used for bundle variables, not runtime job references.",
      tr: "Task value'lara {{tasks.<task_name>.values.<key>}} dynamic value reference ile erişilir. job.parameters task value'ları değil job seviyesindeki parametreleri ifade eder; values bölümünü atlamak geçerli bir referans değildir; ${...} sözdizimi ise çalışma zamanı job referansları için değil, bundle değişkenleri için kullanılır."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/task-values"
  },
  {
    id: "s4-005",
    section: 4,
    topic: "For each task",
    difficulty: "medium",
    q: {
      en: "The same parameterized notebook must process data for 40 sales regions, and the team wants several regions processed in parallel without defining 40 separate tasks. What should the data engineer use?",
      tr: "Aynı parametreli notebook 40 satış bölgesinin verisini işlemelidir ve ekip, 40 ayrı task tanımlamadan birkaç bölgenin paralel işlenmesini istiyor. Data engineer ne kullanmalıdır?"
    },
    options: [
      { en: "A Run Job task with max concurrent runs set to 40", tr: "Max concurrent runs değeri 40 olan bir Run Job task" },
      { en: "A For each task over the region list with a nested notebook task and a concurrency setting", tr: "Bölge listesi üzerinde, iç içe (nested) bir notebook task ve concurrency ayarı içeren bir For each task" },
      { en: "An If/else condition task that checks each region in turn", tr: "Her bölgeyi sırayla kontrol eden bir If/else condition task" },
      { en: "A Python loop calling dbutils.notebook.run inside a single SQL task", tr: "Tek bir SQL task içinde dbutils.notebook.run çağıran bir Python döngüsü" }
    ],
    answer: 1,
    explanation: {
      en: "The For each task iterates over an input array, runs a nested task once per element (available as {{input}}), and lets you set how many iterations run concurrently. Max concurrent runs does not pass different inputs, an If/else task only branches, and a SQL task cannot run Python or dbutils code.",
      tr: "For each task bir girdi dizisi üzerinde döner, her eleman için iç içe task'ı bir kez çalıştırır (eleman {{input}} ile kullanılabilir) ve kaç iterasyonun eşzamanlı çalışacağını ayarlamanıza izin verir. Max concurrent runs farklı girdiler geçirmez, If/else task yalnızca dallanma yapar, SQL task ise Python veya dbutils kodu çalıştıramaz."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/for-each"
  },
  {
    id: "s4-006",
    section: 4,
    topic: "File arrival trigger",
    difficulty: "easy",
    q: {
      en: "A partner uploads CSV files to a Unity Catalog volume at unpredictable times, a few times per week. The ingestion job should start shortly after new files land, without running when nothing has arrived. Which trigger should the data engineer configure?",
      tr: "Bir iş ortağı, haftada birkaç kez ve öngörülemeyen zamanlarda bir Unity Catalog volume'üne CSV dosyaları yüklüyor. Ingestion job'ı yeni dosyalar geldikten kısa süre sonra başlamalı, hiçbir şey gelmediğinde ise çalışmamalıdır. Data engineer hangi trigger'ı yapılandırmalıdır?"
    },
    options: [
      { en: "A scheduled trigger with a cron expression that runs every minute", tr: "Her dakika çalışan bir cron ifadesine sahip scheduled trigger" },
      { en: "A continuous trigger on the job", tr: "Job üzerinde continuous trigger" },
      { en: "A table update trigger pointing at the volume path", tr: "Volume yolunu gösteren bir table update trigger" },
      { en: "A file arrival trigger on the volume location", tr: "Volume konumu üzerinde file arrival trigger" }
    ],
    answer: 3,
    explanation: {
      en: "File arrival triggers monitor a Unity Catalog volume or external location and start a run when new files appear, which is data-driven and avoids empty runs. A per-minute schedule and a continuous trigger both run repeatedly even without new data, and table update triggers watch tables, not volume paths.",
      tr: "File arrival trigger, bir Unity Catalog volume'ünü veya external location'ı izler ve yeni dosyalar göründüğünde bir run başlatır; veri odaklıdır ve boş çalışmaları önler. Dakikalık schedule ve continuous trigger yeni veri olmasa bile sürekli çalışır; table update trigger ise volume yollarını değil tabloları izler."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/file-arrival-triggers"
  },
  {
    id: "s4-007",
    section: 4,
    topic: "Table update trigger",
    difficulty: "medium",
    q: {
      en: "Another team owns a pipeline that writes to the Unity Catalog table main.silver.orders at irregular times. Your reporting job should run whenever that table receives new data. Which approach requires the least coordination with the other team?",
      tr: "Başka bir ekip, main.silver.orders Unity Catalog tablosuna düzensiz zamanlarda yazan bir pipeline'ın sahibi. Sizin raporlama job'ınız, bu tabloya her yeni veri geldiğinde çalışmalıdır. Diğer ekiple en az koordinasyon gerektiren yaklaşım hangisidir?"
    },
    options: [
      { en: "Configure a table update trigger on main.silver.orders", tr: "main.silver.orders üzerinde bir table update trigger yapılandırmak" },
      { en: "Ask the other team to add a Run Job task that calls your job", tr: "Diğer ekipten sizin job'ınızı çağıran bir Run Job task eklemesini istemek" },
      { en: "Schedule your job hourly and compare row counts", tr: "Job'ınızı saatlik zamanlayıp satır sayılarını karşılaştırmak" },
      { en: "Configure a file arrival trigger on the table's storage path", tr: "Tablonun depolama yolu üzerinde bir file arrival trigger yapılandırmak" }
    ],
    answer: 0,
    explanation: {
      en: "Table update triggers start a job when the specified Unity Catalog tables are updated, so no change is needed in the producer's pipeline. A Run Job task requires the other team to modify their job, an hourly schedule wastes runs and adds latency, and monitoring a managed table's underlying files with a file arrival trigger is not the supported way to react to table changes.",
      tr: "Table update trigger, belirtilen Unity Catalog tabloları güncellendiğinde bir job başlatır; böylece üretici pipeline'da değişiklik gerekmez. Run Job task diğer ekibin job'ını değiştirmesini gerektirir, saatlik schedule boş çalışmalar ve gecikme yaratır, bir managed tablonun alttaki dosyalarını file arrival trigger ile izlemek ise tablo değişikliklerine tepki vermenin desteklenen yolu değildir."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/trigger-table-update"
  },
  {
    id: "s4-008",
    section: 4,
    topic: "Scheduled trigger",
    difficulty: "easy",
    q: {
      en: "A job must run every day at 02:00 local time in Istanbul. The schedule uses Quartz cron syntax with the time zone set to Europe/Istanbul. Which cron expression is correct?",
      tr: "Bir job her gün İstanbul yerel saatiyle 02:00'de çalışmalıdır. Schedule, saat dilimi Europe/Istanbul olarak ayarlanmış Quartz cron sözdizimini kullanıyor. Hangi cron ifadesi doğrudur?"
    },
    code: "Fields: seconds minutes hours day-of-month month day-of-week",
    options: [
      { en: "0 2 0 * * ?", tr: "0 2 0 * * ?" },
      { en: "2 0 0 * * ?", tr: "2 0 0 * * ?" },
      { en: "0 0 2 * * ?", tr: "0 0 2 * * ?" },
      { en: "0 0 14 * * ?", tr: "0 0 14 * * ?" }
    ],
    answer: 2,
    explanation: {
      en: "Quartz cron starts with seconds, then minutes, then hours, so 0 0 2 * * ? means 02:00:00 every day. 0 2 0 runs at 00:02, 2 0 0 runs at 00:00:02, and 0 0 14 runs at 14:00.",
      tr: "Quartz cron saniye ile başlar, ardından dakika ve saat gelir; bu yüzden 0 0 2 * * ? her gün 02:00:00 anlamına gelir. 0 2 0 saat 00:02'de, 2 0 0 saat 00:00:02'de, 0 0 14 ise 14:00'te çalışır."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/scheduled"
  },
  {
    id: "s4-009",
    section: 4,
    topic: "Repair run",
    difficulty: "medium",
    q: {
      en: "A 10-task job failed at task 7 because of a bug in its notebook; tasks 1-6 succeeded and tasks 8-10 were skipped. After fixing the notebook, the data engineer wants to avoid recomputing tasks 1-6. What should they do?",
      tr: "10 task'lık bir job, notebook'undaki bir hata nedeniyle 7. task'ta başarısız oldu; 1-6. task'lar başarılı oldu, 8-10. task'lar atlandı. Notebook düzeltildikten sonra data engineer 1-6. task'ları yeniden hesaplamaktan kaçınmak istiyor. Ne yapmalıdır?"
    },
    options: [
      { en: "Click Run now to start a new run of the whole job", tr: "Tüm job'ın yeni bir çalışmasını başlatmak için Run now'a tıklamak" },
      { en: "Clone the job and delete tasks 1-6 from the copy", tr: "Job'ı klonlayıp kopyadan 1-6. task'ları silmek" },
      { en: "Increase the retry count on task 7 and wait for the next schedule", tr: "7. task'ın retry sayısını artırıp bir sonraki schedule'ı beklemek" },
      { en: "Use Repair run to rerun the failed task and its skipped dependents", tr: "Başarısız task'ı ve atlanan bağımlılarını yeniden çalıştırmak için Repair run kullanmak" }
    ],
    answer: 3,
    explanation: {
      en: "Repair run reruns only the failed and skipped tasks within the same job run, keeping the results of successful tasks, and it picks up the updated notebook code. Run now recomputes everything, cloning the job is error-prone manual work, and raising retries does not fix the current failed run.",
      tr: "Repair run, aynı job run içinde yalnızca başarısız ve atlanan task'ları yeniden çalıştırır, başarılı task'ların sonuçlarını korur ve güncellenmiş notebook kodunu kullanır. Run now her şeyi yeniden hesaplar, job'ı klonlamak hataya açık manuel bir iştir, retry sayısını artırmak ise mevcut başarısız run'ı düzeltmez."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/repair-job-failures"
  },
  {
    id: "s4-010",
    section: 4,
    topic: "Task values",
    difficulty: "medium",
    q: {
      en: "A downstream notebook reads a task value as shown. The developer also runs this notebook interactively while developing it, outside of any job. What is the purpose of the debugValue argument?",
      tr: "Downstream bir notebook, gösterildiği gibi bir task value okuyor. Geliştirici bu notebook'u geliştirme sırasında herhangi bir job dışında interaktif olarak da çalıştırıyor. debugValue argümanının amacı nedir?"
    },
    code: "n = dbutils.jobs.taskValues.get(\n    taskKey=\"ingest\",\n    key=\"file_count\",\n    default=0,\n    debugValue=5)",
    options: [
      { en: "It is logged to the job run output when the key is missing", tr: "Anahtar bulunamadığında job run çıktısına loglanır" },
      { en: "It overrides the upstream value when the job runs in development mode", tr: "Job development mode'da çalışırken upstream değeri ezer" },
      { en: "It is returned when the notebook runs outside a job, where no task values exist", tr: "Notebook bir job dışında, yani task value'ların olmadığı durumda çalıştığında döndürülür" },
      { en: "It is used when the upstream task fails and is retried", tr: "Upstream task başarısız olup yeniden denendiğinde kullanılır" }
    ],
    answer: 2,
    explanation: {
      en: "debugValue is returned when the notebook is run manually outside a job, so interactive development does not fail. Inside a job, if the key is not found, the default value is returned instead. It is not a logging setting, a development-mode override or a retry fallback.",
      tr: "debugValue, notebook bir job dışında manuel çalıştırıldığında döndürülür; böylece interaktif geliştirme hata vermez. Job içinde anahtar bulunamazsa bunun yerine default değeri döner. Bir loglama ayarı, development mode geçersiz kılması veya retry yedeği değildir."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/task-values"
  },
  {
    id: "s4-011",
    section: 4,
    topic: "Task types",
    difficulty: "easy",
    q: {
      en: "A master orchestration job must start an existing, separately maintained job called finance_close after its own ingestion tasks complete. Which task type should be added?",
      tr: "Bir ana orkestrasyon job'ı, kendi ingestion task'ları tamamlandıktan sonra ayrı olarak yönetilen finance_close adlı mevcut bir job'ı başlatmalıdır. Hangi task türü eklenmelidir?"
    },
    options: [
      { en: "Pipeline task", tr: "Pipeline task" },
      { en: "Run Job task", tr: "Run Job task" },
      { en: "For each task", tr: "For each task" },
      { en: "SQL task", tr: "SQL task" }
    ],
    answer: 1,
    explanation: {
      en: "The Run Job task triggers another existing job as a step in the current job, enabling modular orchestration. A Pipeline task runs a Lakeflow Declarative Pipeline update, a For each task loops over inputs, and a SQL task runs queries, dashboards, alerts or SQL files.",
      tr: "Run Job task, mevcut başka bir job'ı mevcut job'ın bir adımı olarak tetikler ve modüler orkestrasyon sağlar. Pipeline task bir Lakeflow Declarative Pipeline güncellemesi çalıştırır, For each task girdiler üzerinde döner, SQL task ise sorgu, dashboard, alert veya SQL dosyası çalıştırır."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/configure-task"
  },
  {
    id: "s4-012",
    section: 4,
    topic: "Task types",
    difficulty: "easy",
    q: {
      en: "After an Auto Loader notebook lands raw files, the job must refresh a Lakeflow Spark Declarative Pipeline (formerly DLT) that builds silver and gold tables. Which task type should follow the notebook task?",
      tr: "Bir Auto Loader notebook'u ham dosyaları yükledikten sonra job, silver ve gold tabloları oluşturan bir Lakeflow Spark Declarative Pipeline'ı (eski adıyla DLT) yenilemelidir. Notebook task'tan sonra hangi task türü gelmelidir?"
    },
    options: [
      { en: "Pipeline task", tr: "Pipeline task" },
      { en: "Dashboard task", tr: "Dashboard task" },
      { en: "Python wheel task", tr: "Python wheel task" },
      { en: "If/else condition task", tr: "If/else condition task" }
    ],
    answer: 0,
    explanation: {
      en: "A Pipeline task starts an update of an existing Lakeflow Declarative Pipeline, optionally as a full refresh. A Dashboard task refreshes a dashboard, a Python wheel task runs packaged Python code, and an If/else task only evaluates a condition.",
      tr: "Pipeline task, mevcut bir Lakeflow Declarative Pipeline'ın güncellemesini (isteğe bağlı olarak full refresh) başlatır. Dashboard task bir dashboard'u yeniler, Python wheel task paketlenmiş Python kodunu çalıştırır, If/else task ise yalnızca bir koşulu değerlendirir."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/pipeline"
  },
  {
    id: "s4-013",
    section: 4,
    topic: "Job parameters",
    difficulty: "medium",
    q: {
      en: "A job defines the job parameter run_date with the default value shown, and a notebook task reads it. When the scheduled run starts, what value does the notebook receive?",
      tr: "Bir job, gösterilen varsayılan değere sahip run_date job parametresini tanımlıyor ve bir notebook task bunu okuyor. Zamanlanmış run başladığında notebook hangi değeri alır?"
    },
    code: "# Job parameter\nrun_date = {{job.start_time.iso_date}}\n\n# Notebook\nrun_date = dbutils.widgets.get(\"run_date\")",
    options: [
      { en: "The date the current job run started, in ISO yyyy-MM-dd format", tr: "Mevcut job run'ın başladığı tarih, ISO yyyy-MM-dd formatında" },
      { en: "The literal text {{job.start_time.iso_date}}", tr: "{{job.start_time.iso_date}} metninin kendisi" },
      { en: "The date the job definition was first created", tr: "Job tanımının ilk oluşturulduğu tarih" },
      { en: "The start date of the last successful run of the job", tr: "Job'ın son başarılı run'ının başlangıç tarihi" }
    ],
    answer: 0,
    explanation: {
      en: "Dynamic value references such as {{job.start_time.iso_date}} are resolved when the run starts, and job parameters are passed to notebook tasks where they are read with dbutils.widgets.get. The reference is not passed literally, and it refers to the current run, not the job's creation date or a previous run.",
      tr: "{{job.start_time.iso_date}} gibi dynamic value reference'lar run başladığında çözümlenir; job parametreleri notebook task'lara aktarılır ve dbutils.widgets.get ile okunur. Referans olduğu gibi metin olarak geçmez ve job'ın oluşturulma tarihini ya da önceki bir run'ı değil, mevcut run'ı ifade eder."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/dynamic-value-references"
  },
  {
    id: "s4-014",
    section: 4,
    topic: "Run if dependencies",
    difficulty: "hard",
    q: {
      en: "Task publish depends on tasks load_eu and load_us. load_us sits on the false branch of an If/else condition task, so on many days it is skipped while load_eu succeeds. publish should run whenever no dependency has failed, including when load_us is skipped. Which Run if condition fits?",
      tr: "publish task'ı load_eu ve load_us task'larına bağlı. load_us bir If/else condition task'ın false dalında olduğundan birçok gün atlanırken load_eu başarılı oluyor. publish, hiçbir bağımlılık başarısız olmadığında (load_us atlandığında da) çalışmalıdır. Hangi Run if koşulu uygundur?"
    },
    options: [
      { en: "All succeeded", tr: "All succeeded" },
      { en: "None failed", tr: "None failed" },
      { en: "All done", tr: "All done" },
      { en: "At least one failed", tr: "At least one failed" }
    ],
    answer: 1,
    explanation: {
      en: "None failed runs the task when none of the dependencies failed, even if some were skipped, which matches this branching design. All succeeded would skip publish whenever load_us is skipped, All done would also run after real failures, and At least one failed is the opposite of the requirement.",
      tr: "None failed, bazı bağımlılıklar atlanmış olsa bile hiçbiri başarısız olmadığında task'ı çalıştırır ve bu dallanma tasarımına uyar. All succeeded, load_us atlandığında publish'i atlar; All done gerçek hatalardan sonra da çalışır; At least one failed ise gereksinimin tam tersidir."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  {
    id: "s4-015",
    section: 4,
    topic: "Concurrency and queueing",
    difficulty: "medium",
    q: {
      en: "An hourly job sometimes runs longer than one hour. The next run must not overlap with the running one, but it also must not be silently dropped. How should the job be configured?",
      tr: "Saatlik bir job bazen bir saatten uzun sürüyor. Bir sonraki run çalışan run ile çakışmamalı, ancak sessizce düşürülmemelidir de. Job nasıl yapılandırılmalıdır?"
    },
    options: [
      { en: "Set maximum concurrent runs to 2 so both runs can proceed", tr: "İki run'ın da ilerleyebilmesi için maksimum eşzamanlı run sayısını 2 yapmak" },
      { en: "Switch to a continuous trigger with a one-hour pause", tr: "Bir saatlik beklemeli bir continuous trigger'a geçmek" },
      { en: "Add a 60-minute timeout so the running task is killed", tr: "Çalışan task'ın sonlandırılması için 60 dakikalık timeout eklemek" },
      { en: "Keep maximum concurrent runs at 1 and enable queueing", tr: "Maksimum eşzamanlı run sayısını 1'de tutup queueing'i etkinleştirmek" }
    ],
    answer: 3,
    explanation: {
      en: "With max concurrent runs at 1 and queueing enabled, a run triggered while another is active waits in the queue instead of being skipped. Allowing 2 concurrent runs causes overlap, a continuous trigger changes the scheduling model entirely, and a timeout kills useful work instead of preventing overlap.",
      tr: "Max concurrent runs 1 ve queueing etkin olduğunda, başka bir run aktifken tetiklenen run atlanmak yerine kuyrukta bekler. 2 eşzamanlı run'a izin vermek çakışmaya yol açar, continuous trigger zamanlama modelini tamamen değiştirir, timeout ise çakışmayı önlemek yerine faydalı işi sonlandırır."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/configure-job"
  },
  {
    id: "s4-016",
    section: 4,
    topic: "Notifications",
    difficulty: "medium",
    q: {
      en: "A nightly job normally finishes in 40 minutes. The on-call team wants a Slack message if a run is still going after 2 hours, without stopping the run. What should the data engineer configure?",
      tr: "Gece çalışan bir job normalde 40 dakikada bitiyor. Nöbetçi ekip, bir run 2 saat sonra hâlâ devam ediyorsa run durdurulmadan bir Slack mesajı almak istiyor. Data engineer neyi yapılandırmalıdır?"
    },
    options: [
      { en: "A 2-hour task timeout with a failure notification to Slack", tr: "Slack'e failure bildirimi gönderen 2 saatlik bir task timeout" },
      { en: "A Run if condition of At least one failed on a Slack task", tr: "Bir Slack task üzerinde At least one failed Run if koşulu" },
      { en: "A 2-hour duration threshold with a Duration warning notification to a Slack destination", tr: "Bir Slack destination'a Duration warning bildirimi gönderen 2 saatlik süre eşiği (duration threshold)" },
      { en: "A retry policy with a 2-hour minimum interval", tr: "2 saatlik minimum aralıklı bir retry policy" }
    ],
    answer: 2,
    explanation: {
      en: "A duration (expected completion time) threshold combined with a Duration warning notification alerts the configured destination, such as Slack, while the run continues. A timeout would cancel the run, a Run if condition only reacts after tasks finish, and a retry interval has nothing to do with long-running alerts.",
      tr: "Bir süre eşiği (beklenen tamamlanma süresi) ile Duration warning bildirimi birlikte kullanıldığında, run devam ederken Slack gibi yapılandırılmış hedefe uyarı gönderilir. Timeout run'ı iptal eder, Run if koşulu yalnızca task'lar bittikten sonra tepki verir, retry aralığının ise uzun süren run uyarılarıyla ilgisi yoktur."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/notifications"
  },
  {
    id: "s4-017",
    section: 4,
    topic: "Continuous trigger",
    difficulty: "medium",
    q: {
      en: "A Structured Streaming notebook must run 24/7. If it crashes, a new run should start automatically, and there should always be exactly one active run. Which trigger type should the job use?",
      tr: "Bir Structured Streaming notebook'u 7/24 çalışmalıdır. Çökerse otomatik olarak yeni bir run başlamalı ve her zaman tam olarak bir aktif run bulunmalıdır. Job hangi trigger türünü kullanmalıdır?"
    },
    options: [
      { en: "Scheduled trigger every minute with unlimited retries", tr: "Sınırsız retry ile her dakika çalışan scheduled trigger" },
      { en: "File arrival trigger on the source location", tr: "Kaynak konum üzerinde file arrival trigger" },
      { en: "Table update trigger on the target table", tr: "Hedef tablo üzerinde table update trigger" },
      { en: "Continuous trigger", tr: "Continuous trigger" }
    ],
    answer: 3,
    explanation: {
      en: "A continuous trigger keeps exactly one run of the job active and starts a new run when the previous one ends or fails, with automatic backoff on repeated failures. A frequent schedule would start overlapping or skipped runs, a file arrival trigger only starts on new files, and a table update trigger on the target would react to the job's own writes.",
      tr: "Continuous trigger, job'ın her zaman tam olarak bir run'ını aktif tutar ve önceki run bittiğinde veya başarısız olduğunda (tekrarlanan hatalarda otomatik backoff ile) yeni bir run başlatır. Sık bir schedule çakışan ya da atlanan run'lar başlatır, file arrival trigger yalnızca yeni dosyalarla başlar, hedef tablo üzerindeki table update trigger ise job'ın kendi yazmalarına tepki verir."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/continuous"
  },
  {
    id: "s4-018",
    section: 4,
    topic: "Table update trigger",
    difficulty: "hard",
    q: {
      en: "A gold job joins main.silver.orders and main.silver.customers, which are refreshed by different pipelines at different times. The job should start only after both tables have been updated since its last run, not after just one of them. What should the data engineer configure?",
      tr: "Bir gold job, farklı pipeline'lar tarafından farklı zamanlarda yenilenen main.silver.orders ve main.silver.customers tablolarını join ediyor. Job, yalnızca biri değil, son run'ından bu yana her iki tablo da güncellendikten sonra başlamalıdır. Data engineer neyi yapılandırmalıdır?"
    },
    options: [
      { en: "A table update trigger on both tables with the condition set to all tables updated", tr: "Koşulu tüm tablolar güncellendiğinde (all tables updated) olarak ayarlanmış, iki tablo üzerinde table update trigger" },
      { en: "A table update trigger on both tables with the condition set to any table updated", tr: "Koşulu herhangi bir tablo güncellendiğinde (any table updated) olarak ayarlanmış, iki tablo üzerinde table update trigger" },
      { en: "Two separate jobs, each with a file arrival trigger on one table's storage path", tr: "Her biri bir tablonun depolama yolunda file arrival trigger kullanan iki ayrı job" },
      { en: "A continuous trigger with an If/else task that checks both tables' row counts", tr: "Her iki tablonun satır sayısını kontrol eden If/else task içeren continuous trigger" }
    ],
    answer: 0,
    explanation: {
      en: "Table update triggers can watch multiple tables and can be configured to fire only when all of the selected tables have been updated. The any-table option would start the job after just one refresh, file arrival triggers on table storage are not the supported way to react to table changes, and a continuous job with polling wastes compute.",
      tr: "Table update trigger birden fazla tabloyu izleyebilir ve yalnızca seçilen tabloların tamamı güncellendiğinde tetiklenecek şekilde yapılandırılabilir. Any table seçeneği tek bir yenilemeden sonra job'ı başlatır, tablo depolaması üzerinde file arrival trigger tablo değişikliklerine tepki vermenin desteklenen yolu değildir, polling yapan continuous job ise compute israfıdır."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/trigger-table-update"
  },
  {
    id: "s4-019",
    section: 4,
    topic: "Task types",
    difficulty: "medium",
    q: {
      en: "The team ships its transformation logic as a versioned Python wheel with a console entry point. Which information must the data engineer provide when adding a Python wheel task to a job?",
      tr: "Ekip, dönüşüm mantığını console entry point içeren sürümlenmiş bir Python wheel olarak dağıtıyor. Data engineer bir job'a Python wheel task eklerken hangi bilgileri sağlamalıdır?"
    },
    options: [
      { en: "The notebook path and a widget name for each argument", tr: "Notebook yolu ve her argüman için bir widget adı" },
      { en: "A SQL warehouse and the wheel's file path", tr: "Bir SQL warehouse ve wheel'in dosya yolu" },
      { en: "The package name, the entry point, and the wheel as a dependent library", tr: "Paket adı, entry point ve bağımlı kütüphane olarak wheel dosyası" },
      { en: "The Git URL of the repository and a branch name only", tr: "Yalnızca deponun Git URL'si ve bir branch adı" }
    ],
    answer: 2,
    explanation: {
      en: "A Python wheel task needs the package name and entry point to call, plus the wheel file attached as a library, with optional positional or keyword parameters. Notebook paths and widgets belong to notebook tasks, SQL warehouses run SQL tasks, and a Git URL alone does not identify what to execute in a wheel.",
      tr: "Python wheel task, çağrılacak paket adı ve entry point'e, ayrıca kütüphane olarak eklenmiş wheel dosyasına ihtiyaç duyar; isteğe bağlı positional veya keyword parametreler verilebilir. Notebook yolları ve widget'lar notebook task'larına aittir, SQL warehouse SQL task'larını çalıştırır, tek başına bir Git URL'si ise wheel içinde neyin çalıştırılacağını belirtmez."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/python-wheel"
  },
  {
    id: "s4-020",
    section: 4,
    topic: "For each task",
    difficulty: "hard",
    q: {
      en: "Task list_tables publishes a JSON array of table names as a task value (shown below). A For each task must loop over that array, and its nested notebook task needs the current table name as parameter table. How should the For each task be configured?",
      tr: "list_tables task'ı, tablo adlarından oluşan bir JSON dizisini task value olarak yayınlıyor (aşağıda). Bir For each task bu dizi üzerinde dönmeli ve iç içe notebook task, o anki tablo adını table parametresi olarak almalıdır. For each task nasıl yapılandırılmalıdır?"
    },
    code: "dbutils.jobs.taskValues.set(\n    key=\"tables\",\n    value=[\"orders\", \"customers\", \"products\"])",
    options: [
      { en: "Inputs: {{job.parameters.tables}}; nested parameter table = {{tasks.list_tables.values.tables}}", tr: "Inputs: {{job.parameters.tables}}; iç parametre table = {{tasks.list_tables.values.tables}}" },
      { en: "Inputs: {{tasks.list_tables.values.tables}}; nested parameter table = {{input}}", tr: "Inputs: {{tasks.list_tables.values.tables}}; iç parametre table = {{input}}" },
      { en: "Inputs: {{tasks.list_tables.values.tables}}; nested parameter table = {{task.name}}", tr: "Inputs: {{tasks.list_tables.values.tables}}; iç parametre table = {{task.name}}" },
      { en: "Inputs: [\"tables\"]; nested parameter table = {{tasks.list_tables.values}}", tr: "Inputs: [\"tables\"]; iç parametre table = {{tasks.list_tables.values}}" }
    ],
    answer: 1,
    explanation: {
      en: "For each inputs can be a static JSON array or a reference to a task value holding an array, and each iteration's element is passed to the nested task via {{input}}. The job parameter does not contain the array, {{task.name}} returns the task's name rather than the element, and a literal [\"tables\"] would loop over the word tables instead of the published list.",
      tr: "For each inputs statik bir JSON dizisi ya da dizi içeren bir task value referansı olabilir; her iterasyonun elemanı iç task'a {{input}} ile geçirilir. Job parametresi diziyi içermez, {{task.name}} eleman yerine task'ın adını döndürür, [\"tables\"] ise yayınlanan liste yerine tables kelimesi üzerinde döner."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/for-each"
  },
  {
    id: "s4-021",
    section: 4,
    topic: "Task dependencies (DAG)",
    difficulty: "easy",
    q: {
      en: "In a job, tasks clean_a and clean_b should run in parallel after ingest finishes, and report should run only after both cleaning tasks finish. Which dependency configuration produces this DAG?",
      tr: "Bir job'da clean_a ve clean_b task'ları ingest bittikten sonra paralel çalışmalı, report ise yalnızca her iki temizleme task'ı bittikten sonra çalışmalıdır. Hangi bağımlılık yapılandırması bu DAG'i oluşturur?"
    },
    code: "tasks: ingest, clean_a, clean_b, report",
    options: [
      { en: "clean_a depends on ingest; clean_b depends on clean_a; report depends on clean_b", tr: "clean_a ingest'e; clean_b clean_a'ya; report clean_b'ye bağlı" },
      { en: "clean_a, clean_b and report all depend only on ingest", tr: "clean_a, clean_b ve report yalnızca ingest'e bağlı" },
      { en: "report depends on ingest; clean_a and clean_b depend on report", tr: "report ingest'e; clean_a ve clean_b report'a bağlı" },
      { en: "clean_a and clean_b depend on ingest; report depends on clean_a and clean_b", tr: "clean_a ve clean_b ingest'e; report clean_a ve clean_b'ye bağlı" }
    ],
    answer: 3,
    explanation: {
      en: "Giving both cleaning tasks a dependency on ingest lets them run in parallel, and making report depend on both waits for them to finish. Chaining clean_b after clean_a makes them sequential, making report depend only on ingest lets it run too early, and the third option reverses the order.",
      tr: "Her iki temizleme task'ını ingest'e bağlamak paralel çalışmalarını sağlar, report'u ikisine birden bağlamak ise bitmelerini bekler. clean_b'yi clean_a'nın arkasına zincirlemek onları sıralı yapar, report'u yalnızca ingest'e bağlamak erken çalışmasına neden olur, üçüncü seçenek ise sırayı tersine çevirir."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/configure-task"
  },
  {
    id: "s4-022",
    section: 4,
    topic: "Task types",
    difficulty: "easy",
    q: {
      en: "After the gold tables are loaded, an executive AI/BI dashboard must be refreshed and a snapshot sent to subscribers as the final step of the same job. Which task type should be used?",
      tr: "Gold tablolar yüklendikten sonra, aynı job'ın son adımı olarak yönetici AI/BI dashboard'u yenilenmeli ve abonelere bir anlık görüntü gönderilmelidir. Hangi task türü kullanılmalıdır?"
    },
    options: [
      { en: "Dashboard task", tr: "Dashboard task" },
      { en: "Pipeline task", tr: "Pipeline task" },
      { en: "Run Job task", tr: "Run Job task" },
      { en: "Python script task", tr: "Python script task" }
    ],
    answer: 0,
    explanation: {
      en: "The Dashboard task refreshes an AI/BI dashboard as part of a job and can send updates to its subscribers. A Pipeline task updates declarative pipelines, a Run Job task starts another job, and a Python script would require custom API code to do the same thing.",
      tr: "Dashboard task, bir job'ın parçası olarak AI/BI dashboard'u yeniler ve abonelerine güncelleme gönderebilir. Pipeline task declarative pipeline'ları günceller, Run Job task başka bir job başlatır, Python script ise aynı işi yapmak için özel API kodu gerektirir."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/dashboard"
  },
  {
    id: "s4-023",
    section: 4,
    topic: "Timeouts and retries",
    difficulty: "hard",
    q: {
      en: "A notebook task occasionally hangs indefinitely while waiting on a lock in an external database. When this happens, the task should be stopped after 30 minutes and then retried automatically. Which configuration achieves this?",
      tr: "Bir notebook task, harici bir veritabanındaki bir kilidi beklerken zaman zaman süresiz olarak takılıyor. Bu durumda task 30 dakika sonra durdurulmalı ve ardından otomatik olarak yeniden denenmelidir. Hangi yapılandırma bunu sağlar?"
    },
    options: [
      { en: "A 30-minute duration warning threshold with retries enabled", tr: "Retry etkin, 30 dakikalık duration warning eşiği" },
      { en: "A 30-minute task timeout with a retry policy that also retries on timeout", tr: "Timeout durumunda da yeniden deneyen bir retry policy ile 30 dakikalık task timeout" },
      { en: "A 30-minute minimum interval between retries", tr: "Yeniden denemeler arasında 30 dakikalık minimum aralık" },
      { en: "A scheduled trigger every 30 minutes with max concurrent runs of 1", tr: "Max concurrent runs 1 olan, 30 dakikada bir çalışan scheduled trigger" }
    ],
    answer: 1,
    explanation: {
      en: "A task timeout cancels the task once the limit is reached, and enabling retry on timeout in the retry policy makes the timed-out task retry. A duration warning only sends a notification, a retry interval only spaces out retries after a failure, and a new schedule would be skipped while the hung run is still active.",
      tr: "Task timeout, süre dolduğunda task'ı iptal eder; retry policy'de timeout durumunda yeniden denemeyi (retry on timeout) etkinleştirmek, zaman aşımına uğrayan task'ın yeniden denenmesini sağlar. Duration warning yalnızca bildirim gönderir, retry aralığı yalnızca hatadan sonraki denemeleri aralıklandırır, yeni bir schedule ise takılı run aktifken atlanır."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/configure-task"
  },
  {
    id: "s4-024",
    section: 4,
    topic: "If/else condition task",
    difficulty: "hard",
    q: {
      en: "A job is defined in a Declarative Automation Bundle as shown. The validate task set the task value bad_rows to 0 in the current run. What happens to the quarantine task?",
      tr: "Bir job, gösterildiği gibi bir Declarative Automation Bundle içinde tanımlanmış. validate task'ı mevcut run'da bad_rows task value'sunu 0 olarak ayarladı. quarantine task'ına ne olur?"
    },
    code: "- task_key: check\n  depends_on: [{task_key: validate}]\n  condition_task:\n    op: GREATER_THAN\n    left: \"{{tasks.validate.values.bad_rows}}\"\n    right: \"0\"\n- task_key: quarantine\n  depends_on:\n    - task_key: check\n      outcome: \"true\"\n  notebook_task: {notebook_path: ../src/quarantine.py}",
    options: [
      { en: "It runs, because the check task completed successfully", tr: "Çalışır, çünkü check task'ı başarıyla tamamlandı" },
      { en: "It fails, because the condition evaluated to false", tr: "Başarısız olur, çünkü koşul false olarak değerlendirildi" },
      { en: "It is skipped, because it only runs on the true outcome of check", tr: "Atlanır, çünkü yalnızca check'in true sonucunda çalışır" },
      { en: "It runs, but receives bad_rows as an empty parameter", tr: "Çalışır, ancak bad_rows'u boş bir parametre olarak alır" }
    ],
    answer: 2,
    explanation: {
      en: "The condition 0 > 0 evaluates to false, and quarantine depends on the true outcome of the check task, so it is skipped. A false condition is not a failure of the check task, and the downstream task does not run merely because check completed; it runs only on the matching branch.",
      tr: "0 > 0 koşulu false olarak değerlendirilir ve quarantine, check task'ının true sonucuna bağlıdır; bu yüzden atlanır. False bir koşul check task'ının başarısızlığı değildir; downstream task da check tamamlandı diye çalışmaz, yalnızca eşleşen dalda çalışır."
    },
    ref: "https://docs.databricks.com/aws/en/jobs/if-else"
  }
);
