/* ============================================================
码题 · 数据库原理题库（共 351 题）
------------------------------------------------------------
每道题的字段：
id       题目唯一编号，不能重复
type     single 单选 / multiple 多选 / judge 判断 / fill 填空 /
         short 简答 / complex 复合题（一个大题含多个小问）
stem     题干文字，换行用 \n；题干里写 {{img}} 表示图片插在这个位置
title    复合题的大题名（如「五、SQL 程序填空题」），只有 complex 用
subs     复合题的小问数组：[{ no, stem, answer, chapter?, topic?, img?, aimg? }]
img      选填，题目配图，路径相对站点根目录，如 "assets/img/mysql/xxx.png"
aimg     选填，参考答案配图（只在展开答案后显示），如 E-R 图
options  选项，只有单选、多选才有，写法 { k: "A", t: "选项内容" }
answer   单选 "C"；多选 "ACD"；判断 "对"/"错"；其余写参考答案文本
explain  选填，解析；没有就整行不写
chapter  板块编号 C01~C11，复合题跨板块时写 null
topic    考点编号 C03-2，不好归到单一考点时写 null
diff     难度 1~3
source   [机构, 卷子名]；确认不了出处写 source: null
内容来源（17 个分块，每块按原卷顺序）：
  一~五 + 附：中国农业大学《数据库系统原理及MySQL应用（第三版）》课程考试试题
  六~九：NCRE 二级 MySQL 样题
  十~十一：NCRE 三级数据库技术、四级数据库工程师样题
  十二~十三：国家开放大学《数据库运维》2024 春、2023 春
  十四：NCRE 三级设计与应用题
  十五：外部公开题源（人大《数据库系统概论》题库、清华社教材习题）
  十六：人大 SQL 章 + 2024.4 自考 04735 选择题 + 国开 2022 春数据库运维
  十七：自考 04735 主观题与 E-R 设计题
带多个小问的大题一律合并成一道复合题（type: complex），小问放在 subs 里。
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


  /* ===================== 五、SQL 程序填空题（复合题）（共 1 题） ===================== */

  {
    id: "ca0051",
    type: "complex",
    title: "五、SQL 程序填空题",
    subs: [
      { no: "1", stem: "【SQL 程序填空·学生选课系统】现有三张表：students(sid, sname, gender, dept)、courses(cid, cname, credit)、sc(sid, cid, score)。\n创建数据库 student_course_db，并在其中创建上述三张表；为 students 表的主键 sid 设置自动增长，为 sc 表创建外键，关联学生表和课程表。请补全下列语句中的空缺。\n\n-- 1.创建数据库\n______ student_course_db DEFAULT CHARACTER SET utf8mb4;\n-- 2.使用数据库\nUSE student_course_db;\n-- 3.创建学生表\nCREATE TABLE students (\n    sid INT ______ KEY AUTO_INCREMENT,\n    sname VARCHAR(20) NOT NULL,\n    gender CHAR(2),\n    dept VARCHAR(30)\n);\n-- 4.创建课程表\nCREATE TABLE courses (\n    cid INT PRIMARY KEY,\n    cname VARCHAR(40) NOT NULL,\n    credit DECIMAL(3, 1)\n);\n-- 5.创建选课成绩表，并定义外键\nCREATE TABLE sc (\n    sid INT,\n    cid INT,\n    score DECIMAL(5, 2),\n    PRIMARY KEY (sid, cid),          -- 联合主键\n    ______ (sid) ______ students(sid),\n    FOREIGN KEY (cid) ______ courses(cid)\n);", answer: "① CREATE DATABASE\n② PRIMARY\n③ FOREIGN KEY\n④ REFERENCES\n⑤ REFERENCES", chapter: "C02", topic: "C02-1" },
      { no: "2", stem: "【SQL 程序填空·学生选课系统】students(sid, sname, gender, dept)、courses(cid, cname, credit)、sc(sid, cid, score)。\n查询“计算机科学系”每个学生的平均分，并列出平均分大于 85 分的学生学号、姓名和平均分，结果按平均分降序排列。请补全：\n\nSELECT s.sid, s.sname, ______ AS avg_score\nFROM students s\n______ sc ON s.sid = sc.sid\nWHERE s.dept = '计算机科学系'\n______ s.sid, s.sname\n______ avg_score > 85\n______ avg_score DESC;", answer: "① AVG(sc.score)\n② JOIN（或 INNER JOIN）\n③ GROUP BY\n④ HAVING\n⑤ ORDER BY", chapter: "C03", topic: "C03-3" },
      { no: "3", stem: "【SQL 程序填空·学生选课系统】students(sid, sname, gender, dept)、courses(cid, cname, credit)、sc(sid, cid, score)。\n创建一个视图 v_cs_top_student，用于展示“计算机科学系”选修了“数据库原理”课程且成绩在 90 分以上的学生信息（学号、姓名、成绩）。请补全：\n\n______ v_cs_top_student AS\nSELECT s.sid, s.sname, sc.score\nFROM students s, sc, courses c\nWHERE s.sid = sc.sid\n    AND sc.cid = c.cid\n    AND s.dept = '计算机科学系'\n    AND c.cname = '数据库原理'\n    AND ______;\n-- 使用视图进行查询\nSELECT * FROM ______;", answer: "① CREATE VIEW\n② sc.score >= 90\n③ v_cs_top_student", chapter: "C06", topic: "C06-1" },
      { no: "4", stem: "【SQL 程序填空·学生选课系统】courses(cid, cname, credit)。\n编写一个存储过程 sp_update_credit，用于更新指定课程编号的学分；如果更新后的学分小于 0，则回滚并提示错误。请补全：\n\nDELIMITER //\n______ sp_update_credit(IN course_id INT, IN new_credit DECIMAL(3,1))\nBEGIN\n    DECLARE EXIT HANDLER FOR SQLEXCEPTION\n    BEGIN\n        ROLLBACK;\n        SELECT '更新失败，数据回滚！' AS result;\n    END;\n    ______;\n    IF new_credit < 0 THEN\n        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = '学分不能为负数';\n    END IF;\n    UPDATE courses SET credit = new_credit WHERE cid = course_id;\n    ______;\n    SELECT '学分更新成功！' AS result;\nEND //\nDELIMITER ;", answer: "① CREATE PROCEDURE\n② START TRANSACTION\n③ COMMIT", chapter: "C05", topic: "C05-3" },
      { no: "5", stem: "【SQL 程序填空·学生选课系统】sc(sid, cid, score)、courses(cid, cname, credit, selected)。\n模拟一个学生退课的事务：从 sc 表中删除该学生的选课记录，并在 courses 表中将该课程的已选人数减 1。要求这两步操作在一个事务中完成。请补全：\n\n-- 开启事务\n______;\n-- 第一步：删除选课记录\nDELETE FROM sc WHERE sid = 1001 AND cid = 'C001';\n-- 第二步：更新课程已选人数\nUPDATE courses ______ selected = selected - 1 WHERE cid = 'C001';\n-- 提交事务\n______;\n-- 如果发生错误，可以执行：\n-- ROLLBACK;", answer: "① START TRANSACTION（或 BEGIN）\n② SET\n③ COMMIT", chapter: "C07", topic: "C07-1" }
    ],
    chapter: null,
    topic: null,
    diff: 2,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },


  /* ===================== 附、综合应用题（复合题）（共 3 题） ===================== */

  {
    id: "ca0056",
    type: "complex",
    title: "试题一 · 房屋租赁管理系统",
    stem: "【综合应用题·房屋租赁管理系统】某房屋租赁公司拟开发一个管理系统，用于管理其持有的房屋、租客及员工信息。需求如下：\n1. 公司拥有多幢公寓楼，每幢公寓楼有唯一的楼编号和地址；每幢公寓楼中有多套公寓，每套公寓在楼内有唯一的编号（不同公寓楼内的公寓号可相同）；系统需记录每套公寓的卧室数和卫生间数。\n2. 员工和租客在系统中有唯一的编号（员工编号和租客编号）。\n3. 对于每个租客，系统需记录姓名、多个联系电话、一个银行账号（方便自动扣房租）、一个紧急联系人的姓名及联系电话。\n4. 系统需记录每个员工的姓名、类别、一个联系电话和月工资；员工类别可以是经理或维修工，也可兼任；每个经理可以管理多幢公寓楼，每幢公寓楼必须由一个经理管理；系统需记录每个维修工的业务技能（如水暖维修、电工、木工等）。\n5. 租客租赁公寓必须和公司签订租赁合同；一份租赁合同通常由一个或多个租客（合租）与该公寓楼的经理签订，一个租客也可租赁多套公寓；合同内容应包含签订日期、开始时间/租期、押金和月租金。\n【概念模型设计】\n根据需求阶段收集的信息，设计的实体联系图（不完整）如图 1-1 所示。\n{{img}}\n\n【逻辑结构设计】根据概念模型设计得出如下（不完整）关系模式：\n联系电话（电话号码，租客编号）\n租客（租客编号，姓名，银行账号，联系人姓名，联系人电话）\n员工（员工编号，姓名，联系电话，类别，月工资，（a））\n公寓楼（（b），地址，经理编号）\n公寓（楼编号，公寓号，卧室数，卫生间数）\n合同（合同编号，租客编号，楼编号，公寓号，经理编号，签订日期，起始日期，租期，（c），押金）",
    img: "assets/img/mysql/caun-er-t1.png",
    subs: [
      { no: "1", stem: "【问题1】补充 E-R 图中“签约”联系所关联的实体及联系类型。", answer: "【问题1】签约联系关联的实体为：租客、员工（经理）和公寓；联系类型为多对多对多（M:N:P）。" },
      { no: "2", stem: "【问题2】补充逻辑结构设计中的（a）（b）（c）三处空缺。", answer: "【问题2】(a) 技能；(b) 楼编号；(c) 月租金。" },
      { no: "3", stem: "【问题3】租期内公寓内设施如出现问题，租客可在系统中进行故障登记，填写故障描述，每项故障由系统自动生成唯一的故障编号，由公司派维修工进行维修，系统需记录每次维修的维修日期和维修内容。请根据此需求补充 E-R 图，并将所补充的 E-R 图内容转换为一个关系模式。", answer: "【问题3】新增关系模式：\n故障维修（故障编号，故障描述，登记日期，维修工编号，维修日期，维修内容，租客编号，楼编号，公寓号）\n主键：（故障编号，维修日期）\n外键：维修工编号 引用 员工（员工编号）；租客编号 引用 租客（租客编号）；（楼编号，公寓号）引用 公寓（楼编号，公寓号）。" }
    ],
    chapter: "C10",
    topic: "C10-3",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0057",
    type: "complex",
    title: "试题二 · 公益救助基金会信息系统",
    stem: "【综合应用题·公益救助基金会信息系统】需求如下：\n1. 任何一个实名认证的个人或公益机构都可以发起一项公益救助活动，基金会需记录发起者信息。个人发起者需记录姓名、身份证号和一部电话号码；公益机构需记录机构名称、统一社会信用代码、一部电话号码、唯一的法人代表身份证号和法人代表姓名；一个自然人可以是多个机构的法人代表。\n2. 公益救助活动需提供详实资料供基金会审核，包括被捐助人姓名、身份证号、一部电话号码、家庭住址。\n3. 基金会审核并确认项目后，发起者可公开宣传并募捐，款项进入基金会账户。\n4. 发起者开展救助行动，基金会根据被捐助人提供的医疗发票或其它信息，直接将所筹款项支付给被捐助者。\n5. 救助发起者针对任一被捐助者的公益活动只能开展一次。\n\n【逻辑结构设计】\n公益活动（发起者编号，被捐助者身份证号，发起者电话号码，发起时间，结束时间，募捐金额），其中个人发起者的发起者编号为身份证号，机构发起者的发起者编号为统一社会信用代码。\n个人发起者（姓名，身份证号，电话号码）\n机构发起者（机构名称，统一社会信用代码，电话号码，法人代表身份证号，法人代表姓名）\n被捐助者（姓名，身份证号，电话号码，家庭住址）",
    subs: [
      { no: "1", stem: "【问题1】对关系“机构发起者”：⑴ 列出所有候选键；⑵ 判断是否为 3NF，并用 100 字以内文字说明理由；⑶ 将其分解为 BCNF，关系名依次为机构发起者1、机构发起者2……并标出各关系模式的主键。", answer: "【问题1】⑴ 候选键：统一社会信用代码。\n⑵ 不是 3NF。因为存在传递函数依赖：统一社会信用代码 → 法人代表身份证号，法人代表身份证号 → 法人代表姓名，所以法人代表姓名传递依赖于统一社会信用代码。\n⑶ 机构发起者1（统一社会信用代码，机构名称，电话号码，法人代表身份证号）\n　　机构发起者2（法人代表身份证号，法人代表姓名）" },
      { no: "2", stem: "【问题2】对关系“公益活动”：⑴ 列出所有候选键；⑵ 判断是否为 2NF，并用 100 字以内文字说明理由；⑶ 将其分解为 BCNF，关系名依次为公益活动1、公益活动2……并标出各关系模式的主键。", answer: "【问题2】⑴ 候选键：（发起者编号，被捐助者身份证号）。\n⑵ 不是 2NF。因为存在部分函数依赖：发起者电话号码依赖于发起者编号（候选键的一部分），而不完全依赖于整个候选键。\n⑶ 公益活动1（发起者编号，被捐助者身份证号，发起时间，结束时间，募捐金额）\n　　公益活动2（发起者编号，发起者电话号码）" },
      { no: "3", stem: "【问题3】基金会可将所筹款项支付给被捐助者，且可以存在分期多次支付的情况。为统计所筹款项的支付情况（详细金额和时间），请增加“支付记录”关系模式，并用 100 字以内文字简要叙述解决方案。", answer: "【问题3】新增支付记录关系模式：\n支付记录（支付记录编号，发起者编号，被捐助者身份证号，支付金额，支付日期）\n主键为支付记录编号，外键（发起者编号，被捐助者身份证号）引用公益活动。通过该关系记录每次支付的金额和日期，从而统计总支付情况。" }
    ],
    chapter: "C11",
    topic: "C11-4",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  {
    id: "ca0058",
    type: "complex",
    title: "试题三 · 自动售货机商品管理系统",
    stem: "【综合应用题·自动售货机商品管理系统】某公司要对其投放的自动售货机建立商品管理系统，数据库的部分关系模式如下：\n售货机 VEM(VEMno, Location)：售货机编号、部署地点；\n商品 GOODS(Gno, Brand, Price)：商品编号、品牌名、价格；\n销售单 SALES(Sno, VEMno, Gno, SDate, STime)：销售号、售货机编号、商品编号、日期、时间；\n缺货单 OOS(VEMno, Gno, SDate, STime)：售货机编号、商品编号、日期、时间。\n业务规则：(1) 售货机摆放固定种类的商品，售货机内每种商品最多可以储存 10 件，管理员在每天结束时把售出商品补全；(2) 每售出一件商品，就自动向销售单中添加一条销售记录；如果一天内某个售货机上某种商品的销售记录达到 10 条，则表明该售货机上该商品已售完，需要通知系统立即补货，通过自动向缺货单中添加一条缺货记录来实现。\n请把下面 SQL 语句中 (a)~(o) 的空缺补全。",
    subs: [
      { no: "1", stem: "【问题1】创建销售单表，要求指定关系的主码和外码约束。\nCREATE TABLE SALES (\n    Sno    CHAR(8)   (a)\n    VEMno  CHAR(5)   (b)\n    Gno    CHAR(8)   (c)\n    SDate  DATE,\n    STime  TIME);", answer: "【问题1】\n(a) PRIMARY KEY,\n(b) REFERENCES VEM(VEMno),\n(c) REFERENCES GOODS(Gno)" },
      { no: "2", stem: "【问题2】创建销售记录详单视图 SALES_Detail，按日期统计每个售货机上各种商品的销售数量，属性有 VEMno、Location、Gno、Brand、Price、amount 和 SDate。为方便实现，先建立视图 SALES_Total，再利用 SALES_Total 完成 SALES_Detail 的定义。\nCREATE VIEW SALES_Total (VEMno, Gno, SDate, amount) AS\nSELECT VEMno, Gno, SDate, count(*)\nFROM SALES\nGROUP BY (d);\nCREATE VIEW (e) AS\nSELECT VEM.VEMno, Location, GOODS.Gno, Brand, Price, amount, SDate\nFROM VEM, GOODS, SALES_Total\nWHERE (f) AND (g);", answer: "【问题2】\n(d) VEMno, Gno, SDate\n(e) SALES_Detail\n(f) VEM.VEMno = SALES_Total.VEMno\n(g) GOODS.Gno = SALES_Total.Gno" },
      { no: "3", stem: "【问题3】用触发器实现缺货单的自动维护（GetTime() 获取当前时间）。\nCREATE (h) OOS_TRG AFTER (i)\n    ON SALES\nREFERENCING new row AS nrow\nFOR EACH ROW\nBEGIN\n    INSERT INTO OOS\n    SELECT SALES.VEMno, (j), GetTime()\n    FROM SALES\n    WHERE SALES.VEMno = nrow.VEMno AND SALES.Gno = nrow.Gno\n      AND SALES.SDate = nrow.SDate\n    GROUP BY SALES.VEMno, SALES.Gno, SALES.SDate\n    HAVING count(*) > 0 AND mod(count(*), 10) = 0;\nEND", answer: "【问题3】\n(h) TRIGGER\n(i) INSERT\n(j) SALES.Gno" },
      { no: "4", stem: "【问题4】查询当天销售最多的商品编号、品牌和数量（GetDate() 获取当天日期）。\nSELECT GOODS.Gno, Brand, (k)\nFROM GOODS, SALES\nWHERE GOODS.Gno = SALES.Gno AND SDate = GetDate()\nGROUP BY (l)\nHAVING (m) (SELECT count(*)\n            FROM SALES\n            WHERE SDate = GetDate()\n            GROUP BY Gno);", answer: "【问题4】\n(k) count(*)\n(l) GOODS.Gno, Brand\n(m) >= ALL" },
      { no: "5", stem: "【问题5】查询一件都没有售出的所有商品编号和品牌。\nSELECT Gno, Brand\nFROM GOODS\nWHERE Gno (n) (SELECT DISTINCT Gno\n               FROM (o));", answer: "【问题5】\n(n) NOT IN\n(o) SALES" }
    ],
    chapter: "C03",
    topic: "C03-5",
    diff: 3,
    source: ["中国农业大学","数据库系统原理及MySQL应用（第三版）课程考试试题"]
  },

  /* ===================== 六~九、全国计算机等级考试（NCRE）二级 MySQL 样题（共 33 题） ===================== */
  /* 来源：02_NCRE二级MySQL_样题及参考答案_官方.pdf；顺序与样卷一致，已逐题人工审核。 */

  /* ===================== 六、NCRE 样题 · 单项选择（共 30 题） ===================== */

  {
    id: "ca0059",
    type: "single",
    stem: "数据库系统的核心是（ ）。",
    options: [{ k: "A", t: "数据模型" }, { k: "B", t: "数据库管理系统" }, { k: "C", t: "数据库" }, { k: "D", t: "数据库管理员" }],
    answer: "B",
    chapter: "C01",
    topic: "C01-2",
    diff: 1,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0060",
    type: "single",
    stem: "E-R 图一般用于建立数据库的（ ）。",
    options: [{ k: "A", t: "概念模型" }, { k: "B", t: "逻辑模型" }, { k: "C", t: "物理模型" }, { k: "D", t: "结构模型" }],
    answer: "A",
    chapter: "C10",
    topic: "C10-2",
    diff: 1,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0061",
    type: "single",
    stem: "设计数据库的关系模式属于数据库设计的（ ）。",
    options: [{ k: "A", t: "需求分析" }, { k: "B", t: "概念结构设计" }, { k: "C", t: "逻辑结构设计" }, { k: "D", t: "物理结构设计" }],
    answer: "C",
    chapter: "C10",
    topic: "C10-3",
    diff: 1,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0062",
    type: "single",
    stem: "DBMS 的中文含义是（ ）。",
    options: [{ k: "A", t: "数据库" }, { k: "B", t: "数据库管理员" }, { k: "C", t: "数据库系统" }, { k: "D", t: "数据库管理系统" }],
    answer: "D",
    chapter: "C01",
    topic: "C01-2",
    diff: 1,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0063",
    type: "single",
    stem: "以下不属于数据库管理与控制功能的是（ ）。",
    options: [{ k: "A", t: "数据结构化" }, { k: "B", t: "安全性" }, { k: "C", t: "故障恢复" }, { k: "D", t: "并发控制" }],
    answer: "A",
    chapter: "C01",
    topic: "C01-2",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0064",
    type: "single",
    stem: "在关系 R 中，属性 A 不是主键，而是另一个关系 S 的主键，则在 R 中，属性 A 是（ ）。",
    options: [{ k: "A", t: "R 的复合主键" }, { k: "B", t: "R 的外键" }, { k: "C", t: "S 的候选键" }, { k: "D", t: "S 的外键" }],
    answer: "B",
    chapter: "C04",
    topic: "C04-5",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0065",
    type: "single",
    stem: "执行语句：\nSELECT ABS(-5),FLOOR(-2);\n以下执行结果正确的是（ ）。",
    options: [{ k: "A", t: "5，2" }, { k: "B", t: "-5，2" }, { k: "C", t: "-5，-2" }, { k: "D", t: "5，-2" }],
    answer: "D",
    chapter: "C05",
    topic: "C05-1",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0066",
    type: "single",
    stem: "设语句：\nALTER TABLE tb_student\n  CHANGE COLUMN birthday age TINYINT NULL DEFAULT 18;\n以下关于该语句的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "设定字段的默认值为 18" }, { k: "B", t: "语句中的 CHANGE 可以用 ALTER 替换" }, { k: "C", t: "语句中的 CHANGE 可以用 MODIFY 替换" }, { k: "D", t: "birthday 是新的字段名" }],
    answer: "A",
    chapter: "C02",
    topic: "C02-1",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0067",
    type: "single",
    stem: "设语句：\nCREATE TABLE tb_student(\n  studentNo CHAR(10) NOT NULL PRIMARY KEY,\n  studentName VARCHAR(20) NOT NULL,\n  classNo CHAR(6),\n  CONSTRAINT FK_student FOREIGN KEY(classNo) REFERENCES tb_class(classNo));\n关于该语句，以下叙述中正确的是（ ）。",
    options: [{ k: "A", t: "classNo 是 tb_class 表的外键" }, { k: "B", t: "tb_student 的主键是（studentNo，classNo）" }, { k: "C", t: "在 tb_student 表中，classNo 可以取空值" }, { k: "D", t: "tb_student 表上没有建立索引" }],
    answer: "C",
    chapter: "C02",
    topic: "C02-2",
    diff: 3,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0068",
    type: "single",
    stem: "执行如下语句：\nSELECT studentNo AS 姓名, YEAR(NOW())-YEAR(birthday) 年龄\nFROM tb_student;\n以下叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "查询结果包含两列：姓名、年龄" }, { k: "B", t: "语法有错，应该是 YEAR(NOW()-birthday)" }, { k: "C", t: "语法有错，别名“年龄”之前必须有 AS" }, { k: "D", t: "birthday 可以是数值字段" }],
    answer: "A",
    chapter: "C03",
    topic: "C03-1",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0069",
    type: "single",
    stem: "设如下查询表达式：\nbirthday BETWEEN '2023-01-01' AND '2023-12-31'\n与上述表达式作用相同的是（ ）。",
    options: [{ k: "A", t: "birthday > '2023-01-01' AND birthday < '2023-12-31'" }, { k: "B", t: "birthday >= '2023-01-01' AND birthday <= '2023-12-31'" }, { k: "C", t: "birthday > 2023-01-01 AND birthday < 2023-12-31" }, { k: "D", t: "birthday >= 2023-01-01 AND birthday <= 2023-12-31" }],
    answer: "B",
    chapter: "C03",
    topic: "C03-2",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0070",
    type: "single",
    stem: "若要检索 studentName 字段值包含“林”的记录，查询表达式是（ ）。",
    options: [{ k: "A", t: "studentName LIKE '_林_'" }, { k: "B", t: "studentName LIKE '林%'" }, { k: "C", t: "studentName LIKE '%林%'" }, { k: "D", t: "studentName LIKE '%林'" }],
    answer: "C",
    chapter: "C03",
    topic: "C03-2",
    diff: 1,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0071",
    type: "single",
    stem: "设选课表 tb_score（studentNo，courseNo，score），表中各字段含义分别是学号、课程号、成绩。若要查询选修 2 门（含 2 门）以上课程且成绩大于 88 分的学号及课程数，下列语句正确的是（ ）。",
    options: [{ k: "A", t: "SELECT studentNo ,count(*) FROM tb_score WHERE score>88 AND count(*)>=2 GROUP BY studentNo;" }, { k: "B", t: "SELECT studentNo ,count(*) FROM tb_score WHERE score>88 GROUP BY courseNo HAVING count(*)>=2;" }, { k: "C", t: "SELECT studentNo ,count(*) FROM tb_score WHERE score>88 GROUP BY studentNo HAVING count(*)>=2;" }, { k: "D", t: "SELECT studentNo ,count(*) FROM tb_score WHERE score>88 AND count(*)>=2 GROUP BY courseNo;" }],
    answer: "C",
    chapter: "C03",
    topic: "C03-3",
    diff: 3,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0072",
    type: "single",
    stem: "学生表 tb_student 记录所有学生信息，选课表 tb_score 记录学生选课及成绩。若要查询所有学生及选修课程的情况，包括没有选修课程的学生情况，应该采用的连接操作是（ ）。",
    options: [{ k: "A", t: "tb_student INNER JOIN tb_score" }, { k: "B", t: "tb_student NATURAL JOIN tb_score" }, { k: "C", t: "tb_student JOIN tb_score" }, { k: "D", t: "tb_student LEFT JOIN tb_score" }],
    answer: "D",
    chapter: "C03",
    topic: "C03-4",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0073",
    type: "single",
    stem: "创建 tb_student 表的语句如下：\nCREATE TABLE tb_student(\n  studentNo CHAR(10) NOT NULL PRIMARY KEY,\n  studentName VARCHAR(20) NULL,\n  birthday DATE NULL,\n  classNo CHAR(10) NULL) ;\n各字段含义分别是：学号、姓名、出生日期及班号。以下能够正确向 tb_student 表插入数据的语句是（ ）。",
    options: [{ k: "A", t: "INSERT INTO tb_student VALUES('S100','张平',2000-01-01,'C01');" }, { k: "B", t: "INSERT INTO tb_student(studentNo,studentName) VALUES('S200','李平');" }, { k: "C", t: "INSERT INTO tb_student VALUES('S300','王平');" }, { k: "D", t: "INSERT INTO tb_student(studentNo,studentName，classNo) VALUES('S400','赵平');" }],
    answer: "B",
    chapter: "C02",
    topic: "C02-3",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0074",
    type: "single",
    stem: "以下关于子查询的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "子查询的结果可以是单个值，也可以是数据集" }, { k: "B", t: "子查询都可以用连接查询实现" }, { k: "C", t: "子查询的结果不能是空值" }, { k: "D", t: "子查询与父查询之间只能使用比较运算符连接" }],
    answer: "A",
    chapter: "C03",
    topic: "C03-5",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0075",
    type: "single",
    stem: "设视图定义如下：\nCREATE VIEW v_score(sNo,avgS)\nAS\nSELECT studentNo,avg(score)\nFROM tb_score\nGROUP BY studentNo\nORDER BY studentNo;\n以下关于该视图的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "v_score 包含 sNo、avgS 两列" }, { k: "B", t: "可以用 UPDATE 语句更新 v_score 的数据" }, { k: "C", t: "v_score 中的数据按 studentNo 降序排列" }, { k: "D", t: "能够在 v_score 上建立触发器" }],
    answer: "A",
    explain: "B ❌：视图里面用到了聚合函数 `avg()` + `GROUP BY`，属于分组聚合视图，不能 UPDATE 更新。\nD ❌：触发器是建立在**基本表上，不能建立在视图上。",
    chapter: "C06",
    topic: "C06-1",
    diff: 3,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0076",
    type: "single",
    stem: "以下关于索引的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "一个表上能建立多个聚集索引" }, { k: "B", t: "一个索引可以包含多个列" }, { k: "C", t: "唯一性索引必须建立在主键的属性列上" }, { k: "D", t: "使用索引能够提升数据更新的速度" }],
    answer: "B",
    chapter: "C06",
    topic: "C06-2",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0077",
    type: "single",
    stem: "以下关于存储过程的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "使用存储过程，有利于提高系统性能" }, { k: "B", t: "存储过程不能使用输出参数" }, { k: "C", t: "存储过程中用 SET 声明局部变量" }, { k: "D", t: "一个存储过程只能定义、使用一个游标" }],
    answer: "A",
    chapter: "C05",
    topic: "C05-3",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0078",
    type: "single",
    stem: "以下关于触发器的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "触发器用 CALL 语句调用" }, { k: "B", t: "触发器不能单独存在，必须建立在表或视图上" }, { k: "C", t: "触发器能够响应 INSERT、UPDATE、DELETE、SELECT 等操作" }, { k: "D", t: "使用 BEFORE 可以对插入数据表的数据进行验证，保证数据的正确性" }],
    answer: "D",
    explain: "A 错：`CALL` 是调用存储过程；触发器是自动触发，不需要 CALL。\nB 错：MySQL 的触发器**只能建立在表上，不能建在视图上。\nC 错：触发器只响应 `INSERT`、`UPDATE`、`DELETE`，不响应 `SELECT`。\nD 对：`BEFORE` 就是在插入 / 修改 / 删除**之前**执行，可以校验数据、拦截非法数据，保证数据正确。",
    chapter: "C05",
    topic: "C05-5",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0079",
    type: "single",
    stem: "设定义存储函数的部分代码如下：\nDELIMITER $$\nCREATE FUNCTION fn_test(sno CHAR(10))\nRETURNS INT\nBEGIN\n  DECLARE x INT ;\n  ……\n  RETURN x;\nEND $$\n以下关于上述代码的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "x 是局部变量" }, { k: "B", t: "代码有误，x 的数据类型与 sno 的数据类型不一致" }, { k: "C", t: "代码有误，RETURNS INT 应改为 RETURN INT" }, { k: "D", t: "sno 是函数的返回值" }],
    answer: "A",
    chapter: "C05",
    topic: "C05-3",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0080",
    type: "single",
    stem: "以下关于事件的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "事件用 ENABLE 关闭" }, { k: "B", t: "使用事件调度器前，应确保 EVENT_SCHEDULER 被开启" }, { k: "C", t: "事件能够在特定的时间或某个表的特定动作被触发执行" }, { k: "D", t: "事件定义后，不能更改事件的名称" }],
    answer: "B",
    chapter: "C05",
    topic: "C05-5",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0081",
    type: "single",
    stem: "设语句：\nCREATE TRIGGER tr_student AFTER INSERT\nON tb_student FOR EACH ROW\nSET @str=NEW.studentNo;\n以下关于该语句的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "tr_student 在 INSERT 操作之后触发" }, { k: "B", t: "语句有错，不能使用 NEW 表" }, { k: "C", t: "UPDATE 相当于删除旧数据、同时插入新数据，因此也能触发 tr_student" }, { k: "D", t: "@str 是 tr_student 的局部变量" }],
    answer: "A",
    chapter: "C05",
    topic: "C05-5",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0082",
    type: "single",
    stem: "设语句：\nSELECT * FROM db_test.tb_score\nINTO OUTFILE 'c:/tb1.txt'\nFIELDS TERMINATED BY '*'\nOPTIONALLY ENCLOSED BY '\"'\nLINES TERMINATED BY '?';\n以下关于该语句的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "tb1.txt 中包含 db_test.tb_score 的结构和数据" }, { k: "B", t: "tb1.txt 文件中字段分隔符是 *" }, { k: "C", t: "语句的作用是显示 c:/tb1.txt 文件的内容" }, { k: "D", t: "把语句中 INTO OUTFILE 改为 INFILE，可将 c:/tb1.txt 文件内容导入 db_test.tb_score" }],
    answer: "B",
    chapter: "C09",
    topic: "C09-2",
    diff: 3,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0083",
    type: "single",
    stem: "以下能够将用户名“User1”修改为“zhang”的语句是（ ）。",
    options: [{ k: "A", t: "RENAME USER 'User1'@'localhost' TO 'zhang'@'localhost';" }, { k: "B", t: "CREATE USER 'User1'@'localhost' TO 'zhang'@'localhost';" }, { k: "C", t: "CHANGE USERNAME 'User1'@'localhost' TO 'zhang'@'localhost';" }, { k: "D", t: "UPDATE USER 'User1' TO 'zhang';" }],
    answer: "A",
    chapter: "C08",
    topic: "C08-2",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0084",
    type: "single",
    stem: "设有语句：\nGRANT SELECT,INSERT ON * TO 'User1'@'loaclhost'\nIDENTIFIED BY 'user'\nWITH GRANT OPTION;\n执行以上语句，以下叙述中正确的是（ ）。",
    options: [{ k: "A", t: "User1 被赋予对所有数据库、所有表的 SELECT、INSERT 权限" }, { k: "B", t: "User1 的口令是 user" }, { k: "C", t: "User1 不能把自己所拥有的权限转移给其他用户" }, { k: "D", t: "User1 必须是数据库的已有用户，否则授权失败" }],
    answer: "B",
    chapter: "C08",
    topic: "C08-3",
    diff: 3,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0085",
    type: "single",
    stem: "以下关于用户权限管理的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "新创建的合法用户，只能查看数据库中的数据" }, { k: "B", t: "访问权限控制的最小对象是表" }, { k: "C", t: "具有合法权限的用户可将自己所拥有的权限转移给其他用户" }, { k: "D", t: "存储过程的创建者才拥有该存储过程的执行权" }],
    answer: "C",
    chapter: "C08",
    topic: "C08-3",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0086",
    type: "single",
    stem: "以下关于数据库备份的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "计算机病毒破坏的数据库，无法使用备份的数据库副本进行恢复操作" }, { k: "B", t: "数据库备份与恢复操作能够将数据库从一个服务器移动到另一个服务器" }, { k: "C", t: "数据库备份只能完整地备份整个数据库的内容及表结构" }, { k: "D", t: "导入数据行的格式与备份时数据行的格式无关" }],
    answer: "B",
    chapter: "C09",
    topic: "C09-2",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0087",
    type: "single",
    stem: "以下关于二进制日志文件的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "只要有二进制日志文件，就能够完整地恢复整个数据库" }, { k: "B", t: "二进制日志文件记录了对数据库的所有操作" }, { k: "C", t: "开启二进制日志文件，不会影响系统的性能" }, { k: "D", t: "系统开启二进制日志后，自动生成二进制日志文件" }],
    answer: "D",
    chapter: "C09",
    topic: "C09-1",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  {
    id: "ca0088",
    type: "single",
    stem: "设如下 PHP 代码：\n$conn=mysql_connect('localhost:3306','usera','userb');\n关于该语句的叙述中，正确的是（ ）。",
    options: [{ k: "A", t: "若 $conn 的值为 0，表示数据库连接成功" }, { k: "B", t: "$conn 是连接数据库的函数" }, { k: "C", t: "登录服务器所使用的用户名为：userb" }, { k: "D", t: "localhost:3306 指明连接的服务器" }],
    answer: "D",
    chapter: "C05",
    topic: "C05-6",
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  /* ===================== 七、NCRE 样题 · 基本操作（复合题）（共 1 题） ===================== */

  {
    id: "ca0089",
    type: "complex",
    title: "二、基本操作",
    stem: "【基本操作·学生选课数据库 db_sc】tb_student(sno 学号, sname 姓名, sex 性别, birth 出生日期, native 籍贯, nation 民族, dept 所在院系)；tb_course(cno 课程编号, cname 课程名称, credit 学分, chour 课时数, term 开课学期)；tb_sc(sno 学号, cno 课程编号, score 成绩)。上述数据库及数据表已经创建，并已输入数据。请按要求完成以下操作。",
    subs: [
      { no: "1", stem: "1. 在学生表 tb_student 的 birth 字段后面增加一个字段 political（变长字符型，长度为 18），默认值为“团员”，用于记录学生的政治面貌。", answer: "（原卷参考答案略）参考实现：\nALTER TABLE tb_student\n  ADD COLUMN political VARCHAR(18) DEFAULT '团员' AFTER birth;", chapter: "C02", topic: "C02-1" },
      { no: "2", stem: "2. 请在课程表中增加一门新课程，课程编号为“24001A”，课程名称为“人工智能导论”，课时数为 32，学分为 2。", answer: "（原卷参考答案略）参考实现：\nINSERT INTO tb_course(cno, cname, chour, credit)\nVALUES('24001A', '人工智能导论', 32, 2);", chapter: "C02", topic: "C02-3" },
      { no: "3", stem: "3. 查询每个学院 2000 年以后（含 2000 年）出生的学生总人数，要求显示字段为“学院”和“00 后人数”，并按“00 后人数”降序排列。\n注意：请将该语句保存到考生文件夹的 sj13.txt 文件中，否则，没有成绩。", answer: "（原卷参考答案略）参考实现：\nSELECT dept AS 学院, COUNT(*) AS `00后人数`\nFROM tb_student\nWHERE YEAR(birth) >= 2000\nGROUP BY dept\nORDER BY `00后人数` DESC;", chapter: "C03", topic: "C03-3" },
      { no: "4", stem: "4. 请为选修了“数据库”这门课程的学生建立一个名称为 v_mysql 的视图，要求该视图包含学生学号、姓名和成绩，并按成绩升序排列。", answer: "（原卷参考答案略）参考实现：\nCREATE VIEW v_mysql AS\nSELECT s.sno, s.sname, sc.score\nFROM tb_student s\n  JOIN tb_sc sc ON s.sno = sc.sno\n  JOIN tb_course c ON c.cno = sc.cno\nWHERE c.cname = '数据库'\nORDER BY sc.score;", chapter: "C06", topic: "C06-1" },
      { no: "5", stem: "5. 请为已有用户 liufang（主机名为 localhost）授予修改课程学分和课时数的权限，并允许其转授该权限。", answer: "（原卷参考答案略）参考实现：\nGRANT UPDATE(credit, chour) ON db_sc.tb_course\nTO 'liufang'@'localhost'\nWITH GRANT OPTION;", chapter: "C08", topic: "C08-3" }
    ],
    chapter: null,
    topic: null,
    diff: 2,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  /* ===================== 八、NCRE 样题 · 简单应用（复合题）（共 1 题） ===================== */

  {
    id: "ca0090",
    type: "complex",
    title: "三、简单应用",
    stem: "【简单应用·学生选课数据库 db_sc】tb_student(sno 学号, sname 姓名, sex 性别, birth 出生日期, native 籍贯, nation 民族, dept 所在院系)；tb_course(cno 课程编号, cname 课程名称, credit 学分, chour 课时数, term 开课学期)；tb_sc(sno 学号, cno 课程编号, score 成绩)。上述数据库及数据表已经创建，并已输入数据。请按要求完成以下操作。",
    subs: [
      { no: "1", stem: "1. 创建一个触发器 tr_insert_sc，要求当往 tb_sc 表插入数据时，检查成绩是否在 0-100 之间，如果不是则将成绩置空；如果学生为少数民族，其成绩自动加 5 分。\n注意：考生文件夹中 sj21.txt 文件已给出部分程序，但程序不完整，请删除下划线，并在该位置填上适当的内容，使程序补充完整。完成后，按原文件名保存在考生文件夹下，否则没有成绩。", answer: "（原卷参考答案略）参考实现：\nDELIMITER $$\nCREATE TRIGGER tr_insert_sc BEFORE INSERT ON tb_sc\nFOR EACH ROW\nBEGIN\n  IF NEW.score < 0 OR NEW.score > 100 THEN\n    SET NEW.score = NULL;\n  END IF;\n  IF (SELECT nation FROM tb_student WHERE sno = NEW.sno) <> '汉族' THEN\n    SET NEW.score = NEW.score + 5;\n  END IF;\nEND $$\nDELIMITER ;", chapter: "C05", topic: "C05-5" },
      { no: "2", stem: "2. 创建一个存储过程 pr_sc，要求根据输入的课程名称，统计该课程的选课人数和平均成绩，并将统计结果返回给调用者。\n注意：考生文件夹中 sj22.txt 文件已给出部分程序，但程序不完整，请删除下划线，并在该位置填上适当的内容，使程序补充完整。完成后，按原文件名保存在考生文件夹下，否则没有成绩。", answer: "（原卷参考答案略）参考实现：\nDELIMITER $$\nCREATE PROCEDURE pr_sc(IN c_name VARCHAR(40),\n                       OUT cnt INT, OUT avg_score DECIMAL(5,2))\nBEGIN\n  SELECT COUNT(*), AVG(sc.score) INTO cnt, avg_score\n  FROM tb_sc sc JOIN tb_course c ON c.cno = sc.cno\n  WHERE c.cname = c_name;\nEND $$\nDELIMITER ;", chapter: "C05", topic: "C05-3" }
    ],
    chapter: "C05",
    topic: null,
    diff: 3,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },

  /* ===================== 九、NCRE 样题 · 综合应用（共 1 题） ===================== */

  {
    id: "ca0091",
    type: "short",
    stem: "【综合应用·学生选课数据库 db_sc】tb_student(sno 学号, sname 姓名, sex 性别, birth 出生日期, native 籍贯, nation 民族, dept 所在院系)；tb_course(cno 课程编号, cname 课程名称, credit 学分, chour 课时数, term 开课学期)；tb_sc(sno 学号, cno 课程编号, score 成绩)。上述数据库及数据表已经创建，并已输入数据。请按要求完成以下操作。\n\n考生文件夹下有名称为 sj3.php 的 PHP 程序。该程序的功能是对给定的学生选课数据库 db_sc 设计一个网页访问程序，要求根据输入的院系名称显示该学院学生选修的课程及成绩信息，如下图所示。\n该程序不完整，请在注释行“//**********found**********”下一行语句的下划线处填入正确的内容，然后删除下划线，但不要改动程序中的其他内容，也不能删除或移动“//**********found**********”。修改后的程序存盘时不得改变文件名和文件夹。\n注：操作题仅提供题干内容，素材文件略。",
    answer: "（原卷参考答案略）样题只给出题干；sj3.php 的待填空缺、程序代码与页面截图均标注「素材文件略」，未随样题提供。",
    chapter: "C05",
    topic: "C05-6",
    diff: 3,
    source: ["全国计算机等级考试","NCRE 二级 MySQL 数据库程序设计 样题"]
  },


/* ===================== 十、全国计算机等级考试（NCRE）三级 数据库技术 样题（共 29 题） ===================== */
  {
    id: "ca0092",
    type: "single",
    stem: "事务规范可以用来表示数据库应用系统的哪一项需求分析结果",
    options: [
      { k: "A", t: "业务规则需求分析" },
      { k: "B", t: "数据处理需求分析" },
      { k: "C", t: "安全性需求分析" },
      { k: "D", t: "性能需求分析" }
    ],
    answer: "B",
    chapter: "C10",
    topic: "C10-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0093",
    type: "single",
    stem: "下列不属于数据库应用系统维护工作的是",
    options: [
      { k: "A", t: "数据装载" },
      { k: "B", t: "索引调整" },
      { k: "C", t: "参数调整" },
      { k: "D", t: "备份与恢复" }
    ],
    answer: "A",
    chapter: "C10",
    topic: "C10-4",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0094",
    type: "single",
    stem: "下列关于顶层数据流图的说法，错误的是",
    options: [
      { k: "A", t: "顶层数据流图表达和描述目标系统要实现的主要功能" },
      { k: "B", t: "顶层数据流图要确定整个模型的内外关系" },
      { k: "C", t: "顶层数据流图是由低层的数据流图自底向上分析、抽象出来的" },
      { k: "D", t: "顶层数据流图表达了系统的边界" }
    ],
    answer: "C",
    chapter: "C10",
    topic: "C10-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0095",
    type: "single",
    stem: "数据库物理设计的目标是为应用数据提供合适的数据存储结构，同时要保证数据库系统具有良好的性能。下列关于数据库物理设计的说法，错误的是",
    options: [
      { k: "A", t: "数据库物理设计需要考虑数据的存储方式、存取路径和具体的实现细节，还需要考虑数据的加载方式" },
      { k: "B", t: "数据库物理设计一般需要根据数据的存储需求和使用需求确定数据库管理系统的配置参数" },
      { k: "C", t: "数据库物理设计需要权衡系统的时间效率、空间效率、维护代价和各种用户要求，因此可能会产生多个备选方案" },
      { k: "D", t: "在数据库物理设计后期，可以根据实际需要适当降低某些关系模式的规范化程度，以提高查询效率" }
    ],
    answer: "A",
    chapter: "C10",
    topic: "C10-4",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0096",
    type: "single",
    stem: "下列关于数据库系统及相关内容的说法，错误的是",
    options: [
      { k: "A", t: "数据库系统是由计算机软硬件组成的复杂系统，其体系结构与系统硬件平台密切相关" },
      { k: "B", t: "数据库管理系统提供了查询、插入、删除、更新等通用数据操作，但没有提供各种面向具体应用领域的业务处理功能" },
      { k: "C", t: "数据库中的数据是按照一定的数据模型组织和存储的、可供多个用户共享的、具有最小冗余度的相关数据的集合" },
      { k: "D", t: "数据字典记录数据库系统运行时数据库操作情况的日志信息，通常由数据库管理员管理和维护" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0097",
    type: "single",
    stem: "在编写事务时尽量按照同一顺序访问资源，这样做的主要好处是",
    options: [
      { k: "A", t: "提高了系统的事务吞吐率" },
      { k: "B", t: "降低了发生活锁的可能性" },
      { k: "C", t: "提高了事务的并发度" },
      { k: "D", t: "降低了发生死锁的可能性" }
    ],
    answer: "D",
    chapter: "C07",
    topic: "C07-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0098",
    type: "single",
    stem: "下列关于数据库概念模型设计的说法，错误的是",
    options: [
      { k: "A", t: "按照具有相同属性特征原则对客观事物进行分类，在分类的基础上概括命名，得到实体集" },
      { k: "B", t: "分析和定义实体集中的每一个实例，并用有意义的符号或文字分别描述它们" },
      { k: "C", t: "从一个联系的两端（两个方向）确定实体集之间联系的基数，并把联系的基数标注在模型中" },
      { k: "D", t: "要保证一个实体集中定义的每一个属性有意义、不重名" }
    ],
    answer: "B",
    chapter: "C10",
    topic: "C10-2",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0099",
    type: "single",
    stem: "DBAS 总体设计的任务是依据系统规划与分析结果，确定系统总体框架。下列不属于DBAS 总体设计主要内容的是",
    options: [
      { k: "A", t: "DBAS 体系结构设计" },
      { k: "B", t: "业务逻辑概要设计" },
      { k: "C", t: "业务规则初步设计" },
      { k: "D", t: "软硬件选型和配置设计" }
    ],
    answer: "B",
    chapter: "C10",
    topic: "C10-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0100",
    type: "single",
    stem: "在UML 中，下列关于用例模型的说法，正确的是",
    options: [
      { k: "A", t: "用例间的扩展关系用于描述一个已有用例及在其基础上增加新动作形成的用例间的关系" },
      { k: "B", t: "用例代表的是一个完整的功能，是数据和功能的集合" },
      { k: "C", t: "在UML 中，用例用椭圆形表示，位于系统边界的外部" },
      { k: "D", t: "用例间的组合关系用于描述一个用例及扩展用例间的关系" }
    ],
    answer: "A",
    chapter: "C10",
    topic: "C10-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0101",
    type: "single",
    stem: "设有汽车表（汽车号，汽车名，颜色，价格），其中“汽车号”是主码。现要统计每种颜色的汽车的平均价格，只列出平均价格最高的三种颜色的汽车。\n下列语句中能正确完成该查询要求的是",
    options: [
      { k: "A", t: "SELECT TOP 3 颜色, AVG(价格) 平均价格 FROM 汽车表 GROUP BY 颜色 ORDER BY AVG(价格) ASC" },
      { k: "B", t: "SELECT TOP 3 颜色, AVG(价格) 平均价格 FROM 汽车表 GROUP BY 颜色 ORDER BY AVG(价格) DESC" },
      { k: "C", t: "SELECT TOP 3 汽车号, AVG(价格) 平均价格 FROM 汽车表 GROUP BY 颜色 ORDER BY AVG(价格) ASC" },
      { k: "D", t: "SELECT TOP 3 汽车号, AVG(价格) 平均价格 FROM 汽车表 GROUP BY 颜色 ORDER BY AVG(价格) DESC" }
    ],
    answer: "B",
    chapter: "C03",
    topic: "C03-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0102",
    type: "single",
    stem: "设有选课表（学号，课程号，成绩）。现要查询至少选了“C01 ”和“ C02 ”\n两门课程的学生的学号和所选的课程号，有下列查询语句：\nⅠ. SELECT 学号, 课程号 FROM 选课表\nWHERE 课程号\n= 'C01' OR 课程号\n= 'C02'\nⅡ. SELECT 学号, 课程号 FROM 选课表 WHERE 学号IN(\nSELECT 学号 FROM 选课表\nWHERE 课程号\n= 'C01' OR 课程号= 'C02')\nⅢ. SELECT 学号, 课程号 FROM 选课表\nWHERE 学号\nIN(SELECT 学号\nFROM 选课表\nWHERE 课程号\n=\n'C01')\nAND 学号IN(SELECT 学号 FROM 选课表 WHERE 课程号\n= 'C02')\nⅣ. SELECT 学号, 课程号 FROM 选课表 WHERE 课程号= 'C01'\nINTERSECT\nSELECT 学号, 课程号 FROM 选课表 WHERE 课程号\n= 'C02'\n上述语句中，能够实现该查询要求的是",
    options: [
      { k: "A", t: "仅Ⅰ和Ⅱ" },
      { k: "B", t: "仅Ⅱ和Ⅲ" },
      { k: "C", t: "仅Ⅲ和Ⅳ" },
      { k: "D", t: "仅Ⅲ" }
    ],
    answer: "C",
    chapter: "C03",
    topic: "C03-4",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0103",
    type: "single",
    stem: "利用游标机制可以实现对查询结果集的逐行操作。下列关于SQL Server 中游标的说法，错误的是",
    options: [
      { k: "A", t: "每个游标都有一个当前行指针，当游标打开后，当前行指针自动指向结果集的第一行数据" },
      { k: "B", t: "如果在声明游标时未指定INSENSITIVE 选项，则已提交的对基表的更新都会反映在后面的提取操作中" },
      { k: "C", t: "当@@FETCH_STATUS=0 时，表明游标当前行指针已经移出了结果集范围" },
      { k: "D", t: "关闭游标之后，可以通过OPEN 语句再次打开该游标" }
    ],
    answer: "C",
    chapter: "C05",
    topic: "C05-4",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0104",
    type: "single",
    stem: "触发器是一种特殊的存储过程，它是由用户对数据的更改操作自动引发执行的。下列数据库控制中，适于用触发器实现的是",
    options: [
      { k: "A", t: "并发控制" },
      { k: "B", t: "恢复控制" },
      { k: "C", t: "可靠性控制" },
      { k: "D", t: "完整性控制" }
    ],
    answer: "D",
    chapter: "C05",
    topic: "C05-5",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0105",
    type: "single",
    stem: "设有学生表（学号，姓名，所在系）和选课表（学号，课程号，成绩）。现要查询没选课的学生姓名和所在系。下列语句中能够实现该查询要求的是",
    options: [
      { k: "A", t: "SELECT 姓名, 所在系 FROM 学生表a LEFT JOIN 选课表bON a.学号= b.学号 WHERE a.学号IS NULL" },
      { k: "B", t: "SELECT 姓名, 所在系 FROM 学生表a LEFT JOIN 选课表bON a.学号= b.学号 WHERE b.学号IS NULL" },
      { k: "C", t: "SELECT 姓名, 所在系 FROM 学生表a RIGHT JOIN 选课表bON a.学号= b.学号 WHERE a.学号IS NULL" },
      { k: "D", t: "SELECT 姓名, 所在系 FROM 学生表a RIGHT JOIN 选课表bON a.学号= b.学号 WHERE b.学号IS NULL" }
    ],
    answer: "B",
    chapter: "C03",
    topic: "C03-4",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0106",
    type: "single",
    stem: "设在SQL Server 中，有如下创建分区函数的语句：\nCREATE PARTITION FUNCTION myRangePF1(int)\nAS RANGE FOR VALUES(1, 100, 1000) ;\n该分区函数的功能是",
    options: [
      { k: "A", t: "创建2 个分区，分区范围分别为：[1..100]、[101..1000]" },
      { k: "B", t: "创建2 个分区，分区范围分别为：[1..99]、[100..1000]" },
      { k: "C", t: "创建4 个分区，分区范围分别为：<1、[1..99]、[100..999]、＞=1000" },
      { k: "D", t: "创建4 个分区，分区范围分别为：<=1、[2..100]、[101..1000]、＞1000" }
    ],
    answer: "D",
    chapter: "C02",
    topic: "C02-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0107",
    type: "single",
    stem: "设某数据库中有表T1(c1, c2,)，c1, c2 列均为整型类型。设对用户U1 仅执行了如下授权语句：\nGRANT UPDATE ON T1 TO U1 WITH GRANT OPTION\n下列语句中，U1 有权执行的是",
    options: [
      { k: "A", t: "GRANT UPDATE ON T1 TO U2" },
      { k: "B", t: "DELETE FROM T1" },
      { k: "C", t: "INSERT INTO T1 VALUES(1, 2)" },
      { k: "D", t: "UPDATE T1 SET c1 = 5 WHERE c2 = 10" }
    ],
    answer: "A",
    chapter: "C08",
    topic: "C08-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0108",
    type: "single",
    stem: "下列关于SQL Server 中数据库用户的说法，正确的是",
    options: [
      { k: "A", t: "admin 是系统定义的一个数据库用户" },
      { k: "B", t: "除了guest 外，每个数据库用户都必须有对应的登录账户" },
      { k: "C", t: "不能将数据库用户添加到系统定义的数据库级角色中" },
      { k: "D", t: "不能将数据库用户添加到用户定义的角色中" }
    ],
    answer: "B",
    chapter: "C08",
    topic: "C08-2",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0109",
    type: "single",
    stem: "在SQL Server 中，建立索引视图的目的是为了提高数据查询的效率。下列关于索引视图的说法，错误的是",
    options: [
      { k: "A", t: "当很少对基础数据进行更改操作时，适合建立索引视图" },
      { k: "B", t: "索引视图的数据被物理地保存在数据库中，因此建立索引视图会占用更多的存储空间" },
      { k: "C", t: "对于经常执行连接和聚合操作的查询，不适合建立索引视图" },
      { k: "D", t: "如果进行Group By 操作的列具有高基数度的数据聚合，则不适合建立索引视图" }
    ],
    answer: "C",
    chapter: "C06",
    topic: "C06-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0110",
    type: "single",
    stem: "效率低下的SQL 语句往往是导致系统性能不佳的主要原因。设有如下优化系统性能的方法：\nⅠ. 利用存储过程封装频繁使用的SQL 语句\nⅡ. 重新安排数据存储，整理回收碎块\nⅢ. 不要随意使用游标\nⅣ. 合理使用相关子查询\nⅤ. 调整表结构定义以上属于优化SQL 语句执行效率方法的是",
    options: [
      { k: "A", t: "仅Ⅰ、Ⅲ和Ⅳ" },
      { k: "B", t: "仅Ⅰ、Ⅲ和Ⅴ" },
      { k: "C", t: "仅Ⅱ、Ⅳ和Ⅴ" },
      { k: "D", t: "仅Ⅰ、Ⅳ和Ⅴ" }
    ],
    answer: "A",
    chapter: "C06",
    topic: "C06-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0111",
    type: "single",
    stem: "在数据库应用系统的实施、运行和维护阶段有下列工作：\nⅠ. 定义数据库结构\nⅡ. 数据装载\nⅢ. 编写和调试应用程序\nⅣ. 监控数据库运行性能\nⅤ. 数据库的重组和重构\nⅥ. 数据库应用系统功能测试和性能测试以上属于实施阶段工作的是",
    options: [
      { k: "A", t: "仅Ⅰ、Ⅱ、Ⅲ和Ⅴ" },
      { k: "B", t: "仅Ⅰ、Ⅱ、Ⅲ和Ⅵ" },
      { k: "C", t: "仅Ⅱ、Ⅲ、Ⅳ和Ⅵ" },
      { k: "D", t: "仅Ⅱ、Ⅳ、Ⅴ和Ⅵ" }
    ],
    answer: "B",
    chapter: "C10",
    topic: "C10-4",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0112",
    type: "single",
    stem: "关于操作型数据和DSS 型数据特征有如下说法：\nⅠ. 操作型数据更新频率高，对DSS 型数据不做一般意义上的直接更新\nⅡ. 操作型数据对性能要求宽松，DSS 型数据对性能要求高\nⅢ. 操作型数据是详细的，DSS 型数据是综合的\nⅣ. 操作型数据有冗余，DSS 型数据无冗余\nⅤ. 操作型数据处理需求事先可知，有些DSS 型数据处理需求事先不一定明确上述说法正确的是",
    options: [
      { k: "A", t: "仅Ⅰ、Ⅱ和Ⅴ" },
      { k: "B", t: "仅Ⅱ、Ⅲ和Ⅳ" },
      { k: "C", t: "仅Ⅰ、Ⅲ和Ⅴ" },
      { k: "D", t: "仅Ⅲ、Ⅳ和Ⅴ" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-6",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0113",
    type: "single",
    stem: "某商场经营管理系统在运行过程中数据库系统突然发生软故障，数据库管理员发现问题后重启了数据库。重启后，系统业务正常。设重启期间可能有如下操作：\nⅠ. 使用日志文件重做已提交的事务\nⅡ. 对未提交的事务进行回滚\nⅢ. 使用RAID 技术对数据进行恢复\nⅣ. 使用镜像数据库对数据进行恢复\nⅤ. 使用数据库备份对数据进行恢复为了保证数据的一致性，系统可能进行的操作是",
    options: [
      { k: "A", t: "仅Ⅰ" },
      { k: "B", t: "仅Ⅰ和Ⅱ" },
      { k: "C", t: "仅Ⅰ、Ⅱ和Ⅴ" },
      { k: "D", t: "以上都是" }
    ],
    answer: "B",
    chapter: "C09",
    topic: "C09-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0114",
    type: "single",
    stem: "当数据库中某张表的数据量巨大时，可采用人工分割表的方法优化性能。下列有关分割表的说法，错误的是",
    options: [
      { k: "A", t: "水平分割后，得到的表结构相同" },
      { k: "B", t: "水平分割后，查询表中所有数据时需使用JOIN 操作" },
      { k: "C", t: "垂直分割后，所有表中均需保留原有表的主码" },
      { k: "D", t: "当查询表中所有数据时，使用分割表方法会增加查询表达的复杂度" }
    ],
    answer: "B",
    chapter: "C06",
    topic: "C06-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0115",
    type: "single",
    stem: "为了保证数据库系统的连续运行，仅仅依靠数据库系统软件是不能满足需求的，需要从硬件级别对数据库系统进行保护。下列有关数据库硬件容错方案的说法，错误的是",
    options: [
      { k: "A", t: "在数据库服务器的Active-Standby 模式中，共享存储损坏时，数据库将无法对外提供服务" },
      { k: "B", t: "数据库服务器的Active-Standby 模式可以实现一台数据库服务器损坏时快速恢复服务，但数据库服务需要中断一定时间" },
      { k: "C", t: "数据库服务器的Active-Standby 模式一般使用私有网络实现状态检测，依托私有网络一般可以确保不出现“脑裂”现象" },
      { k: "D", t: "在Oracle RAC 架构中，数据库可以同时运行在多台服务器上，可以克服Active-Standby 架构资源浪费的问题" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0116",
    type: "single",
    stem: "在并行数据库中，需要将表拆分到不同的磁盘上。下列最不适合基于划分属性的点查询的一维划分方式是",
    options: [
      { k: "A", t: "轮转法" },
      { k: "B", t: "散列划分" },
      { k: "C", t: "范围划分" },
      { k: "D", t: "散列划分和范围划分" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-6",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0117",
    type: "single",
    stem: "某商场想根据购物记录找出倾向于购买高清电视的顾客所具有的属性特征，\n能够满足此需求的数据挖掘方法是",
    options: [
      { k: "A", t: "关联分析" },
      { k: "B", t: "回归分析" },
      { k: "C", t: "时间序列分析" },
      { k: "D", t: "分类分析" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-6",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0118",
    type: "single",
    stem: "在一个分布式数据库中，表R 被分片为R1 和R2, R1 存储在场地1 上，R2\n存储在场地2 和场地3 上。如果用户编写应用程序时可以直接访问R, 则称该系统具有",
    options: [
      { k: "A", t: "分片透明性" },
      { k: "B", t: "位置透明性" },
      { k: "C", t: "局部数据模型透明性" },
      { k: "D", t: "全局数据模型透明性" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-6",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0119",
    type: "single",
    stem: "XML 数据库是支持对XML 格式文档操作的数据库管理系统。下列关于XML\n数据库的说法，错误的是",
    options: [
      { k: "A", t: "XML 数据库不利于表达层次性数据" },
      { k: "B", t: "XML Enable Database（XEDB）是在原有关系数据库基础上扩充XML 数据处理能力" },
      { k: "C", t: "Native XML Database（NXD）是纯XML 数据库，以XML 文档作为基本的逻辑存储单位" },
      { k: "D", t: "现阶段，很多传统关系数据库系统都对系统进行扩充以支持XML 数据" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-6",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },
  {
    id: "ca0120",
    type: "single",
    stem: "数据集成是数据仓库建立的重要环节，下列关于数据集成的说法，正确的是",
    options: [
      { k: "A", t: "数据集成一般只涉及技术问题，很少涉及管理问题" },
      { k: "B", t: "集成时需要根据数据源的数据模式对数据仓库中的数据格式进行调整" },
      { k: "C", t: "数据集成一般需要把企业里的所有数据都迁移到数据仓库中" },
      { k: "D", t: "数据集成的一个重要目的是合理地组织企业数据，实现企业级数据视图二、填空题" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-6",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 三级数据库技术 样题"]
  },

/* ===================== 十一、全国计算机等级考试（NCRE）四级 数据库原理 样题（共 37 题） ===================== */
  {
    id: "ca0121",
    type: "single",
    stem: "下列关于数据库管理系统的叙述，错误的是",
    options: [
      { k: "A", t: "数据库管理系统是用户和数据库之间的一个接口" },
      { k: "B", t: "数据库管理系统是用于定义、操纵、管理、构建和维护数据库的应用软件" },
      { k: "C", t: "数据库管理系统可以对数据库的数据执行查询和更改操作" },
      { k: "D", t: "数据库管理系统统一管理和控制数据库的建立、运行和维护" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-2",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0122",
    type: "single",
    stem: "在数据库三级模式结构中，外模式的个数",
    options: [
      { k: "A", t: "只有一个" },
      { k: "B", t: "可以有任意多个" },
      { k: "C", t: "与用户个数相同" },
      { k: "D", t: "由设置的系统参数决定" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-5",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0123",
    type: "single",
    stem: "在SQL 中，授予用户权限时，若只允许其具有删除基本表中数据的权限，应授予的权限是",
    options: [
      { k: "A", t: "DROP" },
      { k: "B", t: "ALTER" },
      { k: "C", t: "DELETE" },
      { k: "D", t: "UPDATE" }
    ],
    answer: "C",
    chapter: "C08",
    topic: "C08-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0124",
    type: "single",
    stem: "下列关于关系的叙述，错误的是",
    options: [
      { k: "A", t: "关系中的每个属性都是不可分解的" },
      { k: "B", t: "在关系中元组的顺序是无关紧要的" },
      { k: "C", t: "任意的一个二维表都是一个关系" },
      { k: "D", t: "每一个关系只有一种记录类型" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0125",
    type: "single",
    stem: "在关系数据库系统中，当改变关系的型时，用户程序可以不变，这是数据的",
    options: [
      { k: "A", t: "物理独立性" },
      { k: "B", t: "逻辑独立性" },
      { k: "C", t: "位置独立性" },
      { k: "D", t: "存储独立性" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0126",
    type: "single",
    stem: "设关系R 和关系S 具有相同的元数，且它们相对应的属性的值取自同一个域，则R-(R-S)\n等于",
    options: [
      { k: "A", t: "R ∪S" },
      { k: "B", t: "R ∩S" },
      { k: "C", t: "R × S" },
      { k: "D", t: "R - S" }
    ],
    answer: "B",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0127",
    type: "single",
    stem: "下列关于数据库三级模式结构的叙述，正确的是\nⅠ.数据库三级模式是指外模式、模式和内模式\nⅡ.数据库中只有一个模式和一个内模式\nⅢ.外模式与模式之间的映像实现数据的逻辑独立性\nⅣ.外模式与内模式之间的映像实现数据的物理独立性",
    options: [
      { k: "A", t: "仅Ⅰ和Ⅱ" },
      { k: "B", t: "仅Ⅱ和Ⅲ" },
      { k: "C", t: "仅Ⅲ和Ⅳ" },
      { k: "D", t: "仅Ⅰ、Ⅱ和Ⅲ" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-5",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0128",
    type: "single",
    stem: "设有学生（S）、课程（C）和选课（SC）三个表，各表结构如下（主码用下划线标识）：\nS(SN,SNAME,SEX,AGE)\nC(CN,CNAME,TEACHER)\nSC(SN,CN,GRADE)\n现要授予用户user1 具有查询SC 表和修改成绩列的权限，下列语句正确的是",
    options: [
      { k: "A", t: "GRANT UPDATE(GRADE), SELECT ON TABLE SC TO user1;" },
      { k: "B", t: "GRANT UPDATE(GRADE), SELECT TO user1 ON TABLE SC;" },
      { k: "C", t: "GRANT UPDATE TABLE SC ON(GRADE), SELECT TO user1;" },
      { k: "D", t: "GRANT ON TABLE SC UPDATE(GRADE), SELECT TO user1;" }
    ],
    answer: "A",
    chapter: "C08",
    topic: "C08-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0129",
    type: "single",
    stem: "设有学生（S）、课程（C）和选课（SC）三个表，各表结构如下：\nS(SN,SNAME,SEX,AGE)\nC(CN,CNAME)\nSC(SN,CN,GRADE)\n为提高查询某个学生某门课程成绩的速度，要对SC 表创建唯一索引，则在下列哪个或哪些属性上创建该索引最合适",
    options: [
      { k: "A", t: "S#" },
      { k: "B", t: "C#" },
      { k: "C", t: "GRADE" },
      { k: "D", t: "(S#,C#)" }
    ],
    answer: "D",
    chapter: "C06",
    topic: "C06-2",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0130",
    type: "single",
    stem: "SQL 语言集数据查询、数据修改（插入、删除、更新）、数据定义和数据控制功能于一体，语句ALTER TABLE 能实现的功能是",
    options: [
      { k: "A", t: "数据查询" },
      { k: "B", t: "数据修改" },
      { k: "C", t: "数据定义" },
      { k: "D", t: "数据控制" }
    ],
    answer: "C",
    chapter: "C02",
    topic: "C02-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0131",
    type: "single",
    stem: "下列关于视图的叙述中，正确的是\nⅠ.视图是关系数据库系统提供给用户以多种角度观察数据库中数据的重要机制\nⅡ.把对视图的查询转换为对基本表的查询的过程称为视图的消解\nⅢ.视图是由基本表和（或）其他视图导出的虚表\nⅣ.视图一旦创建，在查询时就可以和基本表一样使用",
    options: [
      { k: "A", t: "仅Ⅰ和Ⅱ" },
      { k: "B", t: "仅Ⅰ、Ⅲ和Ⅳ" },
      { k: "C", t: "仅Ⅱ和Ⅲ" },
      { k: "D", t: "都正确" }
    ],
    answer: "D",
    chapter: "C06",
    topic: "C06-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0132",
    type: "single",
    stem: "设有关系R(A,B,C) ,与SQL 语句:\nselect distinct A, C from R where B = 5\n等价的关系代数表达式是\nⅠ. ∏A , C ( σB = 5 (R))\nⅡ. σB = 5 ( ∏A , C (R))",
    options: [
      { k: "A", t: "都等价" },
      { k: "B", t: "仅Ⅰ" },
      { k: "C", t: "仅Ⅱ" },
      { k: "D", t: "都不等价" }
    ],
    answer: "B",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0133",
    type: "single",
    stem: "下列关于索引结构的叙述，错误的是",
    options: [
      { k: "A", t: "支持对数据进行快速定位的附加的数据结构称为索引" },
      { k: "B", t: "每个索引都是基于文件中的某一个属性来建立的" },
      { k: "C", t: "两种最基本的索引类型是顺序索引和散列索引" },
      { k: "D", t: "一个文件上可以建立多个索引" }
    ],
    answer: "B",
    chapter: "C06",
    topic: "C06-2",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0134",
    type: "single",
    stem: "下列关于缓冲区的叙述，错误的是",
    options: [
      { k: "A", t: "磁盘上所存信息的拷贝一般比缓冲区中的拷贝新" },
      { k: "B", t: "内存缓冲区划分为缓冲块，缓冲块的大小与磁盘块大小相同" },
      { k: "C", t: "负责缓冲区空间分配的子系统称为缓冲区管理器" },
      { k: "D", t: "缓冲区如何替换是缓冲区管理器的重要任务之一" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0135",
    type: "single",
    stem: "下列关于数据存储组织的叙述，错误的是",
    options: [
      { k: "A", t: "采用分槽的页结构可以将大小不同的记录组织在同一个磁盘块中" },
      { k: "B", t: "每个磁盘块的块头中包括有块中记录的个数" },
      { k: "C", t: "块中一条记录如果被删除，它所占用的空间被释放，对应的条目需要置成被删除状态" },
      { k: "D", t: "一个数据库只能映射为一个文件，该文件由底层的操作系统来维护" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0136",
    type: "single",
    stem: "下列关于专门的关系运算的叙述，错误的是",
    options: [
      { k: "A", t: "投影运算是从垂直方向筛选关系的若干属性" },
      { k: "B", t: "投影运算是二元运算" },
      { k: "C", t: "选择运算是从水平方向筛选关系的若干元组" },
      { k: "D", t: "选择运算是一元运算" }
    ],
    answer: "B",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0137",
    type: "single",
    stem: "下列不属于数据库对象的是",
    options: [
      { k: "A", t: "基本表" },
      { k: "B", t: "视图" },
      { k: "C", t: "存储过程" },
      { k: "D", t: "权限" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0138",
    type: "single",
    stem: "如果某关系模式不符合第三范式要求，则可能引起的问题是\nⅠ.数据冗余\nⅡ.查询异常\nⅢ.删除异常\nⅣ.更新异常\nⅤ.插入异常",
    options: [
      { k: "A", t: "仅Ⅰ、Ⅲ和Ⅳ" },
      { k: "B", t: "仅Ⅱ、Ⅲ、Ⅳ和Ⅴ" },
      { k: "C", t: "仅Ⅰ、Ⅲ、Ⅳ和Ⅴ" },
      { k: "D", t: "全部都是" }
    ],
    answer: "C",
    chapter: "C11",
    topic: "C11-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0139",
    type: "single",
    stem: "下列关于数据依赖的叙述，错误的是",
    options: [
      { k: "A", t: "关系模式的规范化问题与数据依赖的概念密切相关" },
      { k: "B", t: "数据依赖是现实世界属性间相互联系的抽象" },
      { k: "C", t: "数据依赖极为普遍地存在于现实世界中" },
      { k: "D", t: "只有两种类型的数据依赖：函数依赖和多值依赖" }
    ],
    answer: "D",
    chapter: "C11",
    topic: "C11-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0140",
    type: "single",
    stem: "下列关于函数依赖的叙述，错误的是",
    options: [
      { k: "A", t: "若X→Y, Y→Z, 则X→Z" },
      { k: "B", t: "若X→Y, Y’⊂Y, 则X→Y’" },
      { k: "C", t: "若X→Y, X’⊂X, 则X’→Y" },
      { k: "D", t: "若X→Y, 则XZ→YZ" }
    ],
    answer: "C",
    chapter: "C11",
    topic: "C11-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0141",
    type: "single",
    stem: "设U 为所有属性，X、Y、Z 为属性集，Z = U - X - Y,下面关于多值依赖的叙述，正确的是\nⅠ. 若X→→Y，则X→Y\nⅡ. 若X→Y,则X→→Y\nⅢ. 若X→→Y，且Y′cY,则X→→Y′\nⅣ. 若X→→Y，则X→→Z\nⅤ. 设XY≤W≤U，若X→→Y 在R(W)上成立，则X→→Y在R(U)上成立",
    options: [
      { k: "A", t: "仅Ⅰ和Ⅲ" },
      { k: "B", t: "仅Ⅱ和Ⅳ" },
      { k: "C", t: "仅Ⅲ和Ⅴ" },
      { k: "D", t: "仅Ⅱ和Ⅴ" }
    ],
    answer: "B",
    chapter: "C11",
    topic: "C11-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0142",
    type: "single",
    stem: "若有关系模式R(X,Y,Z),属性X、Y、Z 都是主属性。下列说法正确的是",
    options: [
      { k: "A", t: "R 肯定属于1NF，但R 不一定属于2NF" },
      { k: "B", t: "R 肯定属于2NF，但R 不一定属于3NF" },
      { k: "C", t: "R 肯定属于3NF，但R 不一定属于BCNF" },
      { k: "D", t: "R 肯定属于BCNF，但R 不一定属于4NF" }
    ],
    answer: "C",
    chapter: "C11",
    topic: "C11-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0143",
    type: "single",
    stem: "下列关于关系模式分解的叙述，错误的是",
    options: [
      { k: "A", t: "若一个关系模式分解保持函数依赖，则该分解一定具有无损连接性" },
      { k: "B", t: "若要求模式分解保持函数依赖，那么模式分解可以达到3NF,但不一定能达到BCNF" },
      { k: "C", t: "若要求模式分解既具有无损连接性，又保持函数依赖，则模式分解可以达到3NF,但不一定能达到BCNF" },
      { k: "D", t: "若要求分解具有无损连接性，那么模式分解一定可以达到BCNF" }
    ],
    answer: "A",
    chapter: "C11",
    topic: "C11-4",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0144",
    type: "single",
    stem: "下列关于E-R 模型向关系模型转换的叙述，错误的是",
    options: [
      { k: "A", t: "一个实体类型转换成一个关系模式，关系的码就是实体的码" },
      { k: "B", t: "一个1:n 联系转换为一个关系模式，关系的码是1:n 联系的1 端实体的码" },
      { k: "C", t: "一个m:n 联系转换为一个关系模式，关系的码为参与联系的两个实体码的组合" },
      { k: "D", t: "三个或三个以上实体间的多元联系转换为一个关系模式，关系的码为参与联系的各实体码的组合" }
    ],
    answer: "B",
    chapter: "C10",
    topic: "C10-3",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0145",
    type: "single",
    stem: "下列关于数据库体系结构的叙述，错误的是",
    options: [
      { k: "A", t: "计算机体系机构的发展变化对数据库体系结构的发展变化有很大的影响" },
      { k: "B", t: "分布式数据库系统中，每个节点都是一个独立的数据库系统" },
      { k: "C", t: "分布式系统的所有问题都是外部的、用户级别的问题" },
      { k: "D", t: "客户程序访问DBMS 通常可以采用ODBC,也可以采用JDBC" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0146",
    type: "single",
    stem: "下列关于对象-关系数据库系统的叙述，错误的是",
    options: [
      { k: "A", t: "对象-关系数据库系统是以关系数据库系统为基础建立的" },
      { k: "B", t: "对象-关系数据库系统的数据库模式的最顶层仍然是关系（表）的集合" },
      { k: "C", t: "对象-关系数据库系统的表仍然是传统意义上的符合第一范式的简单的二维表" },
      { k: "D", t: "对象-关系数据库系统的所有面向对象扩充都在SQL 环境中进行" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0147",
    type: "single",
    stem: "下列关于以数据库服务器为中心的浏览器/服务器结构软件开发的叙述，错误的是",
    options: [
      { k: "A", t: "该结构中数据库服务器与HTTP 服务器紧密相结合" },
      { k: "B", t: "可使用Internet 浏览器的方式来访问数据库" },
      { k: "C", t: "能获得数据库服务器的所有功能，缩短Web 开发过程" },
      { k: "D", t: "以数据库服务器为中心的软件结构主要来自用户的需求，这种结构的核心是浏览器" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0148",
    type: "multiple",
    stem: "下列属于关系数据库系统优点的是",
    options: [
      { k: "A", t: "数据冗余小" },
      { k: "B", t: "数据可以被多个用户共享" },
      { k: "C", t: "不需要文件系统的支持" },
      { k: "D", t: "用户不需要知道数据的存储结构" },
      { k: "E", t: "支持复杂的二维表结构" }
    ],
    answer: "ABD",
    chapter: "C01",
    topic: "C01-1",
    diff: 3,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0149",
    type: "multiple",
    stem: "下列关于关系模式的候选码说法，错误的是",
    options: [
      { k: "A", t: "任意一个候选码都可作为主码" },
      { k: "B", t: "一个关系模式可以有多个候选码" },
      { k: "C", t: "每个候选码只能由一个属性组成" },
      { k: "D", t: "候选码所包含的属性都是主属性" },
      { k: "E", t: "主码都是候选码" }
    ],
    answer: "ABDE",
    chapter: "C11",
    topic: "C11-2",
    diff: 3,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0150",
    type: "multiple",
    stem: "设有关系R(A,B)和S(C,D,A),R.A 是R 的主码,S.C 是S 的主码，S.A 是S 的外码(参照\nR.A)\n下列操作能够正确执行的是",
    options: [
      { k: "A", t: "Insert into S values(3,1,2)" },
      { k: "B", t: "Insert into S values(4,2,5)" },
      { k: "C", t: "Insert into R values(4,1)" },
      { k: "D", t: "Delete from S where C = 1" },
      { k: "E", t: "Delete from R where A = 2" }
    ],
    answer: "ACD",
    chapter: "C04",
    topic: "C04-1",
    diff: 3,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0151",
    type: "multiple",
    stem: "下列关于存储过程的说法，正确的是",
    options: [
      { k: "A", t: "存储过程是在客户端执行的，以方便用户对存储过程的调用" },
      { k: "B", t: "存储过程可以有输入参数和输出参数" },
      { k: "C", t: "存储过程可以分为两类：系统提供的存储过程和用户定义的存储过程" },
      { k: "D", t: "存储过程是为了完成特定功能而汇集成的一组语句" },
      { k: "E", t: "存储过程可以减少客户与服务器之间的数据传输代价，但会降低数据操作效率" }
    ],
    answer: "BCD",
    chapter: "C05",
    topic: "C05-3",
    diff: 3,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0152",
    type: "multiple",
    stem: "下列关于数据库三级模式的说法，正确的是",
    options: [
      { k: "A", t: "数据库的三级模式包括外模式、模式和内模式" },
      { k: "B", t: "一个数据库只有一个模式，但可以有多个外模式和多个内模式" },
      { k: "C", t: "内模式描述了数据的物理结构和存储方式" },
      { k: "D", t: "模式是数据库中全体数据的逻辑结构和特征的描述" },
      { k: "E", t: "外模式是面向每类用户的信息需求设计的" }
    ],
    answer: "ACDE",
    chapter: "C01",
    topic: "C01-5",
    diff: 3,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0153",
    type: "multiple",
    stem: "下列属于易失性存储设备的是",
    options: [
      { k: "A", t: "磁带" },
      { k: "B", t: "光盘" },
      { k: "C", t: "快闪存储器" },
      { k: "D", t: "主存储器" },
      { k: "E", t: "高速缓冲存储器" }
    ],
    answer: "DE",
    chapter: "C01",
    topic: "C01-1",
    diff: 3,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0154",
    type: "multiple",
    stem: "下列属于事务特性的是",
    options: [
      { k: "A", t: "完整性" },
      { k: "B", t: "一致性" },
      { k: "C", t: "隔离性" },
      { k: "D", t: "安全性" },
      { k: "E", t: "持久性" }
    ],
    answer: "BCE",
    chapter: "C07",
    topic: "C07-1",
    diff: 3,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0155",
    type: "multiple",
    stem: "下列关于NoSQL 的说法，正确的是",
    options: [
      { k: "A", t: "在NoSQL 中，可以在不停机的情况下添加额外的节点来应对额外的负载" },
      { k: "B", t: "很多NoSQL 应用不需要可串行化一致性" },
      { k: "C", t: "在NoSQL 中经常采用文件记录的共享方式，以把文件记录的访问负担分布到多个节点上" },
      { k: "D", t: "很多NoSQL 系统支持半结构化和自描述数据，以提高系统的灵活性" },
      { k: "E", t: "为了能高性能地访问数据，很多NoSQL 系统采用对对象的主码进行哈希或范围分区方法" }
    ],
    answer: "ABCDE",
    chapter: "C01",
    topic: "C01-6",
    diff: 3,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0156",
    type: "multiple",
    stem: "下列关于数据仓库的叙述，正确的是",
    options: [
      { k: "A", t: "数据仓库是面向主题" },
      { k: "B", t: "数据仓库中的数据是相对稳定" },
      { k: "C", t: "数据仓库中的数据要满足第三范式要求" },
      { k: "D", t: "数据仓库中的数据是集成的" },
      { k: "E", t: "数据仓库中的数据是反映历史变化的" }
    ],
    answer: "ABDE",
    chapter: "C01",
    topic: "C01-6",
    diff: 3,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },
  {
    id: "ca0157",
    type: "multiple",
    stem: "下列关于视图的叙述，正确的是",
    options: [
      { k: "A", t: "视图是面向用户的信息需求设计的，对应数据库三级模式中的模式" },
      { k: "B", t: "视图是虚表，其数据不物理存储在磁盘上" },
      { k: "C", t: "通过视图可以提高数据的查询效率" },
      { k: "D", t: "所有对视图的操作最终都要转换为对基本表的操作" },
      { k: "E", t: "视图是使用SELECT 语句从一个或多个表（或视图）导出的虚表" }
    ],
    answer: "BDE",
    chapter: "C06",
    topic: "C06-1",
    diff: 3,
    source: ["全国计算机等级考试", "NCRE 四级数据库原理 样题"]
  },


  /* ===================== 十二、国家开放大学 2024 春 数据库运维 期末试题（共 27 题，OCR 转写） ===================== */
  {
    id: "ca0158",
    type: "single",
    stem: "MySQL 数据库运维中系统高可用性，其中年度可服务时间比例“5 个 9”，其年度停机时间大约为（　）。",
    options: [
      { k: "A", t: "87.6h" },
      { k: "B", t: "8.8h" },
      { k: "C", t: "5min" },
      { k: "D", t: "<1min" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0159",
    type: "single",
    stem: "MySQL 数据库中创建表并指定 MyISAM 存储引擎的语句是（　）。",
    options: [
      { k: "A", t: "Create table t_myisam(id int(10) auto_increment, name varchar(10), age int(3), primary key (id));" },
      { k: "B", t: "Create table t_myisam(id int(10) auto_increment, name varchar(10), age int(3), primary key (id)) set engine = MyISAM;" },
      { k: "C", t: "Create table t_myisam(id int(10) auto_increment, name varchar(10), age int(3), primary key (id)), MyISAM;" },
      { k: "D", t: "Create table t_myisam(id int(10) auto_increment, name varchar(10), age int(3), primary key (id)) engine = MyISAM;" }
    ],
    answer: "D",
    chapter: "C02",
    topic: "C02-1",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0160",
    type: "single",
    stem: "SQL 模式（sql_mode）这个设置可以接受多种选项来改变服务器行为，不允许置换存储引擎的选项值是（　）。",
    options: [
      { k: "A", t: "NO_AUTO_CREATE_USER" },
      { k: "B", t: "STRICT_TABLES" },
      { k: "C", t: "NO_ENGINE_SUBSTITUTION" },
      { k: "D", t: "ONLY_FULL_GROUP_BY" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0161",
    type: "single",
    stem: "语句 DELETE FROM stu 表明（　）。",
    options: [
      { k: "A", t: "删除 stu 表中的全部记录" },
      { k: "B", t: "删除基本表 stu" },
      { k: "C", t: "删除基本表 stu 中的列" },
      { k: "D", t: "删除基本表 stu 中的部分行" }
    ],
    answer: "A",
    chapter: "C02",
    topic: "C02-3",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0162",
    type: "single",
    stem: "关于索引正确的说法是（　）。",
    options: [
      { k: "A", t: "使用索引可以提高数据查询速度和数据更新速度" },
      { k: "B", t: "使用索引可以提高数据查询速度，但会降低数据更新速度" },
      { k: "C", t: "使用索引可以提高数据查询速度，对数据更新没有影响" },
      { k: "D", t: "使用索引对数据查询速度和数据更新速度都没有影响" }
    ],
    answer: "B",
    chapter: "C06",
    topic: "C06-2",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0163",
    type: "single",
    stem: "存储用户密码的 MD5 哈希值，一般使用的数据类型是（　）。",
    options: [
      { k: "A", t: "CHAR" },
      { k: "B", t: "VARCHAR" },
      { k: "C", t: "TEXT" },
      { k: "D", t: "BLOB" }
    ],
    answer: "A",
    chapter: "C02",
    topic: "C02-2",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0164",
    type: "single",
    stem: "在 MySQL 的授权表中，记录各个账号在各个数据库上操作权限的权限表是（　）。",
    options: [
      { k: "A", t: "host 权限表" },
      { k: "B", t: "table_priv 权限表" },
      { k: "C", t: "db 权限表" },
      { k: "D", t: "user 权限表" }
    ],
    answer: "C",
    chapter: "C08",
    topic: "C08-3",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0165",
    type: "single",
    stem: "MySQL 服务器安装时，下列说法正确的是（　）。",
    options: [
      { k: "A", t: "数据库内容为空" },
      { k: "B", t: "MySQL 建立一个名为 mysql 的数据库" },
      { k: "C", t: "MySQL 建立一个名为 mysql 的数据库和一个名为 test 的数据库" },
      { k: "D", t: "MySQL 建立一个名为 test 的数据库" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0166",
    type: "single",
    stem: "关于限制 MySQL 账户资源次数，表示限定同时段内该用户账户连接到 MySQL 服务器的最大并发连接数的是（　）。",
    options: [
      { k: "A", t: "max_questions" },
      { k: "B", t: "max_update" },
      { k: "C", t: "max_updates" },
      { k: "D", t: "max_user_connections" }
    ],
    answer: "D",
    chapter: "C08",
    topic: "C08-2",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0167",
    type: "single",
    stem: "下列哪些语句对主键的说明正确？（　）",
    options: [
      { k: "A", t: "主键可重复" },
      { k: "B", t: "主键不唯一" },
      { k: "C", t: "在数据表中的唯一索引" },
      { k: "D", t: "主键用 foreign key 修饰" }
    ],
    answer: "C",
    chapter: "C02",
    topic: "C02-2",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0168",
    type: "single",
    stem: "MySQL 中查询系统变量的命令是（　）。",
    options: [
      { k: "A", t: "show variables" },
      { k: "B", t: "show variable" },
      { k: "C", t: "check variables" },
      { k: "D", t: "check variable" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0169",
    type: "single",
    stem: "使用命令 select into outfile 将数据库 employees 中的数据表 departments 中的数据导出到 D 盘下的 tmp.txt 文件中的命令是（　）。",
    options: [
      { k: "A", t: "SELECT employees.departments INTO OUTFILE \"D:/tmp.txt\"" },
      { k: "B", t: "SELECT * FROM employees.departments INTO OUTFILE \"D:/tmp.txt\"" },
      { k: "C", t: "SELECT employees.departments INTO OUTFILE \"D:\\tmp.txt\"" },
      { k: "D", t: "SELECT * FROM employees.departments INTO OUTFILE \"D:\\tmp.txt\"" }
    ],
    answer: "B",
    chapter: "C03",
    topic: "C03-1",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0170",
    type: "single",
    stem: "以下哪个数据库保存所有的临时表和临时存储过程？（　）",
    options: [
      { k: "A", t: "tempdb 数据库" },
      { k: "B", t: "master 数据库" },
      { k: "C", t: "model 数据库" },
      { k: "D", t: "msdb 数据库" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0171",
    type: "single",
    stem: "MySQL 支持以下哪种情况的子查询优化？（　）",
    options: [
      { k: "A", t: "简单 SELECT 查询中的子查询" },
      { k: "B", t: "带有 GROUP BY、HAVING、聚集函数" },
      { k: "C", t: "使用 ORDER BY 中带有 LIMIT" },
      { k: "D", t: "内表、外表的个数超过 MySQL 支持的最大表的连接数" }
    ],
    answer: "A",
    chapter: "C06",
    topic: "C06-3",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0172",
    type: "single",
    stem: "下列关于复制过滤描述正确的是（　）。",
    options: [
      { k: "A", t: "复制过滤就是对用于复制的数据进行过滤，允许复制服务器上的全部数据" },
      { k: "B", t: "过滤方式包括在主数据库上过滤记录到中继日志中的事件" },
      { k: "C", t: "过滤方式包括在从数据库上过滤记录到二进制日志中的事件" },
      { k: "D", t: "在主数据库上可以使用选项 binlog_do_db 来控制过滤" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0173",
    type: "multiple",
    stem: "数据库系统运维内容包括数据库备份与恢复，其中数据库备份分级包括（　）。",
    options: [
      { k: "A", t: "本地备份" },
      { k: "B", t: "异地备份" },
      { k: "C", t: "同步备份" },
      { k: "D", t: "实时备份" }
    ],
    answer: "ABCD",
    chapter: "C09",
    topic: "C09-2",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0174",
    type: "multiple",
    stem: "在数据库中事务的 ACID 原则中，包含下列哪些内容？（　）",
    options: [
      { k: "A", t: "原子性" },
      { k: "B", t: "一致性" },
      { k: "C", t: "隔离性" },
      { k: "D", t: "持久性" }
    ],
    answer: "ABCD",
    chapter: "C07",
    topic: "C07-1",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0175",
    type: "multiple",
    stem: "MySQL 中，关于各类日志文件叙述正确的是（　）。",
    options: [
      { k: "A", t: "二进制日志会以二进制的形式记录数据库的各种操作，并记录查询语句" },
      { k: "B", t: "错误日志会记录 MySQL 服务器启动、关闭和运行时出错等信息" },
      { k: "C", t: "慢查询日志记录执行时间超过指定时间的各种操作，通过工具分析慢查询日志可以定位 MySQL 服务器性能瓶颈所在" },
      { k: "D", t: "通用查询日志记录 MySQL 服务器的启动和关闭信息、客户端的连接信息、更新数据记录 SQL 语句和查询数据记录 SQL 语句" }
    ],
    answer: "BCD",
    chapter: "C09",
    topic: "C09-1",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0176",
    type: "multiple",
    stem: "外键定义中 ON DELETE 与 ON UPDATE 有几种设置（　）。",
    options: [
      { k: "A", t: "CASCADE" },
      { k: "B", t: "NO ACTION" },
      { k: "C", t: "RESTRICT" },
      { k: "D", t: "SET NULL" }
    ],
    answer: "ABCD",
    chapter: "C02",
    topic: "C02-2",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0177",
    type: "multiple",
    stem: "创建数据库时，下列哪些类型的长度是可以省略的？（　）",
    options: [
      { k: "A", t: "DATE" },
      { k: "B", t: "CHAR" },
      { k: "C", t: "TEXT" },
      { k: "D", t: "INT" }
    ],
    answer: "ACD",
    chapter: "C02",
    topic: "C02-2",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0178",
    type: "multiple",
    stem: "MySQL 中权限的范围可以到数据库或表的权限为（　）。",
    options: [
      { k: "A", t: "select" },
      { k: "B", t: "update" },
      { k: "C", t: "create" },
      { k: "D", t: "drop" }
    ],
    answer: "CD",
    chapter: "C08",
    topic: "C08-3",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0179",
    type: "multiple",
    stem: "用户自定义完整性约束包括以下哪几种约束？（　）",
    options: [
      { k: "A", t: "元组约束" },
      { k: "B", t: "关系间约束" },
      { k: "C", t: "替代键约束" },
      { k: "D", t: "域约束" }
    ],
    answer: "ABD",
    chapter: "C04",
    topic: "C04-5",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0180",
    type: "multiple",
    stem: "基于拷贝文件的恢复说法正确的是（　）。",
    options: [
      { k: "A", t: "在恢复过程中不需要关闭 MySQL 服务器" },
      { k: "B", t: "进行数据库恢复的 MySQL 服务的版本要与备份的 MySQL 服务的版本保持一致" },
      { k: "C", t: "恢复过程中需要备份的配置文件与数据文件" },
      { k: "D", t: "恢复过程中只需要数据文件" }
    ],
    answer: "BC",
    chapter: "C09",
    topic: "C09-2",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0181",
    type: "multiple",
    stem: "以下哪些修改表结构的操作可以通过修改 .frm 文件提升效率？（　）",
    options: [
      { k: "A", t: "修改字段的默认值" },
      { k: "B", t: "修改字段的数据类型" },
      { k: "C", t: "增加/删除字段的 AUTO_INCREMENT 属性" },
      { k: "D", t: "增加/删除/修改 ENUM 的常量值" }
    ],
    answer: "CD",
    chapter: "C02",
    topic: "C02-1",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0182",
    type: "multiple",
    stem: "在 MySQL 复制中，复制模式分为哪几种？（　）",
    options: [
      { k: "A", t: "基于关键字的复制模式" },
      { k: "B", t: "基于语句的复制模式" },
      { k: "C", t: "基于行的复制模式" },
      { k: "D", t: "混合记录模式" }
    ],
    answer: "BCD",
    chapter: "C01",
    topic: "C01-7",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0183",
    type: "short",
    stem: "写出 5 条使用 mysqladmin 命令行工具的语句。",
    answer: "mysqladmin 工具的使用格式：\nmysqladmin [option] command [command …]\n\n1. 查看服务器的状况：\nmysqladmin -uroot -p status;\n2. 显示服务器所有运行的进程：\nmysqladmin -uroot -p processlist;\n3. 结束进程：\nmysqladmin -uroot -p kill idnum;\n4. 使用安全模式关闭数据库：\nmysqladmin -uroot -p shutdown;\n5. 清空线程缓冲池：\nmysqladmin -uroot -p flush-threads",
    chapter: "C01",
    topic: "C01-7",
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0184",
    type: "complex",
    title: "主键唯一性验证",
    stem: "主键唯一性验证（本题 20 分，5 小问）。先在 student 库中建表，再连续插入几条记录，观察主键的唯一性约束会怎样报错。",
    subs: [
      { no: "1", stem: "（1）登入 root 账户并在 student 数据库中创建一个名为 stuinfo 的表，表中字段包括：Stuno、Stuname、Stubir、Stuage。", answer: "mysql -u root -p;\nUSE student;\nCREATE TABLE stuinfo\n(Stuno varchar(10) primary key,\n Stuname varchar(8),\n Stubir datetime,\n Stuage int);" },
      { no: "2", stem: "（2）向 stuinfo 表中添加一条记录，使得对应字段分别为“2019211001”，“David”，“2002-02-05”，17。", answer: "insert into stuinfo values('2019211001','David','2002-02-05',17);" },
      { no: "3", stem: "（3）向 stuinfo 表中添加一条记录，使得对应字段分别为“2019211001”，“Tina”，“2002-05-26”，17。", answer: "insert into stuinfo values('2019211001','Tina','2002-5-26',17);\n会显示：ERROR 1142 (42000): INSERT command denied to user 'dbnormal'@'localhost' for table 'stuinfo'" },
      { no: "4", stem: "（4）向 stuinfo 表中添加一条记录，使得对应字段分别为“2019211002”，“David”，“2002-02-05”，17。", answer: "insert into stuinfo values('2019211002','David','2002-02-05',17);\n（插入成功）" },
      { no: "5", stem: "（5）向 stuinfo 表中添加一条记录，使得对应字段分别为 null，“David”，“2002-02-05”，17。", answer: "insert into stuinfo values(null,'David','2002-02-05',17);\n访问被拒绝：ERROR 1048 (23000): Column 'stuno' cannot be null" }
    ],
    chapter: null,
    topic: null,
    diff: 3,
    source: ["国家开放大学", "2024 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
/* ===================== 十三、国家开放大学 2023 春 数据库运维 期末试题（共 27 题，OCR 转写） ===================== */
  {
    id: "ca0185",
    type: "single",
    stem: "以下哪个选项是关系数据库中外模式的具体体现()。",
    options: [
      { k: "A", t: "索引" },
      { k: "B", t: "视图" },
      { k: "C", t: "存储方式" },
      { k: "D", t: "数据结构" }
    ],
    answer: "B",
    chapter: "C06",
    topic: "C06-1",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0186",
    type: "single",
    stem: "创建用户的命令是（",
    options: [
      { k: "A", t: "join user" },
      { k: "B", t: "create user" },
      { k: "C", t: "create root" },
      { k: "D", t: "mysql user" }
    ],
    answer: "B",
    chapter: "C08",
    topic: "C08-2",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0187",
    type: "single",
    stem: "SQL标准中事务的四种隔离级，MySQL数据库的InnoDB存储引擎中默认采用的",
    options: [
      { k: "A", t: "未提交读(Read Uncommitted)" },
      { k: "B", t: "提交读(Read Committed)" },
      { k: "C", t: "可重复读(Repeatable Read)" },
      { k: "D", t: "可串行化(Serializable)" }
    ],
    answer: "C",
    chapter: "C07",
    topic: "C07-2",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0188",
    type: "single",
    stem: "MySQL中，使用命令行查看二进制文件（filename.number)的命令是（",
    options: [
      { k: "A", t: "SELECT binlog events in filename. number" },
      { k: "B", t: "SHOW binlog in filename. number" },
      { k: "C", t: "SELECT binlog in filename. number" },
      { k: "D", t: "SHOW binlog events in filename. number" }
    ],
    answer: "D",
    chapter: "C09",
    topic: "C09-1",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0189",
    type: "single",
    stem: "MySQL关于表的存储引擎叙述正确的是(",
    options: [
      { k: "A", t: "主机和从机可以是不同类型的存储引擎表" },
      { k: "B", t: "同一数据库中不同的表的数据类型必须相同，且保持一致" },
      { k: "C", t: "一旦表建立时设置存储引擎，后续操作表不能重置新的存储引擎" },
      { k: "D", t: "MySQL中默认的存储引擎是 MyISAM" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0190",
    type: "single",
    stem: "查找数据库中所有的数据表用以下哪一项（",
    options: [
      { k: "A", t: "SHOW DATABASE" },
      { k: "B", t: "SHOW TABLES" },
      { k: "C", t: "SHOW DATABASES" },
      { k: "D", t: "SHOW TABLE" }
    ],
    answer: "B",
    chapter: "C02",
    topic: "C02-1",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0191",
    type: "single",
    stem: "关于视图，不正确的说法是（",
    options: [
      { k: "A", t: "查询一个视图和查询一个基本表没有什么两样" },
      { k: "B", t: "视图中并不存在数据" },
      { k: "C", t: "若一个视图 view_1 由基本表 tl 和 t2 导出,删除 tl 不会对视图 view_1 有影响" },
      { k: "D", t: "更新视图中的数据,本质上更新的是导出该视图的基本表中的数据" }
    ],
    answer: "C",
    chapter: "C06",
    topic: "C06-1",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0192",
    type: "single",
    stem: "（)是用来存储数据库中数据对象的描述信息和数据库管理系统需要的控制信息。",
    options: [
      { k: "A", t: "数据字典" },
      { k: "B", t: "日志" },
      { k: "C", t: "主索引" },
      { k: "D", t: "索引记录" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-5",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0193",
    type: "single",
    stem: "在 MySQL的授权表中，记录各个账号在各个数据库上操作权限的权限表是（).",
    options: [
      { k: "A", t: "host 权限表" },
      { k: "B", t: "table_priv 权限表" },
      { k: "C", t: "db 权限表" },
      { k: "D", t: "user 权限表" }
    ],
    answer: "C",
    chapter: "C08",
    topic: "C08-3",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0194",
    type: "single",
    stem: "MySQL主键规则的规则的描述错误的是（",
    options: [
      { k: "A", t: "一个或多个主键列对应不同行之间的值可以完全相同" },
      { k: "B", t: "每个表必须定义个主键" },
      { k: "C", t: "一个表不能有两个主键" },
      { k: "D", t: "主键的指定应满足最小化原则" }
    ],
    answer: "A",
    chapter: "C02",
    topic: "C02-2",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0195",
    type: "single",
    stem: "数据库中缓冲区写入磁盘使用的算法是(",
    options: [
      { k: "A", t: "FIFO" },
      { k: "B", t: "LFU" },
      { k: "C", t: "ARC" },
      { k: "D", t: "LRU" }
    ],
    answer: "D",
    chapter: "C06",
    topic: "C06-3",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0196",
    type: "single",
    stem: "MySQL中，可以用于备份数据库的命令是(",
    options: [
      { k: "A", t: "mysqlimport" },
      { k: "B", t: "1mysqldump" },
      { k: "C", t: "mysql" },
      { k: "D", t: "copy" }
    ],
    answer: "B",
    chapter: "C09",
    topic: "C09-2",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0197",
    type: "single",
    stem: "以下关于数据库性能监视，错误的说法是（",
    options: [
      { k: "A", t: "数据库性能监视不仅要监视MySQL当前的状态，还需监视OS的状态" },
      { k: "B", t: "Nagios 可以监视操作系统的状态" },
      { k: "C", t: "监视工具可以分为非交互性和交互性" },
      { k: "D", t: "Innotop 和 MyTop 属于非交互性监视工具" }
    ],
    answer: "A",
    chapter: "C06",
    topic: "C06-3",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0198",
    type: "single",
    stem: "有时为了数据统计的方便会建立（)来加速辅助统计量的计算工作。",
    options: [
      { k: "A", t: "影子表" },
      { k: "B", t: "临时表" },
      { k: "C", t: "汇总表" },
      { k: "D", t: "系统变量表" }
    ],
    answer: "C",
    chapter: "C03",
    topic: "C03-3",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0199",
    type: "single",
    stem: "查看复制线程的语句是（",
    options: [
      { k: "A", t: "SHOW PROCESSLIST" },
      { k: "B", t: "SHOW PROCESS" },
      { k: "C", t: "SHOW SLAVE STATUS" },
      { k: "D", t: "上述都不是" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0200",
    type: "multiple",
    stem: "以下属于数据库系统运维的主要内容的是（",
    options: [
      { k: "A", t: "数据库安装与配置" },
      { k: "B", t: "数据库安全性管理" },
      { k: "C", t: "数据库备份与恢复" },
      { k: "D", t: "预防性巡检" }
    ],
    answer: "ABCD",
    chapter: "C10",
    topic: "C10-4",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0201",
    type: "multiple",
    stem: "在 MySQL数据库中，数据库文件的扩展名包括(",
    options: [
      { k: "A", t: ".exe" },
      { k: "B", t: ". myi" },
      { k: "C", t: ".ibd" },
      { k: "D", t: ".frm" }
    ],
    answer: "BCD",
    chapter: "C02",
    topic: "C02-1",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0202",
    type: "multiple",
    stem: "MySQL中,对二进制文件的功能描述正确的是(",
    options: [
      { k: "A", t: "主从数据库通过二进制文件的传递达到主从同步目的" },
      { k: "B", t: "二进制文件可用于数据恢复，通过应用二进制日志文件，能够将数据库恢复到故障发生前的状态" },
      { k: "C", t: "数据库运行过程中的错误信息，也会被记录到二进制文件中，以便数据库恢复正常" }
    ],
    answer: "AB",
    chapter: "C09",
    topic: "C09-1",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0203",
    type: "multiple",
    stem: "在 MySQL 数据库中，下列关于创建数据库表的描述不正确的是（　）。",
    options: [
      { k: "A", t: "在创建表时必须设定列的约束" },
      { k: "B", t: "在删除表的时候通过外键约束连接在一起的表会被一同删除" },
      { k: "C", t: "在创建表时必须设置列类型" },
      { k: "D", t: "通过 CREATE TABLE new_t SELECT * FROM old_t 复制表的同时，表的约束能够一起被复制到新表中" }
    ],
    answer: "ABD",
    chapter: "C02",
    topic: "C02-2",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0204",
    type: "multiple",
    stem: "在MySQL中，下列说法正确的是（",
    options: [
      { k: "A", t: "数据表一旦建立完成就不能修改" },
      { k: "B", t: "建立数据表之前必须先建立表结构" },
      { k: "C", t: "用户在单机上操作的数据就存放在单机上" },
      { k: "D", t: "可以建立多个数据库，但也可以通过限定，使用户只能建立一个数据库" }
    ],
    answer: "BCD",
    chapter: "C02",
    topic: "C02-1",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0205",
    type: "multiple",
    stem: "关于 MySQL列约束的下列描述中正确的有(",
    options: [
      { k: "A", t: "主键约束会影响表的查找操作执行效率，应当谨慎使用" },
      { k: "B", t: "外键约束会影响表的插人操作执行效率，应当谨慎使用" },
      { k: "C", t: "一个表可以声明多个主键列" },
      { k: "D", t: "一个表可以声明多个外键列" }
    ],
    answer: "BD",
    chapter: "C02",
    topic: "C02-2",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0206",
    type: "multiple",
    stem: "下列关于事务日志和二进制日志说法正确的是（)。",
    options: [
      { k: "A", t: "二进制日志记录了对 MySQL数据库中的DML操作" },
      { k: "B", t: "事务日志是InnoDB存储引擎特有的日志" },
      { k: "C", t: "默认情况下事务日志与二进制日志存放的目录是不同的" },
      { k: "D", t: "事务日志与可以使用记事本直接打开，而二进制日志则不能等直接打开" }
    ],
    answer: "AB",
    chapter: "C09",
    topic: "C09-1",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0207",
    type: "multiple",
    stem: "查询代价估算是基于哪些指标进行的（",
    options: [
      { k: "A", t: "I/O代价" },
      { k: "B", t: "GPU代价" },
      { k: "C", t: "网络代价" },
      { k: "D", t: "CPU代价" }
    ],
    answer: "AD",
    chapter: "C06",
    topic: "C06-3",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0208",
    type: "multiple",
    stem: "以下关于CHAR和VARCHAR的区别,说法正确的是(",
    options: [
      { k: "A", t: "CHAR是固定长度，VARCHAR是可变长度" },
      { k: "B", t: "CHAR会占据多余的空间" },
      { k: "C", t: "CHAR最多存放255个字符，VARCHAR最多存放65532个字符" },
      { k: "D", t: "VARCHAR的存取速度快于 CHAR" }
    ],
    answer: "ABC",
    chapter: "C02",
    topic: "C02-2",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0209",
    type: "multiple",
    stem: "在 MySQL 复制中，复制模式分为哪几种（　）。",
    options: [
      { k: "A", t: "基于关键字的复制模式" },
      { k: "B", t: "基于语句的复制模式" },
      { k: "C", t: "基于行的复制模式" },
      { k: "D", t: "混合记录模式" }
    ],
    answer: "BCD",
    chapter: "C01",
    topic: "C01-7",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0210",
    type: "short",
    stem: "最常见的两种存储引擎是 InnoDB 和 MyISAM，叙述两者各自的特点和适用场景。",
    answer: "InnoDB：支持事务处理、支持外键、支持崩溃修复能力和并发控制，不支持全文索引，行锁，默认情况下读操作不产生锁；缺点是读写效率较差，占用的数据空间相对较大。如果需要频繁地更新、删除操作的数据库，也可以选择 InnoDB。\nMyISAM：非事务安全型，不支持外键，为表级锁，支持全文索引，支持数据可压缩，空间和内存使用率低，只缓存索引块、查询速度快；缺点是不支持事务的完整性和并发性。适用于频繁查询操作，主要面向一些 OLAP 数据库应用。",
    chapter: "C01",
    topic: "C01-7",
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
  {
    id: "ca0211",
    type: "complex",
    title: "写出操作语句并说明操作结果",
    stem: "写出如下操作语句，并简要说明操作结果（本题 20 分，5 小问）。",
    subs: [
      { no: "1", stem: "（1）登入 root 账户并在 student 数据库中创建一个名为 stuinfo 的表，表中字段包括：Stuno、Stuname、Stubir、Stuage，其中 Stuno 为主键。", answer: "mysql -u root -p;\nUSE student;\nCREATE TABLE stuinfo\n(Stuno varchar(10) primary key,\n Stuname varchar(8),\n Stubir datetime,\n Stuage int);\n操作结果为创建成功。" },
      { no: "2", stem: "（2）向 stuinfo 表中添加一条记录，使得对应字段分别为“2019211001”，“David”，“2002-02-05”，17。", answer: "insert into stuinfo values('2019211001','David','2002-02-05',17);\n操作结果为插入成功。" },
      { no: "3", stem: "（3）向 stuinfo 表中添加一条记录，使得对应字段分别为“2019211001”，“Tina”，“2002-05-26”，17。", answer: "insert into stuinfo values('2019211001','Tina','2002-5-26',17);\n操作结果为插入失败，会显示：ERROR 1142 (42000): INSERT command denied to user 'dbnormal'@'localhost' for table 'stuinfo'。" },
      { no: "4", stem: "（4）向 stuinfo 表中添加一条记录，使得对应字段分别为“2019211002”，“David”，“2002-02-05”，17。", answer: "insert into stuinfo values('2019211002','David','2002-02-05',17);\n操作结果为插入成功。" },
      { no: "5", stem: "（5）向 stuinfo 表中添加一条记录，使得对应字段分别为 null，“David”，“2002-02-05”，17。", answer: "insert into stuinfo values(null,'David','2002-02-05',17);\n操作结果为插入失败，访问被拒绝：ERROR 1048 (23000): Column 'stuno' cannot be null。" }
    ],
    chapter: null,
    topic: null,
    diff: 3,
    source: ["国家开放大学", "2023 年春季学期期末统一考试 数据库运维（试卷代号 24046）"]
  },
/* ===================== 十四、NCRE 三级 数据库技术 样题「设计与应用题」补录（共 3 题，每题的 5 小问整体成题） ===================== */
  {
    id: "ca0212",
    type: "complex",
    title: "E-R 图与关系模式设计",
    stem: "设某信息管理系统在需求分析阶段已经收集到下列信息：\n学生信息：学号、姓名、性别、出生日期；\n系信息：系号、系名、系办公电话；\n课程信息：课程号、课程名、课程学分；\n教材信息：教材号、教材名、出版社。\n该业务系统有如下规则：\nⅠ. 一个系管理多名学生，每名学生只由一个系管理；\nⅡ. 一本教材仅用于一门课程，一门课程可使用多本教材；\nⅢ. 一名学生可选修多门课程，一门课程可由多名学生选修，学生选修课程要在数据库中记录课程成绩。\n根据上述描述，请完成下列各题。",
    subs: [
      { no: "1", stem: "（1）描述该系统的 ER 图中，包含的实体和联系个数是\nA）4 个实体、2 个一对多联系和 1 个多对多联系\nB）4 个实体、1 个一对多联系和 2 个多对多联系\nC）3 个实体、2 个一对多联系和 1 个多对多联系\nD）3 个实体、1 个一对多联系和 2 个多对多联系", answer: "A" },
      { no: "2", stem: "（2）下列描述“一个系管理多名学生，每名学生只由一个系管理”的 ER 图，正确的是（四个选项为下图 A、B、C、D）", img: "assets/img/mysql/nc3-46-2.png", answer: "B" },
      { no: "3", stem: "（3）下列描述“一名学生可选修多门课程，一门课程可由多名学生选修，学生选修课程要在数据库中记录课程成绩”的 ER 图，正确的是（四个选项为下图 A、B、C、D）", img: "assets/img/mysql/nc3-46-3.png", answer: "C" },
      { no: "4", stem: "（4）根据关系规范化理论，设计该系统包含的关系模式个数最少是\nA）3 个\nB）4 个\nC）5 个\nD）6 个", answer: "C" },
      { no: "5", stem: "（5）将 ER 图转换为关系模式。下列描述“一名学生可选修多门课程，一门课程可由多名学生选修；学生选修的课程要在数据库中记录课程成绩”的满足 3NF 的关系模式，最合适的是\nA）学生（学号，姓名，性别，出生日期），学号为主码；课程（课程号，课程名，课程学分，学号，成绩），（学号，课程号）为主码\nB）学生（学号，姓名，性别，出生日期，课程号，成绩），学号为主码；课程（课程号，课程名，课程学分），课程号为主码\nC）学生（学号，姓名，性别，出生日期），学号为主码；课程（课程号，课程名，课程学分，成绩），课程号为主码\nD）学生（学号，姓名，性别，出生日期），学号为主码；课程（课程号，课程名，课程学分），课程号为主码；选修（学号，课程号，成绩），（学号，课程号）为主码", answer: "D" }
    ],
    chapter: null,
    topic: null,
    diff: 3,
    source: ["NCRE 三级", "全国计算机等级考试三级数据库技术样题"]
  },
  {
    id: "ca0213",
    type: "complex",
    title: "多语句表值函数填空",
    stem: "设在 SQL Server 某数据库中，有图书表（书号，书名，单价）和销售表（书号，销售时间，销售数量），假设单价和销售数量均为 int 类型，书号和书名均为 varchar(50) 类型，销售时间为 datetime 类型。有如下创建统计指定年份中每本书的销售总额的多语句表值函数，请补全语句空白部分。\n\nCREATE 【1】 f_BookProfit( @year int)\n【2】\n@f_BookProfit table (\n  书号 varchar(50),\n  销售总额 int )\nAS\nBEGIN\n  INSERT INTO @f_BookProfit\n  SELECT a.书号，【3】(单价*销售数量)\n  FROM 图书表 a JOIN 销售表 b ON a.书号 = b.书号\n  WHERE year(销售时间) = 【4】\n  【5】 a.书号\n  RETURN\nEND",
    subs: [
      { no: "1", stem: "【1】", answer: "FUNCTION" },
      { no: "2", stem: "【2】", answer: "RETURNS" },
      { no: "3", stem: "【3】", answer: "SUM" },
      { no: "4", stem: "【4】", answer: "@year" },
      { no: "5", stem: "【5】", answer: "GROUP BY" }
    ],
    chapter: null,
    topic: null,
    diff: 3,
    source: ["NCRE 三级", "全国计算机等级考试三级数据库技术样题"]
  },
  {
    id: "ca0214",
    type: "complex",
    title: "数据导入与性能瓶颈判断",
    stem: "某商场新购了一套商品经营管理系统，此系统使用 SQL Server 2008 数据库管理系统。此系统上线运行前，需将商场原有的数据导入到新系统中。原有系统使用 SQL Server 2000，数据结构与新系统不完全一致。为了保证数据一致性，数据导入过程中要求暂停业务且必须在 2 小时内完成。\n\n情况 1：在原有数据导入新系统进行数据初始化的过程中，实施人员发现原有数据量很大，导入数据需要 4 小时，业务无法接受。经分析某工程师认为，数据导入过程中数据库系统 I/O 很高，但导入数据的程序本身对系统资源占用很低。该工程师建议将数据导入过程中的数据库恢复模式从“完整”模式改为“简单”模式以提高数据导入速度；而另一位工程师则认为此方法未必能提高数据导入速度，而且还可能导致数据丢失，不建议使用此方法。\n\n情况 2：在成功导入历史数据后，此系统顺利上线运行。在上线运行的第一周，发现数据库服务器 CPU 使用率很高，达到近 90%，高峰期间达到 100%，且系统内存使用率达到 90%，但系统 I/O 很轻。业务人员反映系统操作速度很慢。为了提高系统运行速度，在不修改应用程序的前提下，两位工程师提出了如下两种不同的解决方法：\nⅠ. 为服务器增加 2 颗 CPU，缓解 CPU 使用率很高的问题。\nⅡ. 为服务器增加一倍内存，缓解内存使用率很高的问题。\n考虑成本，现阶段只能按照一种方案实施。\n\n请判断以下说法是否正确（A）正确　B）不正确）。",
    subs: [
      { no: "1", stem: "（1）在情况 1 中，数据导入程序不是导致数据初始化速度慢的原因。\nA）正确\nB）不正确", answer: "A" },
      { no: "2", stem: "（2）在情况 1 中，数据库系统 I/O 很高，是数据初始化速度慢的主要原因。\nA）正确\nB）不正确", answer: "A" },
      { no: "3", stem: "（3）在情况 1 中，工程师提出的方案可以提高导入速度，但存在数据丢失的风险。\nA）正确\nB）不正确", answer: "B" },
      { no: "4", stem: "（4）在情况 2 中，内存使用率 90%，所以系统性能瓶颈是内存。\nA）正确\nB）不正确", answer: "B" },
      { no: "5", stem: "（5）在情况 2 中，CPU 使用率很高，所以使用方案Ⅰ更合理。\nA）正确\nB）不正确", answer: "A" }
    ],
    chapter: null,
    topic: null,
    diff: 3,
    source: ["NCRE 三级", "全国计算机等级考试三级数据库技术样题"]
  },
/* ===================== 十五、外部公开题源补充（人大《数据库系统概论》课程题库 + 清华社《数据库系统》教材习题，共 72 题） ===================== */
  {
    id: "ca0215",
    type: "single",
    stem: "在数据库中存储的是（　）。",
    options: [
      { k: "A", t: "数据" },
      { k: "B", t: "数据模型" },
      { k: "C", t: "数据以及数据之间的联系" },
      { k: "D", t: "信息" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 1 章 数据库概述"]
  },
  {
    id: "ca0216",
    type: "single",
    stem: "在关系数据库系统中，当关系的类型改变时，用户程序也可以不变，这是（　）。",
    options: [
      { k: "A", t: "数据的物理独立性" },
      { k: "B", t: "数据的逻辑独立性" },
      { k: "C", t: "数据的位置独立性" },
      { k: "D", t: "数据的存储独立性" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 1 章 数据库概述"]
  },
  {
    id: "ca0217",
    type: "single",
    stem: "在数据库系统中，同一个外模式（　）。",
    options: [
      { k: "A", t: "只能被一个用户的一个应用程序使用" },
      { k: "B", t: "不能被一个用户的多个应用程序使用" },
      { k: "C", t: "可以被同一个用户的多个应用程序使用" },
      { k: "D", t: "可以被所有用户的应用程序使用" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-5",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 1 章 数据库概述"]
  },
  {
    id: "ca0218",
    type: "single",
    stem: "在数据管理技术的发展过程中，经历了人工管理阶段、文件系统阶段和数据库系统阶段。在这几个阶段中，数据独立性最高的阶段是（　）。",
    options: [
      { k: "A", t: "数据库系统阶段" },
      { k: "B", t: "文件系统阶段" },
      { k: "C", t: "人工管理阶段" },
      { k: "D", t: "数据项管理阶段" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-5",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 1 章 数据库概述"]
  },
  {
    id: "ca0219",
    type: "single",
    stem: "下列 4 项中，不属于数据库特点的是（　）。",
    options: [
      { k: "A", t: "数据共享" },
      { k: "B", t: "数据完整性" },
      { k: "C", t: "数据冗余很高" },
      { k: "D", t: "数据独立性高" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 1 章 数据库概述"]
  },
  {
    id: "ca0220",
    type: "single",
    stem: "DBMS 对数据库中数据进行查询、插入、修改和删除操作的功能称为（　）。",
    options: [
      { k: "A", t: "数据定义功能" },
      { k: "B", t: "数据管理功能" },
      { k: "C", t: "数据操纵功能" },
      { k: "D", t: "数据控制功能" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-2",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 1 章 数据库概述"]
  },
  {
    id: "ca0221",
    type: "single",
    stem: "SQL Server 2005 有 4 个系统数据库，下列不是系统数据库的为（　）。",
    options: [
      { k: "A", t: "master" },
      { k: "B", t: "pubs" },
      { k: "C", t: "model" },
      { k: "D", t: "msdb" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 1 章 数据库概述"]
  },
  {
    id: "ca0222",
    type: "single",
    stem: "数据库（DB）、数据库系统（DBS）和数据库管理系统（DBMS）之间的关系是（　）。",
    options: [
      { k: "A", t: "DB 包括 DBS 和 DBMS" },
      { k: "B", t: "DBS 包括 DB 和 DBMS" },
      { k: "C", t: "DBMS 包括 DB 和 DBS" },
      { k: "D", t: "三者属于平级关系" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-2",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 1 章 数据库概述"]
  },
  {
    id: "ca0223",
    type: "single",
    stem: "对关系模型叙述错误的是（　）。",
    options: [
      { k: "A", t: "建立在严格的数学理论、集合论和谓词演算公式的基础之上" },
      { k: "B", t: "微机 DBMS 绝大部分采取关系数据模型" },
      { k: "C", t: "用二维表表示关系模型是其一大特点" },
      { k: "D", t: "不具有连接操作的 DBMS 也可以是关系数据库系统" }
    ],
    answer: "D",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0224",
    type: "single",
    stem: "在关系模型中，候选码（　）。",
    options: [
      { k: "A", t: "可由多个任意属性组成" },
      { k: "B", t: "至多由一个属性组成" },
      { k: "C", t: "可由一个或多个其值能唯一标识该关系模式中任何元组的属性组成" },
      { k: "D", t: "以上都不是" }
    ],
    answer: "C",
    chapter: "C11",
    topic: "C11-2",
    diff: 3,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0225",
    type: "single",
    stem: "同一个关系模型的任意两个元组值（　）。",
    options: [
      { k: "A", t: "不能全同" },
      { k: "B", t: "可全同" },
      { k: "C", t: "必须全同" },
      { k: "D", t: "以上都不是" }
    ],
    answer: "A",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0226",
    type: "single",
    stem: "数据库的网状模型应满足的条件是（　）。",
    options: [
      { k: "A", t: "允许一个以上的无双亲，也允许一个结点有一个双亲" },
      { k: "B", t: "必须有两个以上的结点" },
      { k: "C", t: "有且仅有一个结点无双亲，其余结点都只有一个双亲" },
      { k: "D", t: "每个结点有且仅有一个双亲" }
    ],
    answer: "A",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0227",
    type: "single",
    stem: "层次模型不能直接表示（　）。",
    options: [
      { k: "A", t: "1:1 关系" },
      { k: "B", t: "1:m 关系" },
      { k: "C", t: "m:n 关系" },
      { k: "D", t: "1:1 和 1:m 关系" }
    ],
    answer: "C",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0228",
    type: "single",
    stem: "在层次模型、网状模型中，起导航数据作用的是（　）。",
    options: [
      { k: "A", t: "指针" },
      { k: "B", t: "关键码" },
      { k: "C", t: "DD" },
      { k: "D", t: "索引" }
    ],
    answer: "A",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0229",
    type: "single",
    stem: "非关系模型中数据结构的基本单位是（　）。",
    options: [
      { k: "A", t: "两个记录型间的联系" },
      { k: "B", t: "记录" },
      { k: "C", t: "基本层次联系" },
      { k: "D", t: "实体间多对多的联系" }
    ],
    answer: "C",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0230",
    type: "single",
    stem: "（）属于信息世界的模型，实际上是现实世界到机器世界的一个中间层次（　）。",
    options: [
      { k: "A", t: "数据模型" },
      { k: "B", t: "概念模型" },
      { k: "C", t: "E-R 图" },
      { k: "D", t: "关系模型" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0231",
    type: "single",
    stem: "一个车间只能有一名车间主任，一个职工也只能在一个车间当主任。那么车间和车间主任之间的联系是（　）。",
    options: [
      { k: "A", t: "一对一联系" },
      { k: "B", t: "一对多联系" },
      { k: "C", t: "多对多联系" },
      { k: "D", t: "多对一联系" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0232",
    type: "single",
    stem: "现实世界中事物的一般特性在信息世界中称为（　）。",
    options: [
      { k: "A", t: "实体" },
      { k: "B", t: "实体键" },
      { k: "C", t: "属性" },
      { k: "D", t: "关系键" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0233",
    type: "single",
    stem: "用二维表结构表示实体以及实体间联系的数据模型为（　）。",
    options: [
      { k: "A", t: "网状模型" },
      { k: "B", t: "层次模型" },
      { k: "C", t: "关系模型" },
      { k: "D", t: "面向对象模型" }
    ],
    answer: "C",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0234",
    type: "single",
    stem: "关系数据库中能唯一标识元组的属性称为（　）。",
    options: [
      { k: "A", t: "唯一性的属性" },
      { k: "B", t: "分量" },
      { k: "C", t: "关系的唯一性" },
      { k: "D", t: "关键字" }
    ],
    answer: "D",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0235",
    type: "single",
    stem: "在关系模型中，表中的一行称为一个（　）。",
    options: [
      { k: "A", t: "主键" },
      { k: "B", t: "元组" },
      { k: "C", t: "属性" },
      { k: "D", t: "主码" }
    ],
    answer: "B",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 2 章 数据模型"]
  },
  {
    id: "ca0236",
    type: "single",
    stem: "当关系有多个候选键时，则选定一个作为主键，但若主键为全键时应包含（　）。",
    options: [
      { k: "A", t: "单个属性" },
      { k: "B", t: "两个属性" },
      { k: "C", t: "多个属性" },
      { k: "D", t: "全部属性" }
    ],
    answer: "D",
    chapter: "C11",
    topic: "C11-2",
    diff: 3,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0237",
    type: "single",
    stem: "在基本的关系中，下列说法正确的是（　）。",
    options: [
      { k: "A", t: "行列顺序有关" },
      { k: "B", t: "属性名允许重名" },
      { k: "C", t: "任意两个元组不允许重复" },
      { k: "D", t: "列是非同质的" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0238",
    type: "single",
    stem: "关系代数的 5 个基本操作是（　）。",
    options: [
      { k: "A", t: "并、交、差、笛卡尔积、除法" },
      { k: "B", t: "并、交、笛卡尔积、选取、除法" },
      { k: "C", t: "并、交、选取、投影、除法" },
      { k: "D", t: "并、差、选取、笛卡尔积、投影" }
    ],
    answer: "D",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0239",
    type: "single",
    stem: "关系代数的 4 个组合操作是（　）。",
    options: [
      { k: "A", t: "交、连接、自然连接、除法" },
      { k: "B", t: "投影、连接、选取、除法" },
      { k: "C", t: "投影、自然连接、选取、除法" },
      { k: "D", t: "投影、自然连接、选取、连接" }
    ],
    answer: "A",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0240",
    type: "single",
    stem: "4 元关系 R 为 R(A,B,C,D)，则（　）。",
    options: [
      { k: "A", t: "π(A,C)(R) 为取属性值为 A、C 的两列组成" },
      { k: "B", t: "π(1,3)(R) 为取属性值为 1、3 的两列组成" },
      { k: "C", t: "π(A,C)(R) 与 π(1,3)(R) 是等价的" },
      { k: "D", t: "π(A,C)(R) 与 π(1,3)(R) 是不等价的" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0241",
    type: "single",
    stem: "在关系 R(R#, RN, S#) 和 S(S#, SN, SD) 中，R 的主键是 R#，S 的主键是 S#，则 S# 在 R 中称为（　）。",
    options: [
      { k: "A", t: "外键" },
      { k: "B", t: "候选键" },
      { k: "C", t: "主键" },
      { k: "D", t: "全键" }
    ],
    answer: "A",
    chapter: "C02",
    topic: "C02-2",
    diff: 3,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0242",
    type: "single",
    stem: "有一个关系：学生(学号，姓名，系别)，规定“学号”属性取值是 8 个数字组成的字符串，这一规则属于（　）。",
    options: [
      { k: "A", t: "实体完整性约束" },
      { k: "B", t: "参照完整性约束" },
      { k: "C", t: "用户定义完整性约束" },
      { k: "D", t: "关键字完整性约束" }
    ],
    answer: "C",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0243",
    type: "single",
    stem: "自然连接是一种特殊的等值连接。一般情况下，当对关系 R 和 S 使用自然连接时，要求 R 和 S 含有一个或多个共有的（　）。",
    options: [
      { k: "A", t: "元组" },
      { k: "B", t: "行" },
      { k: "C", t: "记录" },
      { k: "D", t: "属性" }
    ],
    answer: "D",
    chapter: "C03",
    topic: "C03-4",
    diff: 3,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0244",
    type: "single",
    stem: "在关系代数的专门关系运算中，从表中选出满足某种条件的元组的操作称为（　）。",
    options: [
      { k: "A", t: "投影" },
      { k: "B", t: "连接" },
      { k: "C", t: "选择" },
      { k: "D", t: "扫描" }
    ],
    answer: "C",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0245",
    type: "single",
    stem: "设关系 R 与关系 S 具有相同的目，且相对应的属性取自同一个域，则 R-(R-S) 等价于（　）。",
    options: [
      { k: "A", t: "R∪S" },
      { k: "B", t: "R∩S" },
      { k: "C", t: "R×S" },
      { k: "D", t: "R-S" }
    ],
    answer: "B",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0246",
    type: "single",
    stem: "要控制两个表中数据的完整性和一致性可以设置“参照完整性”，要求这两个表是（　）。",
    options: [
      { k: "A", t: "同一个数据库中的两个表" },
      { k: "B", t: "不同数据库中的两个表" },
      { k: "C", t: "两个任意表" },
      { k: "D", t: "不同系统数据库中的两个表" }
    ],
    answer: "A",
    chapter: "C04",
    topic: "C04-5",
    diff: 2,
    source: ["清华社教材习题", "数据库系统 教材习题 第 3 章 关系数据库的基本理论"]
  },
  {
    id: "ca0247",
    type: "single",
    stem: "完整描述数据模型有三个要素，以下不属于这三个要素的是（　）。",
    options: [
      { k: "A", t: "数据约束" },
      { k: "B", t: "数据操作" },
      { k: "C", t: "数据结构" },
      { k: "D", t: "数据分类" }
    ],
    answer: "D",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0248",
    type: "single",
    stem: "关系模型是用（）描述数据（　）。",
    options: [
      { k: "A", t: "层次模型" },
      { k: "B", t: "二维表" },
      { k: "C", t: "网状模型" },
      { k: "D", t: "E-R模型" }
    ],
    answer: "B",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0249",
    type: "single",
    stem: "数据库系统的体系结构是数据库系统的总体框架，一般来说数据库系统应具有三级模式体系结构，它们是（　）。",
    options: [
      { k: "A", t: "外模式、模式和内模式" },
      { k: "B", t: "子模式、用户模式和存储模式" },
      { k: "C", t: "模式、子模式和概念模式" },
      { k: "D", t: "子模式、模式和用户模式" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-5",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0250",
    type: "single",
    stem: "数据库管理系统与操作系统、应用软件的层次关系从核心到外围依次是（　）。",
    options: [
      { k: "A", t: "DBMS、OS、应用软件" },
      { k: "B", t: "DBMS、应用软件、OS" },
      { k: "C", t: "OS、DBMS、应用软件" },
      { k: "D", t: "OS、应用软件、DBMS" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-2",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0251",
    type: "single",
    stem: "下列关于数据库系统特点的叙述中，正确的一项是（　）。",
    options: [
      { k: "A", t: "各类用户程序均可随意地使用数据库中的各种数据" },
      { k: "B", t: "数据库系统中概念模式改变，则需将与其有关的子模式做相应改变，否则用户程序需改写" },
      { k: "C", t: "数据库系统的存储模式如有改变，概念模式无需改动" },
      { k: "D", t: "数据一致性是指数据库中数据类型的一致" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0252",
    type: "single",
    stem: "（）是数据库中存储的基本对象（　）。",
    options: [
      { k: "A", t: "数字" },
      { k: "B", t: "文字" },
      { k: "C", t: "数据" },
      { k: "D", t: "表" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0253",
    type: "single",
    stem: "下述（）不是DBA数据库管理员的职责（　）。",
    options: [
      { k: "A", t: "完整性约束说明" },
      { k: "B", t: "定义数据库模式" },
      { k: "C", t: "数据库安全" },
      { k: "D", t: "数据库管理系统设计" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0254",
    type: "single",
    stem: "概念模型是现实世界的第一层抽象，这一类模型中最著名的模型是（　）。",
    options: [
      { k: "A", t: "层次模型" },
      { k: "B", t: "关系模型" },
      { k: "C", t: "网状模型" },
      { k: "D", t: "实体-关系模型" }
    ],
    answer: "D",
    chapter: "C10",
    topic: "C10-2",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0255",
    type: "single",
    stem: "传统的数据模型分类，数据库系统可以分为三种类型（　）。",
    options: [
      { k: "A", t: "大型、中型和小型" },
      { k: "B", t: "西文、中文和兼容" },
      { k: "C", t: "层次、网状和关系" },
      { k: "D", t: "数据、图形和多媒体" }
    ],
    answer: "C",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0256",
    type: "single",
    stem: "（）的存取路径对用户透明，从而具有更高的数据独立性、更好的安全保密性，也简化了程序员的工作和数据库开发建立的工作（　）。",
    options: [
      { k: "A", t: "网状模型" },
      { k: "B", t: "关系模型" },
      { k: "C", t: "层次模型" },
      { k: "D", t: "其他选项均正确" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-5",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0257",
    type: "single",
    stem: "模式和外模式的对应关系是（　）。",
    options: [
      { k: "A", t: "多对多" },
      { k: "B", t: "一对多" },
      { k: "C", t: "多对一" },
      { k: "D", t: "一对一" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-5",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0258",
    type: "single",
    stem: "长期存储在计算机内、有组织的、可共享的大量数据的集合是（　）。",
    options: [
      { k: "A", t: "数据" },
      { k: "B", t: "数据库" },
      { k: "C", t: "数据库管理系统" },
      { k: "D", t: "数据库系统" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0259",
    type: "single",
    stem: "能唯一标识实体的是（　）。",
    options: [
      { k: "A", t: "属性" },
      { k: "B", t: "联系" },
      { k: "C", t: "字段" },
      { k: "D", t: "码" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0260",
    type: "single",
    stem: "ER 图是描述（）的工具（　）。",
    options: [
      { k: "A", t: "物理模型" },
      { k: "B", t: "逻辑模型" },
      { k: "C", t: "层次模型" },
      { k: "D", t: "概念模型" }
    ],
    answer: "D",
    chapter: "C10",
    topic: "C10-2",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0261",
    type: "single",
    stem: "下述关于数据库系统的正确叙述是（　）。",
    options: [
      { k: "A", t: "数据库系统减少了数据冗余" },
      { k: "B", t: "数据库系统避免了一切冗余" },
      { k: "C", t: "数据库系统中数据的一致性是指数据类型一致" },
      { k: "D", t: "数据库系统比文件系统能管理更多的数据" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0262",
    type: "single",
    stem: "数据库中各种操作的执行是通过（）来完成的（　）。",
    options: [
      { k: "A", t: "DB" },
      { k: "B", t: "DBS" },
      { k: "C", t: "DBMS" },
      { k: "D", t: "DBA" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0263",
    type: "single",
    stem: "一个关系只有一个（　）。",
    options: [
      { k: "A", t: "候选码" },
      { k: "B", t: "外码" },
      { k: "C", t: "超码" },
      { k: "D", t: "主码" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0264",
    type: "single",
    stem: "关系模型中，一个码是（　）。",
    options: [
      { k: "A", t: "可以由多个任意属性组成" },
      { k: "B", t: "至多由一个属性组成" },
      { k: "C", t: "由一个或多个属性组成，其值能够惟一标识关系中一个元组" },
      { k: "D", t: "以上都不是" }
    ],
    answer: "C",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0265",
    type: "single",
    stem: "现有如下关系： 患者（患者编号，患者姓名，性别，出生日期，所在单位） 医疗（患者编号，医生编号，医生姓名，诊断日期，诊断结果） 其中，医疗关系中的外码是（　）。",
    options: [
      { k: "A", t: "患者编号" },
      { k: "B", t: "患者姓名" },
      { k: "C", t: "患者编号和患者姓名" },
      { k: "D", t: "医生编号和患者编号" }
    ],
    answer: "A",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0266",
    type: "single",
    stem: "关系代数运算是以（）为基础的运算（　）。",
    options: [
      { k: "A", t: "关系运算" },
      { k: "B", t: "谓词演算" },
      { k: "C", t: "集合运算" },
      { k: "D", t: "代数运算" }
    ],
    answer: "C",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0267",
    type: "single",
    stem: "关系数据库管理系统应能实现的专门关系运算包括（　）。",
    options: [
      { k: "A", t: "排序、索引、统计" },
      { k: "B", t: "选择、投影、连接" },
      { k: "C", t: "关联、更新、排序" },
      { k: "D", t: "显示、打印、制表" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-2",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0268",
    type: "single",
    stem: "五种基本关系代数运算是（　）。",
    options: [
      { k: "A", t: "∪ － × σ π" },
      { k: "B", t: "∪ － σ π" },
      { k: "C", t: "∪ ∩ × σ π" },
      { k: "D", t: "∪ ∩ σ π" }
    ],
    answer: "A",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0269",
    type: "single",
    stem: "关系数据库中的投影操作是指从关系中（　）。",
    options: [
      { k: "A", t: "抽出特定记录" },
      { k: "B", t: "抽出特定字段" },
      { k: "C", t: "建立相应的影像" },
      { k: "D", t: "建立相应的图形" }
    ],
    answer: "B",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0270",
    type: "single",
    stem: "从一个数据库文件中取出满足某个条件的所有记录形成一个新的数据库文件的操作是（）操作（　）。",
    options: [
      { k: "A", t: "投影" },
      { k: "B", t: "连接" },
      { k: "C", t: "选择" },
      { k: "D", t: "复制" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0271",
    type: "single",
    stem: "关系代数中的连接操作是由（）操作组合而成（　）。",
    options: [
      { k: "A", t: "选择和投影" },
      { k: "B", t: "选择和笛卡尔积" },
      { k: "C", t: "投影、选择、笛卡尔积" },
      { k: "D", t: "投影和笛卡尔积" }
    ],
    answer: "B",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0272",
    type: "single",
    stem: "一般情况下，当对关系R和S进行自然连接时，要求R和S含有一个或者多个共有的（　）。",
    options: [
      { k: "A", t: "记录" },
      { k: "B", t: "行" },
      { k: "C", t: "属性" },
      { k: "D", t: "元组" }
    ],
    answer: "C",
    chapter: "C03",
    topic: "C03-4",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0273",
    type: "single",
    stem: "假设有关系R和S，关系代数表达式R－（R－S）表示的是（　）。",
    options: [
      { k: "A", t: "R∩S" },
      { k: "B", t: "R∪S" },
      { k: "C", t: "R－S" },
      { k: "D", t: "R×S" }
    ],
    answer: "A",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0274",
    type: "single",
    stem: "下面的选项不是关系数据库基本特征的是（　）。",
    options: [
      { k: "A", t: "不同的列应有不同的数据类型" },
      { k: "B", t: "不同的列应有不同的列名" },
      { k: "C", t: "与行的次序无关" },
      { k: "D", t: "与列的次序无关" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0275",
    type: "single",
    stem: "规范化理论是关系数据库进行逻辑设计的理论依据，根据这个理论，关系数据库中的关系必须满足：每一个属性都是（　）。",
    options: [
      { k: "A", t: "长度不变的" },
      { k: "B", t: "不可分解的" },
      { k: "C", t: "互相关联的" },
      { k: "D", t: "互不相关的" }
    ],
    answer: "B",
    chapter: "C11",
    topic: "C11-3",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0276",
    type: "single",
    stem: "已知关系模式R（A，B，C，D，E）及其上的函数依赖集合F＝{A→D，B→C，E→A }，该关系模式的候选码是（　）。",
    options: [
      { k: "A", t: "AB" },
      { k: "B", t: "BE" },
      { k: "C", t: "CD" },
      { k: "D", t: "DE" }
    ],
    answer: "B",
    chapter: "C11",
    topic: "C11-1",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0277",
    type: "single",
    stem: "关系模式中，满足2NF的模式（　）。",
    options: [
      { k: "A", t: "可能是1NF" },
      { k: "B", t: "必定是1NF" },
      { k: "C", t: "必定是3NF" },
      { k: "D", t: "必定是BCNF" }
    ],
    answer: "B",
    chapter: "C11",
    topic: "C11-3",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0278",
    type: "single",
    stem: "消除了部分函数依赖的1NF的关系模式，必定是（　）。",
    options: [
      { k: "A", t: "1NF" },
      { k: "B", t: "2NF" },
      { k: "C", t: "3NF" },
      { k: "D", t: "BCNF" }
    ],
    answer: "B",
    chapter: "C11",
    topic: "C11-3",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0279",
    type: "single",
    stem: "关系模式的候选码可以有1个或多个，而主码有（　）。",
    options: [
      { k: "A", t: "多个" },
      { k: "B", t: "0个" },
      { k: "C", t: "1个" },
      { k: "D", t: "1个或多个" }
    ],
    answer: "C",
    chapter: "C11",
    topic: "C11-2",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0280",
    type: "single",
    stem: "候选码的属性可以有（　）。",
    options: [
      { k: "A", t: "多个" },
      { k: "B", t: "0个" },
      { k: "C", t: "1个" },
      { k: "D", t: "1个或多个" }
    ],
    answer: "D",
    chapter: "C11",
    topic: "C11-2",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0281",
    type: "single",
    stem: "设U是所有属性的集合，X、Y、Z都是U的子集，且Z＝U－X－Y。下面关于多值依赖的叙述中，不正确的是（　）。",
    options: [
      { k: "A", t: "若X→→Y，则X→→Z" },
      { k: "B", t: "若X→Y，则X→→Y" },
      { k: "C", t: "若X→→Y，且Y′∈Y，则X→→Y′" },
      { k: "D", t: "若Z＝Φ，则X→→Y" }
    ],
    answer: "C",
    chapter: "C11",
    topic: "C11-3",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0282",
    type: "single",
    stem: "关系数据库规范化是为了解决关系数据库中（）的问题而引入的（　）。",
    options: [
      { k: "A", t: "提高查询速度" },
      { k: "B", t: "插入、删除异常和数据冗余" },
      { k: "C", t: "保证数据的安全性和完整性" }
    ],
    answer: "B",
    chapter: "C11",
    topic: "C11-3",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0283",
    type: "single",
    stem: "学生表（id，name，sex，age，depart_id，depart_name），存在的函数依赖是id→{name，sex，age，depart_id}； dept_id→dept_name，其满足（　）。",
    options: [
      { k: "A", t: "1NF" },
      { k: "B", t: "2NF" },
      { k: "C", t: "3NF" },
      { k: "D", t: "BCNF" }
    ],
    answer: "B",
    chapter: "C11",
    topic: "C11-1",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0284",
    type: "single",
    stem: "设有关系模式R（S，D，M），其函数依赖集：F＝{S→D，D→M}，则关系模式R的规范化程度最高达到（　）。",
    options: [
      { k: "A", t: "1NF" },
      { k: "B", t: "2NF" },
      { k: "C", t: "3NF" },
      { k: "D", t: "BCNF" }
    ],
    answer: "B",
    chapter: "C11",
    topic: "C11-3",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0285",
    type: "single",
    stem: "设有关系模式R（A，B，C，D），其数据依赖集：F＝{（A，B）→C，C→D}，则关系模式R的规范化程度最高达到（　）。",
    options: [
      { k: "A", t: "1NF" },
      { k: "B", t: "2NF" },
      { k: "C", t: "3NF" },
      { k: "D", t: "BCNF" }
    ],
    answer: "B",
    chapter: "C11",
    topic: "C11-3",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
  {
    id: "ca0286",
    type: "single",
    stem: "X→Y，当下列哪一条成立时，称为平凡的函数依赖（　）。",
    options: [
      { k: "A", t: "X ∈Y" },
      { k: "B", t: "Y∈X" },
      { k: "C", t: "X∩Y＝Φ" },
      { k: "D", t: "X∩Y≠Φ" }
    ],
    answer: "B",
    chapter: "C11",
    topic: "C11-1",
    diff: 3,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "中国人民大学《数据库系统概论》客观题"]
  },
/* ===================== 十六、第三批题源（人大 SQL 章 16 题 + 2024.4 自考 04735 15 题 + 国开 2022 春 数据库运维 23 题，共 48 题） ===================== */
  {
    id: "ca0287",
    type: "single",
    stem: "SQL语言是（）的语言，容易学习。",
    options: [
      { k: "A", t: "过程化" },
      { k: "B", t: "非过程化" },
      { k: "C", t: "格式化" },
      { k: "D", t: "导航式" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0288",
    type: "single",
    stem: "在视图上不能完成的操作是（　）。",
    options: [
      { k: "A", t: "更新视图" },
      { k: "B", t: "查询" },
      { k: "C", t: "在视图上定义新的表" },
      { k: "D", t: "在视图上定义新的视图" }
    ],
    answer: "C",
    chapter: "C06",
    topic: "C06-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0289",
    type: "single",
    stem: "SQL语言集数据查询、数据操纵、数据定义和数据控制功能于一体，其中，CREATE、DROP、ALTER语句是实现哪种功能（　）。",
    options: [
      { k: "A", t: "数据查询" },
      { k: "B", t: "数据操纵" },
      { k: "C", t: "数据定义" },
      { k: "D", t: "数据控制" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0290",
    type: "single",
    stem: "SQL语言中，删除一个视图的命令是（　）。",
    options: [
      { k: "A", t: "DELETE" },
      { k: "B", t: "DROP" },
      { k: "C", t: "CLEAR" },
      { k: "D", t: "REMOVE" }
    ],
    answer: "B",
    chapter: "C06",
    topic: "C06-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0291",
    type: "single",
    stem: "在SQL语言中的视图VIEW是数据库的（　）。",
    options: [
      { k: "A", t: "外模式" },
      { k: "B", t: "模式" },
      { k: "C", t: "内模式" },
      { k: "D", t: "存储模式" }
    ],
    answer: "A",
    chapter: "C06",
    topic: "C06-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0292",
    type: "single",
    stem: "下列的SQL语句中，（）不是数据定义语句。",
    options: [
      { k: "A", t: "CREATE TABLE" },
      { k: "B", t: "DROP VIEW" },
      { k: "C", t: "CREATE VIEW" },
      { k: "D", t: "GRANT" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0293",
    type: "single",
    stem: "若要撤销数据库中已经存在的表S，可用（　）。",
    options: [
      { k: "A", t: "DELETE TABLE S" },
      { k: "B", t: "DELETE S" },
      { k: "C", t: "DROP TABLE S" },
      { k: "D", t: "DROP S" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0294",
    type: "single",
    stem: "若要在基本表S中增加一列CN（课程名），可用（　）。",
    options: [
      { k: "A", t: "ADD TABLE S（CN CHAR（８））" },
      { k: "B", t: "ADD TABLE S ALTER（CN CHAR（８））" },
      { k: "C", t: "ALTER TABLE S ADD（CN CHAR（８））" },
      { k: "D", t: "ALTER TABLE S （ADD CN CHAR（８））" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0295",
    type: "single",
    stem: "学生关系模式 S（S＃，Sname，Sex，Age），S的属性分别表示学生的学号、姓名、性别、年龄。要在表S中删除一个属性“年龄”，可选用的SQL语句是（　）。",
    options: [
      { k: "A", t: "DELETE Age from S" },
      { k: "B", t: "ALTER TABLE S DROP Age" },
      { k: "C", t: "UPDATE S Age" },
      { k: "D", t: "ALTER TABLE S ‘Age’" }
    ],
    answer: "B",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0296",
    type: "single",
    stem: "有关系S（S＃，SNAME，SAGE），C（C＃，CNAME），SC（S＃，C＃，GRADE）。其中S＃是学生号，SNAME是学生姓名，SAGE是学生年龄， C＃是课程号，CNAME是课程名称。要查询选修“ACCESS”课的年龄不小于20的全体学生姓名的SQL语句是 SELECT SNAME FROM S，C，SC WHERE子句。 这里的WHERE子句的内容是（　）。",
    options: [
      { k: "A", t: "S.S# = SC.S# and C.C# = SC.C# and SAGE>=20 and CNAME=‘ACCESS’" },
      { k: "B", t: "S.S# = SC.S# and C.C# = SC.C# and SAGE in>=20 and CNAME in ‘ACCESS’" },
      { k: "C", t: "SAGE in>=20 and CNAME in ‘ACCESS’" },
      { k: "D", t: "SAGE>=20 and CNAME=’ ACCESS’" }
    ],
    answer: "A",
    chapter: "C03",
    topic: "C03-2",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0297",
    type: "single",
    stem: "设关系数据库中一个表S的结构为S（SN，CN，grade），其中SN为学生名，CN为课程名，二者均为字符型；grade为成绩，数值型，取值范围0－100。若要把“张二的化学成绩80分”插入S中，则可用（　）。",
    options: [
      { k: "A", t: "ADD INTO S VALUES（’张二’，’化学’，’80’）" },
      { k: "B", t: "INSERT INTO S VALUES（’张二’，’化学’，’80’）" },
      { k: "C", t: "ADD INTO S VALUES（’张二’，’化学’，80）" },
      { k: "D", t: "INSERT INTO S VALUES（’张二’，’化学’，80）" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0298",
    type: "single",
    stem: "在SQL语言中，子查询是（　）。",
    options: [
      { k: "A", t: "返回单表中数据子集的查询语言" },
      { k: "B", t: "选取多表中字段子集的查询语句" },
      { k: "C", t: "选取单表中字段子集的查询语句" },
      { k: "D", t: "嵌入到另一个查询语句之中的查询语句" }
    ],
    answer: "D",
    chapter: "C03",
    topic: "C03-5",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0299",
    type: "single",
    stem: "有关系S（S＃，SNAME，SEX），C（C＃，CNAME），SC（S＃，C＃，GRADE）。其中S＃是学生号，SNAME是学生姓名，SEX是性别， C＃是课程号，CNAME是课程名称。要查询选修“数据库”课的全体男生姓名的SQL语句是SELECT SNAME FROM S，C，SC WHERE子句。这里的WHERE子句的内容是（　）。",
    options: [
      { k: "A", t: "S.S# = SC.S# and C.C# = SC.C# and SEX=’男’ and CNAME=’数据库’" },
      { k: "B", t: "S.S# = SC.S# and C.C# = SC.C# and SEX in’男’and CNAME in’数据库’" },
      { k: "C", t: "SEX ’男’ and CNAME ’ 数据库’" },
      { k: "D", t: "S.SEX=’男’ and CNAME=’ 数据库’" }
    ],
    answer: "A",
    chapter: "C03",
    topic: "C03-2",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0300",
    type: "single",
    stem: "若用如下的SQL语句创建了一个表SC： CREATE TABLE SC （S# CHAR（6） NOT NULL，C# CHAR（3） NOT NULL，SCORE INTEGER，NOTE CHAR（20））；向SC表插入如下行时，（）行可以被插入。",
    options: [
      { k: "A", t: "（’201009’，’111’，60，必修）" },
      { k: "B", t: "（’200823’，’101’，NULL，NULL）" },
      { k: "C", t: "（NULL，’103’，80，’选修’）" },
      { k: "D", t: "（’201132’，NULL，86，’ ’）" }
    ],
    answer: "B",
    chapter: "C02",
    topic: "C02-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0301",
    type: "single",
    stem: "假设学生关系S（S＃，SNAME，SEX），课程关系C（C＃，CNAME），学生选课关系SC（S＃，C＃，GRADE）。要查询选修“Computer”课的男生姓名，将涉及到关系（　）。",
    options: [
      { k: "A", t: "S" },
      { k: "B", t: "S，SC" },
      { k: "C", t: "C，SC" },
      { k: "D", t: "S，C，SC" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["中国人民大学《数据库系统概论》课程在线题库", "第三章 关系数据库标准语言 SQL"]
  },
  {
    id: "ca0302",
    type: "single",
    stem: "一般由数据库、数据库管理系统及其相关实用工具、应用程序、数据库管理员和用户构成，在计算机系统中引入数据库后的系统构成为（　）。",
    options: [
      { k: "A", t: "Data" },
      { k: "B", t: "DB" },
      { k: "C", t: "DBMS" },
      { k: "D", t: "DBS" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-2",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0303",
    type: "single",
    stem: "对数据库中用户能够看见和使用的局部数据的逻辑结构和特征进行描述的数据库模式结构为（　）。",
    options: [
      { k: "A", t: "外模式" },
      { k: "B", t: "逻辑模式" },
      { k: "C", t: "模式" },
      { k: "D", t: "内模式" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0304",
    type: "single",
    stem: "设关系 R 和 S 的结构相同，且各有 10 个元组，则 R-S 的元组个数为（　）。",
    options: [
      { k: "A", t: "10" },
      { k: "B", t: "小于等于 10" },
      { k: "C", t: "20" },
      { k: "D", t: "小于等于 20" }
    ],
    answer: "B",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0305",
    type: "single",
    stem: "关系代数的四种专门关系运算是（　）。",
    options: [
      { k: "A", t: "× σ ÷ □" },
      { k: "B", t: "π × ÷ □" },
      { k: "C", t: "÷ ⋈ σ π" },
      { k: "D", t: "× ÷ σ π" }
    ],
    answer: "C",
    chapter: "C04",
    topic: "C04-3",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0306",
    type: "single",
    stem: "SQL 中删除索引用的命令是（　）。",
    options: [
      { k: "A", t: "DROP SCHEMA" },
      { k: "B", t: "DROP TABLE" },
      { k: "C", t: "DROP VIEW" },
      { k: "D", t: "DROP INDEX" }
    ],
    answer: "D",
    chapter: "C06",
    topic: "C06-2",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0307",
    type: "single",
    stem: "SQL 中的视图通过查询语句从（）导出。",
    options: [
      { k: "A", t: "查看表" },
      { k: "B", t: "更新表" },
      { k: "C", t: "基本表或视图" },
      { k: "D", t: "索引表" }
    ],
    answer: "C",
    chapter: "C06",
    topic: "C06-1",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0308",
    type: "single",
    stem: "设 R 属于第一范式，若在 R 中消除了部分函数依赖与传递函数依赖，则 R 至少属于（　）。",
    options: [
      { k: "A", t: "第一范式" },
      { k: "B", t: "第二范式" },
      { k: "C", t: "第三范式" },
      { k: "D", t: "第四范式" }
    ],
    answer: "C",
    chapter: "C11",
    topic: "C11-3",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0309",
    type: "single",
    stem: "关系模式中数据依赖问题的存在，可能会导致库中数据插入异常，这是指（　）。",
    options: [
      { k: "A", t: "插入了不该插入的数据" },
      { k: "B", t: "数据插入后导致数据库处于不一致状态" },
      { k: "C", t: "该插入的数据不能实现插入" },
      { k: "D", t: "插入了不正确的数据" }
    ],
    answer: "C",
    chapter: "C11",
    topic: "C11-1",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0310",
    type: "single",
    stem: "若有函数依赖 X→Y，并且对 X 的某个真子集 X'，有 X'→Y 成立，则称为（　）。",
    options: [
      { k: "A", t: "Y 完全函数依赖于 X" },
      { k: "B", t: "X 完全函数依赖于 Y" },
      { k: "C", t: "Y 部分函数依赖于 X" },
      { k: "D", t: "X 部分函数依赖于 Y" }
    ],
    answer: "C",
    chapter: "C11",
    topic: "C11-1",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0311",
    type: "single",
    stem: "在数据库系统中 DCL 表示（　）。",
    options: [
      { k: "A", t: "数据操纵语言" },
      { k: "B", t: "数据描述语言" },
      { k: "C", t: "数据库语言" },
      { k: "D", t: "数据控制语言" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0312",
    type: "single",
    stem: "关于触发器的定义，正确的描述是（　）。",
    options: [
      { k: "A", t: "触发器和约束都是在数据修改前被触发" },
      { k: "B", t: "触发器是一个能自动执行的特殊的存储过程" },
      { k: "C", t: "触发器作为一个独立的对象存在，与其他对象无关" },
      { k: "D", t: "触发器是在数据修改前被触发，约束是在数据修改后被触发" }
    ],
    answer: "B",
    chapter: "C05",
    topic: "C05-5",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0313",
    type: "single",
    stem: "用二维表格结构表示实体以及实体间联系的数据模型为（　）。",
    options: [
      { k: "A", t: "网状模型" },
      { k: "B", t: "层次模型" },
      { k: "C", t: "关系模型" },
      { k: "D", t: "面向对象模型" }
    ],
    answer: "C",
    chapter: "C04",
    topic: "C04-1",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0314",
    type: "single",
    stem: "如果一个班只有一个班长，且该班长不能同时担任其他班的班长，班和班长两个实体之间的联系属于（　）。",
    options: [
      { k: "A", t: "一对一联系" },
      { k: "B", t: "一对二联系" },
      { k: "C", t: "多对多联系" },
      { k: "D", t: "一对多联系" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0315",
    type: "single",
    stem: "关系模式中的候选键满足的条件为（　）。",
    options: [
      { k: "A", t: "有且仅有 1 个" },
      { k: "B", t: "必然有多个" },
      { k: "C", t: "可以有 1 或多个" },
      { k: "D", t: "只能有 0 或 1 个" }
    ],
    answer: "C",
    chapter: "C11",
    topic: "C11-2",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0316",
    type: "single",
    stem: "对用户访问数据库的权限加以限定是为了保护数据库的（　）。",
    options: [
      { k: "A", t: "安全性" },
      { k: "B", t: "完整性" },
      { k: "C", t: "一致性" },
      { k: "D", t: "并发性" }
    ],
    answer: "A",
    chapter: "C08",
    topic: "C08-3",
    diff: 2,
    source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 选择题（原卷无答案，答案经整理核定）"]
  },
  {
    id: "ca0317",
    type: "single",
    stem: "MySQL 服务器的存储引擎中支持事务处理、支持外键、支持崩溃修复能力和并发控制的存储引擎是（　）。",
    options: [
      { k: "A", t: "InnoDB" },
      { k: "B", t: "MyISAM" },
      { k: "C", t: "Memory" },
      { k: "D", t: "NDB" }
    ],
    answer: "A",
    chapter: "C07",
    topic: "C07-1",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0318",
    type: "single",
    stem: "在 MySQL 中，建立数据库用（　）。",
    options: [
      { k: "A", t: "CREATE TABLE" },
      { k: "B", t: "CREATE TRIGGER" },
      { k: "C", t: "CREATE INDEX" },
      { k: "D", t: "CREATE DATABASE" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0319",
    type: "single",
    stem: "为数据库表创建索引的目的是（　）。",
    options: [
      { k: "A", t: "创建主键" },
      { k: "B", t: "创建唯一索引" },
      { k: "C", t: "提高查询的检索性能" },
      { k: "D", t: "归类" }
    ],
    answer: "C",
    chapter: "C06",
    topic: "C06-2",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0320",
    type: "single",
    stem: "数据库审计的内容不包括（　）。",
    options: [
      { k: "A", t: "客户端 IP" },
      { k: "B", t: "数据库内容" },
      { k: "C", t: "数据库操作及数据库对象" },
      { k: "D", t: "数据库操作内容" }
    ],
    answer: "B",
    chapter: "C08",
    topic: "C08-1",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0321",
    type: "single",
    stem: "关于 create user 语句，下列说法正确的是（　）。",
    options: [
      { k: "A", t: "用来为用户设置名称和密码" },
      { k: "B", t: "只有超级管理员权限才可以使用" },
      { k: "C", t: "每增加一个新用户，都会在 User 表中添加一条新记录" },
      { k: "D", t: "如果输入用户重名，则覆盖之前的名称" }
    ],
    answer: "C",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0322",
    type: "single",
    stem: "下列全部属于数据库层级操作权限（操作对象为表或者其他数据库逻辑层面）的是（　）。",
    options: [
      { k: "A", t: "select 权限、drop 权限、reload 权限、grant 权限" },
      { k: "B", t: "index 权限、drop 权限、reload 权限、alter 权限" },
      { k: "C", t: "index 权限、drop 权限、update 权限、grant 权限" },
      { k: "D", t: "grant 权限、index 权限、create 权限、delete 权限" }
    ],
    answer: "B",
    chapter: "C08",
    topic: "C08-3",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0323",
    type: "single",
    stem: "系统故障的恢复操作正确的是（　）。",
    options: [
      { k: "A", t: "反向扫描日志文件，对故障发生前已经提交的事务记入重做队列，故障发生时未完成的事务计入撤销队列" },
      { k: "B", t: "反向扫描日志文件，对故障发生前已经提交的事务记入撤销队列，故障发生时未完成的事务计入重做队列" },
      { k: "C", t: "正向扫描日志文件，对故障发生前已经提交的事务记入撤销队列，故障发生时未完成的事务计入重做队列" },
      { k: "D", t: "正向扫描日志文件，对故障发生前已经提交的事务记入重做队列，故障发生时未完成的事务计入撤销队列" }
    ],
    answer: "D",
    chapter: "C09",
    topic: "C09-1",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0324",
    type: "single",
    stem: "获取当前二进制日志文件所在的位置的正确命令是（　）。",
    options: [
      { k: "A", t: "show master status" },
      { k: "B", t: "show master logs status" },
      { k: "C", t: "show binary status" },
      { k: "D", t: "show binary logs status" }
    ],
    answer: "A",
    chapter: "C09",
    topic: "C09-1",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0325",
    type: "single",
    stem: "查询已执行 SELECT 语句总数的命令是（　）。",
    options: [
      { k: "A", t: "show global status" },
      { k: "B", t: "show global status Com_delete" },
      { k: "C", t: "show global status Com_update" },
      { k: "D", t: "show global status Com_select" }
    ],
    answer: "D",
    chapter: "C03",
    topic: "C03-1",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0326",
    type: "single",
    stem: "关于 MySQL 最大连接数，以下说法错误的是（　）。",
    options: [
      { k: "A", t: "当已使用连接数占最大连接数的 85% 时是相对理想的状态" },
      { k: "B", t: "可以通过命令行永久修改 max_connections 的值" },
      { k: "C", t: "MySQL 总会保留一个连接用于管理员的登陆" },
      { k: "D", t: "当已使用连接数超过最大连接数时，新的连接将会被拒绝" }
    ],
    answer: "B",
    chapter: "C01",
    topic: "C01-7",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0327",
    type: "single",
    stem: "主数据库的进行服务器 ID 等相关配置的文件是（　）。",
    options: [
      { k: "A", t: "my.ini" },
      { k: "B", t: "mysql--relay-bin.index" },
      { k: "C", t: "my.txt" },
      { k: "D", t: "master.info" }
    ],
    answer: "A",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0328",
    type: "single",
    stem: "从数据库服务器中 I/O 线程的作用是（　）。",
    options: [
      { k: "A", t: "中继日志文件的管理" },
      { k: "B", t: "保存节点自身产生的事件" },
      { k: "C", t: "保存接收来自其他节点的事件" },
      { k: "D", t: "访问主数据库的二进制文件存放在中继日志文件中" }
    ],
    answer: "D",
    chapter: "C01",
    topic: "C01-1",
    diff: 2,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0329",
    type: "multiple",
    stem: "数据库的特点包括（　）。",
    options: [
      { k: "A", t: "实现数据共享" },
      { k: "B", t: "减少数据的冗余" },
      { k: "C", t: "数据的独立性" },
      { k: "D", t: "数据实现集中控制" }
    ],
    answer: "ABCD",
    chapter: "C01",
    topic: "C01-1",
    diff: 3,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0330",
    type: "multiple",
    stem: "下面关于创建和管理索引不正确的描述是（　）。",
    options: [
      { k: "A", t: "索引的目的是为增加数据操作的速度" },
      { k: "B", t: "索引是数据库内部使用的对象" },
      { k: "C", t: "索引建立得太多，会降低数据增加删除修改速度" },
      { k: "D", t: "只能为一个字段建立索引" }
    ],
    answer: "ABD",
    chapter: "C06",
    topic: "C06-2",
    diff: 3,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0331",
    type: "multiple",
    stem: "SELECT 语句完整性比较复杂，但至少包含的部分有（　）。",
    options: [
      { k: "A", t: "SELECT" },
      { k: "B", t: "FROM" },
      { k: "C", t: "WHERE" },
      { k: "D", t: "GROUP" }
    ],
    answer: "AB",
    chapter: "C03",
    topic: "C03-1",
    diff: 3,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0332",
    type: "multiple",
    stem: "下面正确恢复 SQL 格式备份数据的命令正确的是（　）。",
    options: [
      { k: "A", t: "mysql -uroot -p123456 employees departments< departments.sql" },
      { k: "B", t: "mysql -uroot -p123456 employees < departments.sql" },
      { k: "C", t: "直接在 mysql 命令行工具输入 source departments.sql" },
      { k: "D", t: "直接在 mysql 命令行工具输入 source<departments.sql" }
    ],
    answer: "BC",
    chapter: "C09",
    topic: "C09-1",
    diff: 3,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0333",
    type: "multiple",
    stem: "查询语句优化有以下哪些方法（　）。",
    options: [
      { k: "A", t: "查询重写" },
      { k: "B", t: "并行查询" },
      { k: "C", t: "查询重用" },
      { k: "D", t: "拆分查询" }
    ],
    answer: "ABC",
    chapter: "C06",
    topic: "C06-3",
    diff: 3,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
  {
    id: "ca0334",
    type: "multiple",
    stem: "测量从数据库延迟的方法有（　）。",
    options: [
      { k: "A", t: "SHOW SLAVE STATUS 命令" },
      { k: "B", t: "SHOW BINLOG EVENTS 命令" },
      { k: "C", t: "SHOW MASTER STATUS 命令" },
      { k: "D", t: "采用第三方工具" }
    ],
    answer: "AD",
    chapter: "C01",
    topic: "C01-1",
    diff: 3,
    source: ["国家开放大学", "2022 年春季学期期末统一考试 数据库运维（试卷代号 4046）"]
  },
/* ===================== 十七、自考 04735 主观题与 E-R 设计题（填空 10 题 + 设计题 1 组 + 简答 5 题 + 综合题 1 组 + E-R 题 4 组，共 21 条） ===================== */
    {
      id: "ca0335",
      type: "fill",
      stem: "填空题·数据库设计过程中，概念设计阶段通常采用______方法。",
      answer: "E-R（实体-联系）方法",
      chapter: "C10",
      topic: "C10-2",
      diff: 2,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0336",
      type: "fill",
      stem: "填空题·为了提高查询效率，SQL 提供了______子句进行结果集的排序。",
      answer: "ORDER BY",
      chapter: "C03",
      topic: "C03-2",
      diff: 2,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0337",
      type: "fill",
      stem: "填空题·面对可能造成数据丢失或者被破坏的风险，数据库系统提供了数据库备份和______策略来保证数据的可靠性和完整性。",
      answer: "数据库恢复（恢复）",
      chapter: "C09",
      topic: "C09-2",
      diff: 2,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0338",
      type: "fill",
      stem: "填空题·局部 E-R 图之间的冲突主要表现在三个方面：属性冲突、______、结构冲突。",
      answer: "命名冲突",
      chapter: "C10",
      topic: "C10-2",
      diff: 2,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0339",
      type: "fill",
      stem: "填空题·数据库设计生命周期主要包括______、概念结构设计、逻辑结构设计、物理设计、数据库实施、数据库的运行和维护等基本步骤。",
      answer: "需求分析",
      chapter: "C10",
      topic: "C10-1",
      diff: 2,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0340",
      type: "fill",
      stem: "填空题·第一范式要求关系中每个行列交叉点的取值都是______的基本元素，即每一个属性都是原子的。",
      answer: "不可再分（原子值）",
      chapter: "C11",
      topic: "C11-3",
      diff: 2,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0341",
      type: "fill",
      stem: "填空题·在 SQL 中，______函数可用于统计某个列满足特定条件的行数。",
      answer: "COUNT",
      chapter: "C03",
      topic: "C03-3",
      diff: 2,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0342",
      type: "fill",
      stem: "填空题·将关系模式分解为若干个较小模式的过程，可以转换为若干个高一级范式的关系模式的集合，旨在消除数据冗余并优化性能，这一过程称为______。",
      answer: "规范化（模式规范化）",
      chapter: "C11",
      topic: "C11-4",
      diff: 2,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0343",
      type: "fill",
      stem: "填空题·事务的 ACID 特性中，______特性保证了事务一旦提交就永久保存，即使发生系统故障也不会丢失事务对数据库的修改。",
      answer: "持续性（持久性）",
      chapter: "C07",
      topic: "C07-1",
      diff: 2,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0344",
      type: "fill",
      stem: "填空题·关系模式中可能存在的冗余和异常有数据冗余、更新异常、插入异常和______。",
      answer: "删除异常",
      chapter: "C11",
      topic: "C11-1",
      diff: 2,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0345",
      type: "complex",
      title: "三、设计题（关系代数与 SQL，5 小问）",
      subs: [
        {no: "26", stem: "某学校社团数据库包含三个关系：职工表 EMP(E#, ENAME, AGE, SEX, ECITY)，属性分别为职工工号、姓名、年龄、性别、籍贯；工作表 WORK(E#, C#, SALARY)，属性分别为职工工号、公司编号、工资；公司表 COMP(C#, CNAME, CITY)，属性分别为公司编号、公司名称、所在城市。\n使用关系代数表达式检索上海籍女职工的姓名和年龄。", answer: "π ENAME, AGE ( σ ECITY='上海' ∧ SEX='女' (EMP) )\n先对 EMP 做选择（籍贯为上海且性别为女），再对结果按姓名、年龄投影。", chapter: "C04", topic: "C04-3"},
        {no: "27", stem: "沿用上一题的 EMP / WORK / COMP 三表。使用关系代数表达式检索在“华为”公司工作的职工工号和工资。", answer: "π E#, SALARY ( σ CNAME='华为' (COMP ⋈ WORK) )\nCOMP 与 WORK 按 C# 自然连接，选出公司名为华为的元组，再投影工号与工资。", chapter: "C04", topic: "C04-4"},
        {no: "28", stem: "沿用 EMP / WORK / COMP 三表。使用 SQL 语句检索超过 50 岁的男职工的年龄和姓名，并按照年龄降序排列。", answer: "SELECT AGE, ENAME FROM EMP WHERE AGE > 50 AND SEX = '男' ORDER BY AGE DESC;", chapter: "C03", topic: "C03-2"},
        {no: "29", stem: "沿用 EMP / WORK / COMP 三表。使用 SQL 语句检索在“华为”公司工作且工资超过 20000 元的职工的工号和姓名。", answer: "SELECT EMP.E#, ENAME FROM EMP, WORK, COMP\nWHERE EMP.E# = WORK.E# AND WORK.C# = COMP.C#\n  AND CNAME = '华为' AND SALARY > 20000;", chapter: "C03", topic: "C03-4"},
        {no: "30", stem: "沿用 EMP / WORK / COMP 三表。使用 SQL 语句为 50 岁以上职工加薪 500 元。", answer: "注意工资存放在 WORK 表、年龄存放在 EMP 表，需要用子查询定位要改的行：\nUPDATE WORK SET SALARY = SALARY + 500\nWHERE E# IN (SELECT E# FROM EMP WHERE AGE > 50);", chapter: "C02", topic: "C02-3"}
      ],
      chapter: null,
      topic: null,
      diff: 3,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0346",
      type: "short",
      stem: "简答题·请解释数据库中第二范式和第三范式的基本概念。",
      answer: "第二范式（2NF）：若关系模式 R 属于 1NF，且每个非主属性都完全函数依赖于 R 的候选键（不存在非主属性对候选键的部分函数依赖），则 R 属于 2NF。\n第三范式（3NF）：若关系模式 R 属于 2NF，且每个非主属性都不传递函数依赖于 R 的候选键，则 R 属于 3NF。",
      chapter: "C11",
      topic: "C11-3",
      diff: 3,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0347",
      type: "short",
      stem: "简答题·关系代数是数据库理论中的重要工具，请列出并解释五种基本的关系代数操作符。",
      answer: "五种基本运算：\n① 并（∪）：两个同结构关系合并，去掉重复元组；\n② 差（−）：R−S 取属于 R 而不属于 S 的元组；\n③ 笛卡尔积（×）：R 的每个元组与 S 的每个元组拼接；\n④ 选择（σ）：按条件筛选元组（行）；\n⑤ 投影（π）：按指定属性列取列，并去掉重复行。\n交、连接、除等其余运算都可由这五种基本运算导出。",
      chapter: "C04",
      topic: "C04-3",
      diff: 3,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0348",
      type: "short",
      stem: "简答题·什么是数据库安全性？在 MySQL 数据库中，数据库系统对数据安全管理的主要措施是什么？",
      answer: "数据库安全性是指保护数据库，防止不合法使用造成的数据泄露、更改或破坏。\nMySQL 的主要措施：① 用户账号与身份认证（CREATE USER、口令、主机限定）；② 权限管理，用 GRANT 授权、REVOKE 回收，并按数据库级、表级、列级控制；③ 角色管理，把权限打包成角色再授予用户；④ 视图机制，只把允许访问的行列暴露给用户；⑤ 审计日志（通用日志、二进制日志）记录操作行为。",
      chapter: "C08",
      topic: "C08-1",
      diff: 3,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0349",
      type: "short",
      stem: "简答题·多个事务并发操作时，可能出现的典型问题有哪些？",
      answer: "① 丢失修改：两个事务读同一数据并先后改写，后写的覆盖了前一个的修改；\n② 不可重复读：同一事务两次读同一数据，期间被其他事务修改/删除，两次结果不一致（含幻读）；\n③ 读“脏”数据：读到其他事务已修改但尚未提交、随后又被撤销的数据。\n这些问题的根源是并发操作破坏了事务的隔离性，需靠封锁协议或隔离级别来控制。",
      chapter: "C07",
      topic: "C07-2",
      diff: 3,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0350",
      type: "short",
      stem: "简答题·比较 SQL 语言中的 DML（数据操纵语言）和 DDL（数据定义语言）操作，分别给出实例说明。",
      answer: "DDL 用于定义和修改数据库对象的结构，操作对象是模式、表、索引、视图等，如：CREATE TABLE student(...)、ALTER TABLE student ADD sex CHAR(2)、DROP TABLE student；\nDML 用于操纵表中的数据，操作对象是元组，如：SELECT、INSERT INTO、UPDATE、DELETE。\n区别：DDL 改变结构、一般自动提交且不可回滚（MySQL 中 DDL 会引起隐式提交）；DML 只改数据，可放在事务中提交或回滚。",
      chapter: "C03",
      topic: "C03-1",
      diff: 3,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0351",
      type: "complex",
      title: "五、综合题（关系模式规范化，4 小问）",
      subs: [
        {no: "36", stem: "设有关系模式 M（患者编号，患者姓名，科室编号，药品编号，药品名，用药方式，用药剂量），用于记录患者的用药情况。假设每个患者只在一个科室就诊，并且针对每种药品，每个患者对应一个唯一的用药剂量。\n写出关系模式 M 的关键字。", answer: "（患者编号，药品编号）。\n由题意可写出函数依赖：患者编号→患者姓名、科室编号；药品编号→药品名、用药方式；（患者编号，药品编号）→用药剂量。只有（患者编号，药品编号）能决定全部属性，故为候选键（关键字）。", chapter: "C11", topic: "C11-2"},
        {no: "37", stem: "设有关系模式 M（患者编号，患者姓名，科室编号，药品编号，药品名，用药方式，用药剂量），用于记录患者的用药情况。假设每个患者只在一个科室就诊，并且针对每种药品，每个患者对应一个唯一的用药剂量。\n关系模式 M 最高属于第几范式？原因是什么？", answer: "最高属于 1NF。\n因为存在非主属性对候选键的部分函数依赖：患者姓名、科室编号只依赖于候选键中的患者编号，药品名、用药方式只依赖于药品编号，它们都不是完全函数依赖于（患者编号，药品编号），所以不满足 2NF，只满足 1NF。", chapter: "C11", topic: "C11-3"},
        {no: "38", stem: "设有关系模式 M（患者编号，患者姓名，科室编号，药品编号，药品名，用药方式，用药剂量），用于记录患者的用药情况。假设每个患者只在一个科室就诊，并且针对每种药品，每个患者对应一个唯一的用药剂量。\n描述 M 可能出现更新异常的情形。", answer: "① 更新异常：某药品的用药方式变化时，要修改该药品在 M 中的所有行，漏改就造成同一药品用药方式不一致；患者换科室时要改其所有用药记录，同理。\n② 插入异常：新患者尚未用药时，因缺少药品编号（主属性）无法插入其姓名和科室信息；新药品尚未被使用也无法插入。\n③ 删除异常：删除某患者最后一条用药记录时，会把该患者的姓名、科室信息一并删掉。", chapter: "C11", topic: "C11-3"},
        {no: "39", stem: "设有关系模式 M（患者编号，患者姓名，科室编号，药品编号，药品名，用药方式，用药剂量），用于记录患者的用药情况。假设每个患者只在一个科室就诊，并且针对每种药品，每个患者对应一个唯一的用药剂量。\n将 M 规范化至 3NF。", answer: "按“一事一地”分解，消除部分依赖与传递依赖：\n患者（患者编号，患者姓名，科室编号），主码：患者编号；\n药品（药品编号，药品名，用药方式），主码：药品编号；\n用药（患者编号，药品编号，用药剂量），主码：（患者编号，药品编号），外码：患者编号、药品编号。\n三个关系模式的非主属性都完全函数依赖于主码，且无传递依赖，均达到 3NF，同时分解保持无损连接与函数依赖。", chapter: "C11", topic: "C11-4"}
      ],
      chapter: null,
      topic: null,
      diff: 3,
      source: ["高等教育自学考试", "2024 年 4 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0352",
      type: "complex",
      title: "综合题·连锁商店顾客消费 E-R 设计",
      subs: [
        {no: "1", aimg: "assets/img/mysql/er-shop.svg", stem: "设某连锁商店要设计一个数据库系统，有“商店”和“顾客”两个实体：“商店”有商店编号、商店名、地址、电话，“顾客”有顾客编号、姓名、性别、出生日期。假设一个商店有多个顾客购物，一个顾客也可以到多个商店购物，顾客每次去购物有一个消费编号和消费金额。\n请画出反映上述数据库系统的 E-R 图。", answer: "结构如下（矩形＝实体，椭圆＝属性，菱形＝联系）：\n实体“商店”，属性：商店编号（下划线，主标识符）、商店名、地址、电话；\n实体“顾客”，属性：顾客编号（下划线）、姓名、性别、出生日期；\n“商店”与“顾客”之间是“购买”联系，类型为 m:n（多对多），联系上带属性“消费编号”“消费金额”。\n画图时代码：商店 ——<购买>—— 顾客，商店端标 m，顾客端标 n，菱形内写“购买”，两个属性椭圆挂在菱形上。", chapter: "C10", topic: "C10-2"},
        {no: "2", stem: "【延伸小问】将上题的 E-R 图转换为关系模式，并指出每个关系模式的主码和外码。", answer: "共 3 个关系模式：\n商店（商店编号，商店名，地址，电话），主码：商店编号；\n顾客（顾客编号，姓名，性别，出生日期），主码：顾客编号；\n购买（消费编号，商店编号，顾客编号，消费金额），主码：消费编号，外码：商店编号参照商店、顾客编号参照顾客。\n说明：m:n 联系必须单独转换为一个关系模式，其主码可取联系自身的标识属性“消费编号”，也可取（商店编号，顾客编号）的组合。", chapter: "C10", topic: "C10-3"}
      ],
      chapter: null,
      topic: null,
      diff: 3,
      source: ["高等教育自学考试", "2024 年 10 月 数据库系统原理（课程代码 04735）真题 · 答案来自公开真题解析"],
    },
    {
      id: "ca0353",
      type: "complex",
      title: "综合题·医院病房管理 E-R 设计",
      subs: [
        {no: "1", aimg: "assets/img/mysql/er-hospital.svg", stem: "某医院病房计算机管理中心需要如下信息：\n科室：科室名、地址、电话；\n医生：工作证号、姓名、职称、年龄、科室名；\n病人：病历号、姓名、性别、主治医生工作证号。\n其中：一个科室有多名医生，一个医生只能属于一个科室，但可负责多个病人的诊治；一个病人的主治医生只有一个。\n试画出反映上述实体关系的 E-R 图（不必画实体的属性）。", answer: "三个实体：科室、医生、病人。\n科室与医生之间是“属于”联系，类型 1:n（科室端 1，医生端 n）；\n医生与病人之间是“诊治”联系，类型 1:n（医生端 1，病人端 n）；\n科室与病人之间无直接联系，病人的科室信息通过主治医生传递。\n画图：科室 —1—<属于>—n— 医生；医生 —1—<诊治>—n— 病人。", chapter: "C10", topic: "C10-2"},
        {no: "2", stem: "试将上题的 E-R 图转换成关系模式，并指出每个关系模式的主码和外码。", answer: "科室（科室名，地址，电话），主码：科室名；\n医生（工作证号，姓名，职称，年龄，科室名），主码：工作证号，外码：科室名参照科室；\n病人（病历号，姓名，性别，主治医生工作证号），主码：病历号，外码：主治医生工作证号参照医生。\n说明：1:n 联系并入 n 端实体的关系模式，把 1 端的主码作为外码放进去。", chapter: "C10", topic: "C10-3"},
        {no: "3", stem: "试用 SQL 语句建立“科室”表。", answer: "CREATE TABLE 科室 (\n  科室名 CHAR(8) PRIMARY KEY,\n  地址 CHAR(20),\n  电话 CHAR(11)\n);", chapter: "C02", topic: "C02-1"}
      ],
      chapter: null,
      topic: null,
      diff: 3,
      source: ["高等教育自学考试", "2021 年 10 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0354",
      type: "complex",
      title: "综合题·工厂物资管理 E-R 设计",
      subs: [
        {no: "1", aimg: "assets/img/mysql/er-factory.svg", stem: "设某工厂数据库中有四个实体集：一是“仓库”，属性有仓库号、仓库面积；二是“零件”，属性有零件号、零件名、规格、单价；三是“供应商”，属性有供应商号、供应商名、地址；四是“保管员”，属性有职工号、姓名。\n仓库与零件之间有“存放”联系，每个仓库可存放多种零件，每种零件可存放于若干仓库，每个仓库存放每种零件要记录库存量；供应商与零件之间有“供应”联系，一个供应商可供应多种零件，每种零件也可由多个供应商提供，每个供应商每提供一种零件要记录供应量；仓库与保管员之间有“工作”联系，一个仓库可以有多名保管员，但一名保管员只能在一个仓库工作。\n试为该工厂设计一个 E-R 模型，要求标注联系类型（可省略实体属性）。", answer: "四个实体：仓库、零件、供应商、保管员。\n“存放”联系：仓库 m : n 零件，联系属性为库存量；\n“供应”联系：供应商 m : n 零件，联系属性为供应量；\n“工作”联系：仓库 1 : n 保管员（仓库端 1，保管员端 n）。\n画图：三个菱形分别连两端实体，m、n、1 标在连线靠近实体的位置。", chapter: "C10", topic: "C10-2"},
        {no: "2", stem: "根据转换规则，将上题的 E-R 模型转换成关系模型，并标明每个关系模式的主键和外键。", answer: "仓库（仓库号，仓库面积），主键：仓库号；\n零件（零件号，零件名，规格，单价），主键：零件号；\n供应商（供应商号，供应商名，地址），主键：供应商号；\n保管员（职工号，姓名，仓库号），主键：职工号，外键：仓库号参照仓库；\n存放（仓库号，零件号，库存量），主键：（仓库号，零件号），外键：仓库号、零件号；\n供应（供应商号，零件号，供应量），主键：（供应商号，零件号），外键：供应商号、零件号。\n说明：m:n 联系单独成表、主键取两端主键组合；1:n 联系并入 n 端，把 1 端主键作为外键。", chapter: "C10", topic: "C10-3"}
      ],
      chapter: null,
      topic: null,
      diff: 3,
      source: ["高等教育自学考试", "2008 年 1 月 数据库系统原理（课程代码 04735）真题 · 答案经整理核定"],
    },
    {
      id: "ca0355",
      type: "complex",
      title: "综合题·学生住宿管理 E-R 设计",
      subs: [
        {no: "1", aimg: "assets/img/mysql/er-dorm.svg", stem: "某高校学生住宿管理涉及学生、寝室、管理员三方面：学生有学号、姓名、性别、专业、班级，学生住寝室；寝室有寝室号、房间电话，寝室有寝室长；管理员有员工号、姓名、联系电话，管理员管理寝室，且每个寝室由固定的管理员负责。\n试画出反映上述关系的 E-R 图。", answer: "三个实体：学生（学号、姓名、性别、专业、班级）、寝室（寝室号、房间电话）、管理员（员工号、姓名、联系电话）。\n联系：\n“居住”：寝室 1 : n 学生（一个寝室住多名学生，一名学生只住一个寝室）；\n“管理”：管理员 1 : n 寝室；\n“负责”：学生 1 : 1 寝室（寝室长，一个寝室只设一名寝室长）。\n“居住”“负责”两个联系答出其中一个即符合原卷评分参考，“负责”联系单独给分。", chapter: "C10", topic: "C10-2"},
        {no: "2", stem: "依据上题的 E-R 图，将其转换为关系模型（原卷参考答案为 3 个关系模式）。", answer: "学生（学号，姓名，性别，专业，班级，寝室号），主键：学号，外键：寝室号；\n寝室（寝室号，房间电话，员工号，寝室长学号），主键：寝室号，外键：员工号参照管理员、寝室长学号参照学生；\n管理员（员工号，姓名，联系电话），主键：员工号。", chapter: "C10", topic: "C10-3"}
      ],
      chapter: null,
      topic: null,
      diff: 3,
      source: ["高等教育自学考试", "2011 年 1 月 数据库系统原理（课程代码 04735）真题 · 答案来自官方评分参考"],
    },
];
