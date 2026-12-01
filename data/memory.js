/* 背诵区文案：由中英双语精简版手册整理（301 条 + 27 表） */
window.MEMORY = [
 {
  "id": "L12",
  "title": "第 1–2 讲　课程导论与计算机基本结构",
  "title_en": "Lecture 1–2 — Course Intro; Basic Computer Structure",
  "sections": [
   {
    "h": "1.1 Key terms ／ 关键术语",
    "items": [
     {
      "en": "Computer system — a combination of hardware (the physical parts) and software (the programs) that works together to process data.",
      "zh": "计算机系统——硬件（物理部件）与软件（程序）的组合，二者协同处理数据。"
     },
     {
      "en": "CPU (Central Processing Unit) — the part that fetches, decodes and executes instructions; it contains the control unit (CU), the arithmetic/logic unit (ALU) and registers.",
      "zh": "中央处理器（CPU）——负责取指、译码、执行指令的部件，内部包含控制单元（CU）、算术逻辑单元（ALU）和寄存器。"
     },
     {
      "en": "Control unit (CU) — directs the operation of the processor by sequencing operations and issuing control signals.",
      "zh": "控制单元（CU）——通过安排操作顺序、发出控制信号来指挥处理器工作。"
     },
     {
      "en": "ALU — performs arithmetic and logic operations.",
      "zh": "算术逻辑单元——执行算术运算与逻辑运算。"
     },
     {
      "en": "Main memory — stores both data and instructions; it is volatile (loses its contents when power is off).",
      "zh": "主存——同时存放数据与指令；它是易失的（断电后内容丢失）。"
     },
     {
      "en": "Bus — a group of parallel wires that carries information between components.",
      "zh": "总线——在部件之间传送信息的一组并行导线。"
     },
     {
      "en": "Address bus — carries the address of the memory location or device; unidirectional (CPU → memory/I/O).",
      "zh": "地址总线——传送存储器单元或设备的地址；单向（CPU → 存储器/外设）。"
     },
     {
      "en": "Data bus — carries the actual data; bidirectional.",
      "zh": "数据总线——传送真正的数据；双向。"
     },
     {
      "en": "Control bus — carries control and timing signals (read/write, interrupt request, clock); bidirectional.",
      "zh": "控制总线——传送控制与定时信号（读/写、中断请求、时钟）；双向。"
     },
     {
      "en": "Von Neumann architecture — a design with one memory holding both instructions and data, connected to the CPU by one set of buses.",
      "zh": "冯·诺依曼结构——只用一个存储器同时存放指令和数据，并用一套总线与 CPU 相连的设计。"
     },
     {
      "en": "Harvard architecture — a design with separate instruction and data memories (and buses), so instruction and data can be fetched at the same time.",
      "zh": "哈佛结构——指令存储器与数据存储器（及总线）分开的设计，因此可以同时取指令和取数据。"
     },
     {
      "en": "Stored-program concept — the idea that instructions and data are stored together in the same memory, so a program can be treated as data.",
      "zh": "存储程序思想——指令和数据存放在同一个存储器里，因此程序也可以当作数据来处理。"
     },
     {
      "en": "Moore's Law — the number of transistors on a microchip doubles about every two years; it is an empirical regularity, not a physical law.",
      "zh": "摩尔定律——芯片上的晶体管数量大约每两年翻一番；它是经验规律，不是物理定律。"
     },
     {
      "en": "FLOPS — Floating-point Operations Per Second; a measure of computing performance.",
      "zh": "FLOPS——每秒浮点运算次数，衡量计算性能的指标。"
     },
     {
      "en": "Cache — a small, fast memory placed between the CPU and main memory.",
      "zh": "缓存——放在 CPU 与主存之间的小容量高速存储器。"
     }
    ],
    "tables": []
   },
   {
    "h": "1.2 Generations of computers ／ 计算机的代际",
    "items": [
     {
      "en": "Timeline facts worth memorizing: 2400 BC abacus · 1617 Napier's Bones · 1642 Pascal · 1833 Analytical Engine · 1940–1956 1st generation · 1964–1971 3rd generation · 1971 e-mail · 1975 Microsoft · 1976 Apple · 1977 Apple II · 2010–now 5th generation.",
      "zh": "背的时间线：公元前 2400 年算盘 · 1617 年纳皮尔筹 · 1642 年帕斯卡计算器 · 1833 年分析机 · 1940–1956 第一代 · 1964–1971 第三代 · 1971 年电子邮件 · 1975 年微软 · 1976 年苹果 · 1977 年 Apple II · 2010 年至今第五代。"
     },
     {
      "en": "Transistor count milestones: 1950s 1 → 1960s 16 → 1970s 4,500 → 1980s 275,000 → 1990s 3,100,000 → 2000s 592,000,000 → 2010s 8,000,000,000 → 2020s 92,000,000,000.",
      "zh": "管数里程碑：1950 年代 1 个 → 1960 年代 16 个 → 1970 年代 4,500 个 → 1980 年代 275,000 个 → 1990 年代 3,100,000 个 → 2000 年代 592,000,000 个 → 2010 年代 8,000,000,000 个 → 2020 年代 92,000,000,000 个。"
     },
     {
      "en": "Intel CPU transistor counts: 4004 (1971) 2,300 · 8080 (1974) 6,000 · Zilog Z80 (1976) 8,500 · 80286 (1982) 134,000 · 80386 (1985) 275,000 · 80486 (1989) 1,180,235 · Pentium (1993) 3.1 million · Pentium II (1997) 7.5 million.",
      "zh": "tel 处理器晶体管数：4004（1971）2,300 · 8080（1974）6,000 · Zilog Z80（1976）8,500 · 80286（1982）134,000 · 80386（1985）275,000 · 80486（1989）1,180,235 · Pentium（1993）310 万 · Pentium II（1997）750 万。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Generation ／ 代",
        "Key technology ／ 关键元件",
        "Characteristics ／ 特征",
        "Named machines ／ 代表机型"
       ],
       [
        "Pre-generation<br>前代",
        "Mechanical devices<br>机械装置",
        "manual operation, no programmability, no memory storage<br>手工操作、不可编程、无存储器",
        "Abacus, plus an unlabelled mechanical calculating device (the slide does not name it)<br>算盘，以及一台课件未标注名称的机械计算装置（不要写成 Babbage/差分机）"
       ],
       [
        "1st (1940–1956)<br>第一代",
        "Vacuum tubes, punch cards, magnetic drums/tape<br>真空管、穿孔卡片、磁鼓/磁带",
        "electronic; machine-language programming; batch processing; enormous size; high heat output<br>电子式；机器语言编程；批处理；体积巨大；发热量高",
        "ENIAC, EDVAC, UNIVAC, IBM-701, IBM-65"
       ],
       [
        "2nd<br>第二代",
        "Transistors, magnetic core memory, printed circuits<br>晶体管、磁芯存储器、印刷电路",
        "smaller and more reliable than tubes; assembly language and early high-level languages (FORTRAN); real-time processing possible<br>比真空管更小更可靠；汇编语言与早期高级语言（FORTRAN）；可实现实时处理",
        "IBM 1401 (1959), UNIVAC 1108"
       ],
       [
        "3rd<br>第三代",
        "Integrated circuits (ICs), semiconductor memory, operating systems<br>集成电路、半导体存储器、操作系统",
        "multiple transistors on a single silicon chip; time-sharing; high-level languages dominant<br>单个硅片上集成多个晶体管；分时；高级语言占主导",
        "IBM System/360, Honeywell DDP-516"
       ],
       [
        "4th<br>第四代",
        "Microprocessors (VLSI/ULSI)<br>微处理器（VLSI 超大规模集成 / ULSI 极大规模集成）",
        "single-chip CPU; mass-produced PCs; GUIs; LAN/WAN networking; consumer OS (Windows, macOS)<br>单芯片 CPU；大批量生产 PC；图形界面；局域网/广域网；消费级操作系统",
        "IBM PC, early Macintosh"
       ],
       [
        "5th<br>第五代",
        "AI-driven systems<br>AI 驱动系统",
        "parallel processing, logic programming, knowledge bases, NLP, expert systems, reasoning, human-like interaction; not defined by a single hardware shift<br>并行处理、逻辑编程、知识库、自然语言处理、专家系统、推理、类人交互；不由单一硬件变革定义",
        "AI machines / Watson"
       ],
       [
        "6th?<br>第六代？",
        "Quantum bits (qubits), neuromorphic chips, nanotechnology, cloud/edge AI<br>量子比特、神经形态芯片、纳米技术、云/边缘 AI",
        "quantum superposition/entanglement, brain-inspired architectures, distributed computing, deep learning, real-time AI at scale<br>量子叠加/纠缠、类脑架构、分布式计算、深度学习、规模化实时 AI",
        "IBM quantum computers, Intel Loihi 2"
       ]
      ]
     }
    ]
   },
   {
    "h": "1.3 Von Neumann vs Harvard ／ 冯·诺依曼结构与哈佛结构对比",
    "items": [],
    "tables": [
     {
      "rows": [
       [
        "Point ／ 比较项",
        "Von Neumann ／ 冯·诺依曼",
        "Harvard ／ 哈佛"
       ],
       [
        "Memory ／ 存储器",
        "One memory for instructions and data<br>一个存储器，指令与数据共用",
        "Separate instruction and data memories<br>指令存储器与数据存储器分开"
       ],
       [
        "Bus ／ 总线",
        "One set of buses (shared)<br>一套总线（共享）",
        "Two independent buses<br>两套独立总线"
       ],
       [
        "Speed ／ 速度",
        "Cannot fetch an instruction and data at the same time → von Neumann bottleneck<br>不能同时取指令和取数据 → 冯·诺依曼瓶颈",
        "Can fetch instruction and data simultaneously → faster<br>可以同时取指令和取数据 → 更快"
       ],
       [
        "Flexibility ／ 灵活性",
        "High — the memory split can change with the task<br>高——存储器划分可随任务调整",
        "Limited — fixed split between code and data<br>有限——代码与数据的划分固定"
       ],
       [
        "Typical use ／ 典型用途",
        "General-purpose computers<br>通用计算机",
        "Microcontrollers, DSPs<br>单片机、数字信号处理器"
       ]
      ]
     }
    ]
   },
   {
    "h": "1.4 Units and magnitudes ／ 单位与数量级",
    "items": [],
    "tables": [
     {
      "rows": [
       [
        "Quantity ／ 量",
        "Values ／ 数值"
       ],
       [
        "Capacity ／ 容量",
        "1 KB = 2¹⁰ B = 1,024 B; 1 MB = 2²⁰ B; 1 GB = 2³⁰ B; 1 TB = 2⁴⁰ B"
       ],
       [
        "Frequency ／ 频率",
        "1 kHz = 10³ Hz; 1 MHz = 10⁶ Hz; 1 GHz = 10⁹ Hz"
       ],
       [
        "Time ／ 时间",
        "1 ms = 10⁻³ s; 1 μs = 10⁻⁶ s; 1 ns = 10⁻⁹ s; 1 ps = 10⁻¹² s"
       ],
       [
        "Order of magnitude ／ 数量级",
        "Main memory access 50–70 ns; hard-disk access 10–20 ms (disk is ~10⁵ times slower)<br>主存访问 50–70 ns；硬盘访问 10–20 ms（硬盘约慢 10⁵ 倍）"
       ]
      ]
     }
    ]
   },
   {
    "h": "1.5 Processing units ／ 处理单元",
    "items": [
     {
      "en": "CPU — few powerful cores, optimised for sequential control-heavy work.",
      "zh": "CPU——核心少而强，擅长顺序的、控制密集的工作。"
     },
     {
      "en": "GPU — many simple cores, optimised for massively parallel work (graphics, matrix maths).",
      "zh": "GPU——核心多而简单，擅长大规模并行计算（图形、矩阵运算）。"
     },
     {
      "en": "NPU — Neural Processing Unit, accelerates neural-network inference.",
      "zh": "NPU——神经网络处理器，加速神经网络推理。"
     },
     {
      "en": "TPU — Tensor Processing Unit, Google's AI accelerator for tensor operations.",
      "zh": "TPU——张量处理器，谷歌用于张量运算的 AI 加速器。"
     },
     {
      "en": "FPGA — Field-Programmable Gate Array: hardware logic that can be reconfigured after manufacturing.",
      "zh": "FPGA——现场可编程门阵列：出厂后仍可重新配置的硬件逻辑。"
     },
     {
      "en": "Performance is quoted in FLOPS, and frequency in Hz; the two measure different things (clock speed ≠ throughput).",
      "zh": "性能用 FLOPS 表示，频率用 Hz 表示；两者衡量的不是同一件事（主频 ≠ 吞吐量）。"
     }
    ],
    "tables": []
   },
   {
    "h": "1.6 Memory and storage ／ 存储器与存储",
    "items": [
     {
      "en": "Primary storage — directly accessible by the CPU; fast, expensive and small; it can be volatile (RAM, registers, cache) or non-volatile (ROM).",
      "zh": "主存储器——CPU 可直接访问，速度快、价格贵、容量小；可以是易失的（RAM、寄存器、缓存），也可以是非易失的（ROM）。"
     },
     {
      "en": "Secondary storage — non-volatile, large, slow, cheap (HDD, SSD, optical, tape).",
      "zh": "辅助存储器——非易失、容量大、速度慢、价格便宜（硬盘、固态盘、光盘、磁带）。"
     },
     {
      "en": "RAM — Random Access Memory: read/write, volatile.",
      "zh": "RAM——随机存取存储器：可读可写、易失。"
     },
     {
      "en": "ROM — Read-Only Memory: non-volatile, permanent, read-only in normal use; the slides list the types MROM (mask-programmed at manufacture), PROM, EPROM, EEPROM, Flash ROM.",
      "zh": "ROM——只读存储器：非易失、永久存储、正常使用只读；课件把 ROM 分为 MROM（出厂掩膜固化）、PROM、EPROM、EEPROM、Flash ROM。"
     },
     {
      "en": "Storage hierarchy (top → bottom): registers → L1/L2/L3 cache → DRAM main memory → SSD → HDD → optical/tape. Going down: capacity increases, speed decreases, cost per bit decreases.",
      "zh": "存储层次（从上到下）：寄存器 → 一/二/三级缓存 → DRAM 主存 → 固态盘 → 硬盘 → 光盘/磁带。越往下：容量越大、速度越慢、每比特成本越低。"
     },
     {
      "en": "SSD has no moving parts, is the fastest secondary storage and the most expensive per GB; HDD has the largest capacity per device but is prone to mechanical failure; SSDs have a finite number of writes.",
      "zh": "固态盘没有运动部件，是速度最快的辅存、每 GB 也最贵；机械硬盘单设备容量最大，但容易发生机械故障；固态盘的写入次数有限。"
     }
    ],
    "tables": []
   },
   {
    "h": "1.7 System bus ／ 系统总线",
    "items": [],
    "tables": [
     {
      "rows": [
       [
        "Bus ／ 总线",
        "Direction ／ 方向",
        "Carries ／ 传送内容"
       ],
       [
        "Address bus ／ 地址总线",
        "Unidirectional (CPU → memory/I/O)<br>单向（CPU → 存储器/外设）",
        "Address of the location/device<br>存储单元或设备的地址"
       ],
       [
        "Data bus ／ 数据总线",
        "Bidirectional<br>双向",
        "Data being read or written<br>被读出或写入的数据"
       ],
       [
        "Control bus ／ 控制总线",
        "Bidirectional<br>双向",
        "Read/write, clock, interrupt and other control signals<br>读/写、时钟、中断等控制信号"
       ]
      ]
     }
    ]
   },
   {
    "h": "1.8 Model answers ／ 标准答案",
    "items": [
     {
      "en": "Q: State the stored-program concept.",
      "zh": "请说明存储程序思想。"
     },
     {
      "en": "A: Instructions and data are stored together in the same memory; the CPU fetches instructions from memory and executes them, so a program is just data in memory.",
      "zh": "指令和数据存放在同一个存储器里；CPU 从存储器取出指令并执行，因此程序不过是存储器中的数据。"
     },
     {
      "en": "Q: Why is the von Neumann bottleneck a bottleneck?",
      "zh": "为什么冯·诺依曼瓶颈是个瓶颈？"
     },
     {
      "en": "A: Because instructions and data share one memory and one bus, the CPU cannot fetch an instruction and a data word at the same time, so memory bandwidth limits performance.",
      "zh": "因为指令和数据共用同一个存储器与同一套总线，CPU 不能同时取指令和取数据，所以存储器带宽限制了性能。"
     },
     {
      "en": "Q: Give two differences between von Neumann and Harvard architecture.",
      "zh": "请说出冯·诺依曼结构与哈佛结构的两个区别。"
     },
     {
      "en": "A: Von Neumann uses one memory and one bus for both instructions and data and is more flexible but slower; Harvard uses separate instruction/data memories and buses, allowing simultaneous fetches (faster) but with a fixed memory split (less flexible).",
      "zh": "冯·诺依曼结构用同一个存储器和同一套总线存放指令与数据，更灵活但更慢；哈佛结构用分开的指令/数据存储器与总线，可以同时取指取数（更快），但存储器划分固定（灵活性差）。"
     },
     {
      "en": "Q: How many bytes are in 4 GB?",
      "zh": "4 GB 等于多少字节？"
     },
     {
      "en": "A: 4 × 2³⁰ = 2³² = 4,294,967,296 bytes.",
      "zh": "4 × 2³⁰ = 2³² = 4,294,967,296 字节。"
     },
     {
      "en": "Q: State Moore's Law and say whether it is a physical law.",
      "zh": "请陈述摩尔定律，并说明它是不是物理定律。"
     },
     {
      "en": "A: The number of transistors on a microchip doubles about every two years; it is an empirical regularity, not a physical law, so it can deviate.",
      "zh": "芯片上的晶体管数量约每两年翻一番；它是经验规律而非物理定律，因此可能出现偏离。"
     }
    ],
    "tables": []
   },
   {
    "h": "1.9 Traps ／ 易错点",
    "items": [
     {
      "en": "⚠ Trap: The address bus is unidirectional, the data bus is bidirectional — swapping them is the classic MCQ trap.",
      "zh": "：地址总线单向、数据总线双向，把两者弄反是最经典的选择题陷阱。"
     },
     {
      "en": "⚠ Trap: In von Neumann, instructions and data share one memory; saying \"instructions in ROM and data in RAM\" describes Harvard, not von Neumann.",
      "zh": "：冯·诺依曼结构中指令与数据共用一个存储器；说\"指令在 ROM、数据在 RAM\"描述的是哈佛结构，不是冯·诺依曼。"
     },
     {
      "en": "⚠ Trap: The 5th generation is not defined by a single hardware change — it is defined by AI technologies.",
      "zh": "：第五代不是由某一种硬件变革定义的，而是由 AI 技术定义的。"
     },
     {
      "en": "⚠ Trap: 1 KB = 1,024 B (2¹⁰), not 1,000 B, in this course's usage.",
      "zh": "：按本课程的用法，1 KB = 1,024 B（2¹⁰），不是 1,000 B。"
     }
    ],
    "tables": []
   }
  ]
 },
 {
  "id": "L3",
  "title": "第 3 讲　输入/输出单元",
  "title_en": "Lecture 3 — Input/Output Units",
  "sections": [
   {
    "h": "3.1 Key terms ／ 关键术语",
    "items": [
     {
      "en": "Peripheral — any device connected to the computer for input, output or storage.",
      "zh": "外围设备——为输入、输出或存储而连接到计算机的任何设备。"
     },
     {
      "en": "Device controller — hardware that sits between the bus and a device; it handles the device's timing, formats and status.",
      "zh": "设备控制器——位于总线与设备之间的硬件，负责设备的时序、格式与状态。"
     },
     {
      "en": "Interface — the circuitry that matches the speed, voltage and data format between the CPU/bus and a device; it also provides buffering, status and handshaking.",
      "zh": "接口——使 CPU/总线与设备之间在速度、电压和数据格式上相匹配的电路；它还提供缓冲、状态和握手功能。"
     },
     {
      "en": "I/O port — the connection point (physical connector plus the addressable registers behind it).",
      "zh": "I/O 端口——连接点（物理连接器，加上它背后可寻址的寄存器）。"
     },
     {
      "en": "Programmed I/O (polling) — the CPU repeatedly reads the device status register and waits (busy-wait) until the device is ready.",
      "zh": "程序控制 I/O（轮询）——CPU 反复读取设备状态寄存器、忙等，直到设备就绪。"
     },
     {
      "en": "Interrupt-driven I/O — the CPU issues the command, continues other work, and the device raises an interrupt when it is ready.",
      "zh": "中断驱动 I/O——CPU 发出命令后继续做其他工作，设备就绪时向 CPU 发出中断。"
     },
     {
      "en": "DMA (Direct Memory Access) — a DMA controller transfers a whole block between memory and a device without CPU involvement; the CPU only sets it up at the start and is interrupted once when the block is complete.",
      "zh": "DMA（直接存储器访问）——由 DMA 控制器在存储器与设备之间搬运整块数据，不需要 CPU 参与；CPU 只在开始时设置（配置）DMA 控制器，整块传完后被中断一次。"
     },
     {
      "en": "Interrupt — a signal that causes the CPU to suspend the current program and run a handler.",
      "zh": "中断——使 CPU 暂停当前程序、转去执行处理程序的信号。"
     },
     {
      "en": "IRQ — Interrupt Request.",
      "zh": "IRQ——中断请求。"
     },
     {
      "en": "ISR — Interrupt Service Routine: the handler that services a particular interrupt.",
      "zh": "ISR——中断服务例程：处理某一特定中断的程序。"
     },
     {
      "en": "IVT — Interrupt Vector Table: a table of handler entry addresses used to identify which ISR to run.",
      "zh": "IVT——中断向量表：记录各处理程序入口地址的表，用来确定该运行哪个 ISR。"
     },
     {
      "en": "Nested interrupt — a higher-priority interrupt that occurs while a lower-priority ISR is running and pre-empts it.",
      "zh": "嵌套中断——低优先级 ISR 正在执行时发生的高优先级中断，它抢占了前者。"
     },
     {
      "en": "PMIO (port-mapped I/O) — devices live in a separate I/O address space and are accessed with dedicated IN/OUT instructions (x86).",
      "zh": "PMIO（端口映射 I/O）——设备位于独立的 I/O 地址空间，用专用的 IN/OUT 指令访问（x86）。"
     },
     {
      "en": "MMIO (memory-mapped I/O) — device registers are placed in the normal memory address space and accessed with ordinary LOAD/STORE instructions (ARM, 8051, RISC-V).",
      "zh": "MMIO（内存映射 I/O）——设备寄存器被放入普通的内存地址空间，用普通的 LOAD/STORE 指令访问（ARM、8051、RISC-V）。"
     }
    ],
    "tables": []
   },
   {
    "h": "3.2 The three I/O layers ／ I/O 的三个层次",
    "items": [],
    "tables": [
     {
      "rows": [
       [
        "Layer ／ 层次",
        "What it contains ／ 内容",
        "Example ／ 例子"
       ],
       [
        "User-level libraries<br>用户层库",
        "Simple interface for the program to perform I/O<br>供程序执行 I/O 的简单接口",
        "C/C++ stdio"
       ],
       [
        "Kernel-level modules<br>内核层模块",
        "Device drivers + device-independent I/O modules<br>设备驱动 + 与设备无关的 I/O 模块",
        "OS kernel<br>操作系统内核"
       ],
       [
        "Hardware<br>硬件",
        "The actual devices and their controllers<br>真实设备及其控制器",
        "Disk, keyboard, NIC<br>磁盘、键盘、网卡"
       ]
      ]
     }
    ]
   },
   {
    "h": "3.3 Three I/O control techniques ／ 三种 I/O 控制技术",
    "items": [
     {
      "en": "Programmed I/O (polling) procedure: issue the command → repeatedly read the status register → when ready, transfer the data → repeat. The CPU wastes time in a busy-wait loop.",
      "zh": "程序控制 I/O（轮询）流程：发出命令 → 反复读状态寄存器 → 就绪后传送数据 → 重复。CPU 在忙等循环中浪费时间。"
     },
     {
      "en": "DMA procedure: the CPU programs the DMA controller (source, destination, count) → the controller requests the bus and moves data directly to/from memory → when the block is finished the controller interrupts the CPU once.",
      "zh": "DMA 流程：CPU 先给 DMA 控制器编程（源、目的、传输量）→ 控制器申请总线，直接在存储器与设备之间搬运数据 → 整块传完后控制器向 CPU 发一次中断。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "",
        "Programmed I/O<br>程序控制 I/O",
        "Interrupt-driven I/O<br>中断驱动 I/O",
        "DMA"
       ],
       [
        "CPU involvement ／ CPU 参与度",
        "Very high<br>极高",
        "Medium<br>中等",
        "Very low<br>极低"
       ],
       [
        "Hardware complexity ／ 硬件复杂度",
        "Zero<br>零",
        "Low<br>低",
        "High (needs a DMA controller)<br>高（需 DMA 控制器）"
       ],
       [
        "Speed ／ 速度",
        "Very slow<br>很慢",
        "Dynamic, interactive<br>动态、可交互",
        "Very high speed<br>非常高"
       ],
       [
        "Latency ／ 延迟",
        "Low<br>低",
        "Medium<br>中",
        "Low<br>低"
       ],
       [
        "Data transfer volume ／ 数据传送量",
        "Very low<br>极低",
        "Medium<br>中等",
        "Very high<br>极高"
       ],
       [
        "Example ／ 例子",
        "Status signal lights<br>状态指示灯",
        "Keyboard press<br>键盘按键",
        "Hard-disk data transfer<br>硬盘数据传输"
       ]
      ]
     }
    ]
   },
   {
    "h": "3.4 Interrupt priority order ／ 中断优先级（从高到低）",
    "items": [
     {
      "en": "Priority only decides which ISR runs first. A higher-priority interrupt jumps the queue and may pre-empt a running lower-priority ISR.",
      "zh": "优先级只决定哪个 ISR 先运行。更高优先级的中断可以插队，并可能抢占正在运行的低优先级 ISR。"
     },
     {
      "en": "Careful — two slides differ: p036 says a software interrupt has the highest priority among all interrupts, while the p038 table lists software interrupts as *customizable*. If the question asks for the top hardware interrupt, answer NMI; if it refers to p036, answer software interrupt.",
      "zh": "：两页说法不同——p036 说软件中断在所有中断中优先级最高，而 p038 的表格把软件中断写成“可自定义”。问“最高的硬件中断”答 NMI；若指 p036 则答软件中断。"
     },
     {
      "en": "Nested interrupts are LIFO: main → ISR_low → ISR_high → back to ISR_low → main. The classic mistake is returning to main straight from ISR_high.",
      "zh": "嵌套中断是后进先出：主程序 → ISR_low → ISR_high → 返回 ISR_low → 返回主程序。最经典的错误是从 ISR_high 直接返回主程序。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Interrupt type ／ 中断类型",
        "Example ／ 例子",
        "Priority ／ 优先级"
       ],
       [
        "Non-maskable interrupt (NMI)<br>不可屏蔽中断",
        "Hardware failure<br>硬件故障",
        "Highest<br>最高"
       ],
       [
        "Hardware reset<br>硬件复位",
        "Power button, reset button<br>电源键、复位键",
        "Highest after NMI<br>仅次于 NMI"
       ],
       [
        "Timer interrupt<br>定时器中断",
        "Clock, interval timer<br>时钟、间隔定时器",
        "Very high<br>很高"
       ],
       [
        "External hardware interrupt<br>外部硬件中断",
        "Sensor trigger, emergency stop<br>传感器触发、急停按钮",
        "High<br>高"
       ],
       [
        "I/O device interrupt<br>I/O 设备中断",
        "Keyboard, mouse<br>键盘、鼠标",
        "Medium<br>中"
       ],
       [
        "Disk/storage interrupt<br>磁盘/存储中断",
        "HDD/SSD transfer complete<br>硬盘/固态盘传输完成",
        "Medium-low<br>中低"
       ],
       [
        "Network interrupt<br>网络中断",
        "Ethernet/Wi-Fi transfer complete<br>以太网/Wi-Fi 传输完成",
        "Low to medium<br>低到中"
       ],
       [
        "Software interrupt<br>软件中断",
        "Interrupt instructions<br>中断指令",
        "Customizable<br>可自定义"
       ]
      ]
     }
    ]
   },
   {
    "h": "3.5 Hardware vs software interrupt ／ 硬件中断与软件中断",
    "items": [],
    "tables": [
     {
      "rows": [
       [
        "",
        "Hardware interrupt ／ 硬件中断",
        "Software interrupt ／ 软件中断"
       ],
       [
        "Source ／ 来源",
        "External device (keyboard, timer, disk)<br>外部设备（键盘、定时器、磁盘）",
        "Executed instruction in a program<br>程序中执行的指令"
       ],
       [
        "Timing ／ 时机",
        "Asynchronous (any time)<br>异步（随时可能）",
        "Synchronous (at a known point)<br>同步（在确定的点）"
       ],
       [
        "Purpose ／ 目的",
        "React to a device event<br>响应设备事件",
        "Request an OS service (system call), signal an error<br>请求操作系统服务（系统调用）、报告错误"
       ]
      ]
     }
    ]
   },
   {
    "h": "3.6 Ports and speeds ／ 端口与速度（数字必背）",
    "items": [],
    "tables": [
     {
      "rows": [
       [
        "Port ／ 端口",
        "Speed / fact ／ 速度或事实"
       ],
       [
        "USB 2.0",
        "480 Mbps"
       ],
       [
        "USB 3.0",
        "4,800 Mbps = 4.8 Gbps"
       ],
       [
        "Ethernet ／ 以太网",
        "10 / 100 / 1000 / 10000 Mbps"
       ],
       [
        "FireWire (IEEE 1394)",
        "400 / 800 Mbps, 3.2 Gbps (in development)<br>400 / 800 Mbps，3.2 Gbps（开发中）"
       ],
       [
        "VGA / DVI / HDMI",
        "Video ports: VGA = analogue (CRT/older LCD), DVI and HDMI = digital<br>视频端口：VGA 为模拟（CRT/较老 LCD），DVI 与 HDMI 为数字"
       ]
      ]
     }
    ]
   },
   {
    "h": "3.7 Model answers ／ 标准答案",
    "items": [
     {
      "en": "Q: Why do computers need I/O interfaces and controllers?",
      "zh": "计算机为什么需要 I/O 接口和控制器？"
     },
     {
      "en": "A: Because peripherals have different speeds, formats and signal levels; the interface matches speed (buffering), converts formats and provides status/handshaking so the fast CPU and slow devices can work together.",
      "zh": "因为外设在速度、格式和信号电平上各不相同；接口负责速度匹配（缓冲）、格式转换并提供状态/握手，使快速的 CPU 与慢速设备能够协同工作。"
     },
     {
      "en": "Q: Compare programmed I/O, interrupt-driven I/O and DMA.",
      "zh": "比较程序控制 I/O、中断驱动 I/O 和 DMA。"
     },
     {
      "en": "A: In programmed I/O the CPU busy-waits and does everything (very high involvement, slow). In interrupt-driven I/O the CPU issues the command and is interrupted when the device is ready (medium involvement). In DMA a controller moves the whole block directly to/from memory and the CPU is involved only at the start and end (very low involvement, fastest).",
      "zh": "程序控制 I/O 中 CPU 忙等、全程参与（参与度极高、很慢）；中断驱动 I/O 中 CPU 发出命令后被设备就绪中断（参与度中等）；DMA 中由控制器直接在存储器与设备间搬运整块数据，CPU 只在首尾参与（参与度极低、最快）。"
     },
     {
      "en": "Q: State the difference between port-mapped and memory-mapped I/O.",
      "zh": "说明端口映射 I/O 与内存映射 I/O 的区别。"
     },
     {
      "en": "A: Port-mapped I/O uses a separate I/O address space and dedicated IN/OUT instructions (x86); memory-mapped I/O places device registers in the memory address space and uses normal LOAD/STORE instructions (ARM, 8051, RISC-V), at the cost of reducing available RAM.",
      "zh": "端口映射 I/O 使用独立的 I/O 地址空间和专用的 IN/OUT 指令（x86）；内存映射 I/O 把设备寄存器放进内存地址空间，用普通 LOAD/STORE 指令访问（ARM、8051、RISC-V），代价是占用内存、减少可用 RAM。"
     },
     {
      "en": "Q: What happens during an interrupt?",
      "zh": "中断发生时会发生什么？"
     },
     {
      "en": "A: The device raises an IRQ; the CPU finishes the current instruction, saves the context, reads the IVT to identify the handler, executes the ISR, then restores the context and resumes.",
      "zh": "设备发出中断请求；CPU 执行完当前指令、保存上下文、读取中断向量表确定处理程序、执行 ISR，然后恢复上下文并继续原程序。"
     }
    ],
    "tables": []
   },
   {
    "h": "3.8 Traps ／ 易错点",
    "items": [
     {
      "en": "⚠ Trap: Programmed I/O and DMA both have low latency; only interrupt-driven I/O has medium latency.",
      "zh": "：程序控制 I/O 和 DMA 都是低延迟；只有中断驱动 I/O 是中等延迟。"
     },
     {
      "en": "⚠ Trap: DMA does not remove the CPU from the transfer completely — the CPU still sets it up and services the completion interrupt.",
      "zh": "：DMA 并没有让 CPU 完全脱离传送——CPU 仍要负责初始化，并处理完成中断。"
     },
     {
      "en": "⚠ Trap: In nested interrupts the CPU returns to the interrupted ISR first, not to the main program.",
      "zh": "：嵌套中断中，CPU 先返回到被打断的 ISR，而不是直接返回主程序。"
     },
     {
      "en": "⚠ Trap: Memory-mapped I/O reduces available RAM; port-mapped I/O does not.",
      "zh": "：内存映射 I/O 会减少可用 RAM；端口映射 I/O 不会。"
     }
    ],
    "tables": []
   }
  ]
 },
 {
  "id": "L4",
  "title": "第 4 讲　数字编码与表示",
  "title_en": "Lecture 4 — Number Code and Representation",
  "sections": [
   {
    "h": "4.1 Key terms ／ 关键术语",
    "items": [
     {
      "en": "Positional number system — each digit's value = digit × base^position.",
      "zh": "位权计数制——每一位的数值 = 数字 × 基数的位次次幂。"
     },
     {
      "en": "Base (radix) — the number of distinct digits: 2, 8, 10, 16.",
      "zh": "基数——不同数字符号的个数：2、8、10、16。"
     },
     {
      "en": "MSB / LSB — Most / Least Significant Bit (leftmost / rightmost).",
      "zh": "MSB / LSB——最高有效位 / 最低有效位（最左 / 最右）。"
     },
     {
      "en": "Sign-and-magnitude — sign bit plus magnitude.",
      "zh": "原码（符号-数值表示）——符号位加绝对值。"
     },
     {
      "en": "1's complement — negative numbers stored as the bitwise complement.",
      "zh": "反码——负数按逐位取反存放。"
     },
     {
      "en": "2's complement — 1's complement + 1; the standard way to represent signed integers.",
      "zh": "补码——反码加 1；表示带符号整数的标准方法。"
     },
     {
      "en": "Overflow — a result that cannot be represented in the available number of bits.",
      "zh": "溢出——结果超出可用位数所能表示的范围。"
     },
     {
      "en": "BCD (Binary-Coded Decimal) — each decimal digit is coded in 4 bits (8421 code).",
      "zh": "BCD（二-十进制码）——每一位十进制数字用 4 位二进制编码（8421 码）。"
     },
     {
      "en": "Gray code — a code in which adjacent values differ by exactly one bit.",
      "zh": "格雷码——相邻两个值只有一位不同的编码。"
     },
     {
      "en": "ASCII — 7-bit alphanumeric code.",
      "zh": "ASCII——7 位字母数字编码。"
     },
     {
      "en": "EBCDIC — 8-bit alphanumeric code (IBM).",
      "zh": "EBCDIC——8 位字母数字编码（IBM）。"
     },
     {
      "en": "Parity bit — an extra bit added so the number of 1s is even (even parity) or odd (odd parity).",
      "zh": "奇偶校验位——为使\"1\"的个数为偶数（偶校验）或奇数（奇校验）而附加的一位。"
     },
     {
      "en": "Hamming code — an error-correcting code that can detect 2-bit errors and correct 1-bit errors.",
      "zh": "海明码——能检出 2 位错、纠正 1 位错的纠错码。"
     }
    ],
    "tables": []
   },
   {
    "h": "4.2 The four bases ／ 四种进制",
    "items": [
     {
      "en": "Binary → octal: group 3 bits from the radix point.",
      "zh": "制转八进制：从小数点起每 3 位一组。"
     },
     {
      "en": "Binary → hexadecimal: group 4 bits from the radix point.",
      "zh": "制转十六进制：从小数点起每 4 位一组。"
     },
     {
      "en": "Decimal → any base: divide repeatedly by the base, remainders read bottom-to-top (for the integer part).",
      "zh": "制转任意进制：不断除以基数，余数从下往上读（整数部分）。"
     },
     {
      "en": "Any base → decimal: expand by positional weights.",
      "zh": "进制转十进制：按位权展开相加。"
     },
     {
      "en": "Hexadecimal notation: letters must be CAPITAL (FF, 1A, 3E); a trailing \"h\" is also used (0FFh, 1Ah, 3Eh).",
      "zh": "进制书写规范：字母必须大写（FF、1A、3E）；也可在末尾加后缀 h（0FFh、1Ah、3Eh）。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Base ／ 基数",
        "Name ／ 名称",
        "Digits ／ 数字符号",
        "Example ／ 例子"
       ],
       [
        "2",
        "Binary ／ 二进制",
        "0, 1",
        "1101₂ = 13₁₀"
       ],
       [
        "8",
        "Octal ／ 八进制",
        "0–7",
        "175₈ = 125₁₀"
       ],
       [
        "10",
        "Decimal ／ 十进制",
        "0–9",
        "125₁₀"
       ],
       [
        "16",
        "Hexadecimal ／ 十六进制",
        "0–9, A–F",
        "1A₁₆ = 26₁₀"
       ]
      ]
     }
    ]
   },
   {
    "h": "4.3 Signed representations ／ 带符号表示（n 位）",
    "items": [
     {
      "en": "2's complement = 1's complement + 1.",
      "zh": "= 反码 + 1。"
     },
     {
      "en": "Subtracting = adding the 2's complement: A − B = A + (−B); the final carry out of the sign bit is discarded.",
      "zh": "就是加补码：A − B = A + (−B)；符号位最后的进位丢弃。"
     },
     {
      "en": "For n = 4: range is −8 … +7; for n = 8: −128 … +127.",
      "zh": "位时范围是 −8 … +7；8 位时是 −128 … +127。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Representation ／ 表示法",
        "Positive ／ 正数",
        "Negative ／ 负数",
        "Range ／ 范围",
        "Zero ／ 零"
       ],
       [
        "Sign-and-magnitude<br>原码",
        "0 + magnitude<br>0 加绝对值",
        "1 + magnitude<br>1 加绝对值",
        "−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1)",
        "two zeros (+0, −0)<br>两个零"
       ],
       [
        "1's complement<br>反码",
        "plain binary<br>原样二进制",
        "invert every bit<br>逐位取反",
        "−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1)",
        "two zeros<br>两个零"
       ],
       [
        "2's complement<br>补码",
        "plain binary<br>原样二进制",
        "invert every bit then +1<br>逐位取反后加 1",
        "−2ⁿ⁻¹ … +2ⁿ⁻¹−1",
        "one zero<br>一个零"
       ]
      ]
     }
    ]
   },
   {
    "h": "4.4 Overflow ／ 溢出",
    "items": [
     {
      "en": "Overflow occurs when the result of an addition/subtraction falls outside the representable range.",
      "zh": "当加/减的结果超出可表示范围时，就发生溢出。"
     },
     {
      "en": "Rule: adding two numbers of the same sign and getting a result of the opposite sign → overflow. Adding numbers of opposite signs can never overflow.",
      "zh": "：两个同号数相加得到异号的结果 → 溢出；异号数相加永远不会溢出。"
     },
     {
      "en": "Hardware rule: overflow = carry into the sign bit XOR carry out of the sign bit.",
      "zh": "判据：溢出 = 进入符号位的进位 异或 从符号位出去的进位。"
     }
    ],
    "tables": []
   },
   {
    "h": "4.5 Special codes ／ 特殊编码",
    "items": [
     {
      "en": "Binary → Gray: keep the MSB; each next Gray bit = XOR of the two adjacent binary bits: Gᵢ = Bᵢ ⊕ Bᵢ₊₁.",
      "zh": "二进制转格雷码：最高位保持不变；其余每位 = 相邻两位二进制数的异或：Gᵢ = Bᵢ ⊕ Bᵢ₊₁。"
     },
     {
      "en": "Gray → Binary: keep the MSB; each next binary bit = XOR of the previous binary bit and the current Gray bit: Bᵢ = Bᵢ₊₁ ⊕ Gᵢ.",
      "zh": "格雷码转二进制：最高位保持不变；其余每位 = 前一位二进制结果与当前格雷位的异或：Bᵢ = Bᵢ₊₁ ⊕ Gᵢ。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Code ／ 编码",
        "Rule ／ 规则",
        "Notes ／ 说明"
       ],
       [
        "BCD (8421)",
        "one decimal digit → 4 bits<br>一位十进制数 → 4 位",
        "1010–1111 are invalid; e.g. 99₁₀ = 1001 1001<br>1010–1111 是非法码；如 99₁₀ = 1001 1001"
       ],
       [
        "Excess-3<br>余 3 码",
        "BCD + 0011",
        "self-complementing<br>自补码"
       ],
       [
        "Gray code<br>格雷码",
        "adjacent codes differ in 1 bit<br>相邻码只有 1 位不同",
        "used to avoid decoding glitches<br>用于消除译码毛刺"
       ],
       [
        "ASCII",
        "7-bit",
        "e.g. A = 100 0001₂ = 41₁₆; parity bit may be added<br>如 A = 100 0001₂ = 41₁₆；可加校验位"
       ],
       [
        "EBCDIC",
        "8-bit",
        "IBM mainframe code<br>IBM 大型机编码"
       ]
      ]
     }
    ]
   },
   {
    "h": "4.6 Error detection and correction ／ 检错与纠错",
    "items": [
     {
      "en": "Parity: add one bit so the total number of 1s is even (even parity) or odd (odd parity).",
      "zh": "校验：增加一位，使\"1\"的总个数为偶数（偶校验）或奇数（奇校验）。"
     },
     {
      "en": "Hamming code: ／ 海明码：",
      "zh": "d k check bits to n data bits to form an n + k bit code word."
     }
    ],
    "tables": []
   },
   {
    "h": "4.7 Model answers ／ 标准答案",
    "items": [
     {
      "en": "Q: Convert 1101₂ to decimal and to hexadecimal.",
      "zh": "把 1101₂ 转成十进制和十六进制。"
     },
     {
      "en": "A: 1101₂ = 8 + 4 + 1 = 13₁₀ = D₁₆.",
      "zh": "1101₂ = 8 + 4 + 1 = 13₁₀ = D₁₆。"
     },
     {
      "en": "Q: Find the 8-bit 2's complement representation of −99.",
      "zh": "求 −99 的 8 位补码。"
     },
     {
      "en": "A: 99 = 0110 0011; 1's complement = 1001 1100; add 1 → 1001 1101.",
      "zh": "99 = 0110 0011；反码 = 1001 1100；加 1 → 1001 1101。"
     },
     {
      "en": "Q: What is the range of an 8-bit 2's complement number?",
      "zh": "8 位补码的表示范围是多少？"
     },
     {
      "en": "A: −128 to +127 (i.e., −2⁷ to 2⁷−1).",
      "zh": "−128 到 +127（即 −2⁷ 到 2⁷−1）。"
     },
     {
      "en": "Q: How do you detect overflow in 4-bit 2's complement addition?",
      "zh": "4 位补码加法如何判断溢出？"
     },
     {
      "en": "A: If two operands with the same sign produce a result with the opposite sign there is overflow; equivalently, if the carry into the sign bit differs from the carry out of it.",
      "zh": "两个同号操作数得到异号结果就是溢出；等价地说，进入符号位的进位与从符号位出去的进位不同，就是溢出。"
     },
     {
      "en": "Q: Why is Gray code used?",
      "zh": "为什么要用格雷码？"
     },
     {
      "en": "A: Because only one bit changes between adjacent values, so a decoding error can only produce an adjacent value (no glitch spikes).",
      "zh": "因为相邻值之间只有一位变化，所以译码出错只会得到相邻值（不会产生毛刺尖峰）。"
     },
     {
      "en": "Q: How many check bits are needed for 8 data bits in Hamming code?",
      "zh": "海明码中 8 位数据需要几位校验位？"
     },
     {
      "en": "A: k = 4, because 2³ = 8 < 8 + 3 + 1 = 12 but 2⁴ = 16 ≥ 13 → a 12-bit code word.",
      "zh": "k = 4，因为 2³ = 8 < 8+3+1 = 12，而 2⁴ = 16 ≥ 13 → 共 12 位码字。"
     }
    ],
    "tables": []
   },
   {
    "h": "4.8 Traps ／ 易错点",
    "items": [
     {
      "en": "⚠ Trap: 1's complement and sign-magnitude have two zeros; only 2's complement has one.",
      "zh": "：反码和原码有两个零；只有补码只有一个零。"
     },
     {
      "en": "⚠ Trap: The 2's complement range is asymmetric: one more negative value than positive.",
      "zh": "：补码范围不对称：负数比正数多一个。"
     },
     {
      "en": "⚠ Trap: BCD is not binary: 12₁₀ = 0001 0010 in BCD but 1100 in binary.",
      "zh": "：BCD 不是二进制：12₁₀ 的 BCD 是 0001 0010，二进制是 1100。"
     },
     {
      "en": "⚠ Trap: Parity detects but does not correct; Hamming detects 2 and corrects 1.",
      "zh": "：奇偶校验只能检错不能纠错；海明码检 2 位、纠 1 位。"
     },
     {
      "en": "⚠ Trap: Hamming check bits go at positions 1, 2, 4, 8 …, not at the end.",
      "zh": "：海明码校验位放在第 1、2、4、8…… 位，不是放在末尾。"
     }
    ],
    "tables": []
   }
  ]
 },
 {
  "id": "L5",
  "title": "第 5 讲　布尔代数",
  "title_en": "Lecture 5 — Boolean Algebra",
  "sections": [
   {
    "h": "5.1 Key terms ／ 关键术语",
    "items": [
     {
      "en": "Binary variable — a variable that can take only two values, 0 or 1.",
      "zh": "二值变量——只能取 0 或 1 两个值的变量。"
     },
     {
      "en": "Boolean algebra — the algebra of binary variables with the operations OR (+), AND (·) and NOT (').",
      "zh": "布尔代数——对二值变量做或（+）、与（·）、非（'）运算的代数。"
     },
     {
      "en": "Truth table (TT) — a table listing the output for every possible input combination; n variables → 2ⁿ rows.",
      "zh": "真值表——列出所有输入组合对应输出的表；n 个变量 → 2ⁿ 行。"
     },
     {
      "en": "Boolean function — an expression that maps binary inputs to a binary output, built from variables, operators, parentheses and =.",
      "zh": "布尔函数——把二值输入映射为二值输出的表达式，由变量、运算符、括号和等号构成。"
     },
     {
      "en": "Complement of a function — the inverse function, obtained by complementing every literal and swapping AND ↔ OR (and 0 ↔ 1).",
      "zh": "函数的反函数（求补）——把每个变量取反、与或互换（0 与 1 互换）得到。"
     },
     {
      "en": "Literal — a single variable in true or complemented form (A or A').",
      "zh": "变量项（literal）——单个变量本身或其反（A 或 A'）。"
     },
     {
      "en": "Axiom / postulate — a fundamental law assumed true, from which theorems are proved.",
      "zh": "公理——被假定为真的基本定律，定理由它推出。"
     },
     {
      "en": "Theorem — an identity derived from the axioms.",
      "zh": "定理——由公理推导出的恒等式。"
     }
    ],
    "tables": []
   },
   {
    "h": "5.2 Operations and precedence ／ 运算与优先级",
    "items": [
     {
      "en": "Precedence (highest → lowest): brackets → NOT → AND → OR. Brackets overwrite the default order: a·(b+c) is not the same as a·b + c.",
      "zh": "优先级（从高到低）：括号 → 非 → 与 → 或。括号可以改写默认顺序：a·(b+c) 与 a·b + c 不相同。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Operation ／ 运算",
        "Symbol ／ 符号",
        "Meaning ／ 含义"
       ],
       [
        "OR ／ 或",
        "+",
        "1 if any input is 1<br>任一输入为 1 则为 1"
       ],
       [
        "AND ／ 与",
        "· (or nothing)<br>· 或省略",
        "1 only if all inputs are 1<br>全部输入为 1 才为 1"
       ],
       [
        "NOT ／ 非",
        "' (or overbar)<br>' 或上划线",
        "inverts the value<br>取值取反"
       ]
      ]
     }
    ]
   },
   {
    "h": "5.3 Axioms (postulates) ／ 公理",
    "items": [],
    "tables": [
     {
      "rows": [
       [
        "Postulate ／ 公理",
        "Statement ／ 表述"
       ],
       [
        "Closure ／ 封闭性",
        "x + y and x·y are also in B (still 0 or 1)<br>x+y 与 x·y 仍属于 B（仍是 0 或 1）"
       ],
       [
        "Identity ／ 同一性",
        "x + 0 = x; x · 1 = x"
       ],
       [
        "Commutativity ／ 交换性",
        "x + y = y + x; x·y = y·x"
       ],
       [
        "Distributivity ／ 分配性",
        "x(y + z) = xy + xz; x + yz = (x + y)(x + z)"
       ],
       [
        "Complement ／ 互补性",
        "x + x' = 1; x · x' = 0"
       ]
      ]
     }
    ]
   },
   {
    "h": "5.4 Theorems ／ 定理",
    "items": [
     {
      "en": "Complement of a whole function: complement every literal, swap · ↔ +, and swap 0 ↔ 1.",
      "zh": "对整个函数求补：每个变量取反，· 与 + 互换，0 与 1 互换。"
     },
     {
      "en": "Example: F = A·B' + C → F' = (A' + B)·C'.",
      "zh": "例：F = A·B' + C → F' = (A' + B)·C'。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Identity ／ 恒等式",
        "AND form ／ 与形式",
        "OR form ／ 或形式"
       ],
       [
        "Idempotent ／ 幂等",
        "A·A = A",
        "A + A = A"
       ],
       [
        "Null / dominance ／ 零一",
        "A·0 = 0",
        "A + 1 = 1"
       ],
       [
        "Identity ／ 同一",
        "A·1 = A",
        "A + 0 = A"
       ],
       [
        "Complement ／ 互补",
        "A·A' = 0",
        "A + A' = 1"
       ],
       [
        "Involution ／ 对合",
        "(A')' = A",
        "—"
       ]
      ]
     },
     {
      "rows": [
       [
        "Law ／ 定律",
        "OR form ／ 或形式",
        "AND form ／ 与形式"
       ],
       [
        "Commutative ／ 交换律",
        "A + B = B + A",
        "A·B = B·A"
       ],
       [
        "Associative ／ 结合律",
        "A + (B + C) = (A + B) + C",
        "A·(B·C) = (A·B)·C"
       ],
       [
        "Distributive ／ 分配律",
        "A + (B·C) = (A + B)·(A + C)",
        "A·(B + C) = A·B + A·C"
       ]
      ]
     },
     {
      "rows": [
       [
        "Law ／ 定律",
        "Expression ／ 表达式",
        "Simplified ／ 化简结果"
       ],
       [
        "Absorption ／ 吸收律",
        "A + A·B ; A·(A + B)",
        "A"
       ],
       [
        "Redundancy ／ 冗余律",
        "A + A'·B ; A·(A' + B)",
        "A + B ; A·B"
       ],
       [
        "Consensus ／ 共识律",
        "A·B + A'·C + B·C",
        "A·B + A'·C (the BC term is redundant)<br>（BC 项是多余的）"
       ]
      ]
     }
    ]
   },
   {
    "h": "5.6 Model answers ／ 标准答案",
    "items": [
     {
      "en": "Q: Prove A + A·B = A.",
      "zh": "证明 A + A·B = A。"
     },
     {
      "en": "A: A + A·B = A(1 + B) = A·1 = A (distributive, null, identity).",
      "zh": "A + A·B = A(1 + B) = A·1 = A（分配律、零一律、同一律）。"
     },
     {
      "en": "Q: Prove A + A'·B = A + B.",
      "zh": "证明 A + A'·B = A + B。"
     },
     {
      "en": "A: A + A'B = (A + A')(A + B) = 1·(A + B) = A + B (distributive, complement, identity).",
      "zh": "A + A'B = (A + A')(A + B) = 1·(A + B) = A + B（分配律、互补律、同一律）。"
     },
     {
      "en": "Q: Find the complement of F = A·B + C·D'.",
      "zh": "求 F = A·B + C·D' 的反函数。"
     },
     {
      "en": "A: F' = (A' + B')·(C' + D).",
      "zh": "F' = (A' + B')·(C' + D)。"
     },
     {
      "en": "Q: Why is A + B·C = (A + B)(A + C) surprising?",
      "zh": "为什么 A + B·C = (A + B)(A + C) 让人觉得意外？"
     },
     {
      "en": "A: Because in ordinary algebra OR does not distribute over AND; in Boolean algebra it does — it is one of the distinctive theorems.",
      "zh": "因为在普通代数里\"或\"不能分配到\"与\"上；而在布尔代数里可以——这是布尔代数独有的定理之一。"
     },
     {
      "en": "Q: How many rows does a 4-variable truth table have?",
      "zh": "4 变量真值表有多少行？"
     },
     {
      "en": "A: 2⁴ = 16.",
      "zh": "2⁴ = 16 行。"
     }
    ],
    "tables": []
   },
   {
    "h": "5.7 Traps ／ 易错点",
    "items": [
     {
      "en": "⚠ Trap: Precedence is NOT > AND > OR; A + B·C means A + (B·C), never (A + B)·C.",
      "zh": "：优先级是非 > 与 > 或；A + B·C 就是 A + (B·C)，绝不是 (A + B)·C。"
     },
     {
      "en": "⚠ Trap: When complementing a function you must complement every literal, not just invert the operator.",
      "zh": "：对函数求补时每个变量都要取反，而不只是把运算符反过来。"
     },
     {
      "en": "⚠ Trap: A + A'·B = A + B (redundancy) — not A and not B.",
      "zh": "：A + A'·B = A + B（冗余律）——既不等于 A，也不等于 B。"
     },
     {
      "en": "⚠ Trap: Consensus removes B·C only when the other two terms are A·B and A'·C.",
      "zh": "：只有当另外两项是 A·B 和 A'·C 时，共识律才能删掉 B·C。"
     }
    ],
    "tables": []
   }
  ]
 },
 {
  "id": "L6",
  "title": "第 6 讲　函数化简（一）",
  "title_en": "Lecture 6 — Function Simplification I",
  "sections": [
   {
    "h": "6.1 Key terms ／ 关键术语",
    "items": [
     {
      "en": "Function simplification — rewriting a Boolean expression with the fewest literals and gates while keeping the same truth table.",
      "zh": "函数化简——在真值表不变的前提下，把布尔表达式改写成变量项和门数最少的等价形式。"
     },
     {
      "en": "Minterm — a product (AND) term in which every variable appears exactly once, either true or complemented; for n variables there are 2ⁿ minterms, numbered by the binary value that makes the term 1 (e.g. A'BC = m3 for 011).",
      "zh": "最小项——每个变量恰好出现一次（取原变量或反变量）的与项；n 个变量共有 2ⁿ 个最小项，编号等于使该项为 1 的二进制值（如 A'BC 对应 011，记作 m3）。"
     },
     {
      "en": "Maxterm — a sum (OR) term in which every variable appears exactly once (e.g. A + B' + C); mᵢ' = Mᵢ.",
      "zh": "最大项——每个变量恰好出现一次的或项（如 A + B' + C）；mᵢ' = Mᵢ。"
     },
     {
      "en": "SOP (Sum of Products) — OR of minterms; \"the 1s of the truth table\"; written Σm(...).",
      "zh": "SOP（积之和）——最小项之或；即真值表中\"1\"的集合；记作 Σm(...)。"
     },
     {
      "en": "POS (Product of Sums) — AND of maxterms; \"the 0s of the truth table\"; written ΠM(...).",
      "zh": "POS（和之积）——最大项之与；即真值表中\"0\"的集合；记作 ΠM(...)。"
     },
     {
      "en": "Canonical form — a standard SOP/POS expression containing only minterms/maxterms.",
      "zh": "规范形式——只含最小项（或只含最大项）的标准 SOP/POS 表达式。"
     },
     {
      "en": "Karnaugh map (K-map) — a graphical truth-table layout in which adjacent cells differ by one variable, used to simplify expressions.",
      "zh": "卡诺图——把真值表按\"相邻格只差一个变量\"排列的图形，用来化简表达式。"
     },
     {
      "en": "Venn diagram — a diagram of minterm regions used to visualise simplification.",
      "zh": "维恩图——用区域表示各最小项、用于直观理解化简的图。"
     }
    ],
    "tables": []
   },
   {
    "h": "6.2 SOP and POS ／ SOP 与 POS 对照",
    "items": [],
    "tables": [
     {
      "rows": [
       [
        "",
        "SOP",
        "POS"
       ],
       [
        "Built from ／ 由什么构成",
        "Minterms (AND terms)<br>最小项（与项）",
        "Maxterms (OR terms)<br>最大项（或项）"
       ],
       [
        "Read the ／ 看真值表的",
        "1s of the truth table<br>1",
        "0s of the truth table<br>0"
       ],
       [
        "Operator structure ／ 运算结构",
        "OR of ANDs<br>与项之或",
        "AND of ORs<br>或项之与"
       ],
       [
        "Symbol ／ 符号",
        "Σm",
        "ΠM"
       ],
       [
        "Example ／ 例子",
        "F = Σm(1,3,5,7)",
        "F = ΠM(0,2,4,6)"
       ]
      ]
     }
    ]
   },
   {
    "h": "6.3 Karnaugh map layout ／ 卡诺图布局",
    "items": [
     {
      "en": "Cells are ordered in Gray code: 00, 01, 11, 10 — not binary order.",
      "zh": "的顺序按格雷码：00、01、11、10 —— 不是二进制顺序。"
     },
     {
      "en": "2-variable map: 4 cells (rows = A, columns = B).",
      "zh": "变量卡诺图：4 格（行 = A，列 = B）。"
     },
     {
      "en": "3-variable map: 8 cells (rows = A, columns = BC in Gray order, or vice versa).",
      "zh": "变量卡诺图：8 格（行 = A，列 = BC 按格雷码，或反过来）。"
     },
     {
      "en": "Adjacency means the cells differ by one variable; the map wraps around at every edge (left ↔ right, top ↔ bottom).",
      "zh": "指两格只差一个变量；卡诺图的四条边都是\"卷起来\"相接的（左 ↔ 右，上 ↔ 下）。"
     }
    ],
    "tables": []
   },
   {
    "h": "6.4 Five grouping rules ／ 分组五规则",
    "items": [
     {
      "en": "（p020 的附加原则）每个 1 都必须至少被一个组覆盖，不能漏掉任何一个 1。",
      "zh": ""
     },
     {
      "en": "Group size → variables eliminated: a group of 2ᵏ cells removes k variables.",
      "zh": "组大小与消去变量：大小为 2ᵏ 的组消去 k 个变量。"
     },
     {
      "en": "1 cell → no simplification; 2 cells → 1 literal removed; 4 cells → 2; 8 cells → 3.",
      "zh": "1 格 → 不能化简；2 格 → 消去 1 个变量项；4 格 → 消去 2 个；8 格 → 消去 3 个。"
     }
    ],
    "tables": []
   },
   {
    "h": "6.5 Worked example ／ 例题（掌握套路）",
    "items": [
     {
      "en": "Group the four cells where z = 1:",
      "zh": "z = 1 的四个格圈成一组："
     },
     {
      "en": "So a 4-cell group eliminated x and y, leaving only z.",
      "zh": "一个 4 格组消去了 x 和 y，只剩 z。"
     }
    ],
    "tables": []
   },
   {
    "h": "6.6 Model answers ／ 标准答案",
    "items": [
     {
      "en": "Q: Define a minterm and state how many exist for 3 variables.",
      "zh": "定义最小项，并说明 3 个变量有多少个最小项。"
     },
     {
      "en": "A: A product term containing every variable exactly once; 3 variables give 2³ = 8 minterms.",
      "zh": "最小项是每个变量恰好出现一次的与项；3 个变量共有 2³ = 8 个。"
     },
     {
      "en": "Q: Write F = Σm(0,2,3) as an expression.",
      "zh": "把 F = Σm(0,2,3) 写成表达式。"
     },
     {
      "en": "A: F = A'B'C' + A'BC' + A'BC (for variables A,B,C).",
      "zh": "F = A'B'C' + A'BC' + A'BC（变量为 A、B、C）。"
     },
     {
      "en": "Q: State the five grouping rules for K-maps.",
      "zh": "说出卡诺图分组的五条规则。"
     },
     {
      "en": "A: (as above)",
      "zh": "（同上文五条）。"
     },
     {
      "en": "Q: Why must a group contain a power of two cells?",
      "zh": "为什么组的大小必须是 2 的幂？"
     },
     {
      "en": "A: Because only then does the group eliminate whole variables (each doubling of the group size removes one more literal).",
      "zh": "因为只有这样整组才能消去完整的变量（每翻一倍，就少一个变量项）。"
     }
    ],
    "tables": []
   },
   {
    "h": "6.7 Traps ／ 易错点",
    "items": [
     {
      "en": "⚠ Trap: K-map cell order is 00, 01, 11, 10 (Gray), not 00, 01, 10, 11.",
      "zh": "：卡诺图格序是 00、01、11、10（格雷码），不是 00、01、10、11。"
     },
     {
      "en": "⚠ Trap: Groups of 3 or 5 cells are invalid.",
      "zh": "：3 格、5 格的组不合法。"
     },
     {
      "en": "⚠ Trap: Overlapping groups are allowed and often necessary; a 1 may be used twice.",
      "zh": "：组重叠是允许的，而且常常必须重叠；同一个 1 可以用两次。"
     },
     {
      "en": "⚠ Trap: SOP is read from the 1s, POS from the 0s; mixing them up inverts the answer.",
      "zh": "：SOP 看 1，POS 看 0；弄反了答案就完全相反。"
     },
     {
      "en": "⚠ Trap: mᵢ and Mᵢ are complements of each other.",
      "zh": "：mᵢ 与 Mᵢ 互为反。"
     }
    ],
    "tables": []
   }
  ]
 },
 {
  "id": "L7",
  "title": "第 7 讲　函数化简（二）与基本逻辑门",
  "title_en": "Lecture 7 — Function Simplification II & Basic Logic Gates",
  "sections": [
   {
    "h": "7.1 K-maps with more variables ／ 更多变量的卡诺图",
    "items": [
     {
      "en": "Don't-care conditions (X) — input combinations that never occur or whose output does not matter.",
      "zh": "无关项（X）——永远不会出现的输入组合，或输出无所谓的情况。"
     },
     {
      "en": "An X may be treated as 1 (to make a bigger group) or as 0 (to ignore it), whichever gives the simpler expression.",
      "zh": "既可以当作 1（用来把圈画得更大），也可以当作 0（忽略它），看哪种得到的表达式更简单。"
     },
     {
      "en": "You do not have to cover an X; use it only when it enlarges a group.",
      "zh": "覆盖 X；只有当它能扩大圈时才用它。"
     },
     {
      "en": "From K-map to circuit: every group → one AND gate (one product term); all groups → one OR gate. This is a two-level AND-OR (SOP) circuit.",
      "zh": "从卡诺图到电路：每个圈 → 一个与门（一个与项）；所有圈 → 一个或门。这就是两级\"与-或\"（SOP）电路。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Variables ／ 变量数",
        "Cells ／ 格数",
        "Layout ／ 布局"
       ],
       [
        "4",
        "16",
        "Rows AB, columns CD, both in Gray order (00, 01, 11, 10)<br>行 AB、列 CD，均按格雷码 00/01/11/10 排列"
       ],
       [
        "5",
        "32",
        "Two 4×4 maps placed side by side, one for the 5th variable = 0 (left) and one for = 1 (right); cells in the same position in the two maps are adjacent (mirror adjacency across the middle line)<br>两张 4×4 图左右并排，分别对应第 5 个变量为 0（左）和为 1（右）；两图同一位置的格跨中线互为相邻"
       ],
       [
        "6",
        "64",
        "Four 4×4 maps (four combinations of the two extra variables); adjacency also crosses between maps<br>四张 4×4 图（两个额外变量的四种组合）；相邻关系也跨图"
       ]
      ]
     }
    ]
   },
   {
    "h": "7.2 The logic gates ／ 逻辑门",
    "items": [
     {
      "en": "XOR facts: A⊕0 = A, A⊕1 = A', A⊕A = 0, A⊕A' = 1.",
      "zh": "异或常用结论：A⊕0 = A，A⊕1 = A'，A⊕A = 0，A⊕A' = 1。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Gate ／ 门",
        "Expression ／ 表达式",
        "Output is 1 when … ／ 输出为 1 的条件"
       ],
       [
        "NOT (inverter) ／ 非门（反相器）",
        "Y = A'",
        "A = 0"
       ],
       [
        "AND ／ 与门",
        "Y = A·B",
        "all inputs are 1<br>全部输入为 1"
       ],
       [
        "OR ／ 或门",
        "Y = A + B",
        "any input is 1<br>任一输入为 1"
       ],
       [
        "NAND ／ 与非门",
        "Y = (A·B)'",
        "not all inputs are 1<br>并非全部输入为 1"
       ],
       [
        "NOR ／ 或非门",
        "Y = (A + B)'",
        "no input is 1<br>所有输入都为 0"
       ],
       [
        "XOR ／ 异或门",
        "Y = A⊕B = A'B + AB'",
        "inputs are different<br>输入不同"
       ],
       [
        "XNOR ／ 同或门",
        "Y = (A⊕B)' = AB + A'B'",
        "inputs are the same<br>输入相同"
       ]
      ]
     }
    ]
   },
   {
    "h": "7.3 Universal gates ／ 通用门",
    "items": [
     {
      "en": "NAND and NOR are universal — each can implement any Boolean function on its own.",
      "zh": "ND 与 NOR 是通用门——各自单独就能实现任何布尔函数。"
     },
     {
      "en": "NAND as NOT: tie both inputs together → (A·A)' = A'.",
      "zh": "NAND 做 NOT：两个输入并接 → (A·A)' = A'。"
     },
     {
      "en": "NAND as AND: NAND followed by a NAND inverter → ((A·B)')' = A·B.",
      "zh": "NAND 做 AND：NAND 后面再接一个 NAND 反相器 → ((A·B)')' = A·B。"
     },
     {
      "en": "NAND as OR: invert both inputs, then NAND → (A'·B')' = A + B (DeMorgan).",
      "zh": "NAND 做 OR：先把两个输入取反，再进 NAND → (A'·B')' = A + B（德摩根）。"
     },
     {
      "en": "NOR as NOT: tie both inputs → (A + A)' = A'.",
      "zh": "NOR 做 NOT：两个输入并接 → (A + A)' = A'。"
     },
     {
      "en": "NOR as OR: NOR followed by a NOR inverter.",
      "zh": "NOR 做 OR：NOR 后面再接一个 NOR 反相器。"
     },
     {
      "en": "NOR as AND: invert both inputs, then NOR → (A' + B')' = A·B.",
      "zh": "NOR 做 AND：先把两个输入取反，再进 NOR → (A' + B')' = A·B。"
     },
     {
      "en": "Why it matters: a chip built only from NAND (or only from NOR) gates can realise any circuit — cheaper manufacturing.",
      "zh": "意义：只用 NAND（或只用 NOR）就能做出任何电路——制造成本更低。"
     }
    ],
    "tables": []
   },
   {
    "h": "7.4 Positive and negative logic ／ 正逻辑与负逻辑",
    "items": [
     {
      "en": "A signal at logic 1 is active / true; at logic 0 it is inactive / false.",
      "zh": "为逻辑 1 时称\"有效/真\"；为逻辑 0 时称\"无效/假\"。"
     },
     {
      "en": "Active-high signal: name written in non-complement form (e.g. Enable); 1 enables, 0 disables.",
      "zh": "效信号：名字写成非反相形式（如 Enable）；1 使能、0 禁止。"
     },
     {
      "en": "Active-low signal: name written in complement form (e.g. Ēnable, or with a bubble on the symbol); 0 enables, 1 disables.",
      "zh": "效信号：名字写成取补形式（如 Ēnable，或符号上加小圆圈）；0 使能、1 禁止。"
     },
     {
      "en": "A bubble at an input/output means inversion (active-low).",
      "zh": "端或输出端的小圆圈表示取反（低有效）。"
     },
     {
      "en": "The same physical circuit can be described as AND in positive logic and as OR in negative logic — the function is unchanged, only the interpretation of the levels changes.",
      "zh": "个物理电路，在正逻辑下可描述为与门、在负逻辑下可描述为或门——功能不变，变的只是电平含义。"
     }
    ],
    "tables": []
   },
   {
    "h": "7.5 Building circuits from SOP and POS ／ 用 SOP 与 POS 搭电路",
    "items": [
     {
      "en": "SOP: two levels — AND gates generate the product terms, one OR gate combines them (AND–OR).",
      "zh": "P：两级——与门产生各与项，一个或门把它们相加（与-或）。"
     },
     {
      "en": "POS: two levels — OR gates generate the sum terms, one AND gate combines them (OR–AND).",
      "zh": "S：两级——或门产生各或项，一个与门把它们相乘（或-与）。"
     },
     {
      "en": "SOP and POS can both be built entirely from NAND (SOP → NAND–NAND) or NOR (POS → NOR–NOR).",
      "zh": "P 与 POS 都能全部用 NAND 实现（SOP → NAND-NAND），或用 NOR 实现（POS → NOR-NOR）。"
     }
    ],
    "tables": []
   },
   {
    "h": "7.6 Model answers ／ 标准答案",
    "items": [
     {
      "en": "Q: Why is NAND called a universal gate?",
      "zh": "为什么称 NAND 为通用门？"
     },
     {
      "en": "A: Because NOT, AND and OR can all be built from NAND gates alone, so any Boolean function can be implemented using only NAND gates.",
      "zh": "因为 NOT、AND、OR 都能只用 NAND 搭出来，所以任何布尔函数都能只用 NAND 实现。"
     },
     {
      "en": "Q: What is a don't-care condition and how is it used?",
      "zh": "什么是无关项，怎么用？"
     },
     {
      "en": "A: An input combination that cannot occur or whose output does not matter; it may be treated as 0 or 1 to enlarge a K-map group and obtain a simpler expression.",
      "zh": "不会出现或输出无所谓的输入组合；它可以当 0 或当 1，用来扩大卡诺图的圈、得到更简单的表达式。"
     },
     {
      "en": "Q: What is the difference between active-high and active-low?",
      "zh": "高有效与低有效有什么区别？"
     },
     {
      "en": "A: Active-high is asserted at logic 1 (name without a bar); active-low is asserted at logic 0 (name with a bar/bubble).",
      "zh": "高有效在逻辑 1 时起作用（名字不加横线）；低有效在逻辑 0 时起作用（名字加横线/画小圆圈）。"
     },
     {
      "en": "Q: Convert an SOP expression to a NAND-only circuit.",
      "zh": "把 SOP 表达式改成全 NAND 电路。"
     },
     {
      "en": "A: Pass each product term through a NAND (this gives the complemented product), then combine those outputs with one NAND gate: F = xy' + x'z = ((xy')'·(x'z)')' — a two-level NAND–NAND circuit.",
      "zh": "每个与项先过一个 NAND 得到“反相的与项”，再用一个 NAND 把这些输出合起来：F = xy' + x'z = ((xy')'·(x'z)')'——就是两级 NAND-NAND 电路。"
     }
    ],
    "tables": []
   },
   {
    "h": "7.7 Traps ／ 易错点",
    "items": [
     {
      "en": "⚠ Trap: An X in a K-map is optional — you never have to cover it, but you may use it.",
      "zh": "：卡诺图里的 X 是可选的——不必覆盖它，但可以用它。"
     },
     {
      "en": "⚠ Trap: In a 5- or 6-variable K-map, adjacency also exists between the stacked maps, not only inside one map.",
      "zh": "：5/6 变量卡诺图中，相邻关系不仅存在于同一张图内，也存在于叠放的图之间。"
     },
     {
      "en": "⚠ Trap: A bubble on a gate input does not change the gate type — it inverts that input (active-low).",
      "zh": "：门输入上的小圆圈不改变门的类型——它只表示该输入取反（低有效）。"
     },
     {
      "en": "⚠ Trap: A⊕B is 1 when inputs differ; XNOR is 1 when they are equal.",
      "zh": "：A⊕B 在输入不同时为 1；XNOR 在输入相同时为 1。"
     }
    ],
    "tables": []
   }
  ]
 },
 {
  "id": "L8",
  "title": "第 8 讲　组合逻辑电路",
  "title_en": "Lecture 8 — Combinational Circuits",
  "sections": [
   {
    "h": "8.1 Key terms ／ 关键术语",
    "items": [
     {
      "en": "Combinational circuit — output depends only on the present inputs (no memory).",
      "zh": "组合电路——输出只取决于当前输入（没有记忆）。"
     },
     {
      "en": "Sequential circuit — output depends on the present inputs and on the stored state (has memory).",
      "zh": "时序电路——输出取决于当前输入以及所存储的状态（有记忆）。"
     },
     {
      "en": "Half adder — adds two bits; produces sum S and carry C.",
      "zh": "半加器——把两个位相加，产生和 S 与进位 C。"
     },
     {
      "en": "Full adder — adds three bits (two operands plus carry-in); can be cascaded.",
      "zh": "全加器——把三个位相加（两个操作数加进位输入）；可以级联。"
     },
     {
      "en": "Half subtractor — subtracts two bits; produces difference D and borrow B.",
      "zh": "半减器——两个位相减，产生差 D 与借位 B。"
     },
     {
      "en": "Full subtractor — subtracts with a borrow-in.",
      "zh": "全减器——带借位输入的减法器。"
     },
     {
      "en": "Code converter — a circuit that converts one code into another (e.g. BCD → Excess-3).",
      "zh": "代码转换器——把一种编码转换成另一种编码的电路（如 BCD → 余 3 码）。"
     },
     {
      "en": "Parallel adder — n full adders in cascade; carry ripples from LSB to MSB.",
      "zh": "并行加法器——n 个全加器级联；进位从最低位向最高位逐级传递。"
     },
     {
      "en": "Adder-subtractor — one adder plus XOR gates and a control line: add when S = 0, subtract when S = 1.",
      "zh": "加减法器——一个加法器加异或门和控制线：S = 0 做加法，S = 1 做减法。"
     },
     {
      "en": "BCD adder — a 4-bit binary adder plus correction logic that adds 0110 when the sum exceeds 9.",
      "zh": "BCD 加法器——4 位二进制加法器加校正逻辑，当和超过 9 时加 0110。"
     },
     {
      "en": "Magnitude comparator — compares two n-bit values and outputs A > B, A = B, A < B.",
      "zh": "数值比较器——比较两个 n 位数的大小，输出 A > B、A = B、A < B。"
     },
     {
      "en": "Decoder — n inputs → 2ⁿ outputs; each output is one minterm (a \"minterm generator\").",
      "zh": "译码器——n 个输入 → 2ⁿ 个输出；每个输出对应一个最小项（即\"最小项发生器\"）。"
     },
     {
      "en": "Encoder — 2ⁿ inputs → n outputs (the inverse of a decoder).",
      "zh": "编码器——2ⁿ 个输入 → n 个输出（译码器的逆过程）。"
     },
     {
      "en": "Multiplexer (MUX) — 2ⁿ data inputs → 1 output, selected by n select lines.",
      "zh": "多路复用器（MUX）——2ⁿ 路数据输入 → 1 路输出，由 n 位选择信号选定。"
     },
     {
      "en": "Demultiplexer (DEMUX) — 1 input → 2ⁿ outputs, routed by n select lines.",
      "zh": "解复用器（DEMUX）——1 路输入 → 2ⁿ 路输出，由 n 位选择信号分配。"
     },
     {
      "en": "MSI — Medium-Scale Integration: a chip containing 10–100 logic gates (adders, decoders, MUX).",
      "zh": "MSI——中规模集成：内含 10–100 个逻辑门的芯片（加法器、译码器、MUX）。"
     },
     {
      "en": "PLD — Programmable Logic Device: a programmable AND array + programmable OR array.",
      "zh": "PLD——可编程逻辑器件：可编程与阵列 + 可编程或阵列。"
     },
     {
      "en": "ROM — Read-Only Memory: a fixed AND array (decoder) + programmable OR array; a PROM can be programmed once by the user.",
      "zh": "ROM——只读存储器：固定与阵列（译码器）+ 可编程或阵列；PROM 可由用户编程一次。"
     }
    ],
    "tables": []
   },
   {
    "h": "8.2 Adders and subtractors ／ 加法器与减法器",
    "items": [
     {
      "en": "A full adder = two half adders + one OR gate.",
      "zh": "器 = 两个半加器 + 一个或门。"
     },
     {
      "en": "A full subtractor = two half subtractors + one OR gate + NOT.",
      "zh": "器 = 两个半减器 + 一个或门 + 一个非门。"
     },
     {
      "en": "The half adder and half subtractor differ only by an inverter: C = XY versus B = X'Y.",
      "zh": "器与半减器只差一个反相器：C = XY，而 B = X'Y。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Circuit ／ 电路",
        "Inputs ／ 输入",
        "Outputs ／ 输出",
        "Expressions ／ 表达式"
       ],
       [
        "Half adder<br>半加器",
        "A, B",
        "S, C",
        "S = A⊕B; C = A·B"
       ],
       [
        "Full adder<br>全加器",
        "X, Y, Z (carry-in)<br>X、Y、Z（进位输入）",
        "S, C (carry-out)<br>S、C（进位输出）",
        "S = X⊕Y⊕Z; C = X·Y + X·Z + Y·Z = XY + (X⊕Y)Z"
       ],
       [
        "Half subtractor<br>半减器",
        "X, Y",
        "D, B",
        "D = X⊕Y; B = X'·Y"
       ],
       [
        "Full subtractor<br>全减器",
        "X, Y, Z (borrow-in)<br>X、Y、Z（借位输入）",
        "D, B (borrow-out)<br>D、B（借位输出）",
        "D = X⊕Y⊕Z; B = X'Y + X'Z + YZ = X'(Y⊕Z) + YZ"
       ]
      ]
     }
    ]
   },
   {
    "h": "8.4 Code converter (BCD → Excess-3) ／ 代码转换器",
    "items": [
     {
      "en": "Excess-3 code = BCD + 0011 (decimal digit + 3).",
      "zh": "3 码 = BCD + 0011（十进制数字加 3）。"
     },
     {
      "en": "Design: 4 inputs (A B C D) → 4 outputs (W X Y Z); build the truth table for digits 0–9, mark 1010–1111 as don't-cares, write a K-map for each output, simplify, then draw four circuits.",
      "zh": "：4 个输入（A B C D）→ 4 个输出（W X Y Z）；对 0–9 列真值表，把 1010–1111 标为无关项，为每个输出画卡诺图、化简，再画四个电路。"
     },
     {
      "en": "Verified output expressions (BCD → Excess-3):",
      "zh": "证的输出表达式（BCD → 余 3 码）："
     }
    ],
    "tables": []
   },
   {
    "h": "8.5 Arithmetic circuits ／ 算术电路",
    "items": [
     {
      "en": "Parallel adder: n full adders in a row; the carry-out of each stage feeds the carry-in of the next; carry ripples from LSB to MSB, so the delay grows with the number of bits.",
      "zh": "加法器：n 个全加器排成一行；每级的进位输出接到下一级的进位输入；进位从最低位向最高位传递，因此位数越多延迟越大。"
     },
     {
      "en": "Cascading: a 16-bit adder = four 4-bit adders; carry lines C1, C5, C9, C13, C17 connect them. (A 9-input truth table would need 2⁹ = 512 rows, so cascading is used instead.)",
      "zh": "：16 位加法器 = 四个 4 位加法器；进位线 C1、C5、C9、C13、C17 把它们连接起来。（9 个输入的真值表需要 2⁹ = 512 行，所以改用级联。）"
     },
     {
      "en": "Adder-subtractor: each Yᵢ passes through an XOR with the control signal S: when S = 1 the bits are inverted (Yᵢ'), when S = 0 they pass unchanged; the same signal S drives the carry-in (Cin = S). So S = 1 performs X + Y' + 1 = X − Y in 2's complement; Zᵢ = S·Yᵢ' + S'·Yᵢ.",
      "zh": "法器：每个 Yᵢ 与控制信号 S 进行异或——S = 1 时取反（Yᵢ'），S = 0 时不变；同一信号 S 接到进位输入（Cin = S）。因此 S = 1 时执行 X + Y' + 1 = X − Y（补码减法）；Zᵢ = S·Yᵢ' + S'·Yᵢ。"
     },
     {
      "en": "BCD adder: add the two BCD digits as 4-bit binary (plus carry-in); if the binary sum > 9 or a carry K is produced, add 0110 (6) to correct it and generate the decimal carry; correction condition C = K + Z₈·Z₄ + Z₈·Z₂. One correction is enough because 9 + 9 + 1 = 19, and 19 + 6 < 32.",
      "zh": "D 加法器：先把两个 BCD 数字按 4 位二进制相加（含进位输入）；若二进制和 > 9 或产生进位 K，就加 0110（6）校正，并产生十进制进位；校正条件 C = K + Z₈·Z₄ + Z₈·Z₂。只需校正一次，因为 9+9+1 = 19，而 19+6 < 32。"
     },
     {
      "en": "Comparator: compare from the MSB downwards; the first bit that differs decides the result; outputs A > B, A = B, A < B are mutually exclusive.",
      "zh": "器：从最高位开始逐位比较，第一个不同的位就决定结果；输出 A > B、A = B、A < B 三者互斥。"
     }
    ],
    "tables": []
   },
   {
    "h": "8.6 MSI circuits ／ 中规模集成器件",
    "items": [
     {
      "en": "Decoder: outputs are minterms; a 2-to-4 decoder needs 2 inverters + 4 AND gates; an n-bit decoder needs n inverters and 2ⁿ n-input AND gates. Because it generates all minterms, a decoder plus OR gates can implement any SOP function.",
      "zh": "译码器：输出就是最小项；2-4 译码器需要 2 个反相器 + 4 个与门；n 位译码器需要 n 个反相器和 2ⁿ 个 n 输入与门。由于它产生全部最小项，译码器加或门就能实现任何 SOP 函数。"
     },
     {
      "en": "MUX: a 2-to-1 MUX is Y = S'·I₀ + S·I₁; a 4-to-1 MUX is Y = S₁'S₀'I₀ + S₁'S₀I₁ + S₁S₀'I₂ + S₁S₀I₃. An 8-to-1 MUX = two 4-to-1 MUXes + one 2-to-1 MUX (the third select line S₂ chooses the group). A MUX can also implement any function by tying the data inputs to 0/1 (or to the variables).",
      "zh": "MUX：2 选 1 的表达式是 Y = S'·I₀ + S·I₁；4 选 1 是 Y = S₁'S₀'I₀ + S₁'S₀I₁ + S₁S₀'I₂ + S₁S₀I₃。8 选 1 MUX = 两个 4 选 1 MUX + 一个 2 选 1 MUX（第三条选择线 S₂ 选哪一组）。把数据输入端接 0/1（或接变量）就能用 MUX 实现任意函数。"
     },
     {
      "en": "PLD / ROM: a PLD has a programmable AND array and a programmable OR array → any SOP expression; a ROM is a fixed AND array (decoder) + programmable OR array, with contents set when manufactured; a PROM can be programmed once by the user.",
      "zh": "PLD / ROM：PLD 有可编程与阵列和可编程或阵列 → 可实现任何 SOP 表达式；ROM 是固定与阵列（译码器）+ 可编程或阵列，内容在制造时确定；PROM 可由用户编程一次。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Device ／ 器件",
        "Size ／ 规模",
        "Function ／ 功能"
       ],
       [
        "Decoder ／ 译码器",
        "n → 2ⁿ",
        "Activates exactly one output line = the minterm of the input code<br>只有一条输出有效，它对应输入码的最小项"
       ],
       [
        "Encoder ／ 编码器",
        "2ⁿ → n",
        "Produces the binary code of the active input line<br>输出当前有效输入线对应的二进制码"
       ],
       [
        "MUX ／ 多路复用器",
        "2ⁿ → 1",
        "Selects one input with n select lines: Y = Σ (mᵢ · Iᵢ)<br>用 n 位选择信号选中一路输入：Y = Σ (mᵢ · Iᵢ)"
       ],
       [
        "DEMUX ／ 解复用器",
        "1 → 2ⁿ",
        "Routes one input to the selected output<br>把一路输入送到被选中的输出"
       ]
      ]
     }
    ]
   },
   {
    "h": "8.7 Model answers ／ 标准答案",
    "items": [
     {
      "en": "Q: Give the truth table/expressions of a full adder.",
      "zh": "写出全加器的真值表/表达式。"
     },
     {
      "en": "A: S = X⊕Y⊕Z; C = XY + XZ + YZ, where Z is the carry-in.",
      "zh": "S = X⊕Y⊕Z；C = XY + XZ + YZ，其中 Z 是进位输入。"
     },
     {
      "en": "Q: Why can't a half adder be used for the higher bits?",
      "zh": "为什么高位不能用半加器？"
     },
     {
      "en": "A: Because it has no carry input; multi-bit addition needs a full adder to accept the carry from the previous stage.",
      "zh": "因为半加器没有进位输入；多位加法需要全加器来接收来自低位的进位。"
     },
     {
      "en": "Q: How does an adder-subtractor work?",
      "zh": "加减法器是怎么工作的？"
     },
     {
      "en": "A: The control signal S inverts the B operand through XOR gates and is also fed to the carry-in; S = 1 gives X + Y' + 1 = X − Y in 2's complement, S = 0 gives X + Y.",
      "zh": "控制信号 S 通过异或门把 B 操作数取反，同时又接到进位输入；S = 1 时得到 X + Y' + 1 = X − Y（补码减法），S = 0 时得到 X + Y。"
     },
     {
      "en": "Q: Why is 0110 added in a BCD adder?",
      "zh": "BCD 加法器为什么要加 0110？"
     },
     {
      "en": "A: Because a 4-bit binary sum above 9 is not a valid BCD digit; adding 6 skips the six invalid codes (1010–1111) and produces the correct BCD digit plus a carry.",
      "zh": "因为 4 位二进制和超过 9 就不是合法的 BCD 数字；加 6 可以跳过 6 个非法码（1010–1111），得到正确的 BCD 数字和进位。"
     },
     {
      "en": "Q: What is the difference between a decoder and an encoder?",
      "zh": "译码器和编码器有什么区别？"
     },
     {
      "en": "A: A decoder converts an n-bit code into 2ⁿ active lines (one per minterm); an encoder does the reverse, converting 2ⁿ input lines into an n-bit code.",
      "zh": "译码器把 n 位码转成 2ⁿ 条有效线（每条对应一个最小项）；编码器相反，把 2ⁿ 条输入线转成 n 位码。"
     },
     {
      "en": "Q: How many select lines does a 16-to-1 MUX need?",
      "zh": "16 选 1 的 MUX 需要几条选择线？"
     },
     {
      "en": "A: 4 (since 2⁴ = 16).",
      "zh": "4 条（因为 2⁴ = 16）。"
     }
    ],
    "tables": []
   },
   {
    "h": "8.8 Traps ／ 易错点",
    "items": [
     {
      "en": "⚠ Trap: In a full adder the inputs are X, Y, Z where Z is the carry-in; in a full subtractor the third input is the borrow-in.",
      "zh": "：全加器的输入是 X、Y、Z，其中 Z 是进位输入；全减器的第三个输入是借位输入。"
     },
     {
      "en": "⚠ Trap: Half subtractor borrow is X'Y (you borrow when X = 0 and Y = 1) — not XY'.",
      "zh": "：半减器的借位是 X'Y（X = 0、Y = 1 时需要借位）——不是 XY'。"
     },
     {
      "en": "⚠ Trap: BCD correction is +0110, added once, only when the sum is > 9 or a carry occurs.",
      "zh": "：BCD 校正是加 0110，只加一次，且只在和 > 9 或产生进位时加。"
     },
     {
      "en": "⚠ Trap: A decoder has 2ⁿ outputs; an encoder has 2ⁿ inputs — reversing the two is a common error.",
      "zh": "：译码器有 2ⁿ 个输出，编码器有 2ⁿ 个输入——把两者弄反是常见错误。"
     },
     {
      "en": "⚠ Trap: A combinational circuit has no memory; storing a value requires sequential logic (flip-flops).",
      "zh": "：组合电路没有记忆；要存住数值必须用时序逻辑（触发器）。"
     }
    ],
    "tables": []
   }
  ]
 },
 {
  "id": "L9",
  "title": "第 9–10 讲　触发器与锁存器",
  "title_en": "Lectures 9–10 — Flip-Flops and Latches",
  "sections": [
   {
    "h": "9.1 Key terms ／ 关键术语",
    "items": [
     {
      "en": "Memory element — a circuit that can store one bit until it is changed.",
      "zh": "存储元件——能保存一位、直到被改变的电路。"
     },
     {
      "en": "Latch — a bistable memory element that is level-sensitive: while the enable/control input is active the output follows the input (it is transparent).",
      "zh": "锁存器——电平敏感的双稳态存储元件：使能/控制输入有效期间，输出跟随输入（即\"透明\"）。"
     },
     {
      "en": "Flip-flop — a bistable element that is edge-triggered: it changes state only at a clock edge (rising or falling), regardless of how long the clock stays high/low.",
      "zh": "触发器——边沿触发的双稳态元件：只在时钟边沿（上升或下降）改变状态，与时钟高/低电平持续多久无关。"
     },
     {
      "en": "Bistable — has two stable states (0 and 1), which is why it can store a bit.",
      "zh": "双稳态——具有 0 和 1 两个稳定状态，因此能存一位。"
     },
     {
      "en": "Clock (CLK) — the synchronising signal that determines when a flip-flop updates.",
      "zh": "时钟（CLK）——决定触发器何时更新的同步信号。"
     },
     {
      "en": "Active-high / active-low — the input acts when it is 1 / when it is 0 (a bubble marks active-low).",
      "zh": "高有效 / 低有效——输入为 1 时起作用 / 为 0 时起作用（画小圆圈表示低有效）。"
     },
     {
      "en": "Asynchronous inputs (PRESET / CLEAR) — inputs that set (Q = 1) or clear (Q = 0) the flip-flop immediately, independent of the clock.",
      "zh": "异步输入（PRESET / CLEAR）——立即把触发器置 1 或清 0，不受时钟控制。"
     },
     {
      "en": "Characteristic table — the table giving the next state Q⁺ for every combination of inputs and present state Q.",
      "zh": "特性表——给出在每种输入与现态 Q 组合下的次态 Q⁺ 的表。"
     },
     {
      "en": "Characteristic (next-state) equation — the Boolean equation for Q⁺ derived from the characteristic table.",
      "zh": "特性方程（次态方程）——由特性表推出的 Q⁺ 布尔表达式。"
     },
     {
      "en": "Race / glitch — an unwanted extra transition caused by a level-sensitive latch responding immediately while it is enabled (it may change more than once per clock period).",
      "zh": "竞争/毛刺——电平敏感的锁存器在使能期间立即响应输入而引起的多余跳变（一个时钟周期内可能变化多次）。"
     }
    ],
    "tables": []
   },
   {
    "h": "9.2 Latches ／ 锁存器",
    "items": [
     {
      "en": "Rule to remember: a NOR SR latch is set by 1 (active-high); a NAND SR latch is set by 0 (active-low). The forbidden combination is the one that makes both outputs 1 (NAND) or both 0 (NOR).",
      "zh": "记住：NOR 型 SR 锁存器用 1 置位（高有效）；NAND 型用 0 置位（低有效）。禁用组合就是让两个输出同时为 1（NAND）或同时为 0（NOR）的那一组。"
     },
     {
      "en": "Gated SR latch — adds a control/enable input (C or EN); S and R are accepted only when C = 1. It narrows the response window to the period when C = 1, but the latch is still transparent during that window and S = R = 1 remains a forbidden (invalid) combination — the gate does not remove it; the real cure is a master-slave or edge-triggered design.",
      "zh": "门控 SR 锁存器——增加控制/使能输入（C 或 EN）；只有 C = 1 时才接收 S、R。它只是把响应窗口缩小到 C = 1 期间，这段时间内锁存器仍然透明，而 S = R = 1 仍是非法（禁用）组合——加使能并没有消除它；真正的解决办法是主从结构或边沿触发。"
     },
     {
      "en": "Gated D latch — one data input D, plus enable C:",
      "zh": "门控 D 锁存器——一个数据输入 D，加上使能 C："
     },
     {
      "en": "So when C = 1, Q follows D (transparent latch); when C = 0, it holds. The D latch removes the invalid S = R = 1 state.",
      "zh": "所以 C = 1 时 Q 跟随 D（透明）；C = 0 时保持。D 锁存器消除了 S = R = 1 的非法状态。"
     },
     {
      "en": "Problem of the D latch (glitch): while C = 1 the output keeps following D, so any glitch on D passes straight through to Q. The output is valid only if D is stable during the whole enable period.",
      "zh": "D 锁存器的问题（毛刺）：C = 1 期间输出一直跟随 D，所以 D 上的任何毛刺都会直接传到 Q。只有在整个使能期间 D 都稳定，输出才有效。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "S",
        "R",
        "Q⁺",
        "Meaning ／ 含义"
       ],
       [
        "0",
        "0",
        "Q",
        "Hold (no change) ／ 保持"
       ],
       [
        "0",
        "1",
        "0",
        "Reset ／ 复位"
       ],
       [
        "1",
        "0",
        "1",
        "Set ／ 置位"
       ],
       [
        "1",
        "1",
        "forbidden",
        "Invalid (both outputs go to 0, and the next state is unpredictable)<br>禁用（两个输出都被迫为 0，回到无效电平后状态不可预测）"
       ]
      ]
     },
     {
      "rows": [
       [
        "S̄",
        "R̄",
        "Q⁺",
        "Meaning ／ 含义"
       ],
       [
        "1",
        "1",
        "Q",
        "Hold ／ 保持"
       ],
       [
        "0",
        "1",
        "1",
        "Set ／ 置位"
       ],
       [
        "1",
        "0",
        "0",
        "Reset ／ 复位"
       ],
       [
        "0",
        "0",
        "forbidden",
        "Invalid ／ 禁用"
       ]
      ]
     },
     {
      "rows": [
       [
        "C",
        "D",
        "Q⁺"
       ],
       [
        "0",
        "X",
        "Q (hold ／ 保持)"
       ],
       [
        "1",
        "0",
        "0"
       ],
       [
        "1",
        "1",
        "1"
       ]
      ]
     }
    ]
   },
   {
    "h": "9.3 Flip-flops ／ 触发器",
    "items": [
     {
      "en": "JK = improved SR: the invalid state of SR is replaced by toggle, so J = K = 1 is legal and inverts the output.",
      "zh": "JK 是改良的 SR：SR 的非法状态被替换成\"翻转\"，因此 J = K = 1 合法，输出取反。"
     },
     {
      "en": "T flip-flop = a JK flip-flop with J and K tied together. With T = 1 it toggles on every clock edge → it is the basic frequency divider (each stage halves the frequency).",
      "zh": "T 触发器 = J、K 短接的 JK 触发器。T = 1 时每来一个时钟边沿就翻转一次 → 它是最基本的分频器（每级把频率减半）。"
     },
     {
      "en": "D flip-flop is the standard data storage / register element: whatever is on D at the clock edge is stored.",
      "zh": "D 触发器是标准的数据存储/寄存器元件：时钟边沿到来时 D 上是什么就存什么。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "Type ／ 类型",
        "Table ／ 特性表",
        "Next-state equation ／ 次态方程"
       ],
       [
        "SR",
        "00 → Q; 01 → 0; 10 → 1; 11 → invalid<br>00 保持、01 复位、10 置位、11 禁用",
        "Q⁺ = S + R'·Q (constraint S·R = 0)<br>约束 S·R = 0"
       ],
       [
        "D",
        "Q⁺ = D",
        "Q⁺ = D"
       ],
       [
        "JK",
        "00 → Q; 01 → 0; 10 → 1; 11 → Q' (toggle)<br>00 保持、01 复位、10 置位、11 翻转",
        "Q⁺ = J·Q' + K'·Q"
       ],
       [
        "T",
        "T = 0 → Q; T = 1 → Q'<br>T=0 保持、T=1 翻转",
        "Q⁺ = T·Q' + T'·Q = T ⊕ Q"
       ]
      ]
     }
    ]
   },
   {
    "h": "9.4 Master-slave vs edge-triggered ／ 主从触发与边沿触发",
    "items": [
     {
      "en": "The flip-flop problem stated in the slides: the output change is delayed by the pulse width, which slows the circuit; the edge-triggered design removes this by responding only to a transition.",
      "zh": "幻灯片里的\"触发器问题\"：输出的改变被脉冲宽度延迟，使电路变慢；边沿触发设计只对跳变响应，从而消除了这个问题。"
     },
     {
      "en": "Triangle on the clock input = edge-triggered.",
      "zh": "端画三角形 = 边沿触发。"
     },
     {
      "en": "Bubble on the clock input = triggered on the falling (negative) edge.",
      "zh": "端画小圆圈 = 下降沿（负沿）触发。"
     },
     {
      "en": "Bubble on a data input = active-low.",
      "zh": "端画小圆圈 = 低有效。"
     }
    ],
    "tables": [
     {
      "rows": [
       [
        "",
        "Master-slave (pulse-triggered)<br>主从（脉冲触发）",
        "Edge-triggered<br>边沿触发"
       ],
       [
        "Structure ／ 结构",
        "Two latches in series + an inverter on the clock<br>两个锁存器串联，时钟加一个反相器",
        "Internal circuitry that samples only at the edge<br>内部电路只在边沿采样"
       ],
       [
        "When it accepts data ／ 何时接收数据",
        "Master on the high phase, slave on the low phase → output changes on the falling edge<br>高电平主级接收、低电平从级输出 → 输出在下降沿改变",
        "Only at the rising (or falling) edge<br>只在上升沿（或下降沿）"
       ],
       [
        "Clock symbol ／ 时钟符号",
        "No triangle on the clock; identify it by the postponed-output hook<br>时钟端无三角，靠输出端小钩（postponed output）识别",
        "Triangle on the clock input<br>时钟端画三角形"
       ],
       [
        "Weakness ／ 缺点",
        "Still sensitive to the input during the whole pulse (pulse-width delay, possible glitches)<br>整个脉冲期间仍对输入敏感（脉冲宽度延迟，可能有毛刺）",
        "Ignores the input the rest of the time → much more reliable<br>其余时间忽略输入 → 可靠得多"
       ]
      ]
     }
    ]
   },
   {
    "h": "9.5 Asynchronous inputs ／ 异步输入",
    "items": [
     {
      "en": "PRESET (SET) — forces Q = 1 immediately.",
      "zh": "ESET（置位）——立即把 Q 置为 1。"
     },
     {
      "en": "CLEAR (RESET) — forces Q = 0 immediately.",
      "zh": "EAR（清零）——立即把 Q 置为 0。"
     },
     {
      "en": "They override the clock and are used to initialise a circuit to a known state at power-up.",
      "zh": "优先于时钟，用于上电时把电路初始化到已知状态。"
     },
     {
      "en": "Usually active-low (marked with a bubble or a bar).",
      "zh": "是低有效（画小圆圈或加横线）。"
     }
    ],
    "tables": []
   },
   {
    "h": "9.6 Deriving a next-state equation ／ 推导次态方程（三步）",
    "items": [
     {
      "en": "Example: for a JK flip-flop the map has 3 variables (J, K, Q), giving Q⁺ = JQ' + K'Q.",
      "zh": "例：JK 触发器的卡诺图有 3 个变量（J、K、Q），得出 Q⁺ = JQ' + K'Q。"
     }
    ],
    "tables": []
   },
   {
    "h": "9.7 Model answers ／ 标准答案",
    "items": [
     {
      "en": "Q: Give two differences between a latch and a flip-flop.",
      "zh": "说出锁存器与触发器的两个区别。"
     },
     {
      "en": "A: A latch is level-sensitive (transparent while enabled) and can change several times during one pulse; a flip-flop is edge-triggered and changes only at the clock edge, so it is far less susceptible to glitches and used for synchronous design.",
      "zh": "锁存器是电平敏感的（使能期间透明），一个脉冲内可能变化多次；触发器是边沿触发的，只在时钟边沿变化，因此大大降低毛刺风险，用于同步设计。"
     },
     {
      "en": "Q: Why is the SR latch's S = R = 1 state called invalid?",
      "zh": "为什么 SR 锁存器的 S = R = 1 状态称为非法？"
     },
     {
      "en": "A: Because both outputs are forced to 0 (NOR version) / 1 (NAND version); when both inputs return to the inactive level the final state is unpredictable (race), so the state is forbidden.",
      "zh": "因为两个输出被同时强制为 0（NOR 型）或 1（NAND 型）；当两个输入同时回到无效电平时，最终状态无法预测（竞争），所以该状态被禁用。"
     },
     {
      "en": "Q: How does a JK flip-flop remove the invalid state?",
      "zh": "JK 触发器是如何消除非法状态的？"
     },
     {
      "en": "A: By feeding the outputs back: when J = K = 1 the flip-flop toggles instead of entering an undefined state.",
      "zh": "通过把输出反馈回输入端：当 J = K = 1 时触发器翻转，而不是进入不定状态。"
     },
     {
      "en": "Q: Give the characteristic equation of a T flip-flop.",
      "zh": "写出 T 触发器的特性方程。"
     },
     {
      "en": "A: Q⁺ = T⊕Q, i.e. Q⁺ = TQ' + T'Q.",
      "zh": "Q⁺ = T⊕Q，即 Q⁺ = TQ' + T'Q。"
     },
     {
      "en": "Q: Why is the master-slave flip-flop still not ideal?",
      "zh": "为什么主从触发器仍不理想？"
     },
     {
      "en": "A: Because it is pulse-triggered: the output can change only at the end of the pulse, and the input must be stable during the whole pulse; edge-triggered flip-flops avoid this.",
      "zh": "因为它是脉冲触发的：输出只能在脉冲结束时改变，而且整个脉冲期间输入必须稳定；边沿触发器避免了这一点。"
     },
     {
      "en": "Q: What do PRESET and CLEAR do?",
      "zh": "PRESET 和 CLEAR 是做什么的？"
     },
     {
      "en": "A: They set Q to 1 or 0 asynchronously (independent of the clock), used to initialise the flip-flop.",
      "zh": "它们异步地（不受时钟控制）把 Q 置 1 或清 0，用来初始化触发器。"
     }
    ],
    "tables": []
   },
   {
    "h": "9.8 Traps ／ 易错点",
    "items": [
     {
      "en": "⚠ Trap: Latch = level-triggered; flip-flop = edge-triggered — never the other way round.",
      "zh": "：锁存器 = 电平触发；触发器 = 边沿触发——绝不能反过来。"
     },
     {
      "en": "⚠ Trap: NOR SR latch is active-high (S = 1 sets); NAND SR latch is active-low (S̄ = 0 sets).",
      "zh": "：NOR 型 SR 锁存器高有效（S = 1 置位）；NAND 型低有效（S̄ = 0 置位）。"
     },
     {
      "en": "⚠ Trap: The JK flip-flop's J = K = 1 gives toggle, not \"invalid\".",
      "zh": "：JK 触发器 J = K = 1 是翻转，不是\"非法\"。"
     },
     {
      "en": "⚠ Trap: A triangle on the clock input means edge-triggered; a bubble means negative edge.",
      "zh": "：时钟端的三角形表示边沿触发；小圆圈表示负沿触发。"
     },
     {
      "en": "⚠ Trap: The K-map for a next-state equation has one more variable (Q) than the circuit inputs.",
      "zh": "：推导次态方程的卡诺图比电路输入多一个变量（Q）。"
     }
    ],
    "tables": []
   }
  ]
 }
];
