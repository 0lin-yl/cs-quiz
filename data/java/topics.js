/* ============================================================
   码题 · Java 知识点目录（三级：章 → 节 → 小节）
   ------------------------------------------------------------
   板块（章）id 形如 J01；节 id 形如 J01-3；小节 id 形如 J01-3-2。
   题目里 chapter 填章 id（如 J04），topic 可填节 id 或小节 id（如 J04-2-1）。
   目录按教材前八章梳理，已剔除各章“小结”“习题”。
   total 每次加题后可以手动改，也可以不管它——页面计数以题库里实际的题量为准。
   当前题量：0（题库筹备中，目录按教材章节梳理）。
   教材结构：8 章 / 49 节 / 90 个小节。
============================================================ */
window.CHAPTERS_JAVA = [
  {
    id: "J01",
    part: "Java 程序设计",
    name: "Java 概述",
    total: 14,
    points: [
      {
        id: "J01-1", name: "Java 简介（1.1）", desc: "什么是 Java、Java 的特点", total: 0,
        children: [
          { id: "J01-1-1", name: "什么是 Java（1.1.1）", total: 1 },
          { id: "J01-1-2", name: "Java 的特点（1.1.2）", total: 2 }
        ]
      },
      {
        id: "J01-2", name: "Java 平台与 JVM（1.2）", desc: "Java 平台与 JVM、JDK 安装与环境变量配置", total: 0,
        children: [
          { id: "J01-2-1", name: "Java 平台与 JVM 简介（1.2.1）", total: 1 },
          { id: "J01-2-2", name: "JDK 的安装（1.2.2）", total: 4 },
          { id: "J01-2-3", name: "JDK 环境变量配置（1.2.3）", total: 0 }
        ]
      },
      { id: "J01-3", name: "集成开发环境（1.3）", desc: "集成开发环境概述", total: 1 },
      { id: "J01-4", name: "第一个 Java 程序（1.4）", desc: "编写并运行第一个 Java 程序", total: 5 },
      {
        id: "J01-5", name: "IntelliJ IDEA 的安装与启动（1.5）", desc: "IDEA 安装工具与启动", total: 0,
        children: [
          { id: "J01-5-1", name: "安装 IDEA 开发工具（1.5.1）", total: 0 },
          { id: "J01-5-2", name: "启动 IDEA（1.5.2）", total: 0 }
        ]
      },
      { id: "J01-6", name: "使用 IntelliJ IDEA 进行开发（1.6）", desc: "使用 IDEA 开展开发", total: 0 }
    ]
  },
  {
    id: "J02",
    part: "Java 程序设计",
    name: "Java 基础语法",
    total: 58,
    points: [
      {
        id: "J02-1", name: "标识符与关键字（2.1）", desc: "标识符、关键字", total: 0,
        children: [
          { id: "J02-1-1", name: "标识符（2.1.1）", total: 6 },
          { id: "J02-1-2", name: "关键字（2.1.2）", total: 0 }
        ]
      },
      {
        id: "J02-2", name: "基本数据类型（2.2）", desc: "常量、变量", total: 2,
        children: [
          { id: "J02-2-1", name: "常量（2.2.1）", total: 5 },
          { id: "J02-2-2", name: "变量（2.2.2）", total: 4 }
        ]
      },
      { id: "J02-3", name: "运算符与表达式（2.3）", desc: "运算符与表达式", total: 18 },
      { id: "J02-4", name: "顺序结构（2.4）", desc: "顺序结构程序流程", total: 0 },
      {
        id: "J02-5", name: "选择结构（2.5）", desc: "if 条件语句、switch 条件语句", total: 0,
        children: [
          { id: "J02-5-1", name: "if 条件语句（2.5.1）", total: 8 },
          { id: "J02-5-2", name: "switch 条件语句（2.5.2）", total: 4 }
        ]
      },
      {
        id: "J02-6", name: "循环结构（2.6）", desc: "while、do-while、for 循环与循环嵌套", total: 2,
        children: [
          { id: "J02-6-1", name: "while 循环语句（2.6.1）", total: 2 },
          { id: "J02-6-2", name: "do-while 循环语句（2.6.2）", total: 1 },
          { id: "J02-6-3", name: "for 循环语句（2.6.3）", total: 2 },
          { id: "J02-6-4", name: "循环嵌套（2.6.4）", total: 1 }
        ]
      },
      {
        id: "J02-7", name: "break 与 continue 语句（2.7）", desc: "break 语句、continue 语句", total: 0,
        children: [
          { id: "J02-7-1", name: "break 语句（2.7.1）", total: 2 },
          { id: "J02-7-2", name: "continue 语句（2.7.2）", total: 1 }
        ]
      }
    ]
  },
  {
    id: "J03",
    part: "Java 程序设计",
    name: "数组",
    total: 1,
    points: [
      {
        id: "J03-1", name: "一维数组（3.1）", desc: "一维数组的声明初始化、访问与修改", total: 0,
        children: [
          { id: "J03-1-1", name: "一维数组的声明与初始化（3.1.1）", total: 0 },
          { id: "J03-1-2", name: "一维数组的访问与修改（3.1.2）", total: 1 }
        ]
      },
      {
        id: "J03-2", name: "多维数组（3.2）", desc: "多维数组的声明初始化、二维数组访问", total: 0,
        children: [
          { id: "J03-2-1", name: "多维数组的声明与初始化（3.2.1）", total: 0 },
          { id: "J03-2-2", name: "二维数组的访问（3.2.2）", total: 0 }
        ]
      },
      {
        id: "J03-3", name: "可变长参数（3.3）", desc: "可变长参数的概念与应用", total: 0,
        children: [
          { id: "J03-3-1", name: "可变长参数的概念（3.3.1）", total: 0 },
          { id: "J03-3-2", name: "可变长参数的应用（3.3.2）", total: 0 }
        ]
      },
      {
        id: "J03-4", name: "数组的应用（3.4）", desc: "数组作为方法参数和返回值、数组的复制", total: 0,
        children: [
          { id: "J03-4-1", name: "数组作为方法参数和返回值（3.4.1）", total: 0 },
          { id: "J03-4-2", name: "数组的复制（3.4.2）", total: 0 }
        ]
      },
      {
        id: "J03-5", name: "Arrays 类（3.5）", desc: "排序、搜索、相等判定、打印、asList", total: 0,
        children: [
          { id: "J03-5-1", name: "数组排序（3.5.1）", total: 0 },
          { id: "J03-5-2", name: "数组搜索（3.5.2）", total: 0 },
          { id: "J03-5-3", name: "数组相等判定（3.5.3）", total: 0 },
          { id: "J03-5-4", name: "数组的打印（3.5.4）", total: 0 },
          { id: "J03-5-5", name: "ArrayList 类与 Arrays.asList()（3.5.5）", total: 0 }
        ]
      }
    ]
  },
  {
    id: "J04",
    part: "Java 程序设计",
    name: "面向对象（上）",
    total: 26,
    points: [
      { id: "J04-1", name: "面向对象的基本概念（4.1）", desc: "面向对象基本概念", total: 4 },
      {
        id: "J04-2", name: "类与对象（4.2）", desc: "类的定义、对象的创建与使用", total: 0,
        children: [
          { id: "J04-2-1", name: "类的定义（4.2.1）", total: 3 },
          { id: "J04-2-2", name: "对象的创建与使用（4.2.2）", total: 3 }
        ]
      },
      { id: "J04-3", name: "访问权限（4.3）", desc: "类与成员的访问权限", total: 3 },
      {
        id: "J04-4", name: "构造方法（4.4）", desc: "构造方法定义、重载、默认构造方法", total: 2,
        children: [
          { id: "J04-4-1", name: "构造方法的定义（4.4.1）", total: 0 },
          { id: "J04-4-2", name: "构造方法的重载（4.4.2）", total: 1 },
          { id: "J04-4-3", name: "默认构造方法（4.4.3）", total: 0 }
        ]
      },
      {
        id: "J04-5", name: "参数的传递（4.5）", desc: "值传递、引用传递、this 关键字", total: 0,
        children: [
          { id: "J04-5-1", name: "值传递（4.5.1）", total: 0 },
          { id: "J04-5-2", name: "引用传递（4.5.2）", total: 0 },
          { id: "J04-5-3", name: "this 关键字（4.5.3）", total: 1 }
        ]
      },
      {
        id: "J04-6", name: "package 与 import 语句（4.6）", desc: "package 语句、import 语句", total: 0,
        children: [
          { id: "J04-6-1", name: "package 语句（4.6.1）", total: 2 },
          { id: "J04-6-2", name: "import 语句（4.6.2）", total: 1 }
        ]
      },
      {
        id: "J04-7", name: "static 关键字（4.7）", desc: "静态属性、静态方法、静态代码块、静态导入", total: 0,
        children: [
          { id: "J04-7-1", name: "静态属性（4.7.1）", total: 0 },
          { id: "J04-7-2", name: "静态方法（4.7.2）", total: 3 },
          { id: "J04-7-3", name: "静态代码块（4.7.3）", total: 0 },
          { id: "J04-7-4", name: "静态导入（4.7.4）", total: 0 }
        ]
      },
      {
        id: "J04-8", name: "面向对象特征（4.8）", desc: "面向对象三大特征、封装性的实现", total: 0,
        children: [
          { id: "J04-8-1", name: "面向对象的三大特征（4.8.1）", total: 1 },
          { id: "J04-8-2", name: "封装性的实现（4.8.2）", total: 2 }
        ]
      }
    ]
  },
  {
    id: "J05",
    part: "Java 程序设计",
    name: "面向对象（下）",
    total: 20,
    points: [
      {
        id: "J05-1", name: "类的继承（5.1）", desc: "继承的概念、重写父类方法", total: 0,
        children: [
          { id: "J05-1-1", name: "继承的概念（5.1.1）", total: 8 },
          { id: "J05-1-2", name: "重写父类方法（5.1.2）", total: 0 }
        ]
      },
      { id: "J05-2", name: "super 关键字（5.2）", desc: "super 关键字的使用", total: 2 },
      {
        id: "J05-3", name: "final 关键字（5.3）", desc: "final 修饰类、方法、变量", total: 0,
        children: [
          { id: "J05-3-1", name: "final 关键字修饰类（5.3.1）", total: 0 },
          { id: "J05-3-2", name: "final 关键字修饰方法（5.3.2）", total: 0 },
          { id: "J05-3-3", name: "final 关键字修饰变量（5.3.3）", total: 1 }
        ]
      },
      { id: "J05-4", name: "abstract 关键字（5.4）", desc: "抽象类与 abstract 关键字", total: 5 },
      {
        id: "J05-5", name: "对象转换与多态性（5.5）", desc: "多态概述、对象的类型转换", total: 0,
        children: [
          { id: "J05-5-1", name: "多态概述（5.5.1）", total: 0 },
          { id: "J05-5-2", name: "对象的类型转换（5.5.2）", total: 0 }
        ]
      },
      {
        id: "J05-6", name: "接口的用法（5.6）", desc: "抽象类、接口", total: 0,
        children: [
          { id: "J05-6-1", name: "抽象类（5.6.1）", total: 0 },
          { id: "J05-6-2", name: "接口（5.6.2）", total: 3 }
        ]
      },
      {
        id: "J05-7", name: "内部类（5.7）", desc: "成员、局部、静态、匿名内部类", total: 1,
        children: [
          { id: "J05-7-1", name: "成员内部类（5.7.1）", total: 0 },
          { id: "J05-7-2", name: "局部内部类（5.7.2）", total: 0 },
          { id: "J05-7-3", name: "静态内部类（5.7.3）", total: 0 },
          { id: "J05-7-4", name: "匿名内部类（5.7.4）", total: 0 }
        ]
      }
    ]
  },
  {
    id: "J06",
    part: "Java 程序设计",
    name: "异常处理",
    total: 11,
    points: [
      { id: "J06-1", name: "异常概述（6.1）", desc: "异常的概念与分类", total: 1 },
      {
        id: "J06-2", name: "异常处理方法（6.2）", desc: "异常的捕获、异常的自定义", total: 0,
        children: [
          { id: "J06-2-1", name: "异常的捕获（6.2.1）", total: 8 },
          { id: "J06-2-2", name: "异常的自定义（6.2.2）", total: 2 }
        ]
      }
    ]
  },
  {
    id: "J07",
    part: "Java 程序设计",
    name: "常用类库",
    total: 6,
    points: [
      { id: "J07-1", name: "Object 类（7.1）", desc: "Object 类常用方法", total: 0 },
      {
        id: "J07-2", name: "Math 类与 Random 类（7.2）", desc: "Math 类、Random 类", total: 0,
        children: [
          { id: "J07-2-1", name: "Math 类（7.2.1）", total: 0 },
          { id: "J07-2-2", name: "Random 类（7.2.2）", total: 0 }
        ]
      },
      {
        id: "J07-3", name: "字符串类（7.3）", desc: "String 类、StringBuffer 类", total: 0,
        children: [
          { id: "J07-3-1", name: "String 类（7.3.1）", total: 6 },
          { id: "J07-3-2", name: "StringBuffer 类（7.3.2）", total: 0 }
        ]
      },
      {
        id: "J07-4", name: "日期和时间类（7.4）", desc: "Date 类、Calendar 类、日期时间格式化类", total: 0,
        children: [
          { id: "J07-4-1", name: "Date 类（7.4.1）", total: 0 },
          { id: "J07-4-2", name: "Calendar 类（7.4.2）", total: 0 },
          { id: "J07-4-3", name: "日期与时间格式化类（7.4.3）", total: 0 }
        ]
      },
      {
        id: "J07-5", name: "包装类（7.5）", desc: "包装类特点、装箱和拆箱", total: 0,
        children: [
          { id: "J07-5-1", name: "包装类特点（7.5.1）", total: 0 },
          { id: "J07-5-2", name: "装箱和拆箱（7.5.2）", total: 0 }
        ]
      },
      {
        id: "J07-6", name: "正则表达式（7.6）", desc: "正则语法、Pattern 类与 Matcher 类", total: 0,
        children: [
          { id: "J07-6-1", name: "正则表达式语法（7.6.1）", total: 0 },
          { id: "J07-6-2", name: "Pattern 类与 Matcher 类（7.6.2）", total: 0 }
        ]
      }
    ]
  },
  {
    id: "J08",
    part: "Java 程序设计",
    name: "集合",
    total: 0,
    points: [
      {
        id: "J08-1", name: "集合概述（8.1）", desc: "集合简介、Collection 集合", total: 0,
        children: [
          { id: "J08-1-1", name: "集合简介（8.1.1）", total: 0 },
          { id: "J08-1-2", name: "Collection 集合（8.1.2）", total: 0 }
        ]
      },
      {
        id: "J08-2", name: "List 接口及其实现类（8.2）", desc: "ArrayList 集合、LinkedList 集合", total: 0,
        children: [
          { id: "J08-2-1", name: "ArrayList 集合（8.2.1）", total: 0 },
          { id: "J08-2-2", name: "LinkedList 集合（8.2.2）", total: 0 }
        ]
      },
      { id: "J08-3", name: "集合遍历（8.3）", desc: "集合的遍历方式", total: 0 },
      {
        id: "J08-4", name: "泛型（8.4）", desc: "泛型类、泛型接口、泛型方法、自定义泛型类", total: 0,
        children: [
          { id: "J08-4-1", name: "泛型类（8.4.1）", total: 0 },
          { id: "J08-4-2", name: "泛型接口（8.4.2）", total: 0 },
          { id: "J08-4-3", name: "泛型方法（8.4.3）", total: 0 },
          { id: "J08-4-4", name: "自定义泛型类（8.4.4）", total: 0 }
        ]
      },
      {
        id: "J08-5", name: "Set 接口及其实现类（8.5）", desc: "HashSet 类、TreeSet 类", total: 0,
        children: [
          { id: "J08-5-1", name: "HashSet 类（8.5.1）", total: 0 },
          { id: "J08-5-2", name: "TreeSet 类（8.5.2）", total: 0 }
        ]
      },
      {
        id: "J08-6", name: "Map 接口及其实现类（8.6）", desc: "HashMap 集合、TreeMap 集合", total: 0,
        children: [
          { id: "J08-6-1", name: "HashMap 集合（8.6.1）", total: 0 },
          { id: "J08-6-2", name: "TreeMap 集合（8.6.2）", total: 0 }
        ]
      },
      {
        id: "J08-7", name: "Queue 接口及其实现类（8.7）", desc: "LinkedList、ArrayDeque、PriorityQueue、BlockingQueue", total: 0,
        children: [
          { id: "J08-7-1", name: "LinkedList 实现类（8.7.1）", total: 0 },
          { id: "J08-7-2", name: "ArrayDeque 实现类（8.7.2）", total: 0 },
          { id: "J08-7-3", name: "PriorityQueue 实现类（8.7.3）", total: 0 },
          { id: "J08-7-4", name: "BlockingQueue（线程安全队列）（8.7.4）", total: 0 }
        ]
      },
      { id: "J08-8", name: "Collections（8.8）", desc: "Collections 工具类", total: 0 }
    ]
  }
];
