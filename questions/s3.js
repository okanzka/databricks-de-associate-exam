window.QB = window.QB || [];
window.QB.push(
  {
    id: "s3-001",
    section: 3,
    topic: "Bronze to silver cleaning",
    difficulty: "easy",
    q: {
      en: "A bronze orders DataFrame has nulls in the numeric column quantity and the string column channel. For the silver layer, nulls in quantity must become 0 and nulls in channel must become 'unknown', while all rows are kept. Which PySpark call should the data engineer use?",
      tr: "Bronze katmandaki bir sipariş DataFrame'inde sayısal quantity ve string channel kolonlarında null değerler var. Silver katman için quantity'deki null'lar 0, channel'daki null'lar 'unknown' olmalı ve tüm satırlar korunmalı. Data engineer hangi PySpark çağrısını kullanmalıdır?"
    },
    options: [
      { en: "df.na.fill({'quantity': 0, 'channel': 'unknown'})", tr: "df.na.fill({'quantity': 0, 'channel': 'unknown'})" },
      { en: "df.na.drop(subset=['quantity', 'channel'])", tr: "df.na.drop(subset=['quantity', 'channel'])" },
      { en: "df.na.replace(None, {'quantity': 0, 'channel': 'unknown'})", tr: "df.na.replace(None, {'quantity': 0, 'channel': 'unknown'})" },
      { en: "df.dropna(how='all').fillna(0)", tr: "df.dropna(how='all').fillna(0)" }
    ],
    answer: 0,
    explanation: {
      en: "na.fill (alias fillna) accepts a dict mapping column names to replacement values, so each column gets its own default and no rows are removed. na.drop and dropna remove rows instead of filling them. na.replace is meant to swap specific non-null values and is not the idiomatic way to fill nulls per column; fillna(0) alone would only fill numeric columns.",
      tr: "na.fill (diğer adıyla fillna) kolon adlarını değerlere eşleştiren bir dict alır; böylece her kolon kendi varsayılan değeriyle doldurulur ve hiçbir satır silinmez. na.drop ve dropna satırları doldurmak yerine siler. na.replace belirli null olmayan değerleri değiştirmek içindir, kolon bazında null doldurmanın doğru yolu değildir; tek başına fillna(0) yalnızca sayısal kolonları doldurur."
    },
    ref: "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrameNaFunctions.fill.html"
  },
  {
    id: "s3-002",
    section: 3,
    topic: "Bronze to silver cleaning",
    difficulty: "medium",
    q: {
      en: "In a bronze customers DataFrame, rows without a customer_id are unusable, but rows with nulls in optional columns such as phone or email must be kept. Which statement produces the correct silver DataFrame?",
      tr: "Bronze customers DataFrame'inde customer_id'si olmayan satırlar kullanılamaz; ancak phone veya email gibi opsiyonel kolonlarında null olan satırlar korunmalıdır. Hangi ifade doğru silver DataFrame'i üretir?"
    },
    code: "from pyspark.sql import functions as F\nbronze = spark.read.table('main.bronze.customers')\nsilver = ...  # which expression?",
    options: [
      { en: "bronze.dropna(how='any')", tr: "bronze.dropna(how='any')" },
      { en: "bronze.dropna(subset=['customer_id'])", tr: "bronze.dropna(subset=['customer_id'])" },
      { en: "bronze.dropna(how='all')", tr: "bronze.dropna(how='all')" },
      { en: "bronze.dropna(thresh=1)", tr: "bronze.dropna(thresh=1)" }
    ],
    answer: 1,
    explanation: {
      en: "dropna(subset=['customer_id']) only checks customer_id, so rows with nulls in other columns survive. how='any' without a subset drops a row if any column is null, which would remove valid customers missing a phone. how='all' and thresh=1 only drop rows that are entirely (or almost entirely) null, so rows missing customer_id would remain.",
      tr: "dropna(subset=['customer_id']) yalnızca customer_id kolonunu kontrol eder; diğer kolonlarda null olan satırlar korunur. subset olmadan how='any', herhangi bir kolon null ise satırı siler ve telefonu olmayan geçerli müşterileri de kaldırır. how='all' ve thresh=1 yalnızca tamamen (ya da neredeyse tamamen) null olan satırları siler; customer_id'si eksik satırlar kalır."
    },
    ref: "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.dropna.html"
  },
  {
    id: "s3-003",
    section: 3,
    topic: "Bronze to silver cleaning",
    difficulty: "medium",
    q: {
      en: "A source system sends order dates as strings like '25/03/2026' (day/month/year). The silver table needs a proper DATE column. Which expression should the data engineer use?",
      tr: "Bir kaynak sistem sipariş tarihlerini '25/03/2026' (gün/ay/yıl) gibi string olarak gönderiyor. Silver tablonun gerçek bir DATE kolonuna ihtiyacı var. Data engineer hangi ifadeyi kullanmalıdır?"
    },
    options: [
      { en: "F.col('order_dt').cast('date')", tr: "F.col('order_dt').cast('date')" },
      { en: "F.to_date(F.col('order_dt'), 'MM/dd/yyyy')", tr: "F.to_date(F.col('order_dt'), 'MM/dd/yyyy')" },
      { en: "F.to_date(F.col('order_dt'), 'dd/MM/yyyy')", tr: "F.to_date(F.col('order_dt'), 'dd/MM/yyyy')" },
      { en: "F.date_format(F.col('order_dt'), 'yyyy-MM-dd')", tr: "F.date_format(F.col('order_dt'), 'yyyy-MM-dd')" }
    ],
    answer: 2,
    explanation: {
      en: "to_date with the pattern 'dd/MM/yyyy' parses day-first strings into a DATE. A plain cast('date') expects an ISO-like format (yyyy-MM-dd) and cannot interpret this custom layout. 'MM/dd/yyyy' swaps day and month, failing for days above 12 or producing wrong dates. date_format formats an existing date/timestamp into a string; it does not parse custom strings into a DATE.",
      tr: "'dd/MM/yyyy' kalıbıyla to_date, gün-önce yazılmış string'leri DATE'e dönüştürür. Düz cast('date') ISO benzeri bir format (yyyy-MM-dd) bekler ve bu özel düzeni yorumlayamaz. 'MM/dd/yyyy' gün ile ayı yer değiştirir; 12'den büyük günlerde başarısız olur veya yanlış tarih üretir. date_format mevcut bir tarihi string'e formatlar; özel string'i DATE'e parse etmez."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/to_date"
  },
  {
    id: "s3-004",
    section: 3,
    topic: "Bronze to silver cleaning",
    difficulty: "easy",
    q: {
      en: "A bronze table stores the amount column as a string with leading and trailing spaces, e.g. '  129.90 '. The silver table must store it as a decimal with 2 fractional digits. Which SQL expression is most appropriate?",
      tr: "Bronze tablo amount kolonunu başında ve sonunda boşluklar olan bir string olarak saklıyor, örneğin '  129.90 '. Silver tabloda bu değer 2 ondalık basamaklı decimal olarak tutulmalı. En uygun SQL ifadesi hangisidir?"
    },
    options: [
      { en: "CAST(amount AS STRING)", tr: "CAST(amount AS STRING)" },
      { en: "ROUND(amount, 2)", tr: "ROUND(amount, 2)" },
      { en: "TRIM(CAST(amount AS DECIMAL(10,2)))", tr: "TRIM(CAST(amount AS DECIMAL(10,2)))" },
      { en: "CAST(TRIM(amount) AS DECIMAL(10,2))", tr: "CAST(TRIM(amount) AS DECIMAL(10,2))" }
    ],
    answer: 3,
    explanation: {
      en: "Trimming first removes the whitespace and then CAST converts the clean string into DECIMAL(10,2). Casting to STRING does not change the type. ROUND on a string relies on implicit conversion and still returns a non-decimal type. Applying TRIM after the cast turns the result back into a string, losing the decimal type.",
      tr: "Önce TRIM ile boşluklar temizlenir, ardından CAST temiz string'i DECIMAL(10,2)'ye dönüştürür. STRING'e cast tipi değiştirmez. String üzerinde ROUND örtük dönüşüme dayanır ve yine decimal tip döndürmez. TRIM'i cast'ten sonra uygulamak sonucu tekrar string'e çevirir ve decimal tip kaybolur."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/cast"
  },
  {
    id: "s3-005",
    section: 3,
    topic: "Joins",
    difficulty: "easy",
    q: {
      en: "A silver orders table must be enriched with customer attributes. Every order must remain in the result, even if its customer_id does not exist in the customers table (customer columns should then be null). Which join type should the data engineer use with orders on the left?",
      tr: "Silver orders tablosu müşteri özellikleriyle zenginleştirilmeli. customer_id'si customers tablosunda bulunmasa bile her sipariş sonuçta kalmalı (bu durumda müşteri kolonları null olmalı). orders soldayken data engineer hangi join tipini kullanmalıdır?"
    },
    options: [
      { en: "inner", tr: "inner" },
      { en: "left (left outer)", tr: "left (left outer)" },
      { en: "left_semi", tr: "left_semi" },
      { en: "right (right outer)", tr: "right (right outer)" }
    ],
    answer: 1,
    explanation: {
      en: "A left outer join keeps every row from the left table (orders) and fills customer columns with null when there is no match. An inner join drops unmatched orders. left_semi keeps only matching orders and returns no columns from the right side. A right join keeps all customers instead of all orders.",
      tr: "Left outer join sol tablodaki (orders) her satırı korur ve eşleşme yoksa müşteri kolonlarını null ile doldurur. Inner join eşleşmeyen siparişleri atar. left_semi yalnızca eşleşen siparişleri tutar ve sağ taraftan kolon döndürmez. Right join tüm siparişler yerine tüm müşterileri korur."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-join"
  },
  {
    id: "s3-006",
    section: 3,
    topic: "Joins",
    difficulty: "medium",
    q: {
      en: "A 4 TB sales fact DataFrame is joined to a 40 MB store dimension DataFrame. The Spark UI shows a large shuffle of the fact table on every run. Which change most directly avoids shuffling the fact table?",
      tr: "4 TB'lik bir satış fact DataFrame'i, 40 MB'lik bir store boyut DataFrame'i ile join ediliyor. Spark UI her çalışmada fact tablonun büyük bir shuffle'a girdiğini gösteriyor. Fact tablonun shuffle edilmesini en doğrudan hangi değişiklik önler?"
    },
    code: "from pyspark.sql import functions as F\nresult = sales.join(stores, 'store_id')",
    options: [
      { en: "sales.join(F.broadcast(stores), 'store_id')", tr: "sales.join(F.broadcast(stores), 'store_id')" },
      { en: "sales.repartition(2000).join(stores, 'store_id')", tr: "sales.repartition(2000).join(stores, 'store_id')" },
      { en: "F.broadcast(sales).join(stores, 'store_id')", tr: "F.broadcast(sales).join(stores, 'store_id')" },
      { en: "sales.crossJoin(stores).filter('store_id = store_id')", tr: "sales.crossJoin(stores).filter('store_id = store_id')" }
    ],
    answer: 0,
    explanation: {
      en: "Broadcasting the small dimension ships a copy of it to every executor, so the large fact table is joined locally without being shuffled. Repartitioning the fact table adds a shuffle rather than removing one. Broadcasting the 4 TB side is infeasible and would exhaust memory. A cross join followed by a filter creates a huge Cartesian product and the filter shown compares a column to itself.",
      tr: "Küçük boyut tablosunu broadcast etmek, onun bir kopyasını her executor'a gönderir; böylece büyük fact tablo shuffle edilmeden yerel olarak join edilir. Fact tabloyu repartition etmek shuffle'ı kaldırmaz, aksine ekler. 4 TB'lik tarafı broadcast etmek mümkün değildir ve belleği tüketir. Cross join ardından filter devasa bir Kartezyen çarpım oluşturur ve gösterilen filtre bir kolonu kendisiyle karşılaştırır."
    },
    ref: "https://docs.databricks.com/aws/en/transform/join"
  },
  {
    id: "s3-007",
    section: 3,
    topic: "Joins",
    difficulty: "medium",
    q: {
      en: "Daily store targets must be matched to daily store sales. A row matches only when both store_id and sale_date are equal, and the result should contain a single store_id and a single sale_date column. Which PySpark join satisfies this?",
      tr: "Günlük mağaza hedefleri günlük mağaza satışlarıyla eşleştirilmeli. Bir satır yalnızca hem store_id hem sale_date eşit olduğunda eşleşir ve sonuçta tek bir store_id ile tek bir sale_date kolonu olmalıdır. Hangi PySpark join bunu sağlar?"
    },
    options: [
      { en: "sales.join(targets, sales.store_id == targets.store_id, 'inner')", tr: "sales.join(targets, sales.store_id == targets.store_id, 'inner')" },
      { en: "sales.join(targets, 'store_id').join(targets, 'sale_date')", tr: "sales.join(targets, 'store_id').join(targets, 'sale_date')" },
      { en: "sales.join(targets, ['store_id' + 'sale_date'], 'inner')", tr: "sales.join(targets, ['store_id' + 'sale_date'], 'inner')" },
      { en: "sales.join(targets, on=['store_id', 'sale_date'], how='inner')", tr: "sales.join(targets, on=['store_id', 'sale_date'], how='inner')" }
    ],
    answer: 3,
    explanation: {
      en: "Passing a list of column names to on performs an equi-join on all listed keys and keeps one copy of each key column. Joining only on store_id ignores the date and multiplies rows. Chaining two separate joins against targets duplicates data and is not a composite-key match. 'store_id' + 'sale_date' concatenates the strings into one non-existent column name.",
      tr: "on parametresine kolon adlarından oluşan bir liste vermek, listedeki tüm anahtarlar üzerinde equi-join yapar ve her anahtar kolonunun tek kopyasını tutar. Yalnızca store_id üzerinden join tarihi yok sayar ve satırları çoğaltır. targets ile iki ayrı join zincirlemek veriyi çoğaltır ve bileşik anahtar eşleşmesi değildir. 'store_id' + 'sale_date' string'leri birleştirip var olmayan tek bir kolon adı üretir."
    },
    ref: "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.join.html"
  },
  {
    id: "s3-008",
    section: 3,
    topic: "Joins",
    difficulty: "easy",
    q: {
      en: "For a gold reporting scaffold, an analyst needs one row for every combination of the 120 stores and the 365 calendar days of the year, regardless of whether any sales occurred. Which operation should the data engineer use to build it?",
      tr: "Bir gold raporlama iskeleti için analist, satış olup olmadığına bakılmaksızın 120 mağaza ile yılın 365 takvim gününün her kombinasyonu için bir satıra ihtiyaç duyuyor. Data engineer bunu oluşturmak için hangi işlemi kullanmalıdır?"
    },
    options: [
      { en: "stores.union(calendar)", tr: "stores.union(calendar)" },
      { en: "stores.join(calendar, 'store_id', 'left')", tr: "stores.join(calendar, 'store_id', 'left')" },
      { en: "stores.crossJoin(calendar)", tr: "stores.crossJoin(calendar)" },
      { en: "stores.join(calendar, 'date', 'full_outer')", tr: "stores.join(calendar, 'date', 'full_outer')" }
    ],
    answer: 2,
    explanation: {
      en: "A cross join returns the Cartesian product, 120 x 365 rows, which is exactly every store/day combination. union stacks rows vertically and requires compatible schemas. The left and full outer joins need a shared key that these two tables do not have, and they would not generate all combinations.",
      tr: "Cross join Kartezyen çarpımı, yani 120 x 365 satırı döndürür; bu da tam olarak her mağaza/gün kombinasyonudur. union satırları alt alta ekler ve uyumlu şema ister. Left ve full outer join bu iki tabloda olmayan ortak bir anahtar gerektirir ve tüm kombinasyonları üretmez."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-join"
  },
  {
    id: "s3-009",
    section: 3,
    topic: "Union",
    difficulty: "hard",
    q: {
      en: "Two regional silver DataFrames must be combined. eu_df has columns (id, amount, country); us_df has columns (amount, id) and no country column. The combined result must align columns by name and leave country null for US rows. Which call should the data engineer use?",
      tr: "İki bölgesel silver DataFrame birleştirilmeli. eu_df'in kolonları (id, amount, country); us_df'in kolonları (amount, id) ve country kolonu yok. Birleşik sonuç kolonları ada göre hizalamalı ve US satırları için country'yi null bırakmalıdır. Data engineer hangi çağrıyı kullanmalıdır?"
    },
    code: "eu_df.printSchema()  # id, amount, country\nus_df.printSchema()  # amount, id",
    options: [
      { en: "eu_df.union(us_df)", tr: "eu_df.union(us_df)" },
      { en: "eu_df.unionAll(us_df)", tr: "eu_df.unionAll(us_df)" },
      { en: "eu_df.unionByName(us_df, allowMissingColumns=True)", tr: "eu_df.unionByName(us_df, allowMissingColumns=True)" },
      { en: "eu_df.unionByName(us_df)", tr: "eu_df.unionByName(us_df)" }
    ],
    answer: 2,
    explanation: {
      en: "unionByName matches columns by name instead of position, and allowMissingColumns=True adds the missing country column as null for us_df. union and its alias unionAll resolve columns by position, so they fail on the different column count (and would misalign id and amount). unionByName without allowMissingColumns raises an error because country is missing.",
      tr: "unionByName kolonları pozisyona göre değil ada göre eşleştirir ve allowMissingColumns=True, us_df için eksik country kolonunu null olarak ekler. union ve onun takma adı unionAll kolonları pozisyona göre çözer; farklı kolon sayısı nedeniyle hata verir (ve id ile amount'u yanlış hizalardı). allowMissingColumns olmadan unionByName, country eksik olduğu için hata fırlatır."
    },
    ref: "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.unionByName.html"
  },
  {
    id: "s3-010",
    section: 3,
    topic: "Union",
    difficulty: "medium",
    q: {
      en: "A data engineer migrates a SQL query that used UNION to PySpark and writes df_a.union(df_b). Both DataFrames contain some identical rows. How does the PySpark result differ from the original SQL UNION?",
      tr: "Bir data engineer UNION kullanan bir SQL sorgusunu PySpark'a taşıyor ve df_a.union(df_b) yazıyor. İki DataFrame'de de bazı aynı satırlar var. PySpark sonucu orijinal SQL UNION'dan nasıl farklıdır?"
    },
    options: [
      { en: "There is no difference; both remove duplicate rows automatically.", tr: "Fark yoktur; ikisi de tekrarlanan satırları otomatik olarak kaldırır." },
      { en: "DataFrame.union keeps duplicates like UNION ALL; add .distinct() to match SQL UNION.", tr: "DataFrame.union, UNION ALL gibi tekrarları tutar; SQL UNION'a eşitlemek için .distinct() eklenmelidir." },
      { en: "DataFrame.union matches columns by name, while SQL UNION matches them by position.", tr: "DataFrame.union kolonları ada göre, SQL UNION ise pozisyona göre eşleştirir." },
      { en: "DataFrame.union removes duplicates, while SQL UNION keeps them.", tr: "DataFrame.union tekrarları kaldırır, SQL UNION ise korur." }
    ],
    answer: 1,
    explanation: {
      en: "In PySpark, union (and its alias unionAll) behaves like SQL UNION ALL: it keeps duplicates. SQL UNION is UNION DISTINCT, so .distinct() is needed to reproduce it. Both DataFrame.union and SQL UNION resolve columns by position; name-based matching requires unionByName. The last option reverses the actual behavior.",
      tr: "PySpark'ta union (ve takma adı unionAll) SQL UNION ALL gibi davranır: tekrarları korur. SQL UNION aslında UNION DISTINCT'tir; bunu elde etmek için .distinct() gerekir. Hem DataFrame.union hem SQL UNION kolonları pozisyona göre çözer; ada göre eşleştirme unionByName gerektirir. Son seçenek gerçek davranışın tersidir."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-setops"
  },
  {
    id: "s3-011",
    section: 3,
    topic: "Column manipulation",
    difficulty: "easy",
    q: {
      en: "A silver customers DataFrame has a full_name column like 'Ada Lovelace'. A new first_name column must contain the part before the first space. Which statement does this?",
      tr: "Silver customers DataFrame'inde 'Ada Lovelace' gibi bir full_name kolonu var. Yeni bir first_name kolonu ilk boşluktan önceki kısmi içermeli. Bunu hangi ifade yapar?"
    },
    options: [
      { en: "df.withColumn('first_name', F.split(F.col('full_name'), ' ').getItem(0))", tr: "df.withColumn('first_name', F.split(F.col('full_name'), ' ').getItem(0))" },
      { en: "df.withColumnRenamed('full_name', 'first_name')", tr: "df.withColumnRenamed('full_name', 'first_name')" },
      { en: "df.withColumn('first_name', F.explode(F.split(F.col('full_name'), ' ')))", tr: "df.withColumn('first_name', F.explode(F.split(F.col('full_name'), ' ')))" },
      { en: "df.withColumn('first_name', F.split(F.col('full_name'), ' ').getItem(1))", tr: "df.withColumn('first_name', F.split(F.col('full_name'), ' ').getItem(1))" }
    ],
    answer: 0,
    explanation: {
      en: "split returns an array and getItem(0) takes its first element (arrays are 0-indexed in PySpark getItem). withColumnRenamed only renames the column without changing its value. explode would create one row per name part instead of a single column value. getItem(1) returns the second token, i.e. the last name here.",
      tr: "split bir array döndürür ve getItem(0) ilk elemanı alır (PySpark getItem'da array'ler 0 tabanlıdır). withColumnRenamed yalnızca kolonun adını değiştirir, değerini değil. explode tek bir kolon değeri yerine isim parçası başına bir satır oluşturur. getItem(1) ikinci parçayı, yani burada soyadını döndürür."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/split"
  },
  {
    id: "s3-012",
    section: 3,
    topic: "Explode",
    difficulty: "hard",
    q: {
      en: "Each order row contains an items array. The silver order_items table needs one row per item, but orders whose items array is null or empty must still appear once (with a null item) for reconciliation. Which function should replace ??? in the code?",
      tr: "Her sipariş satırında bir items array'i var. Silver order_items tablosunda item başına bir satır olmalı; ancak items array'i null veya boş olan siparişler de mutabakat için bir kez (null item ile) görünmelidir. Koddaki ??? yerine hangi fonksiyon gelmelidir?"
    },
    code: "order_items = orders.select(\n    'order_id',\n    F.???('items').alias('item')\n)",
    options: [
      { en: "explode", tr: "explode" },
      { en: "flatten", tr: "flatten" },
      { en: "posexplode", tr: "posexplode" },
      { en: "explode_outer", tr: "explode_outer" }
    ],
    answer: 3,
    explanation: {
      en: "explode_outer produces one row per element and, for a null or empty array, still emits one row with a null value. explode and posexplode silently drop orders whose array is null or empty (posexplode additionally returns the position). flatten merges nested arrays into a single array and does not create rows.",
      tr: "explode_outer her eleman için bir satır üretir; null veya boş array için de null değerli bir satır döndürür. explode ve posexplode, array'i null veya boş olan siparişleri sessizce atar (posexplode ayrıca pozisyonu da döndürür). flatten iç içe array'leri tek bir array'de birleştirir, satır oluşturmaz."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/explode_outer"
  },
  {
    id: "s3-013",
    section: 3,
    topic: "Column manipulation",
    difficulty: "easy",
    q: {
      en: "Before writing to silver, a data engineer must rename the column cust_id to customer_id and remove the column _ingest_file, which is not needed downstream. Which chain is correct?",
      tr: "Silver'a yazmadan önce data engineer cust_id kolonunun adını customer_id olarak değiştirmeli ve aşağı akışta gerekmeyen _ingest_file kolonunu kaldırmalıdır. Hangi zincir doğrudur?"
    },
    options: [
      { en: "df.withColumn('customer_id', 'cust_id').drop('_ingest_file')", tr: "df.withColumn('customer_id', 'cust_id').drop('_ingest_file')" },
      { en: "df.withColumnRenamed('cust_id', 'customer_id').drop('_ingest_file')", tr: "df.withColumnRenamed('cust_id', 'customer_id').drop('_ingest_file')" },
      { en: "df.withColumnRenamed('customer_id', 'cust_id').drop('_ingest_file')", tr: "df.withColumnRenamed('customer_id', 'cust_id').drop('_ingest_file')" },
      { en: "df.select('cust_id AS customer_id').drop('_ingest_file')", tr: "df.select('cust_id AS customer_id').drop('_ingest_file')" }
    ],
    answer: 1,
    explanation: {
      en: "withColumnRenamed(existing, new) renames cust_id to customer_id, and drop removes the unwanted column. withColumn requires a Column expression, not a plain string, and would keep cust_id. The third option has the arguments reversed, so it is a no-op because customer_id does not exist. select with a SQL alias string needs selectExpr and would also discard all other columns.",
      tr: "withColumnRenamed(mevcut, yeni) cust_id'yi customer_id olarak yeniden adlandırır ve drop istenmeyen kolonu kaldırır. withColumn düz string değil Column ifadesi ister ve cust_id'yi de bırakır. Üçüncü seçenekte argümanlar ters olduğu için customer_id bulunmadığından hiçbir şey değişmez. SQL alias string'i için selectExpr gerekir; ayrıca select diğer tüm kolonları atar."
    },
    ref: "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.withColumnRenamed.html"
  },
  {
    id: "s3-014",
    section: 3,
    topic: "Filtering",
    difficulty: "medium",
    q: {
      en: "A silver transactions DataFrame must keep only rows where amount is greater than 100 and status equals 'SETTLED'. Which PySpark filter is valid and correct?",
      tr: "Silver transactions DataFrame'inde yalnızca amount değeri 100'den büyük ve status değeri 'SETTLED' olan satırlar kalmalı. Hangi PySpark filtresi geçerli ve doğrudur?"
    },
    options: [
      { en: "df.filter(F.col('amount') > 100 and F.col('status') == 'SETTLED')", tr: "df.filter(F.col('amount') > 100 and F.col('status') == 'SETTLED')" },
      { en: "df.filter(F.col('amount') > 100 & F.col('status') == 'SETTLED')", tr: "df.filter(F.col('amount') > 100 & F.col('status') == 'SETTLED')" },
      { en: "df.where(F.col('amount') > 100 && F.col('status') == 'SETTLED')", tr: "df.where(F.col('amount') > 100 && F.col('status') == 'SETTLED')" },
      { en: "df.where((F.col('amount') > 100) & (F.col('status') == 'SETTLED'))", tr: "df.where((F.col('amount') > 100) & (F.col('status') == 'SETTLED'))" }
    ],
    answer: 3,
    explanation: {
      en: "Column conditions are combined with the bitwise & operator, and each comparison must be wrapped in parentheses because & binds more tightly than > and ==. where is an alias of filter. Python's and keyword tries to convert a Column to bool and raises an error. Without parentheses, 100 & F.col('status') is evaluated first, producing a wrong expression or an error. && is not valid Python syntax.",
      tr: "Column koşulları bitwise & operatörüyle birleştirilir ve & operatörü > ile =='den daha önce değerlendirildiği için her karşılaştırma parantez içinde olmalıdır. where, filter'ın takma adıdır. Python'un and anahtar kelimesi Column'u bool'a çevirmeye çalışır ve hata verir. Parantez olmadan önce 100 & F.col('status') değerlendirilir ve yanlış ifade veya hata oluşur. && geçerli bir Python sözdizimi değildir."
    },
    ref: "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.filter.html"
  },
  {
    id: "s3-015",
    section: 3,
    topic: "Deduplication",
    difficulty: "medium",
    q: {
      en: "A bronze events DataFrame contains replayed records: the same event_id may appear several times with different values in the _ingest_time column. The silver table must contain exactly one row per event_id, and any of the copies is acceptable. Which call should the data engineer use?",
      tr: "Bronze events DataFrame'inde tekrar oynatılmış kayıtlar var: aynı event_id, _ingest_time kolonunda farklı değerlerle birkaç kez görünebiliyor. Silver tabloda her event_id için tam olarak bir satır olmalı ve kopyalardan herhangi biri kabul edilebilir. Data engineer hangi çağrıyı kullanmalıdır?"
    },
    options: [
      { en: "df.dropDuplicates(['event_id'])", tr: "df.dropDuplicates(['event_id'])" },
      { en: "df.distinct()", tr: "df.distinct()" },
      { en: "df.dropDuplicates()", tr: "df.dropDuplicates()" },
      { en: "df.groupBy('event_id').count()", tr: "df.groupBy('event_id').count()" }
    ],
    answer: 0,
    explanation: {
      en: "dropDuplicates with a subset considers only event_id, so copies that differ in _ingest_time are still collapsed to one row. distinct() and dropDuplicates() without arguments compare all columns, so the differing _ingest_time keeps every copy. groupBy().count() returns only event_id and a count, losing the other columns.",
      tr: "Alt küme verilen dropDuplicates yalnızca event_id'ye bakar; _ingest_time'ı farklı olan kopyalar da tek satıra indirgenir. distinct() ve argümansız dropDuplicates() tüm kolonları karşılaştırır; farklı _ingest_time nedeniyle tüm kopyalar kalır. groupBy().count() yalnızca event_id ve sayıyı döndürür, diğer kolonlar kaybolur."
    },
    ref: "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.dropDuplicates.html"
  },
  {
    id: "s3-016",
    section: 3,
    topic: "Deduplication",
    difficulty: "medium",
    q: {
      en: "A CDC feed lands multiple versions of each customer in bronze. The silver table must keep only the most recent version per customer_id based on updated_at. Which window specification should replace ??? in the query?",
      tr: "Bir CDC akışı her müşterinin birden fazla versiyonunu bronze'a yazıyor. Silver tablo, updated_at'e göre her customer_id için yalnızca en güncel versiyonu tutmalı. Sorgudaki ??? yerine hangi window tanımı gelmelidir?"
    },
    code: "SELECT *\nFROM main.bronze.customers_cdc\nQUALIFY ROW_NUMBER() OVER (???) = 1",
    options: [
      { en: "PARTITION BY updated_at ORDER BY customer_id DESC", tr: "PARTITION BY updated_at ORDER BY customer_id DESC" },
      { en: "PARTITION BY customer_id ORDER BY updated_at ASC", tr: "PARTITION BY customer_id ORDER BY updated_at ASC" },
      { en: "PARTITION BY customer_id ORDER BY updated_at DESC", tr: "PARTITION BY customer_id ORDER BY updated_at DESC" },
      { en: "ORDER BY updated_at DESC", tr: "ORDER BY updated_at DESC" }
    ],
    answer: 2,
    explanation: {
      en: "Partitioning by customer_id numbers the versions of each customer separately, and ordering by updated_at DESC gives row number 1 to the newest version, which QUALIFY keeps. Ordering ASC keeps the oldest version. Partitioning by updated_at groups unrelated customers by timestamp. Without PARTITION BY, only a single row in the entire table gets row number 1.",
      tr: "customer_id'ye göre partition, her müşterinin versiyonlarını ayrı numaralandırır; updated_at DESC sıralaması en yeni versiyona 1 numarasını verir ve QUALIFY onu tutar. ASC sıralama en eski versiyonu tutar. updated_at'e göre partition, ilgisiz müşterileri zaman damgasına göre gruplar. PARTITION BY olmadan tüm tabloda yalnızca tek bir satır 1 numarasını alır."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-qualify"
  },
  {
    id: "s3-017",
    section: 3,
    topic: "Deduplication",
    difficulty: "hard",
    q: {
      en: "A data engineer used df.dropDuplicates(['order_id']) to deduplicate order updates, but auditors notice that reruns sometimes keep an older version of an order instead of the latest one. What is the best explanation and fix?",
      tr: "Bir data engineer sipariş güncellemelerini tekilleştirmek için df.dropDuplicates(['order_id']) kullandı; ancak denetçiler yeniden çalıştırmalarda bazen en güncel versiyon yerine eski bir versiyonun tutulduğunu fark ediyor. En iyi açıklama ve çözüm nedir?"
    },
    options: [
      { en: "dropDuplicates keeps the last row written; sort the DataFrame by updated_at ascending before calling it.", tr: "dropDuplicates yazılan son satırı tutar; çağırmadan önce DataFrame'i updated_at'e göre artan sırada sıralayın." },
      { en: "dropDuplicates only works on streaming DataFrames; switch to distinct() for batch data.", tr: "dropDuplicates yalnızca streaming DataFrame'lerde çalışır; batch veri için distinct()'e geçin." },
      { en: "The subset list is ignored unless spark.sql.shuffle.partitions is set to 1.", tr: "spark.sql.shuffle.partitions 1 yapılmadıkça subset listesi yok sayılır." },
      { en: "Which duplicate is kept is not guaranteed; use row_number() over a window partitioned by order_id ordered by updated_at DESC and keep row 1.", tr: "Hangi kopyanın tutulacağı garanti değildir; order_id'ye göre partition edilip updated_at DESC sıralı bir window üzerinde row_number() kullanın ve 1. satırı tutun." }
    ],
    answer: 3,
    explanation: {
      en: "dropDuplicates keeps an arbitrary row per key in a distributed job, so the surviving version can vary between runs. A row_number window ordered by updated_at DESC deterministically selects the latest version. Sorting beforehand does not guarantee which row survives after the shuffle. dropDuplicates works for both batch and streaming, and the shuffle partition count has no effect on the subset semantics.",
      tr: "Dağıtık bir işte dropDuplicates her anahtar için rastgele bir satırı tutar; kalan versiyon çalıştırmadan çalıştırmaya değişebilir. updated_at DESC sıralı row_number window'u en güncel versiyonu deterministik olarak seçer. Önceden sıralamak, shuffle sonrası hangi satırın kalacağını garanti etmez. dropDuplicates hem batch hem streaming'de çalışır ve shuffle partition sayısının subset davranışına etkisi yoktur."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/row_number"
  },
  {
    id: "s3-018",
    section: 3,
    topic: "Aggregations",
    difficulty: "easy",
    q: {
      en: "A product dashboard shows daily unique visitors computed over billions of click events. Exact precision is not required (a few percent error is acceptable), but the query must be as fast and memory-efficient as possible. Which function should the data engineer use?",
      tr: "Bir ürün dashboard'u milyarlarca tıklama olayı üzerinden hesaplanan günlük tekil ziyaretçi sayısını gösteriyor. Tam hassasiyet gerekmiyor (yüzde birkaç hata kabul edilebilir), ancak sorgu olabildiğince hızlı ve bellek açısından verimli olmalı. Data engineer hangi fonksiyonu kullanmalıdır?"
    },
    options: [
      { en: "approx_count_distinct(visitor_id)", tr: "approx_count_distinct(visitor_id)" },
      { en: "count(DISTINCT visitor_id)", tr: "count(DISTINCT visitor_id)" },
      { en: "count(visitor_id)", tr: "count(visitor_id)" },
      { en: "collect_set(visitor_id) followed by size()", tr: "collect_set(visitor_id) ve ardından size()" }
    ],
    answer: 0,
    explanation: {
      en: "approx_count_distinct uses the HyperLogLog++ algorithm to estimate distinct counts with bounded relative error and far less memory and shuffle than an exact distinct count. count(DISTINCT) is exact but more expensive at this scale. count(visitor_id) counts all non-null events, not unique visitors. collect_set materializes every distinct value in memory, which is the most expensive option.",
      tr: "approx_count_distinct, HyperLogLog++ algoritmasıyla tekil sayıyı sınırlı göreli hatayla, tam distinct sayımdan çok daha az bellek ve shuffle kullanarak tahmin eder. count(DISTINCT) kesin sonuç verir ama bu ölçekte daha pahalıdır. count(visitor_id) tekil ziyaretçileri değil, null olmayan tüm olayları sayar. collect_set her tekil değeri bellekte toplar; en pahalı seçenektir."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/approx_count_distinct"
  },
  {
    id: "s3-019",
    section: 3,
    topic: "Aggregations",
    difficulty: "medium",
    q: {
      en: "A silver table returns has 1,000 rows. The column reason_code is null in 200 rows, and the non-null values contain 12 distinct codes. What does the query return?",
      tr: "Silver returns tablosunda 1.000 satır var. reason_code kolonu 200 satırda null ve null olmayan değerler 12 farklı kod içeriyor. Sorgu ne döndürür?"
    },
    code: "SELECT count(*)                   AS a,\n       count(reason_code)         AS b,\n       count(DISTINCT reason_code) AS c\nFROM main.silver.returns",
    options: [
      { en: "a = 1000, b = 1000, c = 13", tr: "a = 1000, b = 1000, c = 13" },
      { en: "a = 800, b = 800, c = 12", tr: "a = 800, b = 800, c = 12" },
      { en: "a = 1000, b = 800, c = 12", tr: "a = 1000, b = 800, c = 12" },
      { en: "a = 1000, b = 800, c = 13", tr: "a = 1000, b = 800, c = 13" }
    ],
    answer: 2,
    explanation: {
      en: "count(*) counts all rows (1000). count(column) skips nulls (800). count(DISTINCT column) also ignores nulls, so it returns 12, not 13. The other options either count nulls in b or treat null as an extra distinct value.",
      tr: "count(*) tüm satırları sayar (1000). count(kolon) null'ları atlar (800). count(DISTINCT kolon) da null'ları yok sayar; bu nedenle 13 değil 12 döndürür. Diğer seçenekler ya b'de null'ları sayar ya da null'u ek bir tekil değer olarak kabul eder."
    },
    ref: "https://docs.databricks.com/aws/en/sql/language-manual/functions/count"
  },
  {
    id: "s3-020",
    section: 3,
    topic: "Aggregations",
    difficulty: "medium",
    q: {
      en: "During profiling of a new silver table, a data engineer wants a quick statistical overview of numeric columns that includes count, mean, stddev, min, max AND the 25th, 50th and 75th percentiles, using a single DataFrame method with default arguments. Which method should be used?",
      tr: "Yeni bir silver tablonun profillenmesi sırasında data engineer, sayısal kolonlar için count, mean, stddev, min, max VE 25., 50. ve 75. yüzdelikleri içeren hızlı bir istatistik özetini, varsayılan argümanlarla tek bir DataFrame metoduyla almak istiyor. Hangi metot kullanılmalıdır?"
    },
    options: [
      { en: "df.describe()", tr: "df.describe()" },
      { en: "df.summary()", tr: "df.summary()" },
      { en: "df.agg(F.mean('*'))", tr: "df.agg(F.mean('*'))" },
      { en: "df.approxQuantile()", tr: "df.approxQuantile()" }
    ],
    answer: 1,
    explanation: {
      en: "summary() with no arguments returns count, mean, stddev, min, 25%, 50%, 75% and max. describe() returns only count, mean, stddev, min and max, without percentiles. agg(mean('*')) is not a valid profiling call and would give at most a mean. approxQuantile requires explicit columns and probabilities and returns only quantiles.",
      tr: "Argümansız summary() count, mean, stddev, min, %25, %50, %75 ve max döndürür. describe() yüzdelikler olmadan yalnızca count, mean, stddev, min ve max döndürür. agg(mean('*')) geçerli bir profilleme çağrısı değildir ve en fazla bir ortalama verir. approxQuantile açıkça kolon ve olasılıklar ister ve yalnızca yüzdelikleri döndürür."
    },
    ref: "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.summary.html"
  },
  {
    id: "s3-021",
    section: 3,
    topic: "Aggregations",
    difficulty: "easy",
    q: {
      en: "A gold aggregate must show, per region, the average order amount in a column named avg_amount and the number of orders in a column named order_cnt. Which PySpark statement is correct?",
      tr: "Bir gold toplam tablosu, bölge bazında avg_amount adlı kolonda ortalama sipariş tutarını ve order_cnt adlı kolonda sipariş sayısını göstermeli. Hangi PySpark ifadesi doğrudur?"
    },
    options: [
      { en: "df.groupBy('region').avg('amount', 'order_cnt')", tr: "df.groupBy('region').avg('amount', 'order_cnt')" },
      { en: "df.agg(F.avg('amount').alias('avg_amount')).groupBy('region')", tr: "df.agg(F.avg('amount').alias('avg_amount')).groupBy('region')" },
      { en: "df.groupBy('amount').agg(F.mean('region').alias('avg_amount'), F.count('*').alias('order_cnt'))", tr: "df.groupBy('amount').agg(F.mean('region').alias('avg_amount'), F.count('*').alias('order_cnt'))" },
      { en: "df.groupBy('region').agg(F.avg('amount').alias('avg_amount'), F.count('*').alias('order_cnt'))", tr: "df.groupBy('region').agg(F.avg('amount').alias('avg_amount'), F.count('*').alias('order_cnt'))" }
    ],
    answer: 3,
    explanation: {
      en: "groupBy('region').agg(...) computes several named aggregates per region; avg and mean are equivalent and alias sets the output names. avg('amount', 'order_cnt') tries to average a column that does not exist. Calling agg before groupBy aggregates the whole DataFrame and leaves a GroupedData object. The third option groups by the wrong column and averages a string column.",
      tr: "groupBy('region').agg(...) bölge başına birden fazla adlandırılmış toplam hesaplar; avg ve mean eşdeğerdir ve alias çıktı adlarını belirler. avg('amount', 'order_cnt') var olmayan bir kolonun ortalamasını almaya çalışır. groupBy'dan önce agg çağırmak tüm DataFrame'i toplar ve geriye GroupedData nesnesi kalır. Üçüncü seçenek yanlış kolona göre gruplar ve string bir kolonun ortalamasını alır."
    },
    ref: "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.GroupedData.agg.html"
  },
  {
    id: "s3-022",
    section: 3,
    topic: "Tuning parameters",
    difficulty: "medium",
    q: {
      en: "On a classic cluster with AQE disabled, a nightly aggregation over only 300 MB of data produces a stage with hundreds of tiny tasks after a groupBy, and most time is spent on task scheduling overhead. Which configuration change most directly addresses this?",
      tr: "AQE'nin kapalı olduğu classic bir cluster'da yalnızca 300 MB veri üzerinde çalışan gecelik bir toplama işi, groupBy sonrasında yüzlerce küçük task içeren bir stage üretiyor ve zamanın çoğu task zamanlama yüküne harcanıyor. Bunu en doğrudan hangi yapılandırma değişikliği çözer?"
    },
    code: "spark.conf.set('spark.sql.adaptive.enabled', 'false')\ndaily = sales.groupBy('store_id').agg(F.sum('amount'))",
    options: [
      { en: "Lower spark.sql.shuffle.partitions (e.g. to 8) for this job", tr: "Bu iş için spark.sql.shuffle.partitions değerini düşürmek (örneğin 8)" },
      { en: "Raise spark.default.parallelism to 2000", tr: "spark.default.parallelism değerini 2000'e çıkarmak" },
      { en: "Set spark.sql.autoBroadcastJoinThreshold to -1", tr: "spark.sql.autoBroadcastJoinThreshold değerini -1 yapmak" },
      { en: "Increase spark.driver.memory", tr: "spark.driver.memory değerini artırmak" }
    ],
    answer: 0,
    explanation: {
      en: "spark.sql.shuffle.partitions sets how many partitions DataFrame/SQL shuffles (joins, aggregations) produce; for a small dataset, a lower value yields fewer, right-sized tasks. (With AQE enabled, partition coalescing would do this automatically.) spark.default.parallelism affects RDD operations, not DataFrame shuffles. The broadcast threshold controls join strategy, not aggregation tasks. Driver memory does not change the number of shuffle tasks.",
      tr: "spark.sql.shuffle.partitions, DataFrame/SQL shuffle'larınin (join, aggregation) kaç partition üreteceğini belirler; küçük veri için daha düşük bir değer daha az ve uygun boyutlu task'lar oluşturur. (AQE açık olsaydı partition birleştirme bunu otomatik yapardı.) spark.default.parallelism DataFrame shuffle'larıni değil RDD işlemlerini etkiler. Broadcast eşiği join stratejisini kontrol eder, aggregation task'larını değil. Driver belleği shuffle task sayısını değiştirmez."
    },
    ref: "https://spark.apache.org/docs/latest/sql-performance-tuning.html"
  },
  {
    id: "s3-023",
    section: 3,
    topic: "Tuning parameters",
    difficulty: "hard",
    q: {
      en: "A data engineer sets spark.default.parallelism to 64 in the cluster configuration, yet a DataFrame join still produces the number of shuffle partitions defined elsewhere. Why?",
      tr: "Bir data engineer cluster yapılandırmasında spark.default.parallelism değerini 64 yapıyor; ancak bir DataFrame join'i hâlâ başka bir yerde tanımlanan sayıda shuffle partition üretiyor. Neden?"
    },
    options: [
      { en: "spark.default.parallelism only takes effect on single-node clusters.", tr: "spark.default.parallelism yalnızca single-node cluster'larda etkilidir." },
      { en: "spark.default.parallelism must be set with spark.conf.set inside the notebook to override the cluster value.", tr: "Cluster değerini ezmek için spark.default.parallelism notebook içinde spark.conf.set ile ayarlanmalıdır." },
      { en: "spark.default.parallelism applies to RDD operations; DataFrame and SQL shuffles use spark.sql.shuffle.partitions (and AQE).", tr: "spark.default.parallelism RDD işlemlerine uygulanır; DataFrame ve SQL shuffle'ları spark.sql.shuffle.partitions (ve AQE) kullanır." },
      { en: "spark.default.parallelism is ignored whenever Photon is enabled.", tr: "Photon etkin olduğunda spark.default.parallelism her zaman yok sayılır." }
    ],
    answer: 2,
    explanation: {
      en: "spark.default.parallelism sets the default number of partitions for RDD transformations such as reduceByKey, join on RDDs and parallelize. DataFrame/SQL shuffles are governed by spark.sql.shuffle.partitions, which AQE may further coalesce. The setting is not limited to single-node clusters, it is not a session-level SQL setting meant to be changed at runtime, and its scope has nothing to do with Photon.",
      tr: "spark.default.parallelism; reduceByKey, RDD join'leri ve parallelize gibi RDD dönüşümleri için varsayılan partition sayısını belirler. DataFrame/SQL shuffle'ları ise spark.sql.shuffle.partitions ile yönetilir ve AQE bunları ayrıca birleştirebilir. Ayar single-node cluster'larla sınırlı değildir, çalışma anında değiştirilecek oturum seviyesinde bir SQL ayarı değildir ve kapsamının Photon ile ilgisi yoktur."
    },
    ref: "https://spark.apache.org/docs/latest/configuration.html"
  },
  {
    id: "s3-024",
    section: 3,
    topic: "Tuning parameters",
    difficulty: "medium",
    q: {
      en: "A join between a large table and a medium-sized table keeps being planned as a broadcast hash join, and the driver runs out of memory while building the broadcast relation. The data engineer wants to prevent automatic broadcast joins for this session. Which setting should be used?",
      tr: "Büyük bir tablo ile orta boyutlu bir tablo arasındaki join sürekli broadcast hash join olarak planlanıyor ve broadcast ilişkisi oluşturulurken driver'ın belleği tükeniyor. Data engineer bu oturum için otomatik broadcast join'leri engellemek istiyor. Hangi ayar kullanılmalıdır?"
    },
    options: [
      { en: "spark.conf.set('spark.sql.shuffle.partitions', '-1')", tr: "spark.conf.set('spark.sql.shuffle.partitions', '-1')" },
      { en: "spark.conf.set('spark.sql.autoBroadcastJoinThreshold', '-1')", tr: "spark.conf.set('spark.sql.autoBroadcastJoinThreshold', '-1')" },
      { en: "spark.conf.set('spark.sql.autoBroadcastJoinThreshold', '10g')", tr: "spark.conf.set('spark.sql.autoBroadcastJoinThreshold', '10g')" },
      { en: "spark.conf.set('spark.sql.adaptive.enabled', 'true')", tr: "spark.conf.set('spark.sql.adaptive.enabled', 'true')" }
    ],
    answer: 1,
    explanation: {
      en: "spark.sql.autoBroadcastJoinThreshold is the maximum size of a table that Spark broadcasts automatically; setting it to -1 disables automatic broadcasting. Raising it to 10g makes broadcasting even more likely. shuffle.partitions controls partition counts, and -1 is not a valid value. Enabling AQE can switch strategies at runtime but does not by itself disable broadcast joins.",
      tr: "spark.sql.autoBroadcastJoinThreshold, Spark'ın otomatik broadcast edeceği tablonun azami boyutudur; -1 yapmak otomatik broadcast'i kapatır. Değeri 10g'ye çıkarmak broadcast'i daha da olası kılar. shuffle.partitions partition sayısını kontrol eder ve -1 geçerli bir değer değildir. AQE'yi açmak çalışma anında strateji değiştirebilir ama tek başına broadcast join'leri kapatmaz."
    },
    ref: "https://spark.apache.org/docs/latest/sql-performance-tuning.html"
  },
  {
    id: "s3-025",
    section: 3,
    topic: "Tuning parameters",
    difficulty: "medium",
    q: {
      en: "Which set of optimizations does Adaptive Query Execution (AQE) perform at runtime using statistics collected from completed shuffle stages?",
      tr: "Adaptive Query Execution (AQE), tamamlanan shuffle stage'lerinden toplanan istatistikleri kullanarak çalışma anında hangi optimizasyonları yapar?"
    },
    options: [
      { en: "Automatically creates Liquid Clustering keys and runs OPTIMIZE on target tables", tr: "Hedef tablolarda otomatik olarak Liquid Clustering anahtarları oluşturur ve OPTIMIZE çalıştırır" },
      { en: "Increases executor and driver memory when tasks spill to disk", tr: "Task'lar diske taştığında executor ve driver belleğini artırır" },
      { en: "Caches every intermediate DataFrame and rewrites Python UDFs into SQL", tr: "Her ara DataFrame'i cache'ler ve Python UDF'lerini SQL'e yeniden yazar" },
      { en: "Coalesces small shuffle partitions, switches join strategies (e.g. to broadcast), and splits skewed partitions", tr: "Küçük shuffle partition'larıni birleştirir, join stratejisini değiştirir (örneğin broadcast'e) ve çarpık (skewed) partition'ları böler" }
    ],
    answer: 3,
    explanation: {
      en: "AQE re-optimizes the query plan between stages: it coalesces small post-shuffle partitions, converts sort-merge joins to broadcast joins when a side turns out small, and handles skew joins by splitting large partitions. It does not manage table layout (that is Liquid Clustering/predictive optimization), cannot resize executor or driver memory at runtime, and does not cache DataFrames or rewrite UDFs.",
      tr: "AQE stage'ler arasında sorgu planını yeniden optimize eder: shuffle sonrası küçük partition'ları birleştirir, bir taraf küçük çıkarsa sort-merge join'i broadcast join'e çevirir ve büyük partition'ları bölerek skew join'leri yönetir. Tablo yerleşimini yönetmez (bu Liquid Clustering/predictive optimization'ın işidir), çalışma anında executor veya driver belleğini değiştiremez, DataFrame'leri cache'lemez ve UDF'leri yeniden yazmaz."
    },
    ref: "https://docs.databricks.com/aws/en/optimizations/aqe"
  },
  {
    id: "s3-026",
    section: 3,
    topic: "Tuning parameters",
    difficulty: "hard",
    q: {
      en: "A notebook on a classic all-purpose cluster fails with executor out-of-memory errors. The data engineer runs the code below in the notebook and reruns the job, but nothing changes. What should the data engineer do instead?",
      tr: "Classic all-purpose cluster üzerindeki bir notebook executor bellek yetersizliği (OOM) hatalarıyla başarısız oluyor. Data engineer aşağıdaki kodu notebook'ta çalıştırıp işi tekrar çalıştırıyor ama hiçbir şey değişmiyor. Data engineer bunun yerine ne yapmalıdır?"
    },
    code: "spark.conf.set('spark.executor.memory', '32g')",
    options: [
      { en: "Set executor memory in the cluster's Spark config or choose a larger worker instance type, then restart the cluster", tr: "Executor belleğini cluster'ın Spark config'inde ayarlayın veya daha büyük bir worker instance tipi seçin, ardından cluster'ı yeniden başlatın" },
      { en: "Call spark.catalog.clearCache() so that the new memory value is picked up by running executors", tr: "Yeni bellek değerinin çalışan executor'lar tarafından alınması için spark.catalog.clearCache() çağırın" },
      { en: "Set spark.driver.memory to 32g in the notebook, because executors inherit driver memory", tr: "Executor'lar driver belleğini miras aldığı için notebook'ta spark.driver.memory'yi 32g yapın" },
      { en: "Increase spark.sql.autoBroadcastJoinThreshold so that more data fits in executor memory", tr: "Executor belleğine daha fazla veri sığması için spark.sql.autoBroadcastJoinThreshold'u artırın" }
    ],
    answer: 0,
    explanation: {
      en: "spark.executor.memory is a static setting read when executors launch, so it must be configured at the cluster level (Spark config or a larger node type) and takes effect after a restart; it cannot be changed for a running session with spark.conf.set. Clearing the cache does not resize executors. Executors do not inherit driver memory, and driver memory is likewise a launch-time setting. A higher broadcast threshold increases memory pressure rather than relieving it.",
      tr: "spark.executor.memory, executor'lar başlatılırken okunan statik bir ayardır; bu yüzden cluster seviyesinde (Spark config veya daha büyük node tipi) ayarlanmalı ve yeniden başlatma sonrası etkili olur; çalışan bir oturumda spark.conf.set ile değiştirilemez. Cache'i temizlemek executor boyutunu değiştirmez. Executor'lar driver belleğini miras almaz ve driver belleği de başlatma anında okunan bir ayardır. Daha yüksek broadcast eşiği bellek baskısını azaltmaz, artırır."
    },
    ref: "https://docs.databricks.com/aws/en/compute/configure"
  },
  {
    id: "s3-027",
    section: 3,
    topic: "Gold objects",
    difficulty: "easy",
    q: {
      en: "A BI team's dashboard repeatedly runs the same expensive aggregation over a large silver table in Unity Catalog. Results may be up to one hour old, and the team wants precomputed results that Databricks refreshes (incrementally when possible) without writing MERGE logic. Which gold object should the data engineer create?",
      tr: "Bir BI ekibinin dashboard'u Unity Catalog'daki büyük bir silver tablo üzerinde aynı pahalı toplamayı tekrar tekrar çalıştırıyor. Sonuçlar en fazla bir saat eski olabilir ve ekip, MERGE mantığı yazmadan Databricks'in (mümkünse artımlı olarak) yenilediği önceden hesaplanmış sonuçlar istiyor. Data engineer hangi gold nesnesini oluşturmalıdır?"
    },
    options: [
      { en: "A standard view", tr: "Standart bir view" },
      { en: "A temporary view", tr: "Geçici (temporary) bir view" },
      { en: "A materialized view", tr: "Bir materialized view" },
      { en: "A streaming table", tr: "Bir streaming table" }
    ],
    answer: 2,
    explanation: {
      en: "A materialized view stores precomputed query results and is refreshed by Databricks, incrementally when possible, so dashboards read cached results without custom MERGE code. A standard view re-executes the expensive query on every read. A temporary view is session-scoped and not shareable with BI tools. A streaming table is designed for append-style incremental ingestion, not for recomputing aggregates over changing data.",
      tr: "Materialized view önceden hesaplanmış sorgu sonuçlarını saklar ve Databricks tarafından, mümkünse artımlı olarak yenilenir; böylece dashboard'lar özel MERGE kodu olmadan hazır sonuçları okur. Standart view pahalı sorguyu her okumada yeniden çalıştırır. Temporary view oturuma özeldir ve BI araçlarıyla paylaşılamaz. Streaming table, değişen veri üzerinde toplamları yeniden hesaplamak için değil, ekleme tarzı artımlı ingestion için tasarlanmıştır."
    },
    ref: "https://docs.databricks.com/aws/en/views/materialized"
  },
  {
    id: "s3-028",
    section: 3,
    topic: "Gold objects",
    difficulty: "medium",
    q: {
      en: "Analysts need a gold object in Unity Catalog that exposes a simple filtered projection of a silver table (a few columns, WHERE is_active = true). It must always reflect the latest committed data, the query is cheap, and no extra storage or refresh schedule should be managed. Which object is the best fit?",
      tr: "Analistlerin, Unity Catalog'da bir silver tablonun basit filtrelenmiş bir projeksiyonunu (birkaç kolon, WHERE is_active = true) sunan bir gold nesnesine ihtiyacı var. Her zaman en son commit edilmiş veriyi yansıtmalı, sorgu ucuz ve ek depolama veya yenileme zamanlaması yönetilmemeli. En uygun nesne hangisidir?"
    },
    options: [
      { en: "A materialized view with an hourly schedule", tr: "Saatlik zamanlamalı bir materialized view" },
      { en: "A view", tr: "Bir view" },
      { en: "A streaming table reading the silver table", tr: "Silver tabloyu okuyan bir streaming table" },
      { en: "A managed table populated by a nightly CREATE OR REPLACE TABLE AS SELECT job", tr: "Gecelik CREATE OR REPLACE TABLE AS SELECT işiyle doldurulan bir managed table" }
    ],
    answer: 1,
    explanation: {
      en: "A view stores only the query definition and evaluates it at read time, so it is always current and needs no storage or refresh, which is ideal for cheap logic. A materialized view and a nightly CTAS table store results that can be stale between refreshes and add storage and scheduling. A streaming table would add a pipeline and storage for something a view handles directly.",
      tr: "View yalnızca sorgu tanımını saklar ve okuma anında çalıştırır; bu yüzden her zaman günceldir ve depolama ya da yenileme gerektirmez, ucuz mantık için idealdir. Materialized view ve gecelik CTAS tablosu, yenilemeler arasında eskiyebilecek sonuçlar saklar ve depolama ile zamanlama yükü ekler. Streaming table, bir view'in doğrudan çözdüğü iş için pipeline ve depolama ekler."
    },
    ref: "https://docs.databricks.com/aws/en/views/"
  },
  {
    id: "s3-029",
    section: 3,
    topic: "Gold objects",
    difficulty: "medium",
    q: {
      en: "JSON files continuously arrive in a Unity Catalog volume. A data engineer needs a table in a Lakeflow Spark Declarative Pipeline that incrementally processes each new file exactly once and appends the records. Which statement should be used?",
      tr: "JSON dosyaları sürekli olarak bir Unity Catalog volume'una geliyor. Data engineer'in bir Lakeflow Spark Declarative Pipeline içinde, her yeni dosyayı artımlı olarak tam bir kez işleyen ve kayıtları ekleyen bir tabloya ihtiyacı var. Hangi ifade kullanılmalıdır?"
    },
    options: [
      { en: "CREATE OR REFRESH STREAMING TABLE raw_events AS SELECT * FROM STREAM read_files('/Volumes/main/landing/events', format => 'json')", tr: "CREATE OR REFRESH STREAMING TABLE raw_events AS SELECT * FROM STREAM read_files('/Volumes/main/landing/events', format => 'json')" },
      { en: "CREATE OR REFRESH MATERIALIZED VIEW raw_events AS SELECT * FROM STREAM read_files('/Volumes/main/landing/events', format => 'json')", tr: "CREATE OR REFRESH MATERIALIZED VIEW raw_events AS SELECT * FROM STREAM read_files('/Volumes/main/landing/events', format => 'json')" },
      { en: "CREATE VIEW raw_events AS SELECT * FROM read_files('/Volumes/main/landing/events', format => 'json')", tr: "CREATE VIEW raw_events AS SELECT * FROM read_files('/Volumes/main/landing/events', format => 'json')" },
      { en: "CREATE OR REFRESH STREAMING TABLE raw_events AS SELECT * FROM read_files('/Volumes/main/landing/events', format => 'json')", tr: "CREATE OR REFRESH STREAMING TABLE raw_events AS SELECT * FROM read_files('/Volumes/main/landing/events', format => 'json')" }
    ],
    answer: 0,
    explanation: {
      en: "A streaming table defined over STREAM read_files uses Auto Loader under the hood to process each new file once and append it. A materialized view cannot read from a STREAM source; it recomputes results from batch sources. A view re-reads all files on every query and tracks no progress. A streaming table requires a streaming source, so omitting STREAM makes the definition invalid.",
      tr: "STREAM read_files üzerinde tanımlanan bir streaming table, arka planda Auto Loader kullanarak her yeni dosyayı bir kez işler ve ekler. Materialized view STREAM kaynağından okuyamaz; sonuçları batch kaynaklardan yeniden hesaplar. View her sorguda tüm dosyaları yeniden okur ve ilerleme takip etmez. Streaming table bir streaming kaynak gerektirir; STREAM'in atlanması tanımı geçersiz kılar."
    },
    ref: "https://docs.databricks.com/aws/en/ldp/streaming-tables"
  },
  {
    id: "s3-030",
    section: 3,
    topic: "Gold objects",
    difficulty: "hard",
    q: {
      en: "A gold customer_scores object in Unity Catalog is updated by an external ML job using MERGE INTO, and data stewards occasionally run UPDATE statements to correct individual rows. Which object type should the data engineer use?",
      tr: "Unity Catalog'daki gold customer_scores nesnesi harici bir ML işi tarafından MERGE INTO ile güncelleniyor ve veri sorumluları zaman zaman tek tek satırları düzeltmek için UPDATE ifadeleri çalıştırıyor. Data engineer hangi nesne tipini kullanmalıdır?"
    },
    options: [
      { en: "A materialized view, because it supports incremental refresh", tr: "Artımlı yenilemeyi desteklediği için bir materialized view" },
      { en: "A view over the ML job's output files", tr: "ML işinin çıktı dosyaları üzerinde bir view" },
      { en: "A streaming table, because it accepts appends from external writers", tr: "Harici yazarlardan ekleme kabul ettiği için bir streaming table" },
      { en: "A Delta table (UC managed table)", tr: "Bir Delta table (UC managed table)" }
    ],
    answer: 3,
    explanation: {
      en: "Arbitrary DML such as MERGE INTO and UPDATE from external processes and users requires a regular Delta table, ideally a Unity Catalog managed table. Materialized views are fully defined by their query and are maintained only by their refreshes, so they cannot be updated with DML. A view stores no data to update. Streaming tables are maintained by their defining flows and are not intended for ad-hoc MERGE/UPDATE by outside jobs.",
      tr: "Harici süreçler ve kullanıcılardan gelen MERGE INTO ve UPDATE gibi serbest DML işlemleri normal bir Delta tablo, tercihen Unity Catalog managed table gerektirir. Materialized view tamamen sorgusuyla tanımlanır ve yalnızca yenilemelerle güncellenir; DML ile değiştirilemez. View güncellenecek veri saklamaz. Streaming table'lar kendi tanımlı akışları tarafından yönetilir; harici işlerin ad-hoc MERGE/UPDATE yapması için tasarlanmamıştır."
    },
    ref: "https://docs.databricks.com/aws/en/tables/managed"
  },
  {
    id: "s3-031",
    section: 3,
    topic: "Data quality",
    difficulty: "medium",
    q: {
      en: "In a Lakeflow Spark Declarative Pipeline, a silver table is defined as shown. A batch contains 50 rows where order_id is null. What happens during the update?",
      tr: "Bir Lakeflow Spark Declarative Pipeline'da silver tablo aşağıdaki gibi tanımlanmış. Bir batch'te order_id'si null olan 50 satır var. Güncelleme sırasında ne olur?"
    },
    code: "CREATE OR REFRESH STREAMING TABLE silver_orders (\n  CONSTRAINT valid_order_id EXPECT (order_id IS NOT NULL) ON VIOLATION DROP ROW\n)\nAS SELECT * FROM STREAM(bronze_orders);",
    options: [
      { en: "The update fails and no rows from the batch are written", tr: "Güncelleme başarısız olur ve batch'ten hiçbir satır yazılmaz" },
      { en: "The 50 rows are written and only flagged in the event log as violations", tr: "50 satır yazılır ve yalnızca event log'da ihlal olarak işaretlenir" },
      { en: "The 50 rows are dropped, valid rows are written, and violation metrics are recorded", tr: "50 satır atılır, geçerli satırlar yazılır ve ihlal metrikleri kaydedilir" },
      { en: "The 50 rows are moved automatically to a quarantine table named silver_orders_invalid", tr: "50 satır otomatik olarak silver_orders_invalid adlı bir karantina tablosuna taşınır" }
    ],
    answer: 2,
    explanation: {
      en: "ON VIOLATION DROP ROW removes invalid records before they are written, lets valid records through, and records the number of dropped records in the pipeline event log/data quality metrics. Failing the update is the behavior of ON VIOLATION FAIL UPDATE. Writing and only flagging rows is the default behavior when no ON VIOLATION clause is given. Quarantine tables are not created automatically; they must be built explicitly.",
      tr: "ON VIOLATION DROP ROW geçersiz kayıtları yazılmadan önce atar, geçerli kayıtların geçmesine izin verir ve atılan kayıt sayısını pipeline event log'una/veri kalitesi metriklerine kaydeder. Güncellemenin başarısız olması ON VIOLATION FAIL UPDATE davranışıdır. Satırları yazıp yalnızca işaretlemek, ON VIOLATION belirtilmediğinde varsayılan davranıştır. Karantina tabloları otomatik oluşturulmaz; açıkça kurulmalıdır."
    },
    ref: "https://docs.databricks.com/aws/en/ldp/expectations"
  },
  {
    id: "s3-032",
    section: 3,
    topic: "Data quality",
    difficulty: "medium",
    q: {
      en: "A Python pipeline defines a gold materialized view for financial reporting. If any row has a negative total, the entire update must stop so that no partial results are published. Which decorator should replace ??? ?",
      tr: "Bir Python pipeline'ı finansal raporlama için bir gold materialized view tanımlıyor. Herhangi bir satırda negatif toplam varsa kısmi sonuçlar yayınlanmaması için tüm güncelleme durmalıdır. ??? yerine hangi decorator gelmelidir?"
    },
    code: "from pyspark import pipelines as dp\n\n@dp.materialized_view\n???\ndef gold_revenue():\n    return spark.read.table('silver_revenue')",
    options: [
      { en: "@dp.expect('non_negative', 'total >= 0')", tr: "@dp.expect('non_negative', 'total >= 0')" },
      { en: "@dp.expect_or_fail('non_negative', 'total >= 0')", tr: "@dp.expect_or_fail('non_negative', 'total >= 0')" },
      { en: "@dp.expect_or_drop('non_negative', 'total >= 0')", tr: "@dp.expect_or_drop('non_negative', 'total >= 0')" },
      { en: "@dp.expect_or_fail('non_negative', 'total < 0')", tr: "@dp.expect_or_fail('non_negative', 'total < 0')" }
    ],
    answer: 1,
    explanation: {
      en: "expect_or_fail stops the update as soon as a record violates the constraint, and the constraint expresses the valid condition (total >= 0). expect only records violations and keeps the rows. expect_or_drop silently removes bad rows, so partial results would still be published. Writing the invalid condition (total < 0) inverts the logic and would fail on valid data.",
      tr: "expect_or_fail, bir kayıt kısıtı ihlal ettiği anda güncellemeyi durdurur; kısıt geçerli koşulu (total >= 0) ifade eder. expect yalnızca ihlalleri kaydeder ve satırları tutar. expect_or_drop hatalı satırları sessizce atar; kısmi sonuçlar yine yayınlanır. Geçersiz koşulu (total < 0) yazmak mantığı tersine çevirir ve geçerli veride başarısız olur."
    },
    ref: "https://docs.databricks.com/aws/en/ldp/expectations"
  },
  {
    id: "s3-033",
    section: 3,
    topic: "Data quality",
    difficulty: "hard",
    q: {
      en: "A data engineer adds a CHECK constraint to an existing Delta table in Unity Catalog. Later, a batch INSERT contains 3 rows out of 10,000 that violate the constraint. Which statement describes the behavior?",
      tr: "Bir data engineer Unity Catalog'daki mevcut bir Delta tabloya CHECK constraint ekliyor. Daha sonra 10.000 satırlık bir batch INSERT'te 3 satır kısıtı ihlal ediyor. Davranışı hangi ifade açıklar?"
    },
    code: "ALTER TABLE main.silver.orders\n  ADD CONSTRAINT positive_qty CHECK (quantity > 0);",
    options: [
      { en: "The ALTER fails if existing rows violate the condition; the later INSERT fails as a whole and writes none of the 10,000 rows", tr: "Mevcut satırlar koşulu ihlal ediyorsa ALTER başarısız olur; sonraki INSERT bir bütün olarak başarısız olur ve 10.000 satırın hiçbirini yazmaz" },
      { en: "The ALTER always succeeds; the INSERT writes 9,997 rows and silently drops the 3 invalid ones", tr: "ALTER her zaman başarılı olur; INSERT 9.997 satırı yazar ve 3 geçersiz satırı sessizce atar" },
      { en: "The constraint is informational only; all 10,000 rows are written and a warning is logged", tr: "Kısıt yalnızca bilgilendirme amaçlıdır; 10.000 satırın tamamı yazılır ve bir uyarı loglanır" },
      { en: "The INSERT writes all rows, and the 3 invalid rows are removed by the next OPTIMIZE run", tr: "INSERT tüm satırları yazar ve 3 geçersiz satır bir sonraki OPTIMIZE çalışmasında kaldırılır" }
    ],
    answer: 0,
    explanation: {
      en: "Delta CHECK constraints are enforced: adding one verifies existing data and fails if any row violates it, and any write that contains a violating row fails atomically, so no rows from that transaction are committed. Delta constraints never drop rows silently (that is the behavior of a pipeline DROP ROW expectation). They are not informational like primary/foreign key constraints, and OPTIMIZE only compacts files, it does not validate data.",
      tr: "Delta CHECK constraint'leri zorunlu olarak uygulanır: eklenirken mevcut veri doğrulanır ve ihlal eden satır varsa işlem başarısız olur; ihlal eden satır içeren herhangi bir yazma atomik olarak başarısız olur ve o transaction'dan hiçbir satır commit edilmez. Delta kısıtları satırları sessizce atmaz (bu bir pipeline DROP ROW expectation davranışıdır). Primary/foreign key kısıtları gibi yalnızca bilgilendirme amaçlı değildir ve OPTIMIZE yalnızca dosyaları sıkıştırır, veri doğrulamaz."
    },
    ref: "https://docs.databricks.com/aws/en/tables/constraints"
  },
  {
    id: "s3-034",
    section: 3,
    topic: "Data quality",
    difficulty: "easy",
    q: {
      en: "A silver Delta table already exists, and the customer_id column currently contains no nulls. The data engineer wants Delta Lake to reject any future write that inserts a null customer_id. Which statement should be used?",
      tr: "Bir silver Delta tablo zaten mevcut ve customer_id kolonunda şu anda hiç null yok. Data engineer, Delta Lake'in null customer_id ekleyen gelecekteki tüm yazmaları reddetmesini istiyor. Hangi ifade kullanılmalıdır?"
    },
    options: [
      { en: "ALTER TABLE main.silver.customers ADD CONSTRAINT nn EXPECT (customer_id IS NOT NULL)", tr: "ALTER TABLE main.silver.customers ADD CONSTRAINT nn EXPECT (customer_id IS NOT NULL)" },
      { en: "ALTER TABLE main.silver.customers ALTER COLUMN customer_id DROP NOT NULL", tr: "ALTER TABLE main.silver.customers ALTER COLUMN customer_id DROP NOT NULL" },
      { en: "COMMENT ON COLUMN main.silver.customers.customer_id IS 'NOT NULL'", tr: "COMMENT ON COLUMN main.silver.customers.customer_id IS 'NOT NULL'" },
      { en: "ALTER TABLE main.silver.customers ALTER COLUMN customer_id SET NOT NULL", tr: "ALTER TABLE main.silver.customers ALTER COLUMN customer_id SET NOT NULL" }
    ],
    answer: 3,
    explanation: {
      en: "ALTER COLUMN ... SET NOT NULL adds an enforced NOT NULL constraint to a Delta table (it succeeds only if existing data has no nulls), after which writes containing nulls fail. EXPECT is pipeline expectation syntax, not a Delta table constraint. DROP NOT NULL removes the constraint instead of adding it. A column comment is documentation and enforces nothing.",
      tr: "ALTER COLUMN ... SET NOT NULL, Delta tabloya zorunlu bir NOT NULL kısıtı ekler (yalnızca mevcut veride null yoksa başarılı olur); sonrasında null içeren yazmalar başarısız olur. EXPECT bir Delta tablo kısıtı değil, pipeline expectation sözdizimidir. DROP NOT NULL kısıt eklemek yerine kaldırır. Kolon yorumu yalnızca dokümantasyondur ve hiçbir şeyi zorlamaz."
    },
    ref: "https://docs.databricks.com/aws/en/tables/constraints"
  }
);
