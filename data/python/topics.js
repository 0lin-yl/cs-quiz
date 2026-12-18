/* ============================================================
   码题 · Python 知识点目录（三级：章 → 节 → 小节）
   ------------------------------------------------------------
   板块（章）id 形如 P01；节 id 形如 P01-3；小节 id 形如 P01-3-2。
   题目里 chapter 填章 id（如 P04），topic 可填节 id 或小节 id（如 P04-2-1）。
   目录按教材前八章梳理，已剔除各章“本章小结”及第 9 章项目实训。
   total 每次加题后可以手动改，也可以不管它——页面计数以题库里实际的题量为准。
   当前题量：0（题库筹备中）。
   教材结构：8 章 / 37 节 / 139 个小节。
============================================================ */
window.CHAPTERS_PYTHON = [
  {
    id: "P01",
    part: "Python 程序设计基础",
    name: "Python 概述",
    total: 16,
    points: [
      {
        id: "P01-1", name: "计算机基础（1.1）", desc: "计算机结构、计算机语言", total: 0,
        children: [
          { id: "P01-1-1", name: "计算机结构（1.1.1）", total: 0 },
          { id: "P01-1-2", name: "计算机语言（1.1.2）", total: 2 }
        ]
      },
      {
        id: "P01-2", name: "认识 Python（1.2）", desc: "Python 发展史、特点、应用、常用解释器", total: 0,
        children: [
          { id: "P01-2-1", name: "Python 的发展史（1.2.1）", total: 0 },
          { id: "P01-2-2", name: "Python 的特点（1.2.2）", total: 6 },
          { id: "P01-2-3", name: "Python 的应用（1.2.3）", total: 0 },
          { id: "P01-2-4", name: "Python 常用解释器（1.2.4）", total: 1 }
        ]
      },
      {
        id: "P01-3", name: "Python 开发环境搭建（1.3）", desc: "Windows/Linux 安装、开发工具、编写简单程序", total: 0,
        children: [
          { id: "P01-3-1", name: "Windows 环境中 Python 的安装（1.3.1）", total: 2 },
          { id: "P01-3-2", name: "Linux 环境中 Python 的安装（1.3.2）", total: 0 },
          { id: "P01-3-3", name: "Python 常用的开发工具（1.3.3）", total: 4 },
          { id: "P01-3-4", name: "编写 Python 简单程序（1.3.4）", total: 1 }
        ]
      }
    ]
  },
  {
    id: "P02",
    part: "Python 程序设计基础",
    name: "Python 语言基础",
    total: 51,
    points: [
      {
        id: "P02-1", name: "简单数据类型（2.1）", desc: "数值类型、布尔型、类型转换、变量常量、运算符与优先级", total: 0,
        children: [
          { id: "P02-1-1", name: "整数类型（2.1.1）", total: 1 },
          { id: "P02-1-2", name: "浮点数（2.1.2）", total: 1 },
          { id: "P02-1-3", name: "复数（2.1.3）", total: 3 },
          { id: "P02-1-4", name: "布尔型（2.1.4）", total: 1 },
          { id: "P02-1-5", name: "数字类型转换（2.1.5）", total: 4 },
          { id: "P02-1-6", name: "变量与常量（2.1.6）", total: 4 },
          { id: "P02-1-7", name: "运算符与优先级（2.1.7）", total: 19 }
        ]
      },
      {
        id: "P02-2", name: "Python 语法基础（2.2）", desc: "代码注释、缩进、编码规范", total: 0,
        children: [
          { id: "P02-2-1", name: "代码注释（2.2.1）", total: 1 },
          { id: "P02-2-2", name: "代码缩进（2.2.2）", total: 1 },
          { id: "P02-2-3", name: "编码规范（2.2.3）", total: 4 }
        ]
      },
      {
        id: "P02-3", name: "标识符与关键字（2.3）", desc: "标识符、关键字、命名错误抛出异常", total: 0,
        children: [
          { id: "P02-3-1", name: "标识符（2.3.1）", total: 6 },
          { id: "P02-3-2", name: "关键字（2.3.2）", total: 4 },
          { id: "P02-3-3", name: "命名错误抛出异常（2.3.3）", total: 0 }
        ]
      },
      {
        id: "P02-4", name: "Python 中的计算（2.4）", desc: "直接算术运算、math 模块数学函数", total: 0,
        children: [
          { id: "P02-4-1", name: "直接算术运算（2.4.1）", total: 0 },
          { id: "P02-4-2", name: "math 模块中丰富的数学函数（2.4.2）", total: 0 }
        ]
      },
      {
        id: "P02-5", name: "基本输入与输出操作（2.5）", desc: "input() 输入、print() 输出", total: 0,
        children: [
          { id: "P02-5-1", name: "输入函数 input()（2.5.1）", total: 2 },
          { id: "P02-5-2", name: "输出函数 print()（2.5.2）", total: 0 }
        ]
      }
    ]
  },
  {
    id: "P03",
    part: "Python 程序设计基础",
    name: "流程控制语句",
    total: 20,
    points: [
      { id: "P03-1", name: "顺序结构（3.1）", desc: "顺序结构程序流程", total: 0 },
      {
        id: "P03-2", name: "分支结构（3.2）", desc: "if、if-else、if-elif-else", total: 3,
        children: [
          { id: "P03-2-1", name: "单分支结构：if（3.2.1）", total: 0 },
          { id: "P03-2-2", name: "双分支结构：if-else（3.2.2）", total: 0 },
          { id: "P03-2-3", name: "多分支结构：if-elif-else（3.2.3）", total: 0 }
        ]
      },
      {
        id: "P03-3", name: "循环结构（3.3）", desc: "while、for 语句与循环嵌套", total: 0,
        children: [
          { id: "P03-3-1", name: "while 语句（3.3.1）", total: 2 },
          { id: "P03-3-2", name: "for 语句（3.3.2）", total: 3 },
          { id: "P03-3-3", name: "循环的嵌套（3.3.3）", total: 0 }
        ]
      },
      {
        id: "P03-4", name: "循环控制语句（3.4）", desc: "break、continue、循环 else、pass", total: 0,
        children: [
          { id: "P03-4-1", name: "break 语句（3.4.1）", total: 7 },
          { id: "P03-4-2", name: "continue 语句（3.4.2）", total: 2 },
          { id: "P03-4-3", name: "循环中的 else 语句（3.4.3）", total: 1 },
          { id: "P03-4-4", name: "pass 语句（3.4.4）", total: 2 }
        ]
      }
    ]
  },
  {
    id: "P04",
    part: "Python 程序设计基础",
    name: "字符串和正则表达式",
    total: 8,
    points: [
      {
        id: "P04-1", name: "字符串基础（4.1）", desc: "引号创建、str()、转义字符、raw 字符串、字符串运算", total: 0,
        children: [
          { id: "P04-1-1", name: "使用引号创建字符串（4.1.1）", total: 0 },
          { id: "P04-1-2", name: "str() 函数创建字符串（4.1.2）", total: 0 },
          { id: "P04-1-3", name: "转义字符“\\”（4.1.3）", total: 2 },
          { id: "P04-1-4", name: "raw 字符串（4.1.4）", total: 0 },
          { id: "P04-1-5", name: "字符串的运算（4.1.5）", total: 2 }
        ]
      },
      {
        id: "P04-2", name: "字符串操作（4.2）", desc: "访问、判断、定位查找、修改、连接分割、统计", total: 0,
        children: [
          { id: "P04-2-1", name: "字符串的访问（4.2.1）", total: 3 },
          { id: "P04-2-2", name: "字符串的判断方法（4.2.2）", total: 0 },
          { id: "P04-2-3", name: "字符串定位和查找的方法（4.2.3）", total: 0 },
          { id: "P04-2-4", name: "字符串的修改（4.2.4）", total: 0 },
          { id: "P04-2-5", name: "连接和分割字符串的方法（4.2.5）", total: 0 },
          { id: "P04-2-6", name: "字符串的统计方法（4.2.6）", total: 0 }
        ]
      },
      {
        id: "P04-3", name: "格式化字符串（4.3）", desc: "百分号格式化、format、f-string", total: 0,
        children: [
          { id: "P04-3-1", name: "百分号格式化（4.3.1）", total: 0 },
          { id: "P04-3-2", name: "format 方法格式化（4.3.2）", total: 1 },
          { id: "P04-3-3", name: "f-string 格式化输出（4.3.3）", total: 0 }
        ]
      },
      {
        id: "P04-4", name: "正则表达式（4.4）", desc: "match、search、findall/finditer、sub/subn、re.split", total: 0,
        children: [
          { id: "P04-4-1", name: "match 函数（4.4.1）", total: 0 },
          { id: "P04-4-2", name: "search 函数（4.4.2）", total: 0 },
          { id: "P04-4-3", name: "findall 和 finditer 函数（4.4.3）", total: 0 },
          { id: "P04-4-4", name: "sub 和 subn 函数（4.4.4）", total: 0 },
          { id: "P04-4-5", name: "re.split() 函数（4.4.5）", total: 0 }
        ]
      }
    ]
  },
  {
    id: "P05",
    part: "Python 程序设计基础",
    name: "函数和模块",
    total: 30,
    points: [
      {
        id: "P05-1", name: "函数的定义（5.1）", desc: "函数概述、自定义函数、内置函数", total: 0,
        children: [
          { id: "P05-1-1", name: "函数的概述（5.1.1）", total: 2 },
          { id: "P05-1-2", name: "自定义函数（5.1.2）", total: 2 },
          { id: "P05-1-3", name: "内置函数（5.1.3）", total: 2 }
        ]
      },
      {
        id: "P05-2", name: "函数的参数（5.2）", desc: "形参实参、位置/关键字参数、缺参、可变长参数、返回值", total: 0,
        children: [
          { id: "P05-2-1", name: "形式参数和实际参数（5.2.1）", total: 2 },
          { id: "P05-2-2", name: "位置参数和关键字参数（5.2.2）", total: 0 },
          { id: "P05-2-3", name: "缺省参数（5.2.3）", total: 2 },
          { id: "P05-2-4", name: "可变长度参数（5.2.4）", total: 5 },
          { id: "P05-2-5", name: "函数的返回值（5.2.5）", total: 0 }
        ]
      },
      {
        id: "P05-3", name: "变量作用域（5.3）", desc: "局部变量、全局变量", total: 0,
        children: [
          { id: "P05-3-1", name: "局部变量（5.3.1）", total: 0 },
          { id: "P05-3-2", name: "全局变量（5.3.2）", total: 1 }
        ]
      },
      {
        id: "P05-4", name: "函数进阶（5.4）", desc: "lambda、函数作参、闭包、高阶函数", total: 0,
        children: [
          { id: "P05-4-1", name: "lambda 表达式（5.4.1）", total: 2 },
          { id: "P05-4-2", name: "函数作为参数传递（5.4.2）", total: 0 },
          { id: "P05-4-3", name: "函数嵌套调用和闭包（5.4.3）", total: 1 },
          { id: "P05-4-4", name: "高阶函数（5.4.4）", total: 3 }
        ]
      },
      {
        id: "P05-5", name: "模块（5.5）", desc: "模块导入和路径、内置模块、自定义模块", total: 0,
        children: [
          { id: "P05-5-1", name: "模块的导入和路径（5.5.1）", total: 2 },
          { id: "P05-5-2", name: "内置模块（5.5.2）", total: 5 },
          { id: "P05-5-3", name: "自定义模块（5.5.3）", total: 1 }
        ]
      }
    ]
  },
  {
    id: "P06",
    part: "Python 程序设计基础",
    name: "组合数据类型",
    total: 45,
    points: [
      {
        id: "P06-1", name: "列表类型（6.1）", desc: "列表创建、索引切片遍历、增删改、查找、排序、运算、案例", total: 0,
        children: [
          { id: "P06-1-1", name: "列表的创建（6.1.1）", total: 0 },
          { id: "P06-1-2", name: "列表的索引、切片、遍历（6.1.2）", total: 9 },
          { id: "P06-1-3", name: "列表的添加、删除、修改（6.1.3）", total: 2 },
          { id: "P06-1-4", name: "列表的查找（6.1.4）", total: 2 },
          { id: "P06-1-5", name: "列表的排序（6.1.5）", total: 3 },
          { id: "P06-1-6", name: "列表的运算（6.1.6）", total: 2 },
          { id: "P06-1-7", name: "列表的综合应用案例（6.1.7）", total: 0 }
        ]
      },
      {
        id: "P06-2", name: "元组类型（6.2）", desc: "元组创建、索引切片遍历、运算、删除、打包、其他操作", total: 0,
        children: [
          { id: "P06-2-1", name: "元组的创建（6.2.1）", total: 2 },
          { id: "P06-2-2", name: "元组的索引、切片、遍历（6.2.2）", total: 0 },
          { id: "P06-2-3", name: "元组的运算（6.2.3）", total: 0 },
          { id: "P06-2-4", name: "元组的删除（6.2.4）", total: 0 },
          { id: "P06-2-5", name: "元组的打包（6.2.5）", total: 0 },
          { id: "P06-2-6", name: "元组的其他操作（6.2.6）", total: 0 }
        ]
      },
      {
        id: "P06-3", name: "字典类型（6.3）", desc: "字典创建、删除、访问、遍历、增改、合并、复制、其他操作、案例", total: 0,
        children: [
          { id: "P06-3-1", name: "字典的创建（6.3.1）", total: 3 },
          { id: "P06-3-2", name: "字典的删除（6.3.2）", total: 0 },
          { id: "P06-3-3", name: "字典的访问（6.3.3）", total: 1 },
          { id: "P06-3-4", name: "字典的遍历（6.3.4）", total: 3 },
          { id: "P06-3-5", name: "字典的添加、修改（6.3.5）", total: 4 },
          { id: "P06-3-6", name: "字典的合并（6.3.6）", total: 0 },
          { id: "P06-3-7", name: "字典的复制（6.3.7）", total: 0 },
          { id: "P06-3-8", name: "字典的其他操作（6.3.8）", total: 0 },
          { id: "P06-3-9", name: "字典的综合应用案例（6.3.9）", total: 0 }
        ]
      },
      {
        id: "P06-4", name: "集合类型（6.4）", desc: "集合创建、增删、访问、运算、冻结集合、与其他类型区别", total: 0,
        children: [
          { id: "P06-4-1", name: "集合的创建（6.4.1）", total: 2 },
          { id: "P06-4-2", name: "集合的添加与删除（6.4.2）", total: 0 },
          { id: "P06-4-3", name: "集合的访问（6.4.3）", total: 3 },
          { id: "P06-4-4", name: "集合的运算（6.4.4）", total: 2 },
          { id: "P06-4-5", name: "冻结集合（6.4.5）", total: 0 },
          { id: "P06-4-6", name: "列表、元组、字典与集合的区别（6.4.6）", total: 5 }
        ]
      },
      {
        id: "P06-5", name: "推导式（6.5）", desc: "列表、元组、字典、集合推导式", total: 0,
        children: [
          { id: "P06-5-1", name: "列表推导式（6.5.1）", total: 2 },
          { id: "P06-5-2", name: "元组推导式（6.5.2）", total: 0 },
          { id: "P06-5-3", name: "字典推导式（6.5.3）", total: 0 },
          { id: "P06-5-4", name: "集合推导式（6.5.4）", total: 0 }
        ]
      }
    ]
  },
  {
    id: "P07",
    part: "Python 程序设计基础",
    name: "面向对象编程",
    total: 11,
    points: [
      {
        id: "P07-1", name: "面向对象编程的概述（7.1）", desc: "面向过程编程、面向对象编程", total: 0,
        children: [
          { id: "P07-1-1", name: "面向过程编程（7.1.1）", total: 0 },
          { id: "P07-1-2", name: "面向对象编程（7.1.2）", total: 2 }
        ]
      },
      {
        id: "P07-2", name: "类和实例对象（7.2）", desc: "类与实例创建、实例/类属性、实例/类/静态方法", total: 0,
        children: [
          { id: "P07-2-1", name: "类和实例对象的创建（7.2.1）", total: 1 },
          { id: "P07-2-2", name: "实例属性和类属性（7.2.2）", total: 1 },
          { id: "P07-2-3", name: "实例方法、类方法和静态方法（7.2.3）", total: 2 }
        ]
      },
      {
        id: "P07-3", name: "封装（7.3）", desc: "封装概念与实现、@property 装饰器", total: 0,
        children: [
          { id: "P07-3-1", name: "封装的概念（7.3.1）", total: 0 },
          { id: "P07-3-2", name: "封装的实现（7.3.2）", total: 1 },
          { id: "P07-3-3", name: "@property 装饰器（7.3.3）", total: 0 }
        ]
      },
      {
        id: "P07-4", name: "继承（7.4）", desc: "继承类型、重写、调用父类同名成员、父类私有成员", total: 0,
        children: [
          { id: "P07-4-1", name: "继承的类型（7.4.1）", total: 0 },
          { id: "P07-4-2", name: "重写（7.4.2）", total: 0 },
          { id: "P07-4-3", name: "调用父类同名成员（7.4.3）", total: 3 },
          { id: "P07-4-4", name: "父类私有成员（7.4.4）", total: 1 }
        ]
      },
      {
        id: "P07-5", name: "多态（7.5）", desc: "方法重写、方法重载", total: 0,
        children: [
          { id: "P07-5-1", name: "方法重写（7.5.1）", total: 0 },
          { id: "P07-5-2", name: "方法重载（7.5.2）", total: 0 }
        ]
      },
      {
        id: "P07-6", name: "设计模式（7.6）", desc: "单例模式、工厂模式", total: 0,
        children: [
          { id: "P07-6-1", name: "单例模式（7.6.1）", total: 0 },
          { id: "P07-6-2", name: "工厂模式（7.6.2）", total: 0 }
        ]
      }
    ]
  },
  {
    id: "P08",
    part: "Python 程序设计基础",
    name: "文件操作和异常",
    total: 36,
    points: [
      {
        id: "P08-1", name: "文件对象（8.1）", desc: "文件名、文件路径", total: 2,
        children: [
          { id: "P08-1-1", name: "文件名（8.1.1）", total: 0 },
          { id: "P08-1-2", name: "文件路径（8.1.2）", total: 0 }
        ]
      },
      {
        id: "P08-2", name: "文件的基础操作（8.2）", desc: "打开关闭、读取、写文件", total: 0,
        children: [
          { id: "P08-2-1", name: "打开和关闭文件（8.2.1）", total: 9 },
          { id: "P08-2-2", name: "读取文件（8.2.2）", total: 1 },
          { id: "P08-2-3", name: "写文件（8.2.3）", total: 2 }
        ]
      },
      {
        id: "P08-3", name: "文件及文件路径操作（8.3）", desc: "获取路径、创建删除、类型状态判断、命名、移动、查找、实例", total: 2,
        children: [
          { id: "P08-3-1", name: "获取路径（8.3.1）", total: 5 },
          { id: "P08-3-2", name: "创建或删除文件（8.3.2）", total: 1 },
          { id: "P08-3-3", name: "判断文件的类型和状态（8.3.3）", total: 1 },
          { id: "P08-3-4", name: "文件名和目录名操作（8.3.4）", total: 0 },
          { id: "P08-3-5", name: "移动文件（8.3.5）", total: 0 },
          { id: "P08-3-6", name: "文件查找（8.3.6）", total: 0 },
          { id: "P08-3-7", name: "文件操作实例（8.3.7）", total: 0 }
        ]
      },
      {
        id: "P08-4", name: "文件操作相关模块（8.4）", desc: "csv、pickle、shutil 模块", total: 0,
        children: [
          { id: "P08-4-1", name: "csv 模块（8.4.1）", total: 0 },
          { id: "P08-4-2", name: "pickle 模块（8.4.2）", total: 0 },
          { id: "P08-4-3", name: "shutil 模块（8.4.3）", total: 0 }
        ]
      },
      {
        id: "P08-5", name: "异常（8.5）", desc: "错误和异常、处理异常、抛出异常", total: 0,
        children: [
          { id: "P08-5-1", name: "错误和异常（8.5.1）", total: 4 },
          { id: "P08-5-2", name: "处理异常（8.5.2）", total: 7 },
          { id: "P08-5-3", name: "抛出异常（8.5.3）", total: 2 }
        ]
      }
    ]
  }
];
