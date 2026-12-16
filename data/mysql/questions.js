/* ============================================================
   码题 · MySQL 题库（共 58 题）—— 可直接手工编辑，改完存盘刷新网页即生效
   ------------------------------------------------------------
   每道题的字段：
     id       题目唯一编号，不能重复
     type     single 单选 / multiple 多选 / judge 判断 / fill 填空 / short 简答 / sql SQL 大题
     stem     题干文字，换行用 \n；题干里写 {{img}} 表示图片插在这个位置
     img      选填，题目配图，路径相对站点根目录，如 "assets/img/xxx.png"
     options  选项，只有单选、多选才有，写法 { k: "A", t: "选项内容" }
     answer   单选 "C"；多选 "ACD"；判断 "对"/"错"；其余写参考答案文本
     explain  选填，解析；没有就整行不写
     chapter  板块编号 C01~C11
     topic    考点编号 C03-2
     diff     难度 1~3
     source   [机构, 卷子名]；确认不了出处写 source: null

   当前内容：中国农业大学《数据库系统原理及MySQL应用（第三版）》课程考试试题，
   顺序与试卷一致，已逐题审核，后续可在各题后面继续追加。
============================================================ */
window.QB_MYSQL = [

  /* ===================== 一、单项选择题（共 20 题） ===================== */

  {
    id: "ca0001",
    type: "single",
    stem: "数据管理技术的发展阶段中，以程序和数据相互独立、数据可长期保存为特点的阶段是（ ）。",
    options: [{ k: "A", t: "人工管理阶段" }, { k: "B", t: "文件系统阶段" }, { k: "C", t: "数据库系统阶段" }, { k: "D", t: "分布式数据库阶段" }],
    answer: "B",
    chapter: "C01",
    topic: "C01-4",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0002",
    type: "single",
    stem: "数据库系统的三级模式结构中，描述全体数据的全局逻辑结构和特征的是（ ）。",
    options: [{ k: "A", t: "外模式" }, { k: "B", t: "模式" }, { k: "C", t: "内模式" }, { k: "D", t: "存储模式" }],
    answer: "B",
    chapter: "C01",
    topic: "C01-5",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0003",
    type: "single",
    stem: "在 E-R 模型中，用来表示实体间联系的是（ ）。",
    options: [{ k: "A", t: "矩形框" }, { k: "B", t: "椭圆形框" }, { k: "C", t: "菱形框" }, { k: "D", t: "双椭圆形框" }],
    answer: "C",
    chapter: "C10",
    topic: "C10-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0004",
    type: "single",
    stem: "以下不属于关系模型三要素的是（ ）。",
    options: [{ k: "A", t: "数据结构" }, { k: "B", t: "数据操作" }, { k: "C", t: "数据完整性约束" }, { k: "D", t: "数据安全性控制" }],
    answer: "D",
    chapter: "C04",
    topic: "C04-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0005",
    type: "single",
    stem: "关系代数中，从关系中选择出满足给定条件的元组的操作称为（ ）。",
    options: [{ k: "A", t: "并" }, { k: "B", t: "差" }, { k: "C", t: "选择" }, { k: "D", t: "投影" }],
    answer: "C",
    chapter: "C04",
    topic: "C04-3",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0006",
    type: "single",
    stem: "关系模式 R 中的属性全部是主属性，则 R 的最高范式至少是（ ）。",
    options: [{ k: "A", t: "1NF" }, { k: "B", t: "2NF" }, { k: "C", t: "3NF" }, { k: "D", t: "BCNF" }],
    answer: "C",
    explain: "A. 1NF 第一范式\n列不可再分，单元格里只能是原子值，不能放列表、多值。\nB. 2NF 第二范式\n满足 1NF；消除非主属性对主键的部分函数依赖（主键是复合键时，不能只依赖主键一部分）。\nC. 3NF 第三范式\n满足 2NF；消除非主属性对主键的传递函数依赖，非主键字段之间不能互相依赖。\nD. BCNF 巴斯 - 科德范式\n满足 3NF；消除主属性对候选键的部分 / 传递依赖，比 3NF 更严格，候选键内部也不能有不合理依赖。",
    chapter: "C11",
    topic: "C11-3",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0007",
    type: "single",
    stem: "在数据库设计过程中，将 E-R 图转换为关系模型属于（ ）阶段。",
    options: [{ k: "A", t: "需求分析" }, { k: "B", t: "概念结构设计" }, { k: "C", t: "逻辑结构设计" }, { k: "D", t: "物理结构设计" }],
    answer: "C",
    chapter: "C10",
    topic: "C10-3",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0008",
    type: "single",
    stem: "MySQL 中，用于创建数据库的 SQL 语句是（ ）。",
    options: [{ k: "A", t: "CREATE TABLE" }, { k: "B", t: "CREATE DATABASE" }, { k: "C", t: "USE DATABASE" }, { k: "D", t: "ALTER DATABASE" }],
    answer: "B",
    chapter: "C02",
    topic: "C02-1",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0009",
    type: "single",
    stem: "下列 MySQL 存储引擎中，支持事务、外键，并被作为默认存储引擎的是（ ）。",
    options: [{ k: "A", t: "MyISAM" }, { k: "B", t: "InnoDB" }, { k: "C", t: "MEMORY" }, { k: "D", t: "MERGE" }],
    answer: "B",
    explain: "A MyISAM：老版本引擎，不支持事务、外键，查询快，现在不再是默认。\nB InnoDB ✅：MySQL 默认引擎，支持事务、支持外键、行锁，数据安全。\nC MEMORY：数据放在内存里，断电就丢，不支持事务持久化。\nD MERGE：把多个 MyISAM 表合并查看，不支持事务、外键。",
    chapter: "C01",
    topic: "C01-7",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0010",
    type: "single",
    stem: "在 MySQL 中，用于修改表结构的 SQL 语句是（ ）。",
    options: [{ k: "A", t: "UPDATE TABLE" }, { k: "B", t: "CHANGE TABLE" }, { k: "C", t: "ALTER TABLE" }, { k: "D", t: "MODIFY TABLE" }],
    answer: "C",
    explain: "A：❌ 没有这个写法。`UPDATE` 是用来修改表里的行数据（记录），不是改表结构，写法：`UPDATE 表名 SET ...`\nB：❌ 不是标准命令；MySQL 里 `CHANGE` 是 `ALTER TABLE` 里面的子句，用来改列名。\nC：✅ 修改表结构（增删字段、改字段类型、加主键索引等），选择题里改表结构就选它。\nD：❌ 不存在；`MODIFY` 是 `ALTER TABLE` 的子句，用来改字段类型。",
    chapter: "C02",
    topic: "C02-1",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0011",
    type: "single",
    stem: "约束“某个字段的值必须在另一个表的主键字段值中存在”是（ ）。",
    options: [{ k: "A", t: "主键约束" }, { k: "B", t: "唯一约束" }, { k: "C", t: "非空约束" }, { k: "D", t: "外键约束" }],
    answer: "D",
    chapter: "C02",
    topic: "C02-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0012",
    type: "single",
    stem: "SQL 语句 SELECT * FROM student ORDER BY score DESC LIMIT 5; 的含义是（ ）。",
    options: [{ k: "A", t: "查询成绩最低的 5 名学生" }, { k: "B", t: "查询成绩最高的 5 名学生" }, { k: "C", t: "随机查询 5 名学生" }, { k: "D", t: "查询前 5 条记录，不考虑成绩" }],
    answer: "B",
    chapter: "C03",
    topic: "C03-2",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0013",
    type: "single",
    stem: "为提高“在 employee 表的 name 列上查找员工信息”的查询效率，最合适的操作是（ ）。",
    options: [{ k: "A", t: "创建视图" }, { k: "B", t: "创建存储过程" }, { k: "C", t: "在 name 列上创建索引" }, { k: "D", t: "修改表结构" }],
    answer: "C",
    chapter: "C06",
    topic: "C06-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0014",
    type: "single",
    stem: "关于视图，以下说法正确的是（ ）。",
    options: [{ k: "A", t: "视图是物理存储的表" }, { k: "B", t: "对视图的更新最终会作用到底层基表" }, { k: "C", t: "删除基表后，视图依然可用" }, { k: "D", t: "创建视图必须包含所有基表列" }],
    answer: "B",
    chapter: "C06",
    topic: "C06-1",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0015",
    type: "single",
    stem: "存储过程与自定义函数的一个关键区别是（ ）。",
    options: [{ k: "A", t: "存储过程可以没有参数，函数必须有" }, { k: "B", t: "存储过程可以用 CALL 调用，函数可以嵌入 SQL 表达式" }, { k: "C", t: "存储过程可以有返回值，函数不能" }, { k: "D", t: "存储过程不能操作数据库，函数可以" }],
    answer: "B",
    chapter: "C05",
    topic: "C05-3",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0016",
    type: "single",
    stem: "以下哪项不是事务的 ACID 特性（ ）。",
    options: [{ k: "A", t: "原子性" }, { k: "B", t: "一致性" }, { k: "C", t: "并发性" }, { k: "D", t: "持久性" }],
    answer: "C",
    chapter: "C07",
    topic: "C07-1",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0017",
    type: "single",
    stem: "MySQL 中，用于显式开启一个事务的语句是（ ）。",
    options: [{ k: "A", t: "BEGIN TRANSACTION" }, { k: "B", t: "START TRANSACTION" }, { k: "C", t: "BEGIN WORK" }, { k: "D", t: "以上都可以" }],
    answer: "B",
    chapter: "C07",
    topic: "C07-1",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0018",
    type: "single",
    stem: "当多个事务并发执行时，可能会引发“一个事务读取到另一个事务未提交的数据”问题，这被称为（ ）。",
    options: [{ k: "A", t: "丢失更新" }, { k: "B", t: "不可重复读" }, { k: "C", t: "脏读" }, { k: "D", t: "幻读" }],
    answer: "C",
    chapter: "C07",
    topic: "C07-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0019",
    type: "single",
    stem: "使用 mysqldump 工具备份数据库时，通常生成的文件是（ ）。",
    options: [{ k: "A", t: "二进制日志文件" }, { k: "B", t: "SQL 脚本文件" }, { k: "C", t: "数据表物理文件" }, { k: "D", t: "配置文件" }],
    answer: "B",
    chapter: "C09",
    topic: "C09-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0020",
    type: "single",
    stem: "与关系型数据库相比，NoSQL 数据库的典型特点是（ ）。",
    options: [{ k: "A", t: "严格的 ACID 事务" }, { k: "B", t: "固定的表结构模式" }, { k: "C", t: "强大的水平扩展能力" }, { k: "D", t: "复杂的多表连接查询" }],
    answer: "C",
    chapter: "C01",
    topic: "C01-6",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },


  /* ===================== 二、多项选择题（共 10 题） ===================== */

  {
    id: "ca0021",
    type: "multiple",
    stem: "数据库系统的组成主要包括（ ）。",
    options: [{ k: "A", t: "数据库" }, { k: "B", t: "数据库管理系统" }, { k: "C", t: "应用程序" }, { k: "D", t: "数据库管理员" }, { k: "E", t: "操作系统" }],
    answer: "ABCD",
    chapter: "C01",
    topic: "C01-2",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0022",
    type: "multiple",
    stem: "数据模型的组成要素包括（ ）。",
    options: [{ k: "A", t: "数据结构" }, { k: "B", t: "数据操作" }, { k: "C", t: "数据完整性约束" }, { k: "D", t: "数据安全性" }, { k: "E", t: "数据恢复机制" }],
    answer: "ABC",
    chapter: "C04",
    topic: "C04-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0023",
    type: "multiple",
    stem: "关系完整性约束包括（ ）。",
    options: [{ k: "A", t: "实体完整性" }, { k: "B", t: "参照完整性" }, { k: "C", t: "用户定义的完整性" }, { k: "D", t: "域完整性" }, { k: "E", t: "过程完整性" }],
    answer: "ABC",
    chapter: "C04",
    topic: "C04-5",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0024",
    type: "multiple",
    stem: "以下属于数据库设计阶段的是（ ）。",
    options: [{ k: "A", t: "需求分析" }, { k: "B", t: "概念结构设计" }, { k: "C", t: "逻辑结构设计" }, { k: "D", t: "物理结构设计" }, { k: "E", t: "代码编写" }],
    answer: "ABCD",
    chapter: "C10",
    topic: "C10-1",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0025",
    type: "multiple",
    stem: "关于 MySQL 字符集设置，以下说法正确的是（ ）。",
    options: [{ k: "A", t: "可以在服务器、数据库、表、列四个级别进行设置" }, { k: "B", t: "连接字符集应保证与客户端编码一致，防止乱码" }, { k: "C", t: "校对规则会影响字符串的比较和排序" }, { k: "D", t: "utf8mb4 字符集可以存储所有 Unicode 字符，包括 Emoji" }, { k: "E", t: "一旦创建，数据库的字符集就不能修改" }],
    answer: "ABCD",
    chapter: "C01",
    topic: "C01-7",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0026",
    type: "multiple",
    stem: "在创建 MySQL 数据表时，可以定义的约束有（ ）。",
    options: [{ k: "A", t: "PRIMARY KEY" }, { k: "B", t: "UNIQUE" }, { k: "C", t: "NOT NULL" }, { k: "D", t: "DEFAULT" }, { k: "E", t: "CHECK（在 MySQL 8.0 中有效）" }, { k: "F", t: "FOREIGN KEY" }],
    answer: "ABCDEF",
    chapter: "C02",
    topic: "C02-2",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0027",
    type: "multiple",
    stem: "SQL 的 SELECT 语句中，WHERE 子句可以使用的运算符有（ ）。",
    options: [{ k: "A", t: "= ，>，<" }, { k: "B", t: "BETWEEN…AND…" }, { k: "C", t: "IN" }, { k: "D", t: "LIKE" }, { k: "E", t: "IS NULL" }, { k: "F", t: "EXISTS" }],
    answer: "ABCDEF",
    chapter: "C03",
    topic: "C03-2",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0028",
    type: "multiple",
    stem: "以下关于索引的描述，正确的有（ ）。",
    options: [{ k: "A", t: "索引可以加快数据查询速度" }, { k: "B", t: "索引会降低数据插入、更新和删除的速度" }, { k: "C", t: "唯一索引可以保证列值的唯一性" }, { k: "D", t: "主键索引是一种特殊的唯一索引" }, { k: "E", t: "对经常出现在 WHERE、JOIN、ORDER BY 子句中的列创建索引是合理的" }],
    answer: "ABCDE",
    chapter: "C06",
    topic: "C06-2",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0029",
    type: "multiple",
    stem: "以下属于 MySQL 并发控制机制的有（ ）。",
    options: [{ k: "A", t: "锁" }, { k: "B", t: "事务" }, { k: "C", t: "索引" }, { k: "D", t: "日志" }, { k: "E", t: "隔离级别" }],
    answer: "ABE",
    chapter: "C07",
    topic: "C07-2",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0030",
    type: "multiple",
    stem: "MySQL 的日志文件对于数据库管理非常重要，主要包括（ ）。",
    options: [{ k: "A", t: "错误日志" }, { k: "B", t: "二进制日志" }, { k: "C", t: "慢查询日志" }, { k: "D", t: "通用查询日志" }, { k: "E", t: "事务日志" }],
    answer: "ABCD",
    chapter: "C09",
    topic: "C09-1",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },


  /* ===================== 三、判断题（共 10 题） ===================== */

  {
    id: "ca0031",
    type: "judge",
    stem: "数据库管理系统（DBMS）是位于用户与操作系统之间的一层数据管理软件。",
    answer: "对",
    chapter: "C01",
    topic: "C01-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0032",
    type: "judge",
    stem: "概念模型，也称为信息模型，它独立于任何具体的 DBMS。",
    answer: "对",
    chapter: "C10",
    topic: "C10-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0033",
    type: "judge",
    stem: "关系模型中的“关系”对应数据库中的一张二维表，表中的每一列称为一个“元组”。",
    answer: "错",
    chapter: "C04",
    topic: "C04-1",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0034",
    type: "judge",
    stem: "关系代数中的“投影”操作是从行的角度进行的运算。",
    answer: "错",
    explain: "选择（σ）：从行的角度运算，筛选符合条件的元组；\n投影（π）：从列的角度运算，挑选指定属性（字段），并且去除重复行。",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0035",
    type: "judge",
    stem: "第一范式要求关系中的每个属性都是不可再分的原子项。",
    answer: "对",
    chapter: "C11",
    topic: "C11-3",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0036",
    type: "judge",
    stem: "MySQL 中，VARCHAR 和 CHAR 都是可变长度的字符串类型。",
    answer: "错",
    chapter: "C02",
    topic: "C02-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0037",
    type: "judge",
    stem: "使用 DELETE FROM table_name; 语句可以删除表中的所有数据，并且不能回滚。",
    answer: "错",
    explain: "可以回滚",
    chapter: "C02",
    topic: "C02-3",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0038",
    type: "judge",
    stem: "视图是从一个或多个基本表（或视图）导出的虚拟表，其本身并不存储实际数据。",
    answer: "对",
    chapter: "C06",
    topic: "C06-1",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0039",
    type: "judge",
    stem: "触发器（Trigger）是由事件（如 INSERT、UPDATE）自动触发执行的一段 SQL 程序。",
    answer: "对",
    chapter: "C05",
    topic: "C05-5",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0040",
    type: "judge",
    stem: "MySQL 的集群技术主要是为了提高数据的读写分离和可用性。",
    answer: "对",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },


  /* ===================== 四、概念填空题（共 10 题） ===================== */

  {
    id: "ca0041",
    type: "fill",
    stem: "数据库系统的核心和基础是_________。",
    answer: "数据模型",
    chapter: "C04",
    topic: "C04-2",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0042",
    type: "fill",
    stem: "数据模型的三个层次分别是：概念模型、_________和物理模型。",
    answer: "逻辑模型",
    chapter: "C04",
    topic: "C04-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0043",
    type: "fill",
    stem: "在 E-R 图向关系模型转换时，一个 m:n 的联系需要转换为一个独立的_________。",
    answer: "关系模式/关系/表",
    chapter: "C10",
    topic: "C10-3",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0044",
    type: "fill",
    stem: "关系代数运算中，专门的关系运算包括选择、投影、_________和除。",
    answer: "连接",
    explain: "关系代数分为传统集合运算（并、交、差、笛卡尔积）和专门的关系运算：选择、投影、连接、除。",
    chapter: "C04",
    topic: "C04-4",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0045",
    type: "fill",
    stem: "如果一个关系模式 R ∈ 2NF，且每一个非主属性都不_________于 R 的任何一个候选键，则 R ∈ 3NF。",
    answer: "传递/传递函数依赖",
    chapter: "C11",
    topic: "C11-3",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0046",
    type: "fill",
    stem: "MySQL 中，用于定义主键自动增长的关键字是_________。",
    answer: "AUTO_INCREMENT",
    chapter: "C02",
    topic: "C02-2",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0047",
    type: "fill",
    stem: "SQL 语言中，用于对查询结果进行分组，并常与聚合函数一起使用的子句是_________。",
    answer: "GROUP BY",
    chapter: "C03",
    topic: "C03-3",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0048",
    type: "fill",
    stem: "用户权限管理中的“授权”语句是_________。",
    answer: "GRANT",
    chapter: "C08",
    topic: "C08-3",
    diff: 1,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0049",
    type: "fill",
    stem: "在事务的四种隔离级别中，_________级别可以防止脏读、不可重复读和幻读。",
    answer: "可串行化/SERIALIZABLE",
    chapter: "C07",
    topic: "C07-2",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0050",
    type: "fill",
    stem: "用于将 NoSQL 数据库的键映射到多个键值对的数据模型是_________模型。",
    answer: "文档",
    chapter: "C01",
    topic: "C01-6",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },


  /* ===================== 五、SQL 程序填空题（共 5 题） ===================== */

  {
    id: "ca0051",
    type: "sql",
    stem: "【SQL 程序填空·学生选课系统】现有三张表：students(sid, sname, gender, dept)、courses(cid, cname, credit)、sc(sid, cid, score)。\n创建数据库 student_course_db，并在其中创建上述三张表；为 students 表的主键 sid 设置自动增长，为 sc 表创建外键，关联学生表和课程表。请补全下列语句中的空缺。\n\n-- 1.创建数据库\n______ student_course_db DEFAULT CHARACTER SET utf8mb4;\n-- 2.使用数据库\nUSE student_course_db;\n-- 3.创建学生表\nCREATE TABLE students (\n    sid INT ______ KEY AUTO_INCREMENT,\n    sname VARCHAR(20) NOT NULL,\n    gender CHAR(2),\n    dept VARCHAR(30)\n);\n-- 4.创建课程表\nCREATE TABLE courses (\n    cid INT PRIMARY KEY,\n    cname VARCHAR(40) NOT NULL,\n    credit DECIMAL(3, 1)\n);\n-- 5.创建选课成绩表，并定义外键\nCREATE TABLE sc (\n    sid INT,\n    cid INT,\n    score DECIMAL(5, 2),\n    PRIMARY KEY (sid, cid),          -- 联合主键\n    ______ (sid) ______ students(sid),\n    FOREIGN KEY (cid) ______ courses(cid)\n);",
    answer: "① CREATE DATABASE\n② PRIMARY\n③ FOREIGN KEY\n④ REFERENCES\n⑤ REFERENCES",
    chapter: "C02",
    topic: "C02-1",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0052",
    type: "sql",
    stem: "【SQL 程序填空·学生选课系统】students(sid, sname, gender, dept)、courses(cid, cname, credit)、sc(sid, cid, score)。\n查询“计算机科学系”每个学生的平均分，并列出平均分大于 85 分的学生学号、姓名和平均分，结果按平均分降序排列。请补全：\n\nSELECT s.sid, s.sname, ______ AS avg_score\nFROM students s\n______ sc ON s.sid = sc.sid\nWHERE s.dept = '计算机科学系'\n______ s.sid, s.sname\n______ avg_score > 85\n______ avg_score DESC;",
    answer: "① AVG(sc.score)\n② JOIN（或 INNER JOIN）\n③ GROUP BY\n④ HAVING\n⑤ ORDER BY",
    chapter: "C03",
    topic: "C03-3",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0053",
    type: "sql",
    stem: "【SQL 程序填空·学生选课系统】students(sid, sname, gender, dept)、courses(cid, cname, credit)、sc(sid, cid, score)。\n创建一个视图 v_cs_top_student，用于展示“计算机科学系”选修了“数据库原理”课程且成绩在 90 分以上的学生信息（学号、姓名、成绩）。请补全：\n\n______ v_cs_top_student AS\nSELECT s.sid, s.sname, sc.score\nFROM students s, sc, courses c\nWHERE s.sid = sc.sid\n    AND sc.cid = c.cid\n    AND s.dept = '计算机科学系'\n    AND c.cname = '数据库原理'\n    AND ______;\n-- 使用视图进行查询\nSELECT * FROM ______;",
    answer: "① CREATE VIEW\n② sc.score >= 90\n③ v_cs_top_student",
    chapter: "C06",
    topic: "C06-1",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0054",
    type: "sql",
    stem: "【SQL 程序填空·学生选课系统】courses(cid, cname, credit)。\n编写一个存储过程 sp_update_credit，用于更新指定课程编号的学分；如果更新后的学分小于 0，则回滚并提示错误。请补全：\n\nDELIMITER //\n______ sp_update_credit(IN course_id INT, IN new_credit DECIMAL(3,1))\nBEGIN\n    DECLARE EXIT HANDLER FOR SQLEXCEPTION\n    BEGIN\n        ROLLBACK;\n        SELECT '更新失败，数据回滚！' AS result;\n    END;\n    ______;\n    IF new_credit < 0 THEN\n        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = '学分不能为负数';\n    END IF;\n    UPDATE courses SET credit = new_credit WHERE cid = course_id;\n    ______;\n    SELECT '学分更新成功！' AS result;\nEND //\nDELIMITER ;",
    answer: "① CREATE PROCEDURE\n② START TRANSACTION\n③ COMMIT",
    chapter: "C05",
    topic: "C05-3",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0055",
    type: "sql",
    stem: "【SQL 程序填空·学生选课系统】sc(sid, cid, score)、courses(cid, cname, credit, selected)。\n模拟一个学生退课的事务：从 sc 表中删除该学生的选课记录，并在 courses 表中将该课程的已选人数减 1。要求这两步操作在一个事务中完成。请补全：\n\n-- 开启事务\n______;\n-- 第一步：删除选课记录\nDELETE FROM sc WHERE sid = 1001 AND cid = 'C001';\n-- 第二步：更新课程已选人数\nUPDATE courses ______ selected = selected - 1 WHERE cid = 'C001';\n-- 提交事务\n______;\n-- 如果发生错误，可以执行：\n-- ROLLBACK;",
    answer: "① START TRANSACTION（或 BEGIN）\n② SET\n③ COMMIT",
    chapter: "C07",
    topic: "C07-1",
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },


  /* ===================== 附、综合应用题（共 3 题） ===================== */

  {
    id: "ca0056",
    type: "short",
    stem: "【综合应用题·房屋租赁管理系统】某房屋租赁公司拟开发一个管理系统，用于管理其持有的房屋、租客及员工信息。需求如下：\n1. 公司拥有多幢公寓楼，每幢公寓楼有唯一的楼编号和地址；每幢公寓楼中有多套公寓，每套公寓在楼内有唯一的编号（不同公寓楼内的公寓号可相同）；系统需记录每套公寓的卧室数和卫生间数。\n2. 员工和租客在系统中有唯一的编号（员工编号和租客编号）。\n3. 对于每个租客，系统需记录姓名、多个联系电话、一个银行账号（方便自动扣房租）、一个紧急联系人的姓名及联系电话。\n4. 系统需记录每个员工的姓名、类别、一个联系电话和月工资；员工类别可以是经理或维修工，也可兼任；每个经理可以管理多幢公寓楼，每幢公寓楼必须由一个经理管理；系统需记录每个维修工的业务技能（如水暖维修、电工、木工等）。\n5. 租客租赁公寓必须和公司签订租赁合同；一份租赁合同通常由一个或多个租客（合租）与该公寓楼的经理签订，一个租客也可租赁多套公寓；合同内容应包含签订日期、开始时间/租期、押金和月租金。\n【概念模型设计】\n根据需求阶段收集的信息，设计的实体联系图（不完整）如图 1-1 所示。\n{{img}}\n\n【逻辑结构设计】根据概念模型设计得出如下（不完整）关系模式：\n联系电话（电话号码，租客编号）\n租客（租客编号，姓名，银行账号，联系人姓名，联系人电话）\n员工（员工编号，姓名，联系电话，类别，月工资，（a））\n公寓楼（（b），地址，经理编号）\n公寓（楼编号，公寓号，卧室数，卫生间数）\n合同（合同编号，租客编号，楼编号，公寓号，经理编号，签订日期，起始日期，租期，（c），押金）\n\n【问题1】补充 E-R 图中“签约”联系所关联的实体及联系类型。\n【问题2】补充逻辑结构设计中的（a）（b）（c）三处空缺。\n【问题3】租期内公寓内设施如出现问题，租客可在系统中进行故障登记，填写故障描述，每项故障由系统自动生成唯一的故障编号，由公司派维修工进行维修，系统需记录每次维修的维修日期和维修内容。请根据此需求补充 E-R 图，并将所补充的 E-R 图内容转换为一个关系模式。",
    img: "assets/img/caun-er-t1.png",
    answer: "【问题1】签约联系关联的实体为：租客、员工（经理）和公寓；联系类型为多对多对多（M:N:P）。\n\n【问题2】(a) 技能；(b) 楼编号；(c) 月租金。\n\n【问题3】新增关系模式：\n故障维修（故障编号，故障描述，登记日期，维修工编号，维修日期，维修内容，租客编号，楼编号，公寓号）\n主键：（故障编号，维修日期）\n外键：维修工编号 引用 员工（员工编号）；租客编号 引用 租客（租客编号）；（楼编号，公寓号）引用 公寓（楼编号，公寓号）。",
    chapter: "C10",
    topic: "C10-3",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0057",
    type: "short",
    stem: "【综合应用题·公益救助基金会信息系统】需求如下：\n1. 任何一个实名认证的个人或公益机构都可以发起一项公益救助活动，基金会需记录发起者信息。个人发起者需记录姓名、身份证号和一部电话号码；公益机构需记录机构名称、统一社会信用代码、一部电话号码、唯一的法人代表身份证号和法人代表姓名；一个自然人可以是多个机构的法人代表。\n2. 公益救助活动需提供详实资料供基金会审核，包括被捐助人姓名、身份证号、一部电话号码、家庭住址。\n3. 基金会审核并确认项目后，发起者可公开宣传并募捐，款项进入基金会账户。\n4. 发起者开展救助行动，基金会根据被捐助人提供的医疗发票或其它信息，直接将所筹款项支付给被捐助者。\n5. 救助发起者针对任一被捐助者的公益活动只能开展一次。\n\n【逻辑结构设计】\n公益活动（发起者编号，被捐助者身份证号，发起者电话号码，发起时间，结束时间，募捐金额），其中个人发起者的发起者编号为身份证号，机构发起者的发起者编号为统一社会信用代码。\n个人发起者（姓名，身份证号，电话号码）\n机构发起者（机构名称，统一社会信用代码，电话号码，法人代表身份证号，法人代表姓名）\n被捐助者（姓名，身份证号，电话号码，家庭住址）\n\n【问题1】对关系“机构发起者”：⑴ 列出所有候选键；⑵ 判断是否为 3NF，并用 100 字以内文字说明理由；⑶ 将其分解为 BCNF，关系名依次为机构发起者1、机构发起者2……并标出各关系模式的主键。\n【问题2】对关系“公益活动”：⑴ 列出所有候选键；⑵ 判断是否为 2NF，并用 100 字以内文字说明理由；⑶ 将其分解为 BCNF，关系名依次为公益活动1、公益活动2……并标出各关系模式的主键。\n【问题3】基金会可将所筹款项支付给被捐助者，且可以存在分期多次支付的情况。为统计所筹款项的支付情况（详细金额和时间），请增加“支付记录”关系模式，并用 100 字以内文字简要叙述解决方案。",
    answer: "【问题1】⑴ 候选键：统一社会信用代码。\n⑵ 不是 3NF。因为存在传递函数依赖：统一社会信用代码 → 法人代表身份证号，法人代表身份证号 → 法人代表姓名，所以法人代表姓名传递依赖于统一社会信用代码。\n⑶ 机构发起者1（统一社会信用代码，机构名称，电话号码，法人代表身份证号）\n　　机构发起者2（法人代表身份证号，法人代表姓名）\n\n【问题2】⑴ 候选键：（发起者编号，被捐助者身份证号）。\n⑵ 不是 2NF。因为存在部分函数依赖：发起者电话号码依赖于发起者编号（候选键的一部分），而不完全依赖于整个候选键。\n⑶ 公益活动1（发起者编号，被捐助者身份证号，发起时间，结束时间，募捐金额）\n　　公益活动2（发起者编号，发起者电话号码）\n\n【问题3】新增支付记录关系模式：\n支付记录（支付记录编号，发起者编号，被捐助者身份证号，支付金额，支付日期）\n主键为支付记录编号，外键（发起者编号，被捐助者身份证号）引用公益活动。通过该关系记录每次支付的金额和日期，从而统计总支付情况。",
    chapter: "C11",
    topic: "C11-4",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0058",
    type: "short",
    stem: "【综合应用题·自动售货机商品管理系统】某公司要对其投放的自动售货机建立商品管理系统，数据库的部分关系模式如下：\n售货机 VEM(VEMno, Location)：售货机编号、部署地点；\n商品 GOODS(Gno, Brand, Price)：商品编号、品牌名、价格；\n销售单 SALES(Sno, VEMno, Gno, SDate, STime)：销售号、售货机编号、商品编号、日期、时间；\n缺货单 OOS(VEMno, Gno, SDate, STime)：售货机编号、商品编号、日期、时间。\n业务规则：(1) 售货机摆放固定种类的商品，售货机内每种商品最多可以储存 10 件，管理员在每天结束时把售出商品补全；(2) 每售出一件商品，就自动向销售单中添加一条销售记录；如果一天内某个售货机上某种商品的销售记录达到 10 条，则表明该售货机上该商品已售完，需要通知系统立即补货，通过自动向缺货单中添加一条缺货记录来实现。\n请把下面 SQL 语句中 (a)~(o) 的空缺补全。\n\n【问题1】创建销售单表，要求指定关系的主码和外码约束。\nCREATE TABLE SALES (\n    Sno    CHAR(8)   (a)\n    VEMno  CHAR(5)   (b)\n    Gno    CHAR(8)   (c)\n    SDate  DATE,\n    STime  TIME);\n\n【问题2】创建销售记录详单视图 SALES_Detail，按日期统计每个售货机上各种商品的销售数量，属性有 VEMno、Location、Gno、Brand、Price、amount 和 SDate。为方便实现，先建立视图 SALES_Total，再利用 SALES_Total 完成 SALES_Detail 的定义。\nCREATE VIEW SALES_Total (VEMno, Gno, SDate, amount) AS\nSELECT VEMno, Gno, SDate, count(*)\nFROM SALES\nGROUP BY (d);\nCREATE VIEW (e) AS\nSELECT VEM.VEMno, Location, GOODS.Gno, Brand, Price, amount, SDate\nFROM VEM, GOODS, SALES_Total\nWHERE (f) AND (g);\n\n【问题3】用触发器实现缺货单的自动维护（GetTime() 获取当前时间）。\nCREATE (h) OOS_TRG AFTER (i)\n    ON SALES\nREFERENCING new row AS nrow\nFOR EACH ROW\nBEGIN\n    INSERT INTO OOS\n    SELECT SALES.VEMno, (j), GetTime()\n    FROM SALES\n    WHERE SALES.VEMno = nrow.VEMno AND SALES.Gno = nrow.Gno\n      AND SALES.SDate = nrow.SDate\n    GROUP BY SALES.VEMno, SALES.Gno, SALES.SDate\n    HAVING count(*) > 0 AND mod(count(*), 10) = 0;\nEND\n\n【问题4】查询当天销售最多的商品编号、品牌和数量（GetDate() 获取当天日期）。\nSELECT GOODS.Gno, Brand, (k)\nFROM GOODS, SALES\nWHERE GOODS.Gno = SALES.Gno AND SDate = GetDate()\nGROUP BY (l)\nHAVING (m) (SELECT count(*)\n            FROM SALES\n            WHERE SDate = GetDate()\n            GROUP BY Gno);\n\n【问题5】查询一件都没有售出的所有商品编号和品牌。\nSELECT Gno, Brand\nFROM GOODS\nWHERE Gno (n) (SELECT DISTINCT Gno\n               FROM (o));",
    answer: "【问题1】\n(a) PRIMARY KEY,\n(b) REFERENCES VEM(VEMno),\n(c) REFERENCES GOODS(Gno)\n【问题2】\n(d) VEMno, Gno, SDate\n(e) SALES_Detail\n(f) VEM.VEMno = SALES_Total.VEMno\n(g) GOODS.Gno = SALES_Total.Gno\n【问题3】\n(h) TRIGGER\n(i) INSERT\n(j) SALES.Gno\n【问题4】\n(k) count(*)\n(l) GOODS.Gno, Brand\n(m) >= ALL\n【问题5】\n(n) NOT IN\n(o) SALES",
    chapter: "C03",
    topic: "C03-5",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  }

];
