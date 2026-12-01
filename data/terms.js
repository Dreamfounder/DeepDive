/* 术语卡数据：由手册附录 B 与正文整理，65 条 */
window.TERMS = [
 {
  "t": "1's complement",
  "tz": "反码",
  "d": "Negative number flips every bit of the sign-and-magnitude form; still two zeros; addition needs end-around carry",
  "dz": "负数把原码全部位取反（含符号位）；仍有两个零，加法需循环进位"
 },
 {
  "t": "2's complement",
  "tz": "补码",
  "d": "Negative number = flip all bits then add 1; only one zero; addition and subtraction share one circuit",
  "dz": "负数 = 全部位取反再 +1；只有一个零、加减共用一套电路，现代计算机唯一采用的带符号表示"
 },
 {
  "t": "ALU",
  "tz": "算术逻辑单元",
  "d": "Arithmetic Logic Unit — performs arithmetic and logic operations",
  "dz": "算术逻辑单元——执行算术与逻辑运算"
 },
 {
  "t": "ASCII",
  "tz": "美国信息交换标准代码（ASCII 码）",
  "d": "7-bit American Standard Code for Information Interchange",
  "dz": "7 位美国信息交换标准代码"
 },
 {
  "t": "BCD",
  "tz": "二-十进制码（BCD 码）",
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
  "t": "DeMorgan's theorem",
  "tz": "德摩根定理",
  "d": "(A+B)' = A'B' and (AB)' = A'+B'; used for complementing and for NAND/NOR implementation",
  "dz": "(A+B)'=A'B'、(AB)'=A'+B'，用于求补函数与 NAND/NOR 两级实现"
 },
 {
  "t": "DEMUX",
  "tz": "解复用器",
  "d": "Demultiplexer — routes one input to one of 2ⁿ outputs",
  "dz": "把一路输入送到 2ⁿ 路输出之一"
 },
 {
  "t": "DMA",
  "tz": "直接存储器访问",
  "d": "Direct Memory Access — the CPU only sets up the transfer and is interrupted once at the end; data moves between device and memory without passing through CPU registers",
  "dz": "直接存储器访问——CPU 只在起点初始化、结束时收完成中断，数据块在设备与主存间直接传送、不经 CPU 寄存器"
 },
 {
  "t": "Don't-care condition",
  "tz": "无关项",
  "d": "Input combination that never occurs or whose output does not matter; marked X in K-maps and may enlarge groups",
  "dz": "输入组合不会出现或输出无关，K-map 记 X，可当 0 或 1 以扩大圈"
 },
 {
  "t": "EBCDIC",
  "tz": "扩展二-十进制交换码",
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
  "tz": "每秒浮点运算次数",
  "d": "Floating-point Operations Per Second",
  "dz": "每秒浮点运算次数"
 },
 {
  "t": "FPGA",
  "tz": "现场可编程门阵列",
  "d": "Field-Programmable Gate Array",
  "dz": "现场可编程门阵列"
 },
 {
  "t": "Full adder",
  "tz": "全加器",
  "d": "Three inputs including carry-in: S = X⊕Y⊕Z, C = XY+XZ+YZ",
  "dz": "3 输入（含进位 Z）：S=X⊕Y⊕Z、C=XY+XZ+YZ"
 },
 {
  "t": "Gray code",
  "tz": "格雷码",
  "d": "Code where adjacent values differ by one bit",
  "dz": "相邻值只差一位的编码"
 },
 {
  "t": "Half adder",
  "tz": "半加器",
  "d": "Two inputs, no carry input: S = A⊕B, C = AB",
  "dz": "2 输入、无进位输入：S=A⊕B、C=AB"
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
  "t": "IRQ",
  "tz": "中断请求",
  "d": "Interrupt request signal sent by a device to the CPU",
  "dz": "设备向 CPU 发出的中断请求信号"
 },
 {
  "t": "ISR",
  "tz": "中断服务例程（中断服务程序）",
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
  "tz": "最低有效位 ／ 最高有效位",
  "d": "Least / Most Significant Bit",
  "dz": "最低 / 最高有效位"
 },
 {
  "t": "Master-slave flip-flop",
  "tz": "主从触发器",
  "d": "Master samples while the clock is high, slave outputs while it is low; avoids race and glitch",
  "dz": "主级高电平采样、从级低电平输出（脉冲触发），避免竞争与毛刺"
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
  "tz": "内存映射 I/O",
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
  "tz": "中规模集成（电路）",
  "d": "Medium-Scale Integration — 10–100 logic gates per chip (SSI <10, LSI 100–10000)",
  "dz": "中规模集成电路——单片集成 10–100 个逻辑门（SSI <10、LSI 100–10000）"
 },
 {
  "t": "MUX",
  "tz": "多路复用器",
  "d": "Multiplexer — selects one of 2ⁿ inputs",
  "dz": "从 2ⁿ 路输入中选出一路"
 },
 {
  "t": "NMI",
  "tz": "不可屏蔽中断",
  "d": "Non-maskable interrupt — highest priority among hardware interrupts",
  "dz": "不可屏蔽中断——硬件中断中优先级最高（软件中断在全体中断中优先级最高）"
 },
 {
  "t": "NPU",
  "tz": "神经网络处理器",
  "d": "Neural Processing Unit",
  "dz": "神经网络处理器"
 },
 {
  "t": "Overflow",
  "tz": "溢出",
  "d": "Result outside the n-bit 2's complement range; detected when same-sign addends give an opposite-sign sum",
  "dz": "结果超出 n 位补码范围；判据是“同号相加得异号”"
 },
 {
  "t": "PAL",
  "tz": "可编程阵列逻辑",
  "d": "Programmable AND array, fixed OR array",
  "dz": "与阵列可编程、或阵列固定（与 PROM 相反）"
 },
 {
  "t": "Parity",
  "tz": "奇偶校验",
  "d": "Extra bit making the number of 1s even or odd",
  "dz": "使\"1\"的个数为偶数或奇数的附加位"
 },
 {
  "t": "PLA",
  "tz": "可编程逻辑阵列",
  "d": "Both AND and OR arrays are programmable; the most flexible",
  "dz": "与阵列与或阵列均可编程，最灵活"
 },
 {
  "t": "PLD",
  "tz": "可编程逻辑器件",
  "d": "Programmable Logic Device — classified by whether the AND/OR arrays are programmable (PROM/PAL/PLA)",
  "dz": "可编程逻辑器件——按与阵列/或阵列可否编程分类（PROM/PAL/PLA）"
 },
 {
  "t": "PMIO",
  "tz": "端口映射 I/O（I/O 映射 I/O）",
  "d": "Port-mapped I/O — separate I/O space with IN/OUT",
  "dz": "端口映射 I/O——独立 I/O 空间，用 IN/OUT"
 },
 {
  "t": "POS",
  "tz": "和之积（或与式）",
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
  "t": "Priority encoder",
  "tz": "优先编码器",
  "d": "Encodes only the highest-priority active input, removing the plain encoder's ambiguity",
  "dz": "多个输入同时有效时只对最高优先级者编码，解决普通编码器的歧义"
 },
 {
  "t": "Program counter (PC)",
  "tz": "程序计数器",
  "d": "Holds the address of the next instruction; a hardware interrupt does not increment it",
  "dz": "存放待执行指令地址；硬件中断不递增 PC、软件中断递增"
 },
 {
  "t": "Programmed I/O (polling)",
  "tz": "程序控制 I/O（轮询）",
  "d": "CPU repeatedly reads the status register and transfers one unit at a time; simple but wastes cycles",
  "dz": "CPU 循环读状态寄存器、忙等就绪后每次传 1 字节/字；简单但浪费 CPU 周期"
 },
 {
  "t": "PROM",
  "tz": "可编程只读存储器",
  "d": "Programmable ROM — fixed AND array, programmable OR array; written once by burning fuses, not erasable",
  "dz": "可编程只读存储器——与阵列固定、或阵列可编程；用户烧断熔丝一次写入，之后不可擦除"
 },
 {
  "t": "RAM / ROM",
  "tz": "随机存取存储器 ／ 只读存储器",
  "d": "Random Access Memory (read/write, volatile) ／ Read-Only Memory (non-volatile; the ROM family includes writable PROM/EPROM/EEPROM/Flash)",
  "dz": "随机存取存储器（可读写、易失）／只读存储器（非易失；PROM/EPROM/EEPROM/Flash 可写）"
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
  "t": "Sign-and-magnitude",
  "tz": "原码",
  "d": "MSB is the sign bit (0 positive, 1 negative), the rest is magnitude; has +0 and −0",
  "dz": "最高位作符号位（0 正 1 负）、其余为绝对值；有 +0/−0 两个零"
 },
 {
  "t": "SOP",
  "tz": "积之和（与或式）",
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
  "tz": "张量处理器",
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
