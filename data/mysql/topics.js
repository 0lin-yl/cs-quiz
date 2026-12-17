/* ============================================================
   码题 · MySQL 知识点目录（两级：11 个板块 → 46 个考点）
   ------------------------------------------------------------
   板块 id 形如 C01，考点 id 形如 C01-3，题目里的 chapter / topic 就填这两个。
   total 每次加题后可以手动改，也可以不管它——页面计数以题库里实际的题量为准。
   ------------------------------------------------------------
   当前题量：54 题（中国农业大学课程考试试题，已审核；其中 4 道复合题按大题计）
   新增 C05-6（MySQL 编程接口与 PHP 应用，0 题）：为 NCRE 二级样题里的 PHP 题预留。
============================================================ */
window.CHAPTERS_MYSQL = [
  {
  id: "C01",
  name: "数据库系统概述",
  total: 95,
  points: [
    { id: "C01-1", name: "数据、数据库与数据库系统", desc: "数据与信息、数据库、数据库系统的含义", total: 45 },
    { id: "C01-2", name: "数据库系统的组成与 DBMS 的功能", desc: "数据库系统的组成、DBMS 的主要功能、数据库技术特点", total: 11 },
    { id: "C01-3", name: "数据库系统的用户与 DBA", desc: "最终用户、应用程序员、DBA 的职责", total: 0 },
    { id: "C01-4", name: "数据管理技术的发展阶段", desc: "人工管理、文件系统、数据库系统", total: 1 },
    { id: "C01-5", name: "三级模式与二级映像", desc: "外模式/模式/内模式、两级映像、数据独立性", total: 10 },
    { id: "C01-6", name: "数据库新技术", desc: "分布式、并行、面向对象、多媒体、数据仓库与数据挖掘、NoSQL", total: 10 },
    { id: "C01-7", name: "MySQL 体系结构与其他数据库产品", desc: "存储引擎、字符集、SQL Server 等产品的常见特性", total: 18 }
  ]
  },
  {
  id: "C02",
  name: "SQL 语言：数据定义与维护",
  total: 28,
  points: [
    { id: "C02-1", name: "数据库与表的创建、修改、删除", desc: "CREATE/ALTER/DROP DATABASE 与 TABLE", total: 11 },
    { id: "C02-2", name: "数据类型与表的约束", desc: "非空、主键、唯一、默认、外键、自增", total: 14 },
    { id: "C02-3", name: "插入、更新、删除数据", desc: "INSERT/UPDATE/DELETE/TRUNCATE", total: 3 }
  ]
  },
  {
  id: "C03",
  name: "数据查询",
  total: 22,
  points: [
    { id: "C03-1", name: "基本查询", desc: "SELECT 列与表达式、DISTINCT、LIMIT", total: 4 },
    { id: "C03-2", name: "条件查询与排序", desc: "WHERE、BETWEEN、IN、LIKE、NULL 判断、ORDER BY", total: 6 },
    { id: "C03-3", name: "聚合函数与分组查询", desc: "SUM/AVG/COUNT/MAX/MIN、GROUP BY、HAVING", total: 4 },
    { id: "C03-4", name: "连接查询", desc: "内连接、外连接、自然连接、自连接", total: 5 },
    { id: "C03-5", name: "子查询与合并查询", desc: "IN、EXISTS、ANY/ALL、UNION", total: 3 }
  ]
  },
  {
  id: "C04",
  name: "关系模型与关系代数",
  total: 44,
  points: [
    { id: "C04-1", name: "关系模型基本概念", desc: "关系、元组、属性、域、键、关系的性质", total: 22 },
    { id: "C04-2", name: "数据模型三要素与层次网状模型", desc: "数据结构、数据操作、完整性约束", total: 4 },
    { id: "C04-3", name: "关系代数基本运算", desc: "选择、投影、并、差、笛卡尔积", total: 13 },
    { id: "C04-4", name: "关系代数组合运算", desc: "交、连接、除、关系代数表达式", total: 1 },
    { id: "C04-5", name: "关系的完整性", desc: "实体完整性、参照完整性、用户定义完整性", total: 4 }
  ]
  },
  {
  id: "C05",
  name: "数据库编程",
  total: 15,
  points: [
    { id: "C05-1", name: "常量、变量、运算符与系统函数", desc: "用户变量、系统变量、运算符、常用内置函数", total: 1 },
    { id: "C05-2", name: "流程控制语句", desc: "IF、CASE、WHILE/LOOP/REPEAT", total: 0 },
    { id: "C05-3", name: "存储过程与存储函数", desc: "创建、调用、参数、删除", total: 4 },
    { id: "C05-4", name: "游标与异常处理", desc: "游标的定义与使用、条件与处理程序", total: 1 },
    { id: "C05-5", name: "触发器与事件", desc: "触发器的创建与使用、事件调度器", total: 6 },
    { id: "C05-6", name: "MySQL 编程接口与 PHP 应用", desc: "连接与操作数据库的客户端接口、PHP 中的 MySQL 函数", total: 2 }
  ]
  },
  {
  id: "C06",
  name: "视图、索引与优化",
  total: 28,
  points: [
    { id: "C06-1", name: "视图", desc: "创建、查看、修改、删除、可更新性、视图作用", total: 12 },
    { id: "C06-2", name: "索引", desc: "索引类型、创建与删除、聚簇索引、适用与不适用场景", total: 9 },
    { id: "C06-3", name: "查询与结构优化", desc: "EXPLAIN、慢查询、SQL 语句优化", total: 7 }
  ]
  },
  {
  id: "C07",
  name: "事务与并发控制",
  total: 10,
  points: [
    { id: "C07-1", name: "事务与 ACID 特性", desc: "原子性、一致性、隔离性、持久性、事务控制语句", total: 6 },
    { id: "C07-2", name: "并发问题与隔离级别", desc: "丢失修改、脏读、不可重复读、幻读、四级隔离", total: 4 },
    { id: "C07-3", name: "封锁与两段锁协议", desc: "共享锁、排他锁、封锁协议、可串行化", total: 0 },
    { id: "C07-4", name: "MySQL 锁机制与死锁", desc: "表级锁、行级锁、意向锁、死锁处理", total: 0 }
  ]
  },
  {
  id: "C08",
  name: "数据库安全性",
  total: 16,
  points: [
    { id: "C08-1", name: "安全性控制机制", desc: "用户标识与鉴别、自主/强制存取控制、视图机制、审计、加密", total: 1 },
    { id: "C08-2", name: "用户与角色管理", desc: "CREATE USER、角色、密码策略", total: 4 },
    { id: "C08-3", name: "权限管理", desc: "GRANT/REVOKE、权限表、权限级别", total: 11 }
  ]
  },
  {
  id: "C09",
  name: "备份与恢复",
  total: 16,
  points: [
    { id: "C09-1", name: "故障分类与恢复原理", desc: "事务故障、系统故障、介质故障、日志与检查点", total: 10 },
    { id: "C09-2", name: "备份与还原", desc: "mysqldump、二进制日志、导入导出", total: 6 }
  ]
  },
  {
  id: "C10",
  name: "数据库设计",
  total: 20,
  points: [
    { id: "C10-1", name: "设计过程与需求分析", desc: "设计步骤、数据流图、数据字典", total: 5 },
    { id: "C10-2", name: "E-R 模型与概念设计", desc: "实体、属性、联系、局部与全局 E-R 图", total: 6 },
    { id: "C10-3", name: "E-R 图转换为关系模式", desc: "转换规则、逻辑结构设计", total: 5 },
    { id: "C10-4", name: "物理设计与实施维护", desc: "存取方法、实施、运行维护", total: 4 }
  ]
  },
  {
  id: "C11",
  name: "规范化理论",
  total: 29,
  points: [
    { id: "C11-1", name: "函数依赖与最小依赖集", desc: "完全/部分/传递函数依赖、最小覆盖", total: 7 },
    { id: "C11-2", name: "候选键与属性闭包", desc: "求候选键、属性集闭包", total: 6 },
    { id: "C11-3", name: "范式与规范化", desc: "1NF/2NF/3NF/BCNF、多值依赖与 4NF", total: 14 },
    { id: "C11-4", name: "模式分解与规范化总结", desc: "无损连接、保持函数依赖的分解", total: 2 }
  ]
  }
];
