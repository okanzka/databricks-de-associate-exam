window.QB = window.QB || [];
window.QB.push(
  {
    id: "s5-001",
    section: 5,
    topic: "Git folders: clone",
    difficulty: "easy",
    q: {
      en: "A team keeps its ETL notebooks in a GitHub repository. A new data engineer wants to edit them in the Databricks workspace with full version control. What should the engineer do first?",
      tr: "Bir ekip ETL notebook'larını bir GitHub deposunda tutuyor. Yeni bir data engineer, bunları Databricks workspace'inde tam sürüm kontrolüyle düzenlemek istiyor. Mühendis ilk olarak ne yapmalıdır?"
    },
    options: [
      { en: "Create a Git folder in the workspace that clones the repository URL", tr: "Workspace'te depo URL'sini klonlayan bir Git folder oluşturmak" },
      { en: "Download the notebooks as a ZIP file and import them into a workspace folder", tr: "Notebook'ları ZIP olarak indirip bir workspace klasörüne import etmek" },
      { en: "Upload the notebooks to a Unity Catalog volume and open them from there", tr: "Notebook'ları bir Unity Catalog volume'üne yükleyip oradan açmak" },
      { en: "Create a Lakeflow Job with a Git source and edit the notebooks inside the job", tr: "Git kaynaklı bir Lakeflow Job oluşturup notebook'ları job içinde düzenlemek" }
    ],
    answer: 0,
    explanation: {
      en: "Git folders (formerly Repos) clone a remote repository into the workspace and support branch, commit, push and pull from the UI. Importing a ZIP or uploading to a volume copies the files but loses the link to Git. A job's Git source runs code from a branch or tag, but it is not a place to edit notebooks.",
      tr: "Git folder'lar (eski adıyla Repos), uzak bir depoyu workspace'e klonlar ve UI üzerinden branch, commit, push ve pull işlemlerini destekler. ZIP import etmek veya volume'e yüklemek dosyaları kopyalar ama Git bağlantısını kaybeder. Bir job'ın Git kaynağı kodu bir branch veya tag'den çalıştırır, ancak notebook düzenleme yeri değildir."
    },
    ref: "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    id: "s5-002",
    section: 5,
    topic: "Git folders: branches",
    difficulty: "easy",
    q: {
      en: "A data engineer works in a Git folder that is on the main branch. They need to build a new feature without changing main until it is reviewed. What should they do in the Git folder?",
      tr: "Bir data engineer, main branch üzerindeki bir Git folder'da çalışıyor. Yeni bir özelliği, incelenene kadar main'i değiştirmeden geliştirmesi gerekiyor. Git folder'da ne yapmalıdır?"
    },
    options: [
      { en: "Duplicate the Git folder in the workspace and edit the copy instead of the original", tr: "Git folder'ı workspace'te çoğaltıp orijinal yerine kopyayı düzenlemek" },
      { en: "Open the Git dialog, create a new branch from main, and switch to it before editing", tr: "Git dialog'unu açıp main'den yeni bir branch oluşturmak ve düzenlemeden önce ona geçmek" },
      { en: "Edit on main but skip the push step until the feature is finished", tr: "main üzerinde düzenleyip özellik bitene kadar push adımını atlamak" },
      { en: "Turn on notebook revision history and roll back main after testing", tr: "Notebook revision history'yi açıp test sonrası main'i geri almak" }
    ],
    answer: 1,
    explanation: {
      en: "The Git dialog in a Git folder lets you create a branch from the current one and switch to it, so work is isolated from main until it is merged through a pull request. Copying the folder breaks normal Git tracking. Editing main locally without pushing still risks committing to main and blocks normal review. Revision history is not a branching or review workflow.",
      tr: "Git folder'daki Git dialog'u, mevcut branch'ten yeni bir branch oluşturup ona geçmenizi sağlar; böylece iş, pull request ile merge edilene kadar main'den izole kalır. Klasörü kopyalamak normal Git takibini bozar. Push etmeden main'de düzenlemek yine de main'e commit etme riski taşır ve normal incelemeyi engeller. Revision history bir branch veya inceleme akışı değildir."
    },
    ref: "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    id: "s5-003",
    section: 5,
    topic: "Git folders: pull requests",
    difficulty: "medium",
    q: {
      en: "A data engineer has committed and pushed changes to the feature/orders-cleanup branch from a Git folder. The team requires a code review before changes reach main. What is the next step?",
      tr: "Bir data engineer, bir Git folder'dan feature/orders-cleanup branch'ine değişiklikleri commit ve push etti. Ekip, değişikliklerin main'e ulaşmasından önce kod incelemesi istiyor. Sonraki adım nedir?"
    },
    options: [
      { en: "Run databricks bundle deploy -t prod, which merges the branch into main after deploying", tr: "Deploy sonrası branch'i main'e merge eden databricks bundle deploy -t prod komutunu çalıştırmak" },
      { en: "Export the changed notebooks and import them into the main branch's Git folder", tr: "Değişen notebook'ları export edip main branch'inin Git folder'ına import etmek" },
      { en: "Open a pull request from feature/orders-cleanup to main in the Git provider", tr: "Git sağlayıcısında feature/orders-cleanup'tan main'e bir pull request açmak" },
      { en: "Schedule a Lakeflow Job that reviews and merges branches every night", tr: "Her gece branch'leri inceleyip merge eden bir Lakeflow Job zamanlamak" }
    ],
    answer: 2,
    explanation: {
      en: "Code review and merging happen in the Git provider (for example GitHub, GitLab or Azure DevOps) through a pull request from the feature branch to main. Bundle deploy pushes resources to a workspace and does not merge Git branches. Copying notebooks by export and import skips review and Git history. Lakeflow Jobs do not review or merge branches.",
      tr: "Kod incelemesi ve merge, Git sağlayıcısında (örneğin GitHub, GitLab veya Azure DevOps) feature branch'ten main'e açılan bir pull request ile yapılır. Bundle deploy kaynakları bir workspace'e gönderir, Git branch'lerini merge etmez. Notebook'ları export ve import ile kopyalamak incelemeyi ve Git geçmişini atlar. Lakeflow Job'lar branch incelemez veya merge etmez."
    },
    ref: "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    id: "s5-004",
    section: 5,
    topic: "Git folders: pull",
    difficulty: "medium",
    q: {
      en: "A teammate's pull request was merged into main in GitHub. A data engineer's Git folder is on main but still shows the old notebook code. How should the engineer get the latest changes?",
      tr: "Bir ekip arkadaşının pull request'i GitHub'da main'e merge edildi. Bir data engineer'ın Git folder'ı main üzerinde ama hâlâ eski notebook kodunu gösteriyor. Mühendis en son değişiklikleri nasıl almalıdır?"
    },
    options: [
      { en: "Wait, because Git folders sync with the remote automatically every few minutes", tr: "Beklemek; çünkü Git folder'lar birkaç dakikada bir uzak depoyla otomatik senkronize olur" },
      { en: "Commit and push the local main so the remote changes are overwritten", tr: "Uzak değişikliklerin üzerine yazılması için yerel main'i commit ve push etmek" },
      { en: "Run databricks bundle validate, which refreshes the Git folder from the remote", tr: "Git folder'ı uzak depodan yenileyen databricks bundle validate komutunu çalıştırmak" },
      { en: "Open the Git dialog and click Pull to bring the remote main changes into the folder", tr: "Git dialog'unu açıp uzak main değişikliklerini klasöre almak için Pull'a tıklamak" }
    ],
    answer: 3,
    explanation: {
      en: "Git folders do not sync on their own; you use Pull in the Git dialog to fetch and merge the latest remote commits for the current branch. Pushing local main would not bring in remote changes and could cause conflicts. bundle validate only checks bundle configuration and does not touch the Git folder.",
      tr: "Git folder'lar kendiliğinden senkronize olmaz; mevcut branch'in en son uzak commit'lerini almak ve merge etmek için Git dialog'undaki Pull kullanılır. Yerel main'i push etmek uzak değişiklikleri getirmez ve çakışmaya yol açabilir. bundle validate yalnızca bundle yapılandırmasını kontrol eder ve Git folder'a dokunmaz."
    },
    ref: "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    id: "s5-005",
    section: 5,
    topic: "Git folders: merge conflicts",
    difficulty: "hard",
    q: {
      en: "A data engineer pulls main into a feature branch in a Git folder. Both branches changed the same lines of transform.py, and the pull stops with a merge conflict. The engineer wants to keep the right parts of both changes. What should they do?",
      tr: "Bir data engineer, bir Git folder'da main'i feature branch'ine pull ediyor. İki branch de transform.py'nin aynı satırlarını değiştirmiş ve pull işlemi merge conflict ile duruyor. Mühendis iki değişikliğin de doğru kısımlarını korumak istiyor. Ne yapmalıdır?"
    },
    options: [
      { en: "Resolve the conflicting sections in the conflict view, then commit and push the merged result", tr: "Çakışan bölümleri conflict görünümünde çözüp birleştirilmiş sonucu commit ve push etmek" },
      { en: "Force push the feature branch so that its version replaces main on the remote", tr: "Feature branch'inin sürümünün uzak depodaki main'in yerini alması için force push yapmak" },
      { en: "Delete the Git folder and clone it again, which merges both versions automatically", tr: "Git folder'ı silip yeniden klonlamak; bu işlem iki sürümü otomatik olarak birleştirir" },
      { en: "Do nothing, because Databricks keeps the workspace version and drops the remote one", tr: "Hiçbir şey yapmamak; çünkü Databricks workspace sürümünü korur ve uzak sürümü atar" }
    ],
    answer: 0,
    explanation: {
      en: "When a pull or merge hits a conflict, Git folders show the conflicting files so you can edit the conflicting sections (or resolve them in an IDE or the Git provider), then commit and push the resolved result. Force pushing overwrites others' work and is destructive. Re-cloning does not merge anything and would discard uncommitted local work. Databricks does not silently choose one side.",
      tr: "Bir pull veya merge çakışmaya takıldığında Git folder'lar çakışan dosyaları gösterir; çakışan bölümleri düzenleyip (veya bir IDE ya da Git sağlayıcısında çözüp) çözülmüş sonucu commit ve push edersiniz. Force push başkalarının işinin üzerine yazar ve yıkıcıdır. Yeniden klonlamak hiçbir şeyi birleştirmez ve commit edilmemiş yerel işi kaybettirir. Databricks bir tarafı sessizce seçmez."
    },
    ref: "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    id: "s5-006",
    section: 5,
    topic: "Bundle validate",
    difficulty: "easy",
    q: {
      en: "Before deploying a Declarative Automation Bundle (formerly Databricks Asset Bundle), a data engineer wants to check that databricks.yml has valid syntax and settings without changing anything in the workspace. Which command should they run?",
      tr: "Bir data engineer, bir Declarative Automation Bundle'ı (eski adıyla Databricks Asset Bundle) deploy etmeden önce, workspace'te hiçbir şeyi değiştirmeden databricks.yml'in sözdizimi ve ayarlarının geçerli olduğunu kontrol etmek istiyor. Hangi komutu çalıştırmalıdır?"
    },
    options: [
      { en: "databricks bundle deploy --dry-run", tr: "databricks bundle deploy --dry-run" },
      { en: "databricks bundle validate", tr: "databricks bundle validate" },
      { en: "databricks bundle run --check", tr: "databricks bundle run --check" },
      { en: "databricks workspace verify databricks.yml", tr: "databricks workspace verify databricks.yml" }
    ],
    answer: 1,
    explanation: {
      en: "databricks bundle validate checks the bundle configuration and reports errors and warnings without deploying anything. bundle deploy and bundle run change the workspace and have no such check flags, and there is no databricks workspace verify command for bundle files.",
      tr: "databricks bundle validate, hiçbir şey deploy etmeden bundle yapılandırmasını kontrol eder ve hata ile uyarıları raporlar. bundle deploy ve bundle run workspace'i değiştirir ve bu tür kontrol bayraklarına sahip değildir; bundle dosyaları için databricks workspace verify diye bir komut da yoktur."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    id: "s5-007",
    section: 5,
    topic: "Bundle deploy to target",
    difficulty: "medium",
    q: {
      en: "A bundle's databricks.yml defines dev, test and prod targets, with dev as the default. A release manager needs to deploy the bundle's jobs and pipelines to the prod workspace. Which command should they run?",
      tr: "Bir bundle'ın databricks.yml dosyası dev, test ve prod target'larını tanımlıyor; varsayılan target dev. Bir release yöneticisinin bundle'daki job ve pipeline'ları prod workspace'ine deploy etmesi gerekiyor. Hangi komutu çalıştırmalıdır?"
    },
    options: [
      { en: "databricks bundle deploy", tr: "databricks bundle deploy" },
      { en: "databricks bundle run --deploy prod", tr: "databricks bundle run --deploy prod" },
      { en: "databricks bundle deploy -t prod", tr: "databricks bundle deploy -t prod" },
      { en: "databricks workspace import -t prod", tr: "databricks workspace import -t prod" }
    ],
    answer: 2,
    explanation: {
      en: "databricks bundle deploy with -t (or --target) prod deploys the bundle's files and resources using the prod target settings. Without -t, the default target (dev here) is used. bundle run starts a resource that is already deployed. workspace import uploads single files and does not understand bundle targets.",
      tr: "-t (veya --target) prod ile databricks bundle deploy, bundle'ın dosya ve kaynaklarını prod target ayarlarıyla deploy eder. -t olmadan varsayılan target (burada dev) kullanılır. bundle run, zaten deploy edilmiş bir kaynağı başlatır. workspace import tek tek dosya yükler ve bundle target'larını tanımaz."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    id: "s5-008",
    section: 5,
    topic: "Development mode",
    difficulty: "medium",
    q: {
      en: "A bundle has the dev target shown below. A data engineer deploys it and opens the jobs page. What will they see for a job that has a daily schedule in its definition?",
      tr: "Bir bundle aşağıdaki dev target'ına sahip. Bir data engineer onu deploy edip jobs sayfasını açıyor. Tanımında günlük bir zamanlama bulunan bir job için ne görecektir?"
    },
    code: "targets:\n  dev:\n    mode: development\n    default: true\n    workspace:\n      host: https://my-workspace.cloud.databricks.com",
    options: [
      { en: "The job keeps its original name and its schedule is active, just like in production", tr: "Job orijinal adını korur ve zamanlaması production'daki gibi aktiftir" },
      { en: "The job is not created at all, because development mode only uploads files", tr: "Job hiç oluşturulmaz; çünkü development mode yalnızca dosyaları yükler" },
      { en: "The job is created under a service principal and runs once right after deploy", tr: "Job bir service principal altında oluşturulur ve deploy'dan hemen sonra bir kez çalışır" },
      { en: "The job name has a [dev username] prefix and its schedule is paused", tr: "Job adında [dev username] öneki vardır ve zamanlaması duraklatılmıştır" }
    ],
    answer: 3,
    explanation: {
      en: "In development mode, deployed resources get a [dev <user>] name prefix, and schedules and triggers are paused so that dev copies do not run by themselves. Resources are still created, not just files. Development mode does not switch to a service principal or start runs automatically.",
      tr: "Development mode'da deploy edilen kaynakların adına [dev <user>] öneki eklenir ve dev kopyalarının kendiliğinden çalışmaması için zamanlamalar ve trigger'lar duraklatılır. Yalnızca dosyalar değil kaynaklar da oluşturulur. Development mode bir service principal'a geçmez ve çalıştırmaları otomatik başlatmaz."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/bundles/deployment-modes"
  },
  {
    id: "s5-009",
    section: 5,
    topic: "Bundle variables per target",
    difficulty: "medium",
    q: {
      en: "A bundle defines a catalog variable with the default dev_catalog. The prod deployment must use prod_catalog, but dev and test should keep the default. Where should the data engineer set the prod value in databricks.yml?",
      tr: "Bir bundle, varsayılan değeri dev_catalog olan bir catalog değişkeni tanımlıyor. Prod deploy'u prod_catalog kullanmalı, dev ve test ise varsayılanı korumalı. Data engineer prod değerini databricks.yml'de nereye yazmalıdır?"
    },
    code: "variables:\n  catalog:\n    description: Target catalog\n    default: dev_catalog\n\ntargets:\n  dev:\n    default: true\n  test: {}\n  prod: {}",
    options: [
      { en: "Under targets.prod.variables, set catalog: prod_catalog", tr: "targets.prod.variables altına catalog: prod_catalog yazmak" },
      { en: "Under targets.prod.workspace, set catalog: prod_catalog", tr: "targets.prod.workspace altına catalog: prod_catalog yazmak" },
      { en: "Change the top-level default to prod_catalog for all targets", tr: "Tüm target'lar için üst seviyedeki default değerini prod_catalog yapmak" },
      { en: "Under bundle, add catalog_prod: prod_catalog", tr: "bundle altına catalog_prod: prod_catalog eklemek" }
    ],
    answer: 0,
    explanation: {
      en: "A target can override a variable's value in its own variables mapping, so targets.prod.variables.catalog: prod_catalog applies only to prod while dev and test keep the default. The workspace mapping holds settings like host and root_path, not custom variables. Changing the top-level default would affect every target. The bundle mapping does not define custom variables.",
      tr: "Bir target, kendi variables eşlemesinde bir değişkenin değerini override edebilir; bu yüzden targets.prod.variables.catalog: prod_catalog yalnızca prod için geçerli olur, dev ve test varsayılanı korur. workspace eşlemesi özel değişkenleri değil host ve root_path gibi ayarları tutar. Üst seviyedeki default'u değiştirmek tüm target'ları etkiler. bundle eşlemesi özel değişken tanımlamaz."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/bundles/variables"
  },
  {
    id: "s5-010",
    section: 5,
    topic: "Bundle variable syntax",
    difficulty: "easy",
    q: {
      en: "A job task in a bundle must receive the value of the catalog variable as a parameter. Which expression should replace the placeholder?",
      tr: "Bir bundle'daki job görevi, catalog değişkeninin değerini parametre olarak almalıdır. Yer tutucunun yerine hangi ifade yazılmalıdır?"
    },
    code: "variables:\n  catalog:\n    default: dev_catalog\n\nresources:\n  jobs:\n    load_orders:\n      name: load_orders\n      tasks:\n        - task_key: load\n          notebook_task:\n            notebook_path: ./load.py\n            base_parameters:\n              catalog: <placeholder>",
    options: [
      { en: "${catalog}", tr: "${catalog}" },
      { en: "${var.catalog}", tr: "${var.catalog}" },
      { en: "{{catalog}}", tr: "{{catalog}}" },
      { en: "$VAR_catalog", tr: "$VAR_catalog" }
    ],
    answer: 1,
    explanation: {
      en: "Custom bundle variables are referenced with ${var.<name>}, so the value is ${var.catalog}. ${catalog} without the var prefix is not a valid bundle reference. Double curly braces are used for dynamic value references in jobs, not bundle variables. $VAR_catalog is shell syntax and is not substituted in databricks.yml.",
      tr: "Özel bundle değişkenlerine ${var.<name>} ile referans verilir; bu yüzden değer ${var.catalog}'dur. var öneki olmayan ${catalog} geçerli bir bundle referansı değildir. Çift süslü parantez, bundle değişkenleri için değil job'lardaki dynamic value reference'lar için kullanılır. $VAR_catalog shell sözdizimidir ve databricks.yml'de yerine konmaz."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/bundles/variables"
  },
  {
    id: "s5-011",
    section: 5,
    topic: "Bundle run",
    difficulty: "medium",
    q: {
      en: "After deploying to the dev target, a data engineer wants to start the job defined under resources.jobs.nightly_etl in the bundle and follow its progress from the terminal. Which command should they use?",
      tr: "dev target'ına deploy ettikten sonra bir data engineer, bundle'da resources.jobs.nightly_etl altında tanımlı job'ı başlatmak ve ilerlemesini terminalden izlemek istiyor. Hangi komutu kullanmalıdır?"
    },
    options: [
      { en: "databricks jobs run-now nightly_etl", tr: "databricks jobs run-now nightly_etl" },
      { en: "databricks bundle deploy -t dev --run nightly_etl", tr: "databricks bundle deploy -t dev --run nightly_etl" },
      { en: "databricks bundle run -t dev nightly_etl", tr: "databricks bundle run -t dev nightly_etl" },
      { en: "databricks bundle start nightly_etl --target dev", tr: "databricks bundle start nightly_etl --target dev" }
    ],
    answer: 2,
    explanation: {
      en: "databricks bundle run takes the resource key from the bundle (nightly_etl) and the target, then starts the deployed job and shows its progress. databricks jobs run-now expects a numeric job ID, not a bundle resource key. bundle deploy has no --run option, and there is no bundle start command.",
      tr: "databricks bundle run, bundle'daki kaynak anahtarını (nightly_etl) ve target'ı alır, ardından deploy edilmiş job'ı başlatıp ilerlemesini gösterir. databricks jobs run-now bundle kaynak anahtarı değil sayısal bir job ID bekler. bundle deploy'un --run seçeneği yoktur ve bundle start diye bir komut bulunmaz."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    id: "s5-012",
    section: 5,
    topic: "CI/CD authentication",
    difficulty: "hard",
    q: {
      en: "A GitHub Actions workflow must run databricks bundle deploy -t prod on every merge to main, with no human logging in. Which authentication setup follows Databricks recommendations?",
      tr: "Bir GitHub Actions workflow'u, main'e yapılan her merge'de, hiçbir kişi oturum açmadan databricks bundle deploy -t prod çalıştırmalıdır. Hangi kimlik doğrulama kurulumu Databricks önerilerine uyar?"
    },
    options: [
      { en: "Store a developer's personal access token in the repository's databricks.yml file", tr: "Bir geliştiricinin personal access token'ını deponun databricks.yml dosyasında saklamak" },
      { en: "Run databricks auth login in the workflow so a browser window completes the OAuth flow", tr: "OAuth akışını bir tarayıcı penceresinin tamamlaması için workflow'da databricks auth login çalıştırmak" },
      { en: "Commit a .databrickscfg file with an admin's credentials to the repository", tr: "Bir admin'in kimlik bilgilerini içeren bir .databrickscfg dosyasını depoya commit etmek" },
      { en: "Use a service principal with OAuth, passing its host and client credentials from GitHub secrets", tr: "OAuth'lu bir service principal kullanıp host ve client kimlik bilgilerini GitHub secrets'tan geçirmek" }
    ],
    answer: 3,
    explanation: {
      en: "For automation, Databricks recommends a service principal with OAuth machine-to-machine authentication (or workload identity federation), with values like DATABRICKS_HOST, DATABRICKS_CLIENT_ID and DATABRICKS_CLIENT_SECRET kept in CI secrets. Putting a personal token or admin credentials in files in the repo exposes secrets and ties deploys to one person. databricks auth login for users needs an interactive browser, which a CI runner does not have.",
      tr: "Otomasyon için Databricks, OAuth machine-to-machine kimlik doğrulamalı (veya workload identity federation'lı) bir service principal önerir; DATABRICKS_HOST, DATABRICKS_CLIENT_ID ve DATABRICKS_CLIENT_SECRET gibi değerler CI secret'larında tutulur. Kişisel token'ı veya admin kimlik bilgilerini depodaki dosyalara koymak secret'ları açığa çıkarır ve deploy'ları tek bir kişiye bağlar. Kullanıcılar için databricks auth login etkileşimli bir tarayıcı gerektirir; CI runner'da bu yoktur."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/ci-cd/github"
  },
  {
    id: "s5-013",
    section: 5,
    topic: "Bundle run_as",
    difficulty: "medium",
    q: {
      en: "Production jobs must run under a service principal, no matter which engineer or CI identity deploys the bundle. Which setting in the prod target does this?",
      tr: "Production job'ları, bundle'ı hangi mühendis veya CI kimliği deploy ederse etsin, bir service principal altında çalışmalıdır. prod target'ındaki hangi ayar bunu sağlar?"
    },
    code: "targets:\n  prod:\n    mode: production\n    workspace:\n      host: https://prod-workspace.cloud.databricks.com\n    <setting>",
    options: [
      { en: "run_as:\n  service_principal_name: <application-id>", tr: "run_as:\n  service_principal_name: <application-id>" },
      { en: "permissions:\n  - level: CAN_VIEW\n    service_principal_name: <application-id>", tr: "permissions:\n  - level: CAN_VIEW\n    service_principal_name: <application-id>" },
      { en: "workspace:\n  owner: <application-id>", tr: "workspace:\n  owner: <application-id>" },
      { en: "bundle:\n  identity: <application-id>", tr: "bundle:\n  identity: <application-id>" }
    ],
    answer: 0,
    explanation: {
      en: "The run_as mapping sets the identity that the bundle's jobs and pipelines run as; with service_principal_name, runs use the service principal instead of the deploying user. The permissions mapping only grants access levels such as CAN_VIEW. workspace.owner and bundle.identity are not valid bundle settings.",
      tr: "run_as eşlemesi, bundle'daki job ve pipeline'ların hangi kimlikle çalışacağını belirler; service_principal_name ile çalıştırmalar deploy eden kullanıcı yerine service principal'ı kullanır. permissions eşlemesi yalnızca CAN_VIEW gibi erişim seviyeleri verir. workspace.owner ve bundle.identity geçerli bundle ayarları değildir."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/bundles/run-as"
  },
  {
    id: "s5-014",
    section: 5,
    topic: "Bundle destroy",
    difficulty: "medium",
    q: {
      en: "A data engineer finished testing a feature and wants to remove the jobs, pipelines and files that the bundle deployed to their dev target, without touching other targets. Which command should they run?",
      tr: "Bir data engineer bir özelliği test etmeyi bitirdi ve bundle'ın dev target'ına deploy ettiği job, pipeline ve dosyaları, diğer target'lara dokunmadan kaldırmak istiyor. Hangi komutu çalıştırmalıdır?"
    },
    options: [
      { en: "databricks workspace delete --recursive /Workspace/Users", tr: "databricks workspace delete --recursive /Workspace/Users" },
      { en: "databricks bundle destroy -t dev", tr: "databricks bundle destroy -t dev" },
      { en: "databricks bundle deploy -t dev --clean", tr: "databricks bundle deploy -t dev --clean" },
      { en: "databricks bundle validate -t dev --remove", tr: "databricks bundle validate -t dev --remove" }
    ],
    answer: 1,
    explanation: {
      en: "databricks bundle destroy removes the resources and files that the bundle previously deployed to the chosen target, so -t dev leaves test and prod alone. Recursively deleting a workspace path is destructive and does not remove jobs or pipelines. bundle deploy and bundle validate have no flags that remove deployments.",
      tr: "databricks bundle destroy, bundle'ın seçilen target'a daha önce deploy ettiği kaynakları ve dosyaları kaldırır; bu yüzden -t dev, test ve prod'a dokunmaz. Bir workspace yolunu özyinelemeli silmek yıkıcıdır ve job ya da pipeline'ları kaldırmaz. bundle deploy ve bundle validate'in deploy'ları kaldıran bayrakları yoktur."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    id: "s5-015",
    section: 5,
    topic: "Bundle init",
    difficulty: "easy",
    q: {
      en: "A team wants to start a new Python project that already has a databricks.yml, sample job and pipeline definitions, and dev and prod targets, instead of writing everything by hand. Which command creates this starting structure?",
      tr: "Bir ekip, her şeyi elle yazmak yerine içinde hazır bir databricks.yml, örnek job ve pipeline tanımları ile dev ve prod target'ları bulunan yeni bir Python projesine başlamak istiyor. Bu başlangıç yapısını hangi komut oluşturur?"
    },
    options: [
      { en: "databricks bundle generate", tr: "databricks bundle generate" },
      { en: "databricks repos create", tr: "databricks repos create" },
      { en: "databricks bundle init", tr: "databricks bundle init" },
      { en: "databricks bundle deploy --new", tr: "databricks bundle deploy --new" }
    ],
    answer: 2,
    explanation: {
      en: "databricks bundle init creates a new bundle project from a template, such as the default Python template, with databricks.yml, sample resources and targets. bundle generate creates configuration for an existing job or pipeline already in the workspace, not a whole new project. repos create makes a Git folder, and bundle deploy has no --new flag.",
      tr: "databricks bundle init, varsayılan Python template'i gibi bir template'ten databricks.yml, örnek kaynaklar ve target'lar içeren yeni bir bundle projesi oluşturur. bundle generate, bütün yeni bir proje değil workspace'te zaten var olan bir job veya pipeline için yapılandırma üretir. repos create bir Git folder oluşturur ve bundle deploy'un --new bayrağı yoktur."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/bundles/templates"
  },
  {
    id: "s5-016",
    section: 5,
    topic: "Bundle workspace root_path",
    difficulty: "hard",
    q: {
      en: "By default, a bundle deploys its files to the deploying user's home folder. For prod, the team wants files under a shared path that does not depend on who deploys. Which change to the prod target does this?",
      tr: "Varsayılan olarak bir bundle dosyalarını deploy eden kullanıcının ana klasörüne deploy eder. Ekip prod için dosyaların, kimin deploy ettiğine bağlı olmayan ortak bir yolda olmasını istiyor. prod target'ında hangi değişiklik bunu sağlar?"
    },
    code: "targets:\n  prod:\n    mode: production\n    workspace:\n      host: https://prod-workspace.cloud.databricks.com\n    # files currently go to\n    # /Workspace/Users/<deployer>/.bundle/<bundle-name>/prod",
    options: [
      { en: "Add sync: include: [/Workspace/Shared] so that files are copied to the shared folder", tr: "Dosyaların ortak klasöre kopyalanması için sync: include: [/Workspace/Shared] eklemek" },
      { en: "Rely on mode: production, which moves the files to /Workspace/Shared automatically", tr: "Dosyaları otomatik olarak /Workspace/Shared'a taşıyan mode: production'a güvenmek" },
      { en: "Rename the bundle to /Workspace/Shared/my_bundle in the bundle name setting", tr: "bundle name ayarında bundle'ın adını /Workspace/Shared/my_bundle olarak değiştirmek" },
      { en: "Set workspace.root_path to /Workspace/Shared/.bundle/${bundle.name}/${bundle.target} in prod", tr: "prod'da workspace.root_path değerini /Workspace/Shared/.bundle/${bundle.name}/${bundle.target} yapmak" }
    ],
    answer: 3,
    explanation: {
      en: "workspace.root_path controls where a target's bundle files and state are deployed, so setting it in the prod target to a shared path makes deployments independent of the deploying user. mode: production does not change the root path for you. sync include and exclude choose which local files are synced, not where they go, and the bundle name is a label, not a workspace path.",
      tr: "workspace.root_path, bir target'ın bundle dosyalarının ve state'inin nereye deploy edileceğini belirler; bu yüzden prod target'ında ortak bir yola ayarlamak deploy'ları deploy eden kullanıcıdan bağımsız hale getirir. mode: production root path'i sizin yerinize değiştirmez. sync include ve exclude hangi yerel dosyaların senkronize edileceğini seçer, nereye gideceklerini değil; bundle name de bir workspace yolu değil bir etikettir."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/bundles/settings"
  },
  {
    id: "s5-017",
    section: 5,
    topic: "Target overrides",
    difficulty: "hard",
    q: {
      en: "A bundle defines a job at the top level and overrides part of it in the prod target, as shown. What job cluster configuration is deployed to prod?",
      tr: "Bir bundle, aşağıdaki gibi bir job'ı üst seviyede tanımlıyor ve prod target'ında bir kısmını override ediyor. prod'a hangi job cluster yapılandırması deploy edilir?"
    },
    code: "resources:\n  jobs:\n    sales_job:\n      name: sales_job\n      job_clusters:\n        - job_cluster_key: main\n          new_cluster:\n            spark_version: 15.4.x-scala2.12\n            node_type_id: i3.xlarge\n            num_workers: 2\n\ntargets:\n  prod:\n    resources:\n      jobs:\n        sales_job:\n          job_clusters:\n            - job_cluster_key: main\n              new_cluster:\n                num_workers: 8",
    options: [
      { en: "The main cluster keeps spark_version and node_type_id from the top level and uses 8 workers.", tr: "main cluster, spark_version ve node_type_id'yi üst seviyeden korur ve 8 worker kullanır." },
      { en: "The main cluster has only num_workers: 8, because the target replaces the whole new_cluster block.", tr: "Target tüm new_cluster bloğunu değiştirdiği için main cluster yalnızca num_workers: 8 içerir." },
      { en: "Two job clusters named main are created, one with 2 workers and one with 8 workers.", tr: "Biri 2, diğeri 8 worker'lı olmak üzere main adında iki job cluster oluşturulur." },
      { en: "The top-level value of 2 workers wins, because top-level resources take precedence over targets.", tr: "Üst seviyedeki kaynaklar target'lara göre öncelikli olduğu için 2 worker değeri geçerli olur." }
    ],
    answer: 0,
    explanation: {
      en: "Target settings are merged with the top-level resource definition, and job clusters with the same job_cluster_key are merged, with target values winning where both are set. So prod keeps spark_version and node_type_id and uses num_workers: 8. The target does not replace the whole block, does not create a second cluster with the same key, and does not lose to the top-level value.",
      tr: "Target ayarları üst seviyedeki kaynak tanımıyla birleştirilir; aynı job_cluster_key'e sahip job cluster'lar da birleştirilir ve ikisinde de ayarlanmış değerlerde target değeri kazanır. Bu yüzden prod, spark_version ve node_type_id'yi korur ve num_workers: 8 kullanır. Target tüm bloğu değiştirmez, aynı anahtarla ikinci bir cluster oluşturmaz ve üst seviyedeki değere yenilmez."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/bundles/settings"
  },
  {
    id: "s5-018",
    section: 5,
    topic: "Production mode",
    difficulty: "medium",
    q: {
      en: "A team sets mode: production on its prod target and mode: development on its dev target. Compared with the dev deployment, how do deployed jobs look in prod?",
      tr: "Bir ekip prod target'ında mode: production, dev target'ında ise mode: development ayarlıyor. dev deploy'una kıyasla prod'da deploy edilen job'lar nasıl görünür?"
    },
    options: [
      { en: "Every job's schedule is paused until an admin approves the deployment in the UI", tr: "Bir admin UI'da deploy'u onaylayana kadar her job'ın zamanlaması duraklatılır" },
      { en: "Jobs keep their defined names without a dev prefix, and schedules keep their configured state", tr: "Job'lar dev öneki olmadan tanımlı adlarını korur ve zamanlamalar yapılandırılmış durumlarını korur" },
      { en: "Jobs get a [prod username] prefix so that each deployer has a separate copy", tr: "Her deploy edenin ayrı bir kopyası olması için job'lara [prod username] öneki eklenir" },
      { en: "Databricks creates a new service principal for the bundle and assigns it as job owner", tr: "Databricks bundle için yeni bir service principal oluşturur ve onu job sahibi olarak atar" }
    ],
    answer: 1,
    explanation: {
      en: "Production mode deploys resources with their real names and leaves schedules and triggers as configured, and it adds checks such as making sure pipelines are not in development mode. The [dev <user>] prefix and paused schedules belong to development mode, and there is no prod prefix. Production mode does not create service principals; you set run_as yourself.",
      tr: "Production mode kaynakları gerçek adlarıyla deploy eder ve zamanlama ile trigger'ları yapılandırıldığı gibi bırakır; ayrıca pipeline'ların development modunda olmadığını doğrulamak gibi kontroller ekler. [dev <user>] öneki ve duraklatılmış zamanlamalar development mode'a aittir; prod öneki diye bir şey yoktur. Production mode service principal oluşturmaz; run_as'i sizin ayarlamanız gerekir."
    },
    ref: "https://docs.databricks.com/aws/en/dev-tools/bundles/deployment-modes"
  }
);
