/* 术语卡数据：由手册附录 B 术语表整理，50 条 */
window.TERMS = [
 {
  "t": "ALU",
  "tz": "",
  "d": "Arithmetic Logic Unit — performs arithmetic and logic operations",
  "dz": "算术逻辑单元——执行算术与逻辑运算"
 },
 {
  "t": "ASCII",
  "tz": "",
  "d": "7-bit American Standard Code for Information Interchange",
  "dz": "7 位美国信息交换标准代码"
 },
 {
  "t": "BCD",
  "tz": "",
  "d": "Binary-Coded Decimal — 4 bits per decimal digit",
  "dz": "二-十进制码——每位十进制数用 4 位表示"
 },
 {
  "t": "Bus",
  "tz": "总线",
  "d": "Group of wires carrying address, data and control information",
  "dz": "传送地址、数据与控制信息的一组导线"
 },
 {
  "t": "Cache",
  "tz": "缓存",
  "d": "Small fast memory between CPU and main memory",
  "dz": "位于 CPU 与主存之间的小容量高速存储器"
 },
 {
  "t": "Clear",
  "tz": "清零",
  "d": "Asynchronous input that forces Q = 0",
  "dz": "异步把 Q 置 0 的输入"
 },
 {
  "t": "Clock",
  "tz": "时钟",
  "d": "Signal that synchronises when a flip-flop updates",
  "dz": "同步触发器更新时刻的信号"
 },
 {
  "t": "Comparator",
  "tz": "比较器",
  "d": "Circuit comparing two binary values (>, =, <)",
  "dz": "比较两个二进制数值大小的电路"
 },
 {
  "t": "Decoder",
  "tz": "译码器",
  "d": "n-to-2ⁿ circuit; each output is a minterm",
  "dz": "n 转 2ⁿ 的电路，每个输出对应一个最小项"
 },
 {
  "t": "DEMUX",
  "tz": "解复用器",
  "d": "Demultiplexer — routes one input to one of 2ⁿ outputs",
  "dz": "把一路输入送到 2ⁿ 路输出之一"
 },
 {
  "t": "DMA",
  "tz": "",
  "d": "Direct Memory Access — block transfer without CPU",
  "dz": "直接存储器访问——不经 CPU 的整块传送"
 },
 {
  "t": "EBCDIC",
  "tz": "",
  "d": "8-bit alphanumeric code",
  "dz": "8 位字母数字编码"
 },
 {
  "t": "Encoder",
  "tz": "编码器",
  "d": "2ⁿ-to-n circuit producing the code of the active input",
  "dz": "2ⁿ 转 n 的电路，输出有效输入线对应的编码"
 },
 {
  "t": "Excess-3",
  "tz": "余 3 码",
  "d": "BCD + 0011 code",
  "dz": "BCD 加 0011 的编码"
 },
 {
  "t": "Flip-flop",
  "tz": "触发器",
  "d": "Edge-triggered bistable storage element",
  "dz": "边沿触发的双稳态存储元件"
 },
 {
  "t": "FLOPS",
  "tz": "",
  "d": "Floating-point Operations Per Second",
  "dz": "每秒浮点运算次数"
 },
 {
  "t": "FPGA",
  "tz": "",
  "d": "Field-Programmable Gate Array",
  "dz": "现场可编程门阵列"
 },
 {
  "t": "Gray code",
  "tz": "格雷码",
  "d": "Code where adjacent values differ by one bit",
  "dz": "相邻值只差一位的编码"
 },
 {
  "t": "Hamming code",
  "tz": "海明码",
  "d": "Code that detects 2-bit and corrects 1-bit errors",
  "dz": "检 2 位错、纠 1 位错的编码"
 },
 {
  "t": "Harvard architecture",
  "tz": "哈佛结构",
  "d": "Separate instruction and data memories",
  "dz": "指令与数据存储器分开的结构"
 },
 {
  "t": "Interrupt",
  "tz": "中断",
  "d": "Signal that suspends the current program to run a handler",
  "dz": "使 CPU 暂停当前程序去执行处理程序的信号"
 },
 {
  "t": "ISR",
  "tz": "",
  "d": "Interrupt Service Routine",
  "dz": "中断服务例程"
 },
 {
  "t": "K-map",
  "tz": "卡诺图",
  "d": "Karnaugh map — graphical simplification tool",
  "dz": "卡诺图——图形化化简工具"
 },
 {
  "t": "Latch",
  "tz": "锁存器",
  "d": "Level-sensitive bistable storage element",
  "dz": "电平触发的双稳态存储元件"
 },
 {
  "t": "LSB / MSB",
  "tz": "",
  "d": "Least / Most Significant Bit",
  "dz": "最低 / 最高有效位"
 },
 {
  "t": "Maxterm",
  "tz": "最大项",
  "d": "OR term containing every variable once",
  "dz": "每个变量出现一次的或项"
 },
 {
  "t": "Minterm",
  "tz": "最小项",
  "d": "AND term containing every variable once",
  "dz": "每个变量出现一次的与项"
 },
 {
  "t": "MMIO",
  "tz": "",
  "d": "Memory-mapped I/O — device registers in memory space",
  "dz": "内存映射 I/O——设备寄存器位于内存空间"
 },
 {
  "t": "Moore's Law",
  "tz": "摩尔定律",
  "d": "Transistor count doubles about every two years",
  "dz": "晶体管数约每两年翻一番"
 },
 {
  "t": "MSI",
  "tz": "",
  "d": "Medium-Scale Integration",
  "dz": "中规模集成"
 },
 {
  "t": "MUX",
  "tz": "多路复用器",
  "d": "Multiplexer — selects one of 2ⁿ inputs",
  "dz": "从 2ⁿ 路输入中选出一路"
 },
 {
  "t": "NMI",
  "tz": "",
  "d": "Non-maskable interrupt — highest priority",
  "dz": "不可屏蔽中断——最高优先级"
 },
 {
  "t": "NPU",
  "tz": "",
  "d": "Neural Processing Unit",
  "dz": "神经网络处理器"
 },
 {
  "t": "Parity",
  "tz": "奇偶校验",
  "d": "Extra bit making the number of 1s even or odd",
  "dz": "使\"1\"的个数为偶数或奇数的附加位"
 },
 {
  "t": "PLD",
  "tz": "",
  "d": "Programmable Logic Device",
  "dz": "可编程逻辑器件"
 },
 {
  "t": "PMIO",
  "tz": "",
  "d": "Port-mapped I/O — separate I/O space with IN/OUT",
  "dz": "端口映射 I/O——独立 I/O 空间，用 IN/OUT"
 },
 {
  "t": "POS",
  "tz": "",
  "d": "Product of Sums (AND of OR terms)",
  "dz": "和之积（或项之与）"
 },
 {
  "t": "Preset",
  "tz": "置位",
  "d": "Asynchronous input that forces Q = 1",
  "dz": "异步把 Q 置 1 的输入"
 },
 {
  "t": "PROM",
  "tz": "",
  "d": "Programmable ROM, written once by the user",
  "dz": "可编程 ROM，用户可写一次"
 },
 {
  "t": "RAM / ROM",
  "tz": "",
  "d": "Read/write volatile memory ／ read-only non-volatile memory",
  "dz": "可读写易失存储器 ／ 只读非易失存储器"
 },
 {
  "t": "Register",
  "tz": "寄存器",
  "d": "Group of flip-flops storing a word",
  "dz": "存放一个字的一组触发器"
 },
 {
  "t": "Ripple carry",
  "tz": "行波进位",
  "d": "Carry propagating stage by stage in a parallel adder",
  "dz": "进位在并行加法器中逐级传递"
 },
 {
  "t": "SOP",
  "tz": "",
  "d": "Sum of Products (OR of AND terms)",
  "dz": "积之和（与项之或）"
 },
 {
  "t": "SR latch",
  "tz": "SR 锁存器",
  "d": "Set-Reset latch (NOR = active-high, NAND = active-low)",
  "dz": "置位-复位锁存器（NOR 型高有效，NAND 型低有效）"
 },
 {
  "t": "Synchronous",
  "tz": "同步",
  "d": "Operation timed by a common clock",
  "dz": "由统一时钟定时的操作"
 },
 {
  "t": "TPU",
  "tz": "",
  "d": "Tensor Processing Unit",
  "dz": "张量处理器"
 },
 {
  "t": "Transistor",
  "tz": "晶体管",
  "d": "Basic electronic switch used to build gates",
  "dz": "构成门电路的基本电子开关"
 },
 {
  "t": "Truth table",
  "tz": "真值表",
  "d": "Table of outputs for all input combinations",
  "dz": "列出所有输入组合对应输出的表"
 },
 {
  "t": "Universal gate",
  "tz": "通用门",
  "d": "Gate (NAND/NOR) that can build any function",
  "dz": "能实现任何函数的门（NAND/NOR）"
 },
 {
  "t": "Von Neumann architecture",
  "tz": "冯·诺依曼结构",
  "d": "One memory and one bus for instructions and data",
  "dz": "指令与数据共用一个存储器和一套总线"
 }
];
