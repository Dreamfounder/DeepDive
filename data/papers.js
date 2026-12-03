/* 结构化试卷：真题按原卷题型转录，模拟卷按期末格式命制 */
window.PAPERS = [
 {
  "id": "mid2026",
  "title": "2026 期中（Group 1）",
  "title_en": "2026 Mid-semester Test (Group 1)",
  "kind": "真题",
  "minutes": 90,
  "total": 100,
  "questions": [
   {
    "n": 1,
    "marks": 20,
    "stem": "（a）CPU 的 “F-D-E” 是什么意思？（b）比较 Programmed I/O、Interrupt-Driven I/O 与 DMA，至少给出三点区别和一个例子。（c）把中断请求的五个步骤按正确顺序排列。",
    "stem_en": "(a) What does “F-D-E” mean in relation to CPUs? (b) Compare Programmed I/O, Interrupt-Driven I/O and DMA; give at least three differences and one example. (c) Arrange the steps of an interrupt request in the correct order.",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "F-D-E 分别代表什么？",
      "q_en": "What do F, D and E stand for?",
      "answer": "Fetch（取指）→ Decode（译码）→ Execute（执行）。",
      "answer_en": "Fetch → Decode → Execute."
     },
     {
      "label": "b",
      "marks": 12,
      "q": "三种 I/O 方式的三点区别与一个例子。",
      "q_en": "Three differences between the three I/O methods, plus one example.",
      "answer": "CPU 参与度：程序查询极高、中断中等、DMA 极低；硬件复杂度：零/低/高（DMA 需控制器）；速度：很慢/动态交互/很高；例子：状态指示灯/键盘/硬盘数据传输。",
      "answer_en": "CPU involvement: very high / medium / very low; hardware complexity: zero / low / high (DMA controller); speed: very slow / dynamic / very high; examples: status lights / keyboard / hard-disk transfer."
     },
     {
      "label": "c",
      "marks": 5,
      "q": "把下面五步排成正确顺序：CPU 读取 IVT、设备发出中断请求、CPU 恢复进度、CPU 完成当前任务并保存进度、CPU 处理全部请求。",
      "q_en": "Order the five steps: CPU reads the IVT, device sends the interrupt request, CPU resumes progress, CPU finishes its current task and saves progress, CPU handles all requests.",
      "answer": "①设备发出中断请求 ②CPU 完成当前任务并保存进度 ③CPU 读中断向量表 ④CPU 处理全部中断请求 ⑤CPU 恢复进度（1-2-3-4-5）。",
      "answer_en": "1 device request → 2 finish current task and save progress → 3 read IVT → 4 handle all requests → 5 resume (1-2-3-4-5)."
     }
    ]
   },
   {
    "n": 2,
    "marks": 20,
    "stem": "（a）解释 GHz、RAM、ROM、Gb、GB。（b）填出冯·诺依曼结构图的 (i)–(vi)。（c）说出三种数据存储并说明为什么计算机需要不同的存储（三点理由）。",
    "stem_en": "(a) Explain GHz, RAM, ROM, Gb and GB. (b) Fill in (i)–(vi) of the von Neumann diagram. (c) Name three types of data storage and give three reasons why computers need different storage.",
    "parts": [
     {
      "label": "a",
      "marks": 5,
      "q": "解释 GHz、RAM、ROM、Gb、GB。",
      "q_en": "Explain GHz, RAM, ROM, Gb and GB.",
      "answer": "GHz = Giga-Hertz = 10^9 Hz，衡量 CPU 速度；RAM = Random Access Memory；ROM = Read Only Memory；Gb = Giga-bit；GB = Giga-Byte（1 B = 8 b）。",
      "answer_en": "GHz = giga-hertz = 10^9 Hz (CPU speed); RAM = Random Access Memory; ROM = Read Only Memory; Gb = gigabit; GB = gigabyte (1 B = 8 b)."
     },
     {
      "label": "b",
      "marks": 6,
      "q": "图中 (i)–(vi) 分别是什么？",
      "q_en": "What are (i)–(vi) in the diagram?",
      "answer": "(i) Input Device；(ii) Central Processing Unit；(iii) Control Unit；(iv) Arithmetic/Logic Unit；(v) Memory Unit；(vi) Output Device。",
      "answer_en": "(i) Input Device; (ii) Central Processing Unit; (iii) Control Unit; (iv) Arithmetic/Logic Unit; (v) Memory Unit; (vi) Output Device."
     },
     {
      "label": "c",
      "marks": 9,
      "q": "三种存储 + 为什么需要不同存储（三点）。",
      "q_en": "Three storage types and three reasons for different storage.",
      "answer": "类型：光学（CD/DVD）、磁（硬盘）、固态（SSD/U 盘）。理由：①越快越贵 ②越快越耗电、发热越多 ③只有部分存储断电后仍保留数据。",
      "answer_en": "Types: optical (CD/DVD), magnetic (hard disk), solid state (SSD/USB). Reasons: (1) faster storage is more expensive; (2) faster storage uses more power and generates more heat; (3) only some storage retains data without power."
     }
    ]
   },
   {
    "n": 3,
    "marks": 20,
    "stem": "（a）把十进制 74 转成二进制、八进制、十六进制（用 8 位表示，写出步骤）。（b）把 −74 转成（i）原码（ii）补码。（c）对 8 位信息 1011 1110 用奇校验构造 12 位海明码，写出各校验位。",
    "stem_en": "(a) Convert decimal 74 to binary, octal and hexadecimal (8-bit, show steps). (b) Convert −74 to (i) sign-and-magnitude (ii) 2's complement. (c) Build the 12-bit Hamming code for the 8-bit word 1011 1110 using odd parity; show each parity bit.",
    "parts": [
     {
      "label": "a",
      "marks": 6,
      "q": "74 → 二进制 / 八进制 / 十六进制。",
      "q_en": "74 → binary / octal / hexadecimal.",
      "answer": "二进制 0100 1010；八进制 112；十六进制 4A。（74 = 64+8+2）",
      "answer_en": "Binary 0100 1010; octal 112; hexadecimal 4A (74 = 64 + 8 + 2)."
     },
     {
      "label": "b",
      "marks": 2,
      "q": "−74 的原码与补码。",
      "q_en": "Sign-and-magnitude and 2's complement of −74.",
      "answer": "原码 1100 1010；补码 1011 0110（取反 1011 0101 再加 1）。",
      "answer_en": "Sign-and-magnitude 1100 1010; 2's complement 1011 0110 (invert 1011 0101, add 1)."
     },
     {
      "label": "c",
      "marks": 12,
      "q": "对 1011 1110 用奇校验构造 12 位海明码。",
      "q_en": "Build the 12-bit odd-parity Hamming code for 1011 1110.",
      "answer": "数据位 d1–d8 = 1,0,1,1,1,1,1,0。P1 覆盖 1,3,5,7,9,11 → 4 个 1（偶），取 P1=1；P2 覆盖 2,3,6,7,10,11 → 5 个 1（奇），取 P2=0；P4 覆盖 4,5,6,7,12 → 2 个 1，取 P4=1；P8 覆盖 8,9,10,11,12 → 3 个 1（奇），取 P8=0。12 位码字：1 0 1 1 0 1 1 0 1 1 1 0。注：原卷答案把 P8 写成 1，与奇校验矛盾，以 P8=0 为准。",
      "answer_en": "Data bits d1–d8 = 1,0,1,1,1,1,1,0. P1 covers 1,3,5,7,9,11 → four 1s (even), so P1=1; P2 covers 2,3,6,7,10,11 → five 1s (odd), so P2=0; P4 covers 4,5,6,7,12 → two 1s, so P4=1; P8 covers 8,9,10,11,12 → three 1s (odd), so P8=0. Codeword: 1 0 1 1 0 1 1 0 1 1 1 0. (The printed key gives P8=1, which contradicts odd parity; P8=0 is correct.)"
     }
    ]
   },
   {
    "n": 4,
    "marks": 20,
    "stem": "（a）填出 a AND b、a OR b 的真值表。（b）电路输出 = NOT((X OR Y) AND Z)，求 7 组输入下的输出。",
    "stem_en": "(a) Fill the truth table for a AND b and a OR b. (b) The circuit computes Output = NOT((X OR Y) AND Z); find the output for the seven input combinations.",
    "parts": [
     {
      "label": "a",
      "marks": 6,
      "q": "a AND b 与 a OR b 的真值表。",
      "q_en": "Truth table for a AND b and a OR b.",
      "answer": "00→0,0；01→0,1；10→0,1；11→1,1。",
      "answer_en": "00→0,0; 01→0,1; 10→0,1; 11→1,1."
     },
     {
      "label": "b",
      "marks": 14,
      "q": "对 000、001、010、011、100、101、111 这 7 组输入，求输出 = NOT((X OR Y) AND Z)。",
      "q_en": "For the seven inputs 000, 001, 010, 011, 100, 101 and 111, find Output = NOT((X OR Y) AND Z).",
      "answer": "①000→1 ②001→1 ③010→1 ④100→1 ⑤011→0 ⑥101→0 ⑦111→0。",
      "answer_en": "(1) 000→1 (2) 001→1 (3) 010→1 (4) 100→1 (5) 011→0 (6) 101→0 (7) 111→0."
     }
    ]
   },
   {
    "n": 5,
    "marks": 20,
    "stem": "（a）用真值表证明或否定 F1=(A+B)(A+C)(B+C) 与 F2=(A+B)(A+C) 相等。（b）用代数化简证明 AB + A'B + AB' = A + B，写出每一步依据。",
    "stem_en": "(a) Prove or disprove F1=(A+B)(A+C)(B+C) = F2=(A+B)(A+C) using a truth table. (b) Prove AB + A'B + AB' = A + B by algebraic simplification, stating each law.",
    "parts": [
     {
      "label": "a",
      "marks": 10,
      "q": "真值表比较 F1 与 F2。",
      "q_en": "Compare F1 and F2 with a truth table.",
      "answer": "8 行中 A=1,B=0,C=0 时 F2=1、F1=0，其余行相同 → F1 ≠ F2。",
      "answer_en": "In row A=1,B=0,C=0, F2=1 but F1=0; all other rows agree, so F1 ≠ F2."
     },
     {
      "label": "b",
      "marks": 10,
      "q": "化简 AB + A'B + AB' = A + B。",
      "q_en": "Simplify AB + A'B + AB' = A + B.",
      "answer": "AB + A'B = B(A+A') = B（互补律）；AB + AB' = A(B+B') = A（互补律）；故原式 = A + B。",
      "answer_en": "AB + A'B = B(A+A') = B (complement); AB + AB' = A(B+B') = A (complement); hence the expression equals A + B."
     }
    ]
   }
  ]
 },
 {
  "id": "final2020",
  "title": "2019/2020 S1 期末",
  "title_en": "2019/2020 Semester I Final Examination (WIX1003 Computer System and Organization)",
  "kind": "真题",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 5,
    "stem": "求下列等式的最小项（Σm）表达式。",
    "stem_en": "Find the minterm (Σm) for the following equation.",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "F(A,B,C) = A + BC",
      "q_en": "Find the minterm (Σm) expression for each of the following equations.",
      "answer": "A = 1 时覆盖 m4(100)、m5(101)、m6(110)、m7(111)；BC = 1 时覆盖 m3(011)、m7(111)（m7 重复）。故 F = Σm(3,4,5,6,7)。",
      "answer_en": "A = 1 gives m4 (100), m5 (101), m6 (110), m7 (111); BC = 1 gives m3 (011) and m7 (111) (m7 counted twice). Hence F = Σm(3,4,5,6,7)."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "F(A,B,C,D) = (A+C')(B+C+D')",
      "q_en": "F(A,B,C,D) = (A+C')(B+C+D')",
      "answer": "第一因子 (A+C') 在 A=0 且 C=1 时为 0，排除 m2(0010)、m3(0011)、m6(0110)、m7(0111)；第二因子 (B+C+D') 只在 B=0、C=0、D=1 时为 0，排除 m1(0001)、m9(1001)。故 F = Σm(0,4,5,8,10,11,12,13,14,15)（共 10 个最小项）。校验：展开为 F = AB + AC + AD' + BC' + C'D'，其最小项正是 12,13,14,15 / 10,11,14,15 / 8,10,12,14 / 4,5,12,13 / 0,4,8,12 的并集。",
      "answer_en": "Factor (A+C') is 0 only when A=0 and C=1, excluding m2 (0010), m3 (0011), m6 (0110), m7 (0111); factor (B+C+D') is 0 only when B=0, C=0, D=1, excluding m1 (0001) and m9 (1001). Hence F = Σm(0,4,5,8,10,11,12,13,14,15) (10 minterms). Check: F = AB + AC + AD' + BC' + C'D', whose minterms 12,13,14,15 / 10,11,14,15 / 8,10,12,14 / 4,5,12,13 / 0,4,8,12 give the same union."
     }
    ]
   },
   {
    "n": 2,
    "marks": 8,
    "stem": "只用 NAND 门画出下列逻辑电路。",
    "stem_en": "Draw the following logical gates using NAND gates only.",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "F(A,B,C) = B + AC",
      "q_en": "Draw the following logic circuits using NAND gates only.",
      "answer": "F = B + AC = [(B')·(AC)']'，用 3 个 NAND 门即可：① N1 = NAND(A,C) = (AC)'；② N2 = NAND(B,B) = B'；③ N3 = NAND(N2,N1) = (B'·(AC)')' = B + AC = F。画图：A、C 接 N1 的两个输入；B 同时接 N2 的两个输入；N1、N2 的输出接 N3 的两个输入，N3 的输出即 F。",
      "answer_en": "F = B + AC = [(B')·(AC)']', which needs only 3 NAND gates: (1) N1 = NAND(A,C) = (AC)'; (2) N2 = NAND(B,B) = B'; (3) N3 = NAND(N2,N1) = (B'·(AC)')' = B + AC = F. Drawing: A and C into the two inputs of N1; B into both inputs of N2; outputs of N1 and N2 into N3, whose output is F."
     },
     {
      "label": "b",
      "marks": 5,
      "q": "把图中电路（输入 A、B、C）改用 NAND 门重画。",
      "q_en": "Redraw the circuit shown in the figure (inputs A, B, C) using NAND gates only.",
      "answer": "原电路逐级为：G1 = A + B'（OR 门，B 端带反相圆圈），G2 = A·C（AND 门），G3 = (G1·G2)'（NAND 门），输出级 G4 为 C 与 G3 相或，即 F = [(A+B')(AC)]' + C。\n只用 NAND 的等效电路（8 个 NAND 门）：\nN1 = NAND(A,A) = A'；N2 = NAND(N1,B) = A + B'（代替 G1）\nN3 = NAND(A,C) = (AC)'；N4 = NAND(N3,N3) = A·C（代替 G2）\nN5 = NAND(N2,N4) = [(A+B')(AC)]' = G3（原来的 NAND 门保留）\nN6 = NAND(N5,N5) = G3'（两输入并接作反相器）\nN7 = NAND(C,C) = C'\nN8 = NAND(N6,N7) = G3' + C = G3 + C = F（代替输出 OR 门）\n连线：A 接 N1 的两个输入及 N3 的一个输入；B 接 N2 的另一输入；C 接 N3 的另一输入和 N7 的两个输入；N5 的输出接 N6 的两个输入；N6、N7 的输出接 N8；N8 输出为 F。\n注意：按转录的连线 G3=(AC)'，F=(AC)'+C≡1；原卷图 1 的连线可能与此不同，做题时以原图为准。",
      "answer_en": "The given circuit, stage by stage, is: G1 = A + B' (OR gate with an inverted input bubble on B), G2 = A·C (AND gate), G3 = (G1·G2)' (NAND gate), and the output stage ORs G3 with C, i.e. F = [(A+B')(AC)]' + C.\nNAND-only equivalent (8 NAND gates):\nN1 = NAND(A,A) = A'; N2 = NAND(N1,B) = A + B' (replaces G1)\nN3 = NAND(A,C) = (AC)'; N4 = NAND(N3,N3) = A·C (replaces G2)\nN5 = NAND(N2,N4) = [(A+B')(AC)]' = G3 (the original NAND stays)\nN6 = NAND(N5,N5) = G3' (both inputs tied: inverter)\nN7 = NAND(C,C) = C'\nN8 = NAND(N6,N7) = G3' + C = G3 + C = F (replaces the output OR)\nWiring: A to both inputs of N1 and to one input of N3; B to the other input of N2; C to the other input of N3, to both inputs of N7; N5 output to both inputs of N6; N6 and N7 outputs to N8; N8 output is F.\nNote: with the transcribed wiring G3=(AC)' and F=(AC)'+C≡1; the original Figure 1 may differ, so check the figure."
     }
    ]
   },
   {
    "n": 3,
    "marks": 3,
    "stem": "若 5 位寄存器原值为 11001，求下列操作后的值：",
    "stem_en": "If the original 5-bit register value is 11001, what is its value after:",
    "parts": [
     {
      "label": "a",
      "marks": 1,
      "q": "循环右移（rotate right）四次。",
      "q_en": "Rotate right four times.",
      "answer": "11001 --右旋1--> 11100 --右旋2--> 01110 --右旋3--> 00111 --右旋4--> 10011。\n答案：10011。（循环右移 4 次等于循环左移 1 次：11001 左旋 1 位也得 10011，可作校验。）",
      "answer_en": "11001 --rot right 1--> 11100 --2--> 01110 --3--> 00111 --4--> 10011.\nAnswer: 10011. (Rotating right 4 times equals rotating left once: 11001 rotated left once is also 10011, which checks the result.)"
     },
     {
      "label": "b",
      "marks": 1,
      "q": "逻辑左移（logical shift left）三次。",
      "q_en": "Logical shift left three times.",
      "answer": "11001 --左移1--> 10010（最高位移出，低位补 0）--左移2--> 00100 --左移3--> 01000。\n答案：01000。",
      "answer_en": "11001 --shift left 1--> 10010 (MSB shifted out, 0 shifted in) --2--> 00100 --3--> 01000.\nAnswer: 01000."
     },
     {
      "label": "c",
      "marks": 1,
      "q": "逻辑右移（logical shift right）两次。",
      "q_en": "Logical shift right two times.",
      "answer": "11001 --右移1--> 01100（最低位移出，高位补 0）--右移2--> 00110。\n答案：00110。",
      "answer_en": "11001 --shift right 1--> 01100 (LSB shifted out, 0 shifted in) --2--> 00110.\nAnswer: 00110."
     }
    ]
   },
   {
    "n": 4,
    "marks": 12,
    "stem": "全加器与全减器可用一个输入信号 S 合成在一个组合逻辑电路中（Rajah 1 / Figure 1：X、Y、Z 为输入，F1、F2 为输出）。当 S = 1 时该电路作全减器（F2 = Borrow，F1 = Difference，X−Y−Z）；当 S = 0 时作全加器（F2 = Carry，F1 = Sum，X+Y+Z）。",
    "stem_en": "Full adder and full subtractor can be built in a single combinational logic circuit by using an input signal to select between the two functions. The input and output of the combinational logic circuit are shown in Figure 1. If S equals 1, the circuit works as a full subtractor and if S equals 0, the circuit works as a full adder.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "给出该组合逻辑电路的真值表。",
      "q_en": "Show the truth table for the combinational logic circuit.",
      "answer": "全加器：Sum = X⊕Y⊕Z，Carry = XY + XZ + YZ；全减器：Difference = X⊕Y⊕Z（与 Sum 相同），Borrow = X'Y + X'Z + YZ。S=0 取 F1=Sum、F2=Carry；S=1 取 F1=Difference、F2=Borrow。\n真值表（X Y Z S → F1 F2）：\n0000→0 0；0001→0 0；0010→1 0；0011→1 1；\n0100→1 0；0101→1 1；0110→0 1；0111→0 1；\n1000→1 0；1001→1 0；1010→0 1；1011→0 0；\n1100→0 1；1101→0 0；1110→1 1；1111→1 1。\n（F1 只与 X,Y,Z 有关，恒等于 X⊕Y⊕Z；F2 在 S=0 时为进位、S=1 时为借位。）",
      "answer_en": "Full adder: Sum = X⊕Y⊕Z, Carry = XY + XZ + YZ; full subtractor: Difference = X⊕Y⊕Z (same as Sum), Borrow = X'Y + X'Z + YZ. With S=0, F1=Sum and F2=Carry; with S=1, F1=Difference and F2=Borrow.\nTruth table (X Y Z S → F1 F2):\n0000→0 0; 0001→0 0; 0010→1 0; 0011→1 1;\n0100→1 0; 0101→1 1; 0110→0 1; 0111→0 1;\n1000→1 0; 1001→1 0; 1010→0 1; 1011→0 0;\n1100→0 1; 1101→0 0; 1110→1 1; 1111→1 1.\n(F1 depends only on X, Y, Z and always equals X⊕Y⊕Z; F2 is the carry when S=0 and the borrow when S=1.)"
     },
     {
      "label": "b",
      "marks": 4,
      "q": "用卡诺图（Karnaugh Map）求 F2 与 F1 的最简 Sum of Product（SOP）。",
      "q_en": "Obtain the simplified Sum of Product (SOP) of F2 and F1 by using Karnaugh Map.",
      "answer": "F1 = Σm(2,3,4,5,8,9,14,15)（每对最小项跨 S 合并，与 S 无关）：F1 = X'Y'Z + X'YZ' + XY'Z' + XYZ = X ⊕ Y ⊕ Z，已是最简（4 个三项积项）。\nF2 = Σm(3,5,6,7,10,12,14,15)。K 图（行 XY，列 ZS）分组：m6,m7,m14,m15 → YZ（四格）；m5,m7 → X'YS；m3,m7 → X'ZS；m10,m14 → XZS'；m12,m14 → XYS'。\n故 F2 = YZ + X'YS + X'ZS + XYS' + XZS' = YZ + (X ⊕ S)(Y + Z)。",
      "answer_en": "F1 = Σm(2,3,4,5,8,9,14,15) (each pair of minterms merges across S, so F1 is independent of S): F1 = X'Y'Z + X'YZ' + XY'Z' + XYZ = X ⊕ Y ⊕ Z, already minimal (four 3-literal products).\nF2 = Σm(3,5,6,7,10,12,14,15). K-map (rows XY, columns ZS) groups: m6,m7,m14,m15 → YZ (4-cell); m5,m7 → X'YS; m3,m7 → X'ZS; m10,m14 → XZS'; m12,m14 → XYS'.\nHence F2 = YZ + X'YS + X'ZS + XYS' + XZS' = YZ + (X ⊕ S)(Y + Z)."
     },
     {
      "label": "c",
      "marks": 4,
      "q": "根据 (b) 的 SOP，只用 3 个异或门、2 个与门和 2 个或门画出该组合逻辑电路。",
      "q_en": "Based on the SOP in question (b), draw the combinational logic circuit by using only 3 Exclusive-OR gates, 2 AND gates and 2 OR gates.",
      "answer": "F1 = X⊕Y⊕Z：用 2 个 XOR（XOR1 = X⊕Y，XOR2 = XOR1⊕Z = F1）。\nF2 = (X⊕S)(Y+Z) + YZ：XOR3 = X⊕S；OR1 = Y+Z；AND1 = XOR3·OR1；AND2 = Y·Z；OR2 = AND1 + AND2 = F2。\n正好 3 个 XOR（XOR1、XOR2、XOR3）、2 个 AND（AND1、AND2）、2 个 OR（OR1、OR2）。画图：X、Y 接 XOR1；XOR1 与 Z 接 XOR2，输出 F1；Y、Z 接 OR1；X、S 接 XOR3；XOR3 与 OR1 接 AND1；Y、Z 接 AND2；AND1 与 AND2 接 OR2，输出 F2。",
      "answer_en": "F1 = X⊕Y⊕Z: use 2 XOR gates (XOR1 = X⊕Y, XOR2 = XOR1⊕Z = F1).\nF2 = (X⊕S)(Y+Z) + YZ: XOR3 = X⊕S; OR1 = Y+Z; AND1 = XOR3·OR1; AND2 = Y·Z; OR2 = AND1 + AND2 = F2.\nExactly 3 XOR (XOR1, XOR2, XOR3), 2 AND (AND1, AND2) and 2 OR (OR1, OR2) gates. Drawing: X, Y into XOR1; XOR1 and Z into XOR2 whose output is F1; Y, Z into OR1; X, S into XOR3; XOR3 and OR1 into AND1; Y, Z into AND2; AND1 and AND2 into OR2 whose output is F2."
     }
    ]
   },
   {
    "n": 5,
    "marks": 10,
    "stem": "根据图 2（Rajah 2 / Figure 2：由两个时钟下降沿触发的 T 触发器、异或门与与门组成的时序电路，输入 x，输出 Z）回答下列问题。",
    "stem_en": "Based on Figure 2 (a sequential circuit of two negative-edge-triggered T flip-flops, an Exclusive-OR gate and an AND gate, with input x and output Z), answer the following questions.",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "给出 T1、T2 和 Z 的等式。",
      "q_en": "Give the equation for T1, T2 and Z.",
      "answer": "异或门的一输入为 x，另一输入经上方长线接第二触发器的 q2'（该线在输出与门下输入处与 q2' 的引线打点相连），故 T1 = x ⊕ q2'；第一触发器的 q1 输出直接接到第二触发器的 T 端，故 T2 = q1；输出与门的两个输入分别为 q1 与 q2'，故 Z = q1 · q2'。",
      "answer_en": "One input of the XOR gate is x; the other comes from the long top wire that joins q2' of the second flip-flop (the dot under the output AND gate), so T1 = x ⊕ q2'. The q1 output of the first flip-flop drives the T input of the second, so T2 = q1. The output AND gate takes q1 and q2', so Z = q1 · q2'."
     },
     {
      "label": "b",
      "marks": 5,
      "q": "根据 (a) 得到的等式填写表 1 的状态表。",
      "q_en": "Fill up the following state table (Table 1) based on the equation obtained in (a).",
      "answer": "由 T 触发器特性 q+ = T ⊕ q 得 q1+ = T1 ⊕ q1 = x ⊕ q2' ⊕ q1，q2+ = T2 ⊕ q2 = q1 ⊕ q2。\n表 1（x, q1, q2 → q1+, q2+, T1, T2, Z）：\n0 00 → 1 0 | T1=1 T2=0 Z=0\n0 01 → 0 1 | T1=0 T2=0 Z=0\n0 10 → 0 1 | T1=1 T2=1 Z=1\n0 11 → 1 0 | T1=0 T2=1 Z=0\n1 00 → 0 0 | T1=0 T2=0 Z=0\n1 01 → 1 1 | T1=1 T2=0 Z=0\n1 10 → 1 1 | T1=0 T2=1 Z=1\n1 11 → 0 0 | T1=1 T2=1 Z=0",
      "answer_en": "Using the T flip-flop characteristic q+ = T ⊕ q: q1+ = T1 ⊕ q1 = x ⊕ q2' ⊕ q1 and q2+ = T2 ⊕ q2 = q1 ⊕ q2.\nTable 1 (x, q1, q2 → q1+, q2+, T1, T2, Z):\n0 00 → 1 0 | T1=1 T2=0 Z=0\n0 01 → 0 1 | T1=0 T2=0 Z=0\n0 10 → 0 1 | T1=1 T2=1 Z=1\n0 11 → 1 0 | T1=0 T2=1 Z=0\n1 00 → 0 0 | T1=0 T2=0 Z=0\n1 01 → 1 1 | T1=1 T2=0 Z=0\n1 10 → 1 1 | T1=0 T2=1 Z=1\n1 11 → 0 0 | T1=1 T2=1 Z=0"
     },
     {
      "label": "c",
      "marks": 2,
      "q": "根据 (b) 的状态表画出状态图（状态写作 q1q2，转移标注 x/z）。",
      "q_en": "Give the state diagram for the state table obtained in (b).",
      "answer": "四个状态 00、01、10、11，箭头标注 x/Z：\n00 --0/0--> 10；00 --1/0--> 00（自环）\n01 --0/0--> 01（自环）；01 --1/0--> 11\n10 --0/1--> 01；10 --1/1--> 11\n11 --0/0--> 10；11 --1/0--> 00\n注意 Z 只由现态决定：仅当现态为 10 时 Z=1，故从 10 出发的两条边都标 /1，其余各边均标 /0。",
      "answer_en": "Four states 00, 01, 10, 11 with x/Z on each arrow:\n00 --0/0--> 10; 00 --1/0--> 00 (self-loop)\n01 --0/0--> 01 (self-loop); 01 --1/0--> 11\n10 --0/1--> 01; 10 --1/1--> 11\n11 --0/0--> 10; 11 --1/0--> 00\nZ depends only on the present state: it is 1 only in state 10, so both edges leaving 10 are labelled /1 and all other edges /0."
     }
    ]
   },
   {
    "n": 6,
    "marks": 12,
    "stem": "根据图 3（3 位 Gray 码加/减计数器的状态图），完成状态表（表 2），并在不用激励表的情况下，用卡诺图求出每个 JK 触发器（Ja Ka、Jb Kb、Jc Kc）的 SOP，以构成一个 3 位 Gray 码计数器（状态位 a、b、c，控制输入 y）：当输入 y = 1 时按 Gray 码向上计数；当输入 y = 0 时按 Gray 码向下计数。表 2 的列为：最小项编号 / 输入 y / 现态 a b c / 次态 a* b* c*，其中最小项编号 = 8y+4a+2b+c。",
    "stem_en": "Based on Figure 3, fill up the state table (Table 2) and without excitation table get the SOP (sum of product) for each JK flip flop (Ja Ka, Jb Kb and Jc Kc) using K-Map to develop a 3-bit Gray code counter (state bits a, b, c; control input y) with the following characteristics: when input y = 1, the machine counts upward in Gray code; when input y = 0, the machine counts downward in Gray code. Table 2 has columns: minterm number / input y / current state a b c / next state a* b* c*, where the minterm number = 8y + 4a + 2b + c.",
    "parts": [
     {
      "label": "",
      "marks": 12,
      "q": "",
      "q_en": "",
      "answer": "Gray 码加计数：000→001→011→010→110→111→101→100→000；减计数为反向：000→100→101→111→110→010→011→001→000。\n表 2 的次态 a* b* c*（按试卷行序）：\nN=0 (y=0,000)→100；N=1 (y=0,001)→000；N=3 (y=0,011)→001；N=2 (y=0,010)→011；\nN=6 (y=0,110)→010；N=7 (y=0,111)→110；N=5 (y=0,101)→111；N=4 (y=0,100)→101；\nN=12 (y=1,100)→000；N=13 (y=1,101)→100；N=15 (y=1,111)→101；N=14 (y=1,110)→111；\nN=10 (y=1,010)→110；N=11 (y=1,011)→010；N=9 (y=1,001)→011；N=8 (y=1,000)→001。\n由状态表直接作 Ja、Ka、Jb、Kb、Jc、Kc 的卡诺图（变量 y,a,b,c；现态 0→0 取 J=0,K=×；0→1 取 J=1,K=×；1→0 取 J=×,K=1；1→1 取 J=×,K=0），并在现态为 1 的格取无关项（don't care）：\nJa = Σm(0,10) + d(4,5,6,7,12,13,14,15) = y'b'c' + ybc' = c'(y'b' + yb)\nKa = Σm(6,12) + d(0,1,2,3,8,9,10,11) = y'bc' + yb'c' = c'(y'b + yb')\nJb = Σm(5,9) + d(2,3,6,7,10,11,14,15) = y'ac + ya'c = c(y'a + ya')\nKb = Σm(3,15) + d(0,1,4,5,8,9,12,13) = y'a'c + yac\nJc = Σm(2,4,8,14) + d(1,3,5,7,9,11,13,15) = y'a'bc' + y'ab'c' + ya'b'c' + yabc' = c'(y'a'b + y'ab' + ya'b' + yab)\nKc = Σm(1,7,11,13) + d(0,2,4,6,8,10,12,14) = y'a'b'c + y'abc + ya'bc + yab'c = c(y'a'b' + y'ab + ya'b + yab')\n（Ja/Ka、Jc/Kc 分别是 y、b、c 的异或/同或型表达式，Kb 与 Jb 最简单；用上述 6 式按图连线即得 3 位 Gray 码加/减计数器。）",
      "answer_en": "Gray-code up count: 000→001→011→010→110→111→101→100→000; down count is the reverse: 000→100→101→111→110→010→011→001→000.\nTable 2 next states a* b* c* (in the paper's row order):\nN=0 (y=0,000)→100; N=1 (y=0,001)→000; N=3 (y=0,011)→001; N=2 (y=0,010)→011;\nN=6 (y=0,110)→010; N=7 (y=0,111)→110; N=5 (y=0,101)→111; N=4 (y=0,100)→101;\nN=12 (y=1,100)→000; N=13 (y=1,101)→100; N=15 (y=1,111)→101; N=14 (y=1,110)→111;\nN=10 (y=1,010)→110; N=11 (y=1,011)→010; N=9 (y=1,001)→011; N=8 (y=1,000)→001.\nBuild the K-maps for Ja, Ka, Jb, Kb, Jc, Kc directly from the state table (variables y,a,b,c; 0→0 gives J=0,K=×; 0→1 gives J=1,K=×; 1→0 gives J=×,K=1; 1→1 gives J=×,K=0), using the cells where the present state bit is 1 as don't cares:\nJa = Σm(0,10) + d(4,5,6,7,12,13,14,15) = y'b'c' + ybc' = c'(y'b' + yb)\nKa = Σm(6,12) + d(0,1,2,3,8,9,10,11) = y'bc' + yb'c' = c'(y'b + yb')\nJb = Σm(5,9) + d(2,3,6,7,10,11,14,15) = y'ac + ya'c = c(y'a + ya')\nKb = Σm(3,15) + d(0,1,4,5,8,9,12,13) = y'a'c + yac\nJc = Σm(2,4,8,14) + d(1,3,5,7,9,11,13,15) = y'a'bc' + y'ab'c' + ya'b'c' + yabc' = c'(y'a'b + y'ab' + ya'b' + yab)\nKc = Σm(1,7,11,13) + d(0,2,4,6,8,10,12,14) = y'a'b'c + y'abc + ya'bc + yab'c = c(y'a'b' + y'ab + ya'b + yab')\n(Ja/Ka and Jc/Kc are XOR/XNOR-type functions of y, a, b, c, while Jb and Kb are the simplest; wiring these six expressions gives the 3-bit up/down Gray-code counter.)"
     }
    ]
   }
  ]
 },
 {
  "id": "final2016s1",
  "title": "2016 S1 期末",
  "title_en": "2016 Semester I Final Examination",
  "kind": "真题",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 15,
    "stem": "已知下列真值表所描述的逻辑函数：\n\n| A | B | C | D | Y |\n|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 0 | 0 |\n| 0 | 0 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 1 |\n| 1 | 0 | 0 | 0 | 0 |\n| 1 | 0 | 0 | 1 | 1 |\n| 1 | 0 | 1 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 1 |\n| 1 | 1 | 0 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 1 | 1 | 0 |",
    "stem_en": "Given the logic function described by the following truth table:\n\n| A | B | C | D | Y |\n|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 0 | 0 |\n| 0 | 0 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 1 |\n| 1 | 0 | 0 | 0 | 0 |\n| 1 | 0 | 0 | 1 | 1 |\n| 1 | 0 | 1 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 1 |\n| 1 | 1 | 0 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 1 | 1 | 0 |",
    "parts": [
     {
      "label": "a",
      "marks": 8,
      "q": "将该函数写成“标准积之和（SOP）”形式。",
      "q_en": "Write this function in ‘Standard Sum of Product (SOP)’ form.",
      "answer": "Y = Σm(1, 3, 4, 6, 7, 9, 10, 11, 12, 13)\n= A'B'C'D + A'B'CD + A'BC'D' + A'BCD' + A'BCD + AB'C'D + AB'CD' + AB'CD + ABC'D' + ABC'D。\n每个乘积项都含有 A、B、C、D 四个变量，故为标准 SOP（最小项之和）。",
      "answer_en": "Y = Σm(1, 3, 4, 6, 7, 9, 10, 11, 12, 13)\n= A'B'C'D + A'B'CD + A'BC'D' + A'BCD' + A'BCD + AB'C'D + AB'CD' + AB'CD + ABC'D' + ABC'D.\nEvery product term contains all four variables A, B, C and D, so this is the standard (canonical) SOP, i.e. a sum of minterms.",
      "marks_note": "原卷只在 Q1 末尾标出 (15 markah/marks)，未给 a、b 两小题分配分值。"
     },
     {
      "label": "b",
      "marks": 7,
      "q": "用卡诺图重新表示该函数。",
      "q_en": "Restates this function by using a Karnaugh map.",
      "answer": "卡诺图中为 1 的格：1, 3, 4, 6, 7, 9, 10, 11, 12, 13。\n分组：\n• B'D：1, 3, 9, 11（4 格）\n• A'BD'：4, 6\n• A'BC：6, 7\n• AB'C：10, 11\n• ABC'：12, 13\n最简 SOP：Y = B'D + A'BD' + A'BC + AB'C + ABC'。",
      "answer_en": "Cells with 1 in the K-map: 1, 3, 4, 6, 7, 9, 10, 11, 12, 13.\nGroups:\n• B'D: 1, 3, 9, 11 (4 cells)\n• A'BD': 4, 6\n• A'BC: 6, 7\n• AB'C: 10, 11\n• ABC': 12, 13\nMinimum SOP: Y = B'D + A'BD' + A'BC + AB'C + ABC'.",
      "marks_note": "原卷只在 Q1 末尾标出 (15 markah/marks)，未给 a、b 两小题分配分值。"
     }
    ]
   },
   {
    "n": 2,
    "marks": 5,
    "stem": "NOR 是通用算子。将下列表达式转换为 NOR 形式。",
    "stem_en": "NOR is a universal operator. Change the expression into NOR form.",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "X'",
      "q_en": "X'",
      "answer": "X' = X ↓ X。\n（NOR 定义：X ↓ Y = (X + Y)'；令两个输入都为 X，即得 X'。）",
      "answer_en": "X' = X ↓ X.\n(NOR definition: X ↓ Y = (X + Y)'; putting both inputs equal to X gives X'.)",
      "marks_note": "原卷只在 Q2 末尾标出 (5 markah/marks)，未给 a、b、c 各小题分配分值。"
     },
     {
      "label": "b",
      "marks": 2,
      "q": "X + Y",
      "q_en": "X + Y",
      "answer": "X + Y = ((X + Y)')' = (X ↓ Y) ↓ (X ↓ Y)。\n即先用一个 NOR 门得到 (X + Y)'，再用一个 NOR 门作反相。",
      "answer_en": "X + Y = ((X + Y)')' = (X ↓ Y) ↓ (X ↓ Y).\nThat is, one NOR gate produces (X + Y)', and a second NOR gate (both inputs tied to it) inverts it.",
      "marks_note": "原卷只在 Q2 末尾标出 (5 markah/marks)，未给 a、b、c 各小题分配分值。"
     },
     {
      "label": "c",
      "marks": 1,
      "q": "XY",
      "q_en": "XY",
      "answer": "XY = (X' + Y')' = X' ↓ Y' = (X ↓ X) ↓ (Y ↓ Y)。\n先用两个 NOR 门分别得到 X'、Y'，再用一个 NOR 门得到 XY。",
      "answer_en": "XY = (X' + Y')' = X' ↓ Y' = (X ↓ X) ↓ (Y ↓ Y).\nTwo NOR gates produce X' and Y', and a third NOR gate combines them to give XY.",
      "marks_note": "原卷只在 Q2 末尾标出 (5 markah/marks)，未给 a、b、c 各小题分配分值。"
     }
    ]
   },
   {
    "n": 3,
    "marks": 10,
    "stem": "参考图 1 中的逻辑电路。",
    "stem_en": "Refer to logic circuit in Diagram 1,",
    "parts": [
     {
      "label": "a",
      "marks": 5,
      "q": "写出该电路的输出表达式。",
      "q_en": "Refer to the logic circuit in Diagram 1.",
      "answer": "设 G1 = (A' + B)'，G2 = (BC)'，G3 = (G1·G2)'，G4 = (G3 + D)'，Z = G4'。\n则 Z = [((A' + B)'·(BC)')' + D]。\n（未化简的最终输出表达式。）",
      "answer_en": "Let G1 = (A' + B)', G2 = (BC)', G3 = (G1·G2)', G4 = (G3 + D)', and Z = G4'.\nThen Z = [((A' + B)'·(BC)')' + D].\n(This is the unsimplified final output expression.)"
     },
     {
      "label": "b",
      "marks": 5,
      "q": "将输出化简为最简形式，并画出该输出的电路。",
      "q_en": "Restate the output in the simple form and draw the circuit.",
      "answer": "G1 = A·B'；G2 = (BC)'；\nG1·G2 = A·B'·(BC)' = A·B'·(B' + C') = A·B'；\nG3 = (A·B')' = A' + B；\nZ = G3 + D = A' + B + D。\n画图：A 接 NOT 门得 A'，把 A'、B、D 接一个 3 输入 OR 门，输出即 Z；也可用两个 2 输入 OR 门级联（A' OR B，再 OR D）。",
      "answer_en": "G1 = A·B'; G2 = (BC)';\nG1·G2 = A·B'·(BC)' = A·B'·(B' + C') = A·B';\nG3 = (A·B')' = A' + B;\nZ = G3 + D = A' + B + D.\nCircuit: feed A through a NOT gate to obtain A', then OR A', B and D with a 3-input OR gate (or cascade two 2-input OR gates: A' OR B, then OR D); the output is Z."
     }
    ]
   },
   {
    "n": 4,
    "marks": 10,
    "stem": "使用图 2 所示的 4 位并行加法器，根据下表给出的输入，求输出 Σ：\n\n| X1 | X2 | X3 | X4 | Y1 | Y2 | Y3 | Y4 |\n|---|---|---|---|---|---|---|---|\n| 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 1 | 1 | 0 |",
    "stem_en": "Using 4 bit parallel adder as shown in Diagram 2, determine the output Σ based on the give input according to the following table:\n\n| X1 | X2 | X3 | X4 | Y1 | Y2 | Y3 | Y4 |\n|---|---|---|---|---|---|---|---|\n| 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 1 | 1 | 0 |",
    "parts": [
     {
      "label": "",
      "marks": 10,
      "q": "求表中四组输入对应的 Σ1、Σ2、Σ3、Σ4、Σ5。",
      "q_en": "Using a 4-bit parallel adder as shown in Diagram 2, determine the output Σ for the given inputs in the following table.",
      "answer": "按 X4X3X2X1 + Y4Y3Y2Y1 作 4 位加法（Y1 是最低位，故 Y4Y3Y2Y1 要把表中 Y1–Y4 倒过来读），5 位结果为 Σ5Σ4Σ3Σ2Σ1：\n1) 1001 + 0001 = 01010 → Σ1=0, Σ2=1, Σ3=0, Σ4=1, Σ5=0。\n2) 1010 + 1101 = 10111 → Σ1=1, Σ2=1, Σ3=1, Σ4=0, Σ5=1。\n3) 0010 + 0011 = 00101 → Σ1=1, Σ2=0, Σ3=1, Σ4=0, Σ5=0。\n4) 1011 + 0111 = 10010 → Σ1=0, Σ2=1, Σ3=0, Σ4=0, Σ5=1。\n四行 Σ1~Σ5 依次为：0,1,0,1,0；1,1,1,0,1；1,0,1,0,0；0,1,0,0,1。",
      "answer_en": "Add X4X3X2X1 and Y4Y3Y2Y1 as 4-bit numbers (Y1 is the LSB, so Y4Y3Y2Y1 reverses the table's Y1–Y4); the 5-bit result is Σ5Σ4Σ3Σ2Σ1:\n1) 1001 + 0001 = 01010 → Σ1=0, Σ2=1, Σ3=0, Σ4=1, Σ5=0.\n2) 1010 + 1101 = 10111 → Σ1=1, Σ2=1, Σ3=1, Σ4=0, Σ5=1.\n3) 0010 + 0011 = 00101 → Σ1=1, Σ2=0, Σ3=1, Σ4=0, Σ5=0.\n4) 1011 + 0111 = 10010 → Σ1=0, Σ2=1, Σ3=0, Σ4=0, Σ5=1."
     }
    ]
   },
   {
    "n": 5,
    "marks": 10,
    "stem": "参考图 3 的电路，完成图 4 的时序图，显示 Q 输出（初始为低电平）。假设 ‘SET’ 和 ‘CLR’ 保持高电平。",
    "stem_en": "Refer to the Diagram 3, complete the timing diagram in Diagram 4 by showing the Q output (which initially LOW). Assume ‘SET’ and ‘CLR’ remain HIGH.",
    "parts": [
     {
      "label": "",
      "marks": 10,
      "q": "画出 Q 的时序波形（初始 Q=0）。",
      "q_en": "Refer to Diagram 3 and complete the timing diagram in Diagram 4, showing the Q output (which is initially LOW).",
      "answer": "J = J1J2J3，K = K1K2K3。按上升沿触发、并在每个上升沿前读取 J、K（建立时间约定）：\n\n| 时钟上升沿 | J1J2J3 | J | K1K2K3 | K | Q（该沿之后） |\n|---|---|---|---|---|---|\n| 1 | 101 | 0 | 001 | 0 | 0（保持） |\n| 2 | 001 | 0 | 010 | 0 | 0（保持） |\n| 3 | 011 | 0 | 111 | 1 | 0（清零） |\n| 4 | 011 | 0 | 111 | 1 | 0（清零） |\n| 5 | 111 | 1 | 111 | 1 | 1（翻转） |\n| 6 | 010 | 0 | 001 | 0 | 1（保持） |\n\n因此 Q 初始为 0；第 1、2 个时钟沿保持 0，第 3、4 个时钟沿被清零为 0，第 5 个时钟沿因 J=K=1 翻转为 1，第 6 个时钟沿因 J=K=0 保持 1。时序图：Q 在前 4 个时钟周期为低，在第 5 个时钟上升沿由低变高，之后保持高；SET、CLR 始终为高（无效）。",
      "answer_en": "J = J1J2J3 and K = K1K2K3. Assuming positive-edge triggering and sampling J, K just before each rising edge (setup-time convention):\n\n| Clock rising edge | J1J2J3 | J | K1K2K3 | K | Q (after edge) |\n|---|---|---|---|---|---|\n| 1 | 101 | 0 | 001 | 0 | 0 (hold) |\n| 2 | 001 | 0 | 010 | 0 | 0 (hold) |\n| 3 | 011 | 0 | 111 | 1 | 0 (reset) |\n| 4 | 011 | 0 | 111 | 1 | 0 (reset) |\n| 5 | 111 | 1 | 111 | 1 | 1 (toggle) |\n| 6 | 010 | 0 | 001 | 0 | 1 (hold) |\n\nThus Q starts at 0, holds 0 at edges 1-2, is reset to 0 at edges 3-4, toggles to 1 at edge 5 because J=K=1, and holds 1 at edge 6 because J=K=0. Timing waveform: Q is LOW for the first four clock periods, goes HIGH at the fifth rising edge, and remains HIGH afterwards; SET and CLR stay HIGH (inactive)."
     }
    ]
   }
  ]
 },
 {
  "id": "final2017s1",
  "title": "2017 S1 期末",
  "title_en": "2017 S1 期末",
  "kind": "真题",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 6,
    "stem": "用十六进制给出下列二进制表达式的结果：",
    "stem_en": "Give the answer for below binary expression in hexadecimal:",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "11101 + 101011。",
      "q_en": "11101 + 101011.",
      "answer": "11101₂ = 29，101011₂ = 43；29 + 43 = 72 = 1001000₂。\n1001000₂ = 0100 1000₂ = 48₁₆。\n答案：48₁₆。",
      "answer_en": "11101₂ = 29 and 101011₂ = 43; 29 + 43 = 72 = 1001000₂.\n1001000₂ = 0100 1000₂ = 48₁₆.\nAnswer: 48₁₆."
     },
     {
      "label": "b",
      "marks": 2,
      "q": "1110 × 110",
      "q_en": "1110 x 110",
      "answer": "1110₂ = 14，110₂ = 6；14 × 6 = 84 = 1010100₂。\n1010100₂ = 0101 0100₂ = 54₁₆。\n答案：54₁₆。",
      "answer_en": "1110₂ = 14 and 110₂ = 6; 14 × 6 = 84 = 1010100₂.\n1010100₂ = 0101 0100₂ = 54₁₆.\nAnswer: 54₁₆."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "110011.10 − 110.11",
      "q_en": "110011.10 – 110.11",
      "answer": "把减数补齐为 6 位：000110.11。\n110011.10₂ − 000110.11₂ = 101100.11₂。\n101100₂ = 2C₁₆，小数 .11₂ = .C₁₆，所以 101100.11₂ = 2C.C₁₆。\n答案：2C.C₁₆。",
      "answer_en": "Pad the subtrahend to 6 bits: 000110.11.\n110011.10₂ − 000110.11₂ = 101100.11₂.\n101100₂ = 2C₁₆ and .11₂ = .C₁₆, so 101100.11₂ = 2C.C₁₆.\nAnswer: 2C.C₁₆."
     }
    ]
   },
   {
    "n": 2,
    "marks": 4,
    "stem": "使用布尔代数化简下列表达式：\n\nBCDE + BC(DE)' + (BC)'DE",
    "stem_en": "Using Boolean algebra, simplify the following expressions:\n\nBCDE + BC(DE)' + (BC)'DE",
    "parts": [
     {
      "label": "",
      "marks": 4,
      "q": "化简 F = BCDE + BC(DE)' + (BC)'DE。",
      "q_en": "Simplify F = BCDE + BC(DE)' + (BC)'DE.",
      "answer": "令 P = BC，Q = DE。\nF = PQ + PQ' + P'Q\n= P(Q + Q') + P'Q\n= P + P'Q\n= P + Q（吸收律 X + X'Y = X + Y）\n= BC + DE。\n答案：F = BC + DE。",
      "answer_en": "Let P = BC and Q = DE.\nF = PQ + PQ' + P'Q\n= P(Q + Q') + P'Q\n= P + P'Q\n= P + Q (using X + X'Y = X + Y)\n= BC + DE.\nAnswer: F = BC + DE."
     }
    ]
   },
   {
    "n": 3,
    "marks": 5,
    "stem": "回答下列问题。",
    "stem_en": "Answer these questions:",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "根据图 1 所示的电路，建立真值表。",
      "q_en": "Develop the truth table for the circuit given in Diagram 1.",
      "answer": "第一个门（OR 形，输入、输出均反相）等效为 AND：F1 = (VCR)'·(CAMI)'。\n第二个门（AND 形，输入、输出均反相）等效为 OR：(Record)' = F1 + (RDY)'。\n所以 (Record)' = (VCR)'(CAMI)' + (RDY)'，而 Record = (VCR + CAMI)·RDY。\n\n| VCR | CAMI | RDY | (Record)' | Record |\n|---|---|---|---|---|\n| 0 | 0 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 0 | 1 |",
      "answer_en": "The first gate (OR-shaped, with input and output bubbles) is equivalent to AND: F1 = (VCR)'·(CAMI)'.\nThe second gate (AND-shaped, with input and output bubbles) is equivalent to OR: (Record)' = F1 + (RDY)'.\nHence (Record)' = (VCR)'(CAMI)' + (RDY)', and Record = (VCR + CAMI)·RDY.\n\n| VCR | CAMI | RDY | (Record)' | Record |\n|---|---|---|---|---|\n| 0 | 0 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 0 | 1 |"
     },
     {
      "label": "b",
      "marks": 3,
      "q": "画出下列表达式所代表的逻辑电路：x = A + B[C + D(B + C')]",
      "q_en": "Draw the logic circuit represented by the following expression: x = A + B[C + D(B + C')]",
      "answer": "先化简：C + D(B + C') = C + DB + DC' = C + D + DB = C + D。\n所以 x = A + B(C + D) = A + BC + BD。\n画图：C 与 D 接 OR 门，其输出与 B 接 AND 门，该 AND 门输出再与 A 接 OR 门，最终输出为 x。\n（若按原式画，还需一个 NOT 门产生 C'，再依次实现 B + C'、D(B + C')、C + …、B[…]、A + …。）",
      "answer_en": "Simplify first: C + D(B + C') = C + DB + DC' = C + D + DB = C + D.\nHence x = A + B(C + D) = A + BC + BD.\nCircuit: feed C and D into an OR gate; feed that output and B into an AND gate; feed that AND output and A into an OR gate; the final output is x.\n(If drawn directly from the original expression, one NOT gate produces C', then implement B + C', D(B + C'), C + …, B[…], and A + … in turn.)"
     }
    ]
   },
   {
    "n": 4,
    "marks": 10,
    "stem": "图 2 显示了一个逻辑函数的真值表。\n\n| A | B | C | D | Y |\n|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 0 | 1 |\n| 0 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 1 |\n| 1 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 1 | 1 | 1 |",
    "stem_en": "Diagram 2 shows a truth table for a logic function.\n\n| A | B | C | D | Y |\n|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 0 | 1 |\n| 0 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 1 |\n| 1 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 1 | 1 | 1 |",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "将该函数写成“标准积之和（SOP）”形式。",
      "q_en": "Write this function in ‘Standard Sum of Product (SOP)’ form.",
      "answer": "Y = Σm(1, 2, 6, 7, 8, 10, 12, 13, 15)\n= A'B'C'D + A'B'CD' + A'BCD' + A'BCD + AB'C'D' + AB'CD' + ABC'D' + ABC'D + ABCD。",
      "answer_en": "Y = Σm(1, 2, 6, 7, 8, 10, 12, 13, 15)\n= A'B'C'D + A'B'CD' + A'BCD' + A'BCD + AB'C'D' + AB'CD' + ABC'D' + ABC'D + ABCD."
     },
     {
      "label": "b",
      "marks": 4,
      "q": "用卡诺图求最简 SOP 表达式。",
      "q_en": "Find minimum SOP expression by using a Karnaugh map.",
      "answer": "卡诺图中 1 格：1, 2, 6, 7, 8, 10, 12, 13, 15。\n分组：\n• A'B'C'D：1（孤立格）\n• A'CD'：2, 6\n• BCD：7, 15\n• AB'D'：8, 10\n• ABC'：12, 13\n最简 SOP：Y = A'B'C'D + A'CD' + BCD + AB'D' + ABC'。",
      "answer_en": "Cells with 1: 1, 2, 6, 7, 8, 10, 12, 13, 15.\nGroups:\n• A'B'C'D: 1 (isolated cell)\n• A'CD': 2, 6\n• BCD: 7, 15\n• AB'D': 8, 10\n• ABC': 12, 13\nMinimum SOP: Y = A'B'C'D + A'CD' + BCD + AB'D' + ABC'."
     },
     {
      "label": "c",
      "marks": 4,
      "q": "画出该最简 SOP 表达式对应的逻辑电路。",
      "q_en": "Draw the logic circuit for the minimum SOP expression.",
      "answer": "电路由 5 个 AND 项和一个 5 输入 OR 门组成：\n• A'B'C'D：A'、B'、C'、D 接 4 输入 AND；\n• A'CD'：A'、C、D' 接 3 输入 AND；\n• BCD：B、C、D 接 3 输入 AND；\n• AB'D'：A、B'、D' 接 3 输入 AND；\n• ABC'：A、B、C' 接 3 输入 AND。\n五个 AND 输出全部送入 5 输入 OR 门，输出即 Y。所需反相器：A'、B'、C'、D'。",
      "answer_en": "The circuit consists of five AND terms feeding a 5-input OR gate:\n• A'B'C'D: A', B', C', D into a 4-input AND;\n• A'CD': A', C, D' into a 3-input AND;\n• BCD: B, C, D into a 3-input AND;\n• AB'D': A, B', D' into a 3-input AND;\n• ABC': A, B, C' into a 3-input AND.\nAll five AND outputs feed a 5-input OR gate whose output is Y. Required inverters: A', B', C', D'."
     }
    ]
   },
   {
    "n": 5,
    "marks": 12,
    "stem": "图 3 显示了一个电路和输入串。",
    "stem_en": "Diagram 3 shows a circuit and input string:",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "求触发器输入和输出的方程（Tq1、Jq2、Kq2 和 z）。",
      "q_en": "Get the equation for the flip-flop input and the output. (Tq1, Jq2, Kq2 and z).",
      "answer": "Tq1 = x·q2'\nJq2 = q1\nKq2 = 1\nz = x'·q1 + x·q2'",
      "answer_en": "Tq1 = x·q2'\nJq2 = q1\nKq2 = 1\nz = x'·q1 + x·q2'"
     },
     {
      "label": "b",
      "marks": 5,
      "q": "建立状态表。",
      "q_en": "Construct a state table.",
      "answer": "T 触发器：q1* = Tq1 ⊕ q1 = x·q2' ⊕ q1。\nJK 触发器：q2* = Jq2·q2' + (Kq2)'·q2 = q1·q2'（因 Kq2=1）。\n\n| x | q1 | q2 | Tq1 | Jq2 | Kq2 | q1* | q2* | z |\n|---|---|---|---|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 0 | 1 | 1 | 1 | 0 | 0 |",
      "answer_en": "T flip-flop: q1* = Tq1 ⊕ q1 = x·q2' ⊕ q1.\nJK flip-flop: q2* = Jq2·q2' + (Kq2)'·q2 = q1·q2' (because Kq2=1).\n\n| x | q1 | q2 | Tq1 | Jq2 | Kq2 | q1* | q2* | z |\n|---|---|---|---|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 0 | 1 | 1 | 1 | 0 | 0 |"
     },
     {
      "label": "c",
      "marks": 3,
      "q": "画出触发器值和输出尽量完整的时序轨迹。",
      "q_en": "Show a timing trace for the values of the flip-flops and the output for as far as possible.",
      "answer": "初态 q1q2 = 00。输入序列 x = 1, 1, 0, 0, 1, 0, 0, 0, 1，逐拍按状态表转移：\n\n| 拍 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |\n|---|---|---|---|---|---|---|---|---|---|---|\n| x | — | 1 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 |\n| q1 | 0 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 |\n| q2 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |\n| z | — | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 |\n\n（第 0 列为初态；第 k 列是第 k 个时钟沿之后的状态与输出。）",
      "answer_en": "Initial state q1q2 = 00. Input sequence x = 1, 1, 0, 0, 1, 0, 0, 0, 1; advance one row of the state table per clock:\n\n| Beat | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |\n|---|---|---|---|---|---|---|---|---|---|---|\n| x | — | 1 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 |\n| q1 | 0 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 |\n| q2 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |\n| z | — | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 |\n\n(Column 0 is the initial state; column k is the state and output after the k-th clock edge.)"
     }
    ]
   },
   {
    "n": 6,
    "marks": 13,
    "stem": "根据图 4 的状态表，回答下列问题：\n\n| 现态 A B C | 次态 A* B* C* |\n|---|---|\n| 0 0 0 | x x x |\n| 0 0 1 | 1 1 1 |\n| 0 1 0 | 1 1 0 |\n| 0 1 1 | x x x |\n| 1 0 0 | x x x |\n| 1 0 1 | 0 1 0 |\n| 1 1 0 | 0 0 1 |\n| 1 1 1 | 1 0 1 |",
    "stem_en": "Based on the state table as in Diagram 4, answer the following questions:\n\n| Current State A B C | Next State A* B* C* |\n|---|---|\n| 0 0 0 | x x x |\n| 0 0 1 | 1 1 1 |\n| 0 1 0 | 1 1 0 |\n| 0 1 1 | x x x |\n| 1 0 0 | x x x |\n| 1 0 1 | 0 1 0 |\n| 1 1 0 | 0 0 1 |\n| 1 1 1 | 1 0 1 |",
    "parts": [
     {
      "label": "a",
      "marks": 6,
      "q": "画出 JK 触发器的卡诺图，并求出 JK 触发器方程（JA、KA、JB、KB、JC、KC）。",
      "q_en": "Show the maps for JK flip flops and get the JK flip-flop equation. (JA, KA, JB, KB, JC and KC)",
      "answer": "利用 JK 激励表（0→0：J=0,K=x；0→1：J=1,K=x；1→0：J=x,K=1；1→1：J=x,K=0），把 000、011、100 三个未用状态作为无关项，卡诺图化简得：\nJA = A'\nKA = B' + C'\nJB = C\nKB = A\nJC = A·C'\nKC = A·B'\n\n对应卡诺图分组：JA 取 A'（覆盖 001、010，另含无关项 000、011）；KA 取 B'（000、001、100、101）与 C'（000、010、100、110）；JB 取 C（001、011、101、111）；KB 取 A（100、101、110、111）；JC 取 A·C'（100、110）；KC 取 A·B'（100、101）。",
      "answer_en": "Using the JK excitation table (0→0: J=0,K=x; 0→1: J=1,K=x; 1→0: J=x,K=1; 1→1: J=x,K=0) and treating the unused states 000, 011 and 100 as don't-cares, the K-maps give:\nJA = A'\nKA = B' + C'\nJB = C\nKB = A\nJC = A·C'\nKC = A·B'\n\nCorresponding K-map groups: JA = A' (covers 001, 010 plus don't-cares 000, 011); KA = B' (000, 001, 100, 101) + C' (000, 010, 100, 110); JB = C (001, 011, 101, 111); KB = A (100, 101, 110, 111); JC = A·C' (100, 110); KC = A·B' (100, 101)."
     },
     {
      "label": "b",
      "marks": 4,
      "q": "根据 (a) 的 JK 触发器方程，求不在循环中的状态（即 000、011、100）的次态。",
      "q_en": "Based on the JK flip-flop equation from a, get the next state for the states that are not in the cycle (i.e 000; 011; 100).",
      "answer": "000：JA=1, KA=1 → A*=1；JB=0, KB=0 → B*=0；JC=0, KC=0 → C*=0。故 000 → 100。\n011：JA=1, KA=0 → A*=1；JB=1, KB=0 → B*=1；JC=0, KC=0 → C*=1。故 011 → 111。\n100：JA=0, KA=1 → A*=0；JB=0, KB=1 → B*=0；JC=1, KC=1 → C*=1。故 100 → 001。",
      "answer_en": "000: JA=1, KA=1 → A*=1; JB=0, KB=0 → B*=0; JC=0, KC=0 → C*=0. Hence 000 → 100.\n011: JA=1, KA=0 → A*=1; JB=1, KB=0 → B*=1; JC=0, KC=0 → C*=1. Hence 011 → 111.\n100: JA=0, KA=1 → A*=0; JB=0, KB=1 → B*=0; JC=1, KC=1 → C*=1. Hence 100 → 001."
     },
     {
      "label": "c",
      "marks": 3,
      "q": "画出完整的状态图。",
      "q_en": "Show the full state diagram.",
      "answer": "状态转移：\n001 → 111 → 101 → 010 → 110 → 001（5 状态循环）；\n000 → 100 → 001；\n011 → 111。\n完整状态图：画出 8 个状态圆圈，按上述箭头连接；未用状态 000、100、011 最终都进入主循环。",
      "answer_en": "State transitions:\n001 → 111 → 101 → 010 → 110 → 001 (5-state cycle);\n000 → 100 → 001;\n011 → 111.\nFull state diagram: draw eight state circles and the arrows above; the unused states 000, 100 and 011 all eventually enter the main cycle."
     }
    ]
   }
  ]
 },
 {
  "id": "final2018s1",
  "title": "2018 S1 期末",
  "title_en": "2018 S1 期末",
  "kind": "真题",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 3,
    "stem": "请用十六进制写出下列二进制表达式的结果。",
    "stem_en": "Give answer in hexadecimal for the following binary expression:",
    "parts": [
     {
      "label": "a",
      "marks": 1,
      "q": "11101 + 101011",
      "q_en": "11101 + 101011",
      "answer": "11101₂ = 29₁₀，101011₂ = 43₁₀。29 + 43 = 72₁₀ = 1001000₂。按每 4 位一组补零：0100 1000 → 48₁₆。",
      "answer_en": "11101₂ = 29₁₀ and 101011₂ = 43₁₀. 29 + 43 = 72₁₀ = 1001000₂; grouped in fours as 0100 1000 → 48₁₆."
     },
     {
      "label": "b",
      "marks": 1,
      "q": "1110 × 110",
      "q_en": "1110 x 110",
      "answer": "1110₂ = 14₁₀，110₂ = 6₁₀。14 × 6 = 84₁₀ = 1010100₂ = 0101 0100 → 54₁₆。",
      "answer_en": "1110₂ = 14₁₀ and 110₂ = 6₁₀. 14 x 6 = 84₁₀ = 1010100₂ = 0101 0100 → 54₁₆."
     },
     {
      "label": "c",
      "marks": 1,
      "q": "110011.10 − 110.11",
      "q_en": "110011.10 − 110.11",
      "answer": "110011.10₂ = 51.5₁₀，110.11₂ = 6.75₁₀。51.5 − 6.75 = 44.75₁₀。44 = 101100₂，0.75 = 0.11₂，故结果为 101100.11₂ = 0010 1100 . 1100 → 2C.C₁₆。",
      "answer_en": "110011.10₂ = 51.5₁₀ and 110.11₂ = 6.75₁₀. 51.5 − 6.75 = 44.75₁₀; 44 = 101100₂ and 0.75 = 0.11₂, giving 101100.11₂ = 0010 1100 . 1100 → 2C.C₁₆."
     }
    ]
   },
   {
    "n": 2,
    "marks": 4,
    "stem": "用布尔代数化简下列表达式：BCDE + BC(DE)' + (BC)'DE。",
    "stem_en": "Simplify the following expressions using Boolean algebra: BCDE + BC(DE)' + (BC)'DE.",
    "parts": [
     {
      "label": "",
      "marks": 4,
      "q": "",
      "q_en": "",
      "answer": "令 X = BC，Y = DE，则原式 F = XY + XY' + X'Y。\n① XY + XY' = X(Y + Y') = X\n② X + X'Y = X + Y（吸收/化简律）\n故 F = X + Y = BC + DE。\n即 BCDE + BC(DE)' + (BC)'DE = BC + DE。",
      "answer_en": "Let X = BC and Y = DE, so F = XY + XY' + X'Y.\n(1) XY + XY' = X(Y + Y') = X\n(2) X + X'Y = X + Y\nHence F = X + Y = BC + DE, i.e. BCDE + BC(DE)' + (BC)'DE = BC + DE."
     }
    ]
   },
   {
    "n": 3,
    "marks": 8,
    "stem": "设计一个组合逻辑电路，它有五个输入（记为 A、B、C、D、E）和一个输出（记为 Y）。当输入中多数为逻辑 1 时输出为逻辑 1；当输入中多数为逻辑 0 时输出为逻辑 0。",
    "stem_en": "Design a combinational logic with five inputs (named as A, B, C, D, E) and one output (named as Y). The output will produce a logic-1 output when the majority of its inputs are logic-1 and produce a logic-0 output when the majority of its inputs are logic-0.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "给出该组合逻辑电路的真值表。",
      "q_en": "Show the truth table for the combinational logic circuit.",
      "answer": "Y = 1 当且仅当 5 个输入中有 3 个或以上为 1；共 32 行、16 个 1。\n0 0 0 0 0 | 0\n0 0 0 0 1 | 0\n0 0 0 1 0 | 0\n0 0 0 1 1 | 0\n0 0 1 0 0 | 0\n0 0 1 0 1 | 0\n0 0 1 1 0 | 0\n0 0 1 1 1 | 1\n0 1 0 0 0 | 0\n0 1 0 0 1 | 0\n0 1 0 1 0 | 0\n0 1 0 1 1 | 1\n0 1 1 0 0 | 0\n0 1 1 0 1 | 1\n0 1 1 1 0 | 1\n0 1 1 1 1 | 1\n1 0 0 0 0 | 0\n1 0 0 0 1 | 0\n1 0 0 1 0 | 0\n1 0 0 1 1 | 1\n1 0 1 0 0 | 0\n1 0 1 0 1 | 1\n1 0 1 1 0 | 1\n1 0 1 1 1 | 1\n1 1 0 0 0 | 0\n1 1 0 0 1 | 1\n1 1 0 1 0 | 1\n1 1 0 1 1 | 1\n1 1 1 0 0 | 1\n1 1 1 0 1 | 1\n1 1 1 1 0 | 1\n1 1 1 1 1 | 1",
      "answer_en": "Y = 1 if and only if at least three of the five inputs are 1 (16 of the 32 rows).\n0 0 0 0 0 | 0\n0 0 0 0 1 | 0\n0 0 0 1 0 | 0\n0 0 0 1 1 | 0\n0 0 1 0 0 | 0\n0 0 1 0 1 | 0\n0 0 1 1 0 | 0\n0 0 1 1 1 | 1\n0 1 0 0 0 | 0\n0 1 0 0 1 | 0\n0 1 0 1 0 | 0\n0 1 0 1 1 | 1\n0 1 1 0 0 | 0\n0 1 1 0 1 | 1\n0 1 1 1 0 | 1\n0 1 1 1 1 | 1\n1 0 0 0 0 | 0\n1 0 0 0 1 | 0\n1 0 0 1 0 | 0\n1 0 0 1 1 | 1\n1 0 1 0 0 | 0\n1 0 1 0 1 | 1\n1 0 1 1 0 | 1\n1 0 1 1 1 | 1\n1 1 0 0 0 | 0\n1 1 0 0 1 | 1\n1 1 0 1 0 | 1\n1 1 0 1 1 | 1\n1 1 1 0 0 | 1\n1 1 1 0 1 | 1\n1 1 1 1 0 | 1\n1 1 1 1 1 | 1"
     },
     {
      "label": "b",
      "marks": 2,
      "q": "求最小项之和（SOM）。",
      "q_en": "Then, get the Sum of Minterm (SOM).",
      "answer": "Y = Σm(7, 11, 13, 14, 15, 19, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31)，共 16 个最小项（每个最小项的 5 位中至少有 3 个 1）。\n例如 m7 = A'B'CDE，m28 = ABCD'E'，m31 = ABCDE。\n展开式即上述 16 个标准乘积项之和。",
      "answer_en": "Y = Σm(7, 11, 13, 14, 15, 19, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31) — sixteen minterms (each 5-bit code containing at least three 1s). For example m7 = A'B'CDE, m28 = ABCD'E' and m31 = ABCDE; the SOM is the OR of these sixteen canonical product terms."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "根据 3b 的 SOM，画出 5×32 译码器以表示该真值表。",
      "q_en": "Based on the SOM in question 3b, draw a 5x32 decoder to represent the truth table.",
      "answer": "用一个 5 线–32 线译码器：5 个输入 A、B、C、D、E 分别接到 32 个 5 输入与门的正/反相输入，使第 i 个与门输出最小项 mi（i = 0…31）；再把 SOM 中为 1 的 16 个最小项输出（m7、m11、m13、m14、m15、m19、m21、m22、m23、m25、m26、m27、m28、m29、m30、m31）接到一个 16 输入或门（可用多级或门级联），或门输出即 Y。其余 16 个最小项输出不接。",
      "answer_en": "Use a 5-to-32 line decoder: the five inputs A, B, C, D, E drive 32 five-input AND gates (true/complemented inputs) so that gate i produces minterm mi (i = 0…31). Then connect only the 16 minterm outputs that are 1 in the SOM (m7, m11, m13, m14, m15, m19, m21, m22, m23, m25, m26, m27, m28, m29, m30, m31) to a 16-input OR gate (built from cascaded OR gates); its output is Y. The other 16 decoder outputs are left unconnected."
     }
    ]
   },
   {
    "n": 4,
    "marks": 15,
    "stem": "一个 4 位二进制编码十进制（BCD）码 (A, B, C, D) 用来点亮如图 1 所示的七段显示器。用一个组合逻辑电路为七段显示器中的每一段提供逻辑 1 使之点亮。图 1：七段显示器（上段 L1、右上段 L2、右下段 L3、下段 L4、左下段 L5、左上段 L6、中段 L7）。",
    "stem_en": "A 4-bits Binary-coded Decimal (BCD) (A, B, C, D) is used to light up a 7-segment display as in Figure 1. A combinational logic circuit is used to supply logic-1 to light up each segment in the 7-segment display. Figure 1: 7-segments display (top L1, top-right L2, bottom-right L3, bottom L4, bottom-left L5, top-left L6, middle L7).",
    "parts": [
     {
      "label": "a",
      "marks": 5,
      "q": "以 A、B、C、D 为输入、L1 至 L7 为输出，给出该组合逻辑电路的真值表。若输入不是 BCD 数，则输出记为无关项（don't care）。",
      "q_en": "Show the truth table for the combinational logic circuit with A, B, C and D as inputs and L1 to L7 as outputs. Assign the output as don't care if the input is not a BCD number.",
      "answer": "1 表示该段点亮（逻辑 1），x 表示无关项。\nA B C D | L1 L2 L3 L4 L5 L6 L7\n0 0 0 0 | 1  1  1  1  1  1  0\n0 0 0 1 | 0  1  1  0  0  0  0\n0 0 1 0 | 1  1  0  1  1  0  1\n0 0 1 1 | 1  1  1  1  0  0  1\n0 1 0 0 | 0  1  1  0  0  1  1\n0 1 0 1 | 1  0  1  1  0  1  1\n0 1 1 0 | 1  0  1  1  1  1  1\n0 1 1 1 | 1  1  1  0  0  0  0\n1 0 0 0 | 1  1  1  1  1  1  1\n1 0 0 1 | 1  1  1  1  0  1  1\n1 0 1 0 | x  x  x  x  x  x  x\n1 0 1 1 | x  x  x  x  x  x  x\n1 1 0 0 | x  x  x  x  x  x  x\n1 1 0 1 | x  x  x  x  x  x  x\n1 1 1 0 | x  x  x  x  x  x  x\n1 1 1 1 | x  x  x  x  x  x  x",
      "answer_en": "1 means the segment is lit (logic 1); x means don't care.\nA B C D | L1 L2 L3 L4 L5 L6 L7\n0 0 0 0 | 1  1  1  1  1  1  0\n0 0 0 1 | 0  1  1  0  0  0  0\n0 0 1 0 | 1  1  0  1  1  0  1\n0 0 1 1 | 1  1  1  1  0  0  1\n0 1 0 0 | 0  1  1  0  0  1  1\n0 1 0 1 | 1  0  1  1  0  1  1\n0 1 1 0 | 1  0  1  1  1  1  1\n0 1 1 1 | 1  1  1  0  0  0  0\n1 0 0 0 | 1  1  1  1  1  1  1\n1 0 0 1 | 1  1  1  1  0  1  1\n1 0 1 0 | x  x  x  x  x  x  x\n1 0 1 1 | x  x  x  x  x  x  x\n1 1 0 0 | x  x  x  x  x  x  x\n1 1 0 1 | x  x  x  x  x  x  x\n1 1 1 0 | x  x  x  x  x  x  x\n1 1 1 1 | x  x  x  x  x  x  x"
     },
     {
      "label": "b",
      "marks": 7,
      "q": "用卡诺图求出七段显示器中每一段（L1–L7）的最简表达式。",
      "q_en": "Use Karnaugh map to get the simplified equation for each segments (L1-L7) in the 7-segment display.",
      "answer": "把 m10–m15 作无关项，分别作 4 变量卡诺图（行 AB = 00,01,11,10；列 CD = 00,01,11,10）化简得：\nL1 = A + C + BD + B'D'\nL2 = B' + C'D' + CD\nL3 = B + C' + D\nL4 = A + B'D' + B'C + CD' + BC'D\nL5 = B'D' + CD'\nL6 = A + C'D' + BD' + BC'\nL7 = A + BD' + B'C + BC'\n（每式均已用 0–9 的真值验证，10–15 取无关项时结果任意。）",
      "answer_en": "Treating m10–m15 as don't cares and drawing four-variable K-maps (rows AB = 00,01,11,10; columns CD = 00,01,11,10) gives:\nL1 = A + C + BD + B'D'\nL2 = B' + C'D' + CD\nL3 = B + C' + D\nL4 = A + B'D' + B'C + CD' + BC'D\nL5 = B'D' + CD'\nL6 = A + C'D' + BD' + BC'\nL7 = A + BD' + B'C + BC'\nEach equation has been checked against the 0–9 rows; the 10–15 rows are don't cares."
     },
     {
      "label": "c",
      "marks": 3,
      "q": "在只提供三种逻辑门（或门 OR、非门 NOT、异或门 XOR）的情况下，构建段 L1、L2 和 L3 的组合逻辑电路。",
      "q_en": "Given only THREE types of logic gates which are OR gate, NOT gate and Exclusive-OR gate, build the combinational logic circuit for segment L1, L2 and L3.",
      "answer": "利用恒等式 BD + B'D' = (B ⊕ D)' 与 CD + C'D' = (C ⊕ D)'：\nL1 = A + C + (B ⊕ D)'  →  B、D 接一个 XOR，其输出经 NOT 后与 A、C 一起送入 3 输入 OR。\nL2 = B' + (C ⊕ D)'  →  C、D 接一个 XOR，其输出经 NOT 后与 B'（B 经 NOT）送入 OR。\nL3 = B + C' + D  →  B、C'（C 经 NOT）、D 送入 3 输入 OR。\n全部只用 OR、NOT、XOR 三种门实现。",
      "answer_en": "Using BD + B'D' = (B ⊕ D)' and CD + C'D' = (C ⊕ D)':\nL1 = A + C + (B ⊕ D)'  → feed B, D to one XOR, invert its output with a NOT, then OR it with A and C.\nL2 = B' + (C ⊕ D)'  → feed C, D to one XOR, invert it with a NOT, then OR it with B' (B through a NOT).\nL3 = B + C' + D  → OR together B, C' (C through a NOT) and D.\nOnly OR, NOT and XOR gates are used."
     }
    ]
   },
   {
    "n": 5,
    "marks": 5,
    "stem": "使用图 2 所示的 4 位加法器，根据下表给出的输入求输出 Σ。表中 X1、Y1 为最低位（最右侧全加器的 Cin = 0，Σ1 为最低位和，Σ5 为最高进位）。\n输入表（每行 X1 X2 X3 X4 | Y1 Y2 Y3 Y4）：\n1 0 0 1 | 1 0 0 0\n0 1 0 1 | 1 0 1 1\n0 1 0 0 | 1 1 0 0\n1 1 0 1 | 1 1 1 0\n图 2：4 位加法器（4 个全加器级联，X4/Y4 在最左、X1/Y1 在最右，进位由右向左传递，最右全加器的 Cin 接地为 0）。",
    "stem_en": "By using a 4-bit adder as shown in Figure 2, determine the output Σ based on the given input as in the following table. (X1, Y1 are the least-significant bits; the Cin of the right-most full adder is 0, Σ1 is the least-significant sum bit and Σ5 is the final carry.)\nInput table (each row X1 X2 X3 X4 | Y1 Y2 Y3 Y4):\n1 0 0 1 | 1 0 0 0\n0 1 0 1 | 1 0 1 1\n0 1 0 0 | 1 1 0 0\n1 1 0 1 | 1 1 1 0\nFigure 2: 4-bit adder (four cascaded full adders, X4/Y4 at the left, X1/Y1 at the right).",
    "parts": [
     {
      "label": "",
      "marks": 5,
      "q": "",
      "q_en": "",
      "answer": "以 X1、Y1 为最低位，数值等于 X4X3X2X1（同理 Y4Y3Y2Y1）所表示的二进制数：\n第 1 行：X4X3X2X1 = 1001₂ = 9，Y4Y3Y2Y1 = 0001₂ = 1，和 = 10 = 01010₂ → Σ5Σ4Σ3Σ2Σ1 = 01010，即 Σ1=0, Σ2=1, Σ3=0, Σ4=1, Σ5=0\n第 2 行：X = 1010₂ = 10，Y = 1101₂ = 13，和 = 23 = 10111₂ → Σ1=1, Σ2=1, Σ3=1, Σ4=0, Σ5=1\n第 3 行：X = 0010₂ = 2，Y = 0011₂ = 3，和 = 5 = 00101₂ → Σ1=1, Σ2=0, Σ3=1, Σ4=0, Σ5=0\n第 4 行：X = 1011₂ = 11，Y = 0111₂ = 7，和 = 18 = 10010₂ → Σ1=0, Σ2=1, Σ3=0, Σ4=0, Σ5=1\n（四行 Σ5Σ4Σ3Σ2Σ1 依次为 01010、10111、00101、10010）",
      "answer_en": "With X1, Y1 as the least-significant bits, the value is the binary number X4X3X2X1 (and Y4Y3Y2Y1):\nRow 1: X = 1001₂ = 9, Y4Y3Y2Y1 = 0001₂ = 1, sum = 10 = 01010₂ → Σ1=0, Σ2=1, Σ3=0, Σ4=1, Σ5=0\nRow 2: X = 1010₂ = 10, Y = 1101₂ = 13, sum = 23 = 10111₂ → Σ1=1, Σ2=1, Σ3=1, Σ4=0, Σ5=1\nRow 3: X = 0010₂ = 2, Y = 0011₂ = 3, sum = 5 = 00101₂ → Σ1=1, Σ2=0, Σ3=1, Σ4=0, Σ5=0\nRow 4: X = 1011₂ = 11, Y = 0111₂ = 7, sum = 18 = 10010₂ → Σ1=0, Σ2=1, Σ3=0, Σ4=0, Σ5=1\n(The four Σ5Σ4Σ3Σ2Σ1 words are 01010, 10111, 00101, 10010.)"
     }
    ]
   },
   {
    "n": 6,
    "marks": 10,
    "stem": "根据表 1 的状态表回答下列问题。表 1：状态表（现态 A B C → 次态 A* B* C*）：\n000 → x x x；001 → 1 1 1；010 → 1 1 0；011 → x x x；100 → x x x；101 → 0 1 0；110 → 0 0 1；111 → 1 0 1（x 为无关项）。",
    "stem_en": "Based on the state table as in Table 1, answer the following questions. Table 1: State table (Current State A B C → Next State A* B* C*):\n000 → x x x; 001 → 1 1 1; 010 → 1 1 0; 011 → x x x; 100 → x x x; 101 → 0 1 0; 110 → 0 0 1; 111 → 1 0 1 (x = don't care).",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "画出 JK 触发器的卡诺图，并求出 JA、KA、JB、KB、JC 和 KC 的 JK 触发器方程。",
      "q_en": "Show the maps for JK flip flops and get the JK flip-flop equation for JA, KA, JB, KB, JC and KC.",
      "answer": "未用状态 000、011、100 作无关项，作 3 变量卡诺图（行 A，列 BC = 00,01,11,10）：\nJA = Σm(1,2) + d(0,3,4,5,6,7) = A'\nKA = Σm(5,6) + d(0,2,3,4) = A·B' + A·C' = A(B' + C')\nJB = Σm(1,5) + d(0,2,3,4,6,7) = B'\nKB = Σm(6,7) + d(0,1,3,4,5) = A\nJC = Σm(6) + d(0,1,3,4,5,7) = A·B\nKC = Σm(5) + d(0,2,3,4,6) = A·B'\n校验：这组方程对表中已给定的 5 个状态完全满足（如 110：JA=0、KA=1 → A*=0；JB=0、KB=1 → B*=0；JC=1 → C*=1，得 001）。",
      "answer_en": "Using the unused states 000, 011, 100 as don't cares and drawing 3-variable K-maps (rows A, columns BC = 00,01,11,10):\nJA = Σm(1,2) + d(0,3,4,5,6,7) = A'\nKA = Σm(5,6) + d(0,2,3,4) = A·B' + A·C' = A(B' + C')\nJB = Σm(1,5) + d(0,2,3,4,6,7) = B'\nKB = Σm(6,7) + d(0,1,3,4,5) = A\nJC = Σm(6) + d(0,1,3,4,5,7) = A·B\nKC = Σm(5) + d(0,2,3,4,6) = A·B'\nCheck: these equations reproduce every specified row, e.g. for 110: JA=0, KA=1 → A*=0; JB=0, KB=1 → B*=0; JC=1 → C*=1, giving 001."
     },
     {
      "label": "b",
      "marks": 4,
      "q": "根据 6a 求得的 JK 触发器方程，求出不在循环中的状态（即 000、011、100）的次态，并完成下表（列出各触发器的 J、K 输入与次态）。",
      "q_en": "Based on the JK flip-flop equation from question 6a, get the next state for the states that are not in the cycle (i.e. 000; 011; 100). Then complete the table below, listing each flip-flop's J and K inputs and its next state.",
      "answer": "A B C | JA KA JB KB JC KC | A* B* C*\n0 0 0 | 1  0  1  0  0  0  | 1  1  0\n0 1 1 | 1  0  0  0  0  0  | 1  1  1\n1 0 0 | 0  1  1  1  0  1  | 0  1  0\n即 000 → 110，011 → 111，100 → 010，三个未用状态都能在一个时钟内进入主循环。",
      "answer_en": "A B C | JA KA JB KB JC KC | A* B* C*\n0 0 0 | 1  0  1  0  0  0  | 1  1  0\n0 1 1 | 1  0  0  0  0  0  | 1  1  1\n1 0 0 | 0  1  1  1  0  1  | 0  1  0\ni.e. 000 → 110, 011 → 111, 100 → 010; every unused state re-enters the main cycle within one clock."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "画出完整的状态图。",
      "q_en": "Show the full state diagram.",
      "answer": "主循环（5 个状态）：001 → 111 → 101 → 010 → 110 → 001。\n未用状态的进入路径：000 → 110，011 → 111，100 → 010。\n即状态图为一个 5 状态环，外加 3 个各自指向环内状态的暂态节点（无悬挂状态）。",
      "answer_en": "Main cycle (5 states): 001 → 111 → 101 → 010 → 110 → 001.\nUnused states: 000 → 110, 011 → 111, 100 → 010.\nThe complete state diagram is therefore one 5-state loop plus three transient states, each pointing into the loop (no hanging states)."
     }
    ]
   },
   {
    "n": 7,
    "marks": 5,
    "stem": "若某寄存器初态为 101001111000，请问在下列操作后其状态是什么？",
    "stem_en": "If a register starts with 101001111000 state, what is their state after:",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "右旋（Rotate-Right）2 个时钟脉冲？",
      "q_en": "If a register starts in state 101001111000, what is its state after each of the following operations?",
      "answer": "右旋 1 位：010100111100；右旋 2 位：001010011110。（即把最低 2 位 00 移到最高位，其余右移）",
      "answer_en": "Rotate right once: 010100111100; rotate right twice: 001010011110 (the two least-significant bits 00 move to the front)."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "以 7a 的当前状态为基础，左旋 5 个时钟脉冲。",
      "q_en": "By using the current state from question 7a, Rotate-Left with 5 clock pulse.",
      "answer": "初态 001010011110，左旋 5 位：\n左旋 1：010100111100；2：101001111000；3：010011110001；4：100111100010；5：001111000101。\n结果：001111000101。",
      "answer_en": "Starting from 001010011110 and rotating left five times:\n1: 010100111100; 2: 101001111000; 3: 010011110001; 4: 100111100010; 5: 001111000101.\nResult: 001111000101."
     }
    ]
   }
  ]
 },
 {
  "id": "final2017s2",
  "title": "2017 S2 期末",
  "title_en": "2017 S2 期末",
  "kind": "真题",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 15,
    "stem": "已知逻辑函数由下列真值表描述：\nA B C D | Y\n0 0 0 0 | 0\n0 0 0 1 | 1\n0 0 1 0 | 0\n0 0 1 1 | 1\n0 1 0 0 | 1\n0 1 0 1 | 0\n0 1 1 0 | 1\n0 1 1 1 | 1\n1 0 0 0 | 0\n1 0 0 1 | 1\n1 0 1 0 | 1\n1 0 1 1 | 1\n1 1 0 0 | 1\n1 1 0 1 | 1\n1 1 1 0 | 0\n1 1 1 1 | 0",
    "stem_en": "Given the logic function described by the following truth table:\nA B C D | Y\n0 0 0 0 | 0\n0 0 0 1 | 1\n0 0 1 0 | 0\n0 0 1 1 | 1\n0 1 0 0 | 1\n0 1 0 1 | 0\n0 1 1 0 | 1\n0 1 1 1 | 1\n1 0 0 0 | 0\n1 0 0 1 | 1\n1 0 1 0 | 1\n1 0 1 1 | 1\n1 1 0 0 | 1\n1 1 0 1 | 1\n1 1 1 0 | 0\n1 1 1 1 | 0",
    "parts": [
     {
      "label": "a",
      "marks": 7,
      "q": "按上表的真值表，用“析取范式（disjunctive normal form）”写出该函数。",
      "q_en": "Write a function according to the truth table above in disjunctive normal form.",
      "answer": "Y 为 1 的最小项：m1、m3、m4、m6、m7、m9、m10、m11、m12、m13。\nY = A'B'C'D + A'B'CD + A'BC'D' + A'BCD' + A'BCD + AB'C'D + AB'CD' + AB'CD + ABC'D' + ABC'D\n（即 Y = Σm(1,3,4,6,7,9,10,11,12,13)，共 10 个最小项）",
      "answer_en": "The minterms where Y = 1 are m1, m3, m4, m6, m7, m9, m10, m11, m12, m13.\nY = A'B'C'D + A'B'CD + A'BC'D' + A'BCD' + A'BCD + AB'C'D + AB'CD' + AB'CD + ABC'D' + ABC'D\n(i.e. Y = Σm(1,3,4,6,7,9,10,11,12,13), ten minterms)."
     },
     {
      "label": "b",
      "marks": 8,
      "q": "用卡诺图化简 1(a) 中的表达式。",
      "q_en": "Simplify this expression found in question 1(a) by using a Karnaugh map.",
      "answer": "卡诺图（行 AB = 00,01,11,10；列 CD = 00,01,11,10）：\n00 行：0 1 1 0；01 行：1 0 1 1；11 行：1 1 0 0；10 行：0 1 1 1。\n取主蕴含项：B'D（m1,m3,m9,m11 四格）、A'BC（m6,m7）、AB'C（m10,m11）、BC'D'（m4,m12）、ABC'（m12,m13）。\n最小 SOP：Y = B'D + A'BC + AB'C + BC'D' + ABC'（共 5 个乘积项）。已用真值表验证与 10 个 1、6 个 0 完全一致。",
      "answer_en": "K-map (rows AB = 00,01,11,10; columns CD = 00,01,11,10):\nrow 00: 0 1 1 0; row 01: 1 0 1 1; row 11: 1 1 0 0; row 10: 0 1 1 1.\nPrime implicants used: B'D (cells m1,m3,m9,m11), A'BC (m6,m7), AB'C (m10,m11), BC'D' (m4,m12), ABC' (m12,m13).\nMinimal SOP: Y = B'D + A'BC + AB'C + BC'D' + ABC' (five product terms). Verified against all 16 rows of the truth table."
     }
    ]
   },
   {
    "n": 2,
    "marks": 5,
    "stem": "证明 NOR 是通用（universal）算子。提示：你可以用布尔代数或（带标注的）电路图来说明 NOR 与其他算子的等价性。",
    "stem_en": "Prove that NOR is a universal operator. Hint: You may demonstrate equivalence of NOR with other operators using Boolean algebra or (labeled) circuit diagrams.",
    "parts": [
     {
      "label": "",
      "marks": 5,
      "q": "",
      "q_en": "",
      "answer": "只需证明 NOT、OR、AND 三种基本运算都能仅用 NOR 实现：\n① NOT：A NOR A = (A + A)' = A'。\n② OR：A + B = ((A + B)')' = (A NOR B) NOR (A NOR B)。\n③ AND：A·B = (A' + B')' = (A NOR A) NOR (B NOR B)。\n因为任何布尔函数都可由 NOT、OR、AND 组成，而这三者又都能由 NOR 单独构成，所以 NOR 是通用算子。",
      "answer_en": "It is enough to show that NOT, OR and AND can each be built from NOR alone:\n(1) NOT: A NOR A = (A + A)' = A'.\n(2) OR: A + B = ((A + B)')' = (A NOR B) NOR (A NOR B).\n(3) AND: A·B = (A' + B')' = (A NOR A) NOR (B NOR B).\nSince every Boolean function can be expressed with NOT, OR and AND, and all three are realisable with NOR gates only, NOR is a universal operator."
     }
    ]
   },
   {
    "n": 3,
    "marks": 13,
    "stem": "请回答下列所有问题：",
    "stem_en": "Please answer all the questions below:",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "“锁存器（latch）”与“触发器（flip flop）”的区别是什么？",
      "q_en": "What is the difference between a latch and a flip flop?",
      "answer": "锁存器是电平触发（level-sensitive）器件：使能 EN 有效期间输出随输入透明变化，没有时钟边沿的概念；触发器是边沿触发（edge-triggered）器件：只在时钟 CLK 的有效边沿（上升沿或下降沿）采样输入并更新状态，其余时间保持。触发器一般由两个锁存器构成主从结构。",
      "answer_en": "A latch is level-sensitive: while its enable (EN) is active the output transparently follows the input and there is no clock edge. A flip-flop is edge-triggered: it samples the input and updates its state only at an active clock edge (rising or falling), holding the state otherwise. A flip-flop is normally built as a master–slave pair of latches."
     },
     {
      "label": "b",
      "marks": 6,
      "q": "画出“D 锁存器”和“D 触发器”的框图，并标出所有输入与输出。",
      "q_en": "Draw a block diagram of a D latch and a D flip-flop. Show and label all inputs and outputs.",
      "answer": "（框图文字描述）\nD 锁存器：矩形框，输入为 D（数据）与 EN（使能），输出为 Q 与 Q'。EN = 1 时 Q 跟随 D（透明），EN = 0 时 Q 保持原值；内部可用两个交叉耦合的与非门/或非门加传输门实现。\nD 触发器：矩形框，输入为 D（数据）与 CLK（时钟，边沿触发，CLK 端画小三角表示边沿），输出为 Q 与 Q'。内部为主从结构（主锁存器 + 从锁存器，使能信号互补），CLK 上升沿时 Q 取 D 的值，其余时间保持。",
      "answer_en": "(Block diagrams described in words)\nD latch: a block with inputs D (data) and EN (enable) and outputs Q and Q'. When EN = 1 the output Q follows D (transparent); when EN = 0, Q holds its previous value. Internally two cross-coupled NAND/NOR gates plus transmission gates.\nD flip-flop: a block with inputs D (data) and CLK (clock, edge-triggered — small triangle on the CLK pin) and outputs Q and Q'. Internally a master–slave pair of D latches with complementary enables; Q takes the value of D at the rising edge of CLK and holds it otherwise."
     },
     {
      "label": "c",
      "marks": 5,
      "q": "用 JK 触发器设计一个 3 位二进制同步减法计数器，画出显示 3 位触发器输出的状态图。",
      "q_en": "Design a 3-bit binary synchronous down-counter using J-K flip-flops. Draw the state diagram, showing the 3-bit flip-flop outputs.",
      "answer": "设三个触发器为 Q2 Q1 Q0（Q2 为最高位，Q0 为最低位）。同步减法计数器的规则是：当所有低位都为 0 时该位才翻转，故\nJ0 = K0 = 1\nJ1 = K1 = Q0'\nJ2 = K2 = Q1'·Q0'\n（J = K = 1 时触发器翻转，J = K = 0 时保持。）\n状态图（模 8 循环，每个时钟减 1）：\n111 → 110 → 101 → 100 → 011 → 010 → 001 → 000 → 111。",
      "answer_en": "Let the flip-flops be Q2 Q1 Q0 (Q2 = MSB, Q0 = LSB). In a synchronous down-counter a stage toggles only when all lower stages are 0, so\nJ0 = K0 = 1\nJ1 = K1 = Q0'\nJ2 = K2 = Q1'·Q0'\n(J = K = 1 toggles; J = K = 0 holds.)\nState diagram (modulo-8 loop, decrement by one each clock):\n111 → 110 → 101 → 100 → 011 → 010 → 001 → 000 → 111."
     }
    ]
   },
   {
    "n": 4,
    "marks": 6,
    "stem": "下图电路（全部由与非门构成）的输出 C 与 D 分别是什么？电路连接：最左边的与非门两个输入为 A、B；其输出（记为 N1）同时接到上、下两个与非门的一个输入端，上与非门的另一输入为 A，下与非门的另一输入为 B；上、下两个与非门的输出送入最右侧的与非门，其输出为 C；N1 另经一个反相器输出 D。",
    "stem_en": "What are the outputs of C & D of this circuit? (All gates are NAND gates.) Wiring: the left-most NAND gate has inputs A and B; its output (call it N1) feeds one input of each of the upper and lower NAND gates; the upper NAND gate's other input is A and the lower NAND gate's other input is B; the outputs of the upper and lower NAND gates feed the right-most NAND gate whose output is C; N1 also drives an inverter whose output is D.",
    "parts": [
     {
      "label": "",
      "marks": 6,
      "q": "",
      "q_en": "",
      "answer": "N1 = (A·B)'\n上与非门：N2 = (A·N1)'\n下与非门：N3 = (B·N1)'\nC = (N2·N3)' = N2' + N3' = A·N1 + B·N1 = N1(A + B) = (A' + B')(A + B) = A'B + AB' = A ⊕ B\nD = N1' = ((A·B)')' = A·B\n所以 C = A ⊕ B（异或，和），D = A·B（与，进位）。该电路就是一个用 4 个与非门 + 1 个反相器实现的半加器：C 为 Sum，D 为 Carry。\n真值表：A B = 00 → C=0,D=0；01 → C=1,D=0；10 → C=1,D=0；11 → C=0,D=1。",
      "answer_en": "N1 = (A·B)'\nUpper NAND: N2 = (A·N1)'\nLower NAND: N3 = (B·N1)'\nC = (N2·N3)' = N2' + N3' = A·N1 + B·N1 = N1(A + B) = (A' + B')(A + B) = A'B + AB' = A ⊕ B\nD = N1' = ((A·B)')' = A·B\nHence C = A ⊕ B (XOR, sum) and D = A·B (AND, carry): the circuit is a half-adder built from four NAND gates and one inverter.\nTruth table: A B = 00 → C=0, D=0; 01 → C=1, D=0; 10 → C=1, D=0; 11 → C=0, D=1."
     }
    ]
   },
   {
    "n": 5,
    "marks": 5,
    "stem": "画出下列“SR 锁存器”的输出（Q 与 Q̅）波形。题给波形（S 在上、R 在下，从左到右）：\n(1) S=0, R=1；(2) S=0, R=0；(3) S=1, R=0；(4) S=0, R=0；(5) S=0, R=1；(6) S=0, R=0；(7) S=1, R=0；(8) S=0, R=0；(9) S=0, R=1；(10) S=1, R=0；(11) S=1, R=1；(12) S=0, R=1；(13) S=1, R=1。",
    "stem_en": "Draw the output for the following SR latch (Q and Q̅). Given waveforms (S on top, R below, left to right):\n(1) S=0, R=1; (2) S=0, R=0; (3) S=1, R=0; (4) S=0, R=0; (5) S=0, R=1; (6) S=0, R=0; (7) S=1, R=0; (8) S=0, R=0; (9) S=0, R=1; (10) S=1, R=0; (11) S=1, R=1; (12) S=0, R=1; (13) S=1, R=1.",
    "parts": [
     {
      "label": "",
      "marks": 5,
      "q": "",
      "q_en": "",
      "answer": "设初始 Q = 0（Q̅ = 1）。逐段求 Q：\n(1) S=0,R=1 → 复位，Q=0，Q̅=1\n(2) S=0,R=0 → 保持，Q=0，Q̅=1\n(3) S=1,R=0 → 置位，Q=1，Q̅=0\n(4) S=0,R=0 → 保持，Q=1，Q̅=0\n(5) S=0,R=1 → 复位，Q=0，Q̅=1\n(6) S=0,R=0 → 保持，Q=0，Q̅=1\n(7) S=1,R=0 → 置位，Q=1，Q̅=0\n(8) S=0,R=0 → 保持，Q=1，Q̅=0\n(9) S=0,R=1 → 复位，Q=0，Q̅=1\n(10) S=1,R=0 → 置位，Q=1，Q̅=0\n(11) S=1,R=1 → 禁止态，Q=0 且 Q̅=0（两者同时为 0）\n(12) S=0,R=1 → 复位，Q=0，Q̅=1\n(13) S=1,R=1 → 禁止态，Q=0，Q̅=0\n画法要点：Q 在 S 由 0 变 1（且 R=0）后变 1、在 R 由 0 变 1（且 S=0）后变 0；S=R=0 期间 Q 保持不变；S=R=1 期间 Q 与 Q̅ 同时为 0，随后若 S、R 同时回到 0（同时撤销）则 Q 的状态不确定（竞争），本题波形中 (11)(13) 都是同时为高，故 Q=Q̅=0。",
      "answer_en": "Assume the initial state Q = 0 (Q̅ = 1). Segment by segment:\n(1) S=0,R=1 → reset, Q=0, Q̅=1\n(2) S=0,R=0 → hold, Q=0, Q̅=1\n(3) S=1,R=0 → set, Q=1, Q̅=0\n(4) S=0,R=0 → hold, Q=1, Q̅=0\n(5) S=0,R=1 → reset, Q=0, Q̅=1\n(6) S=0,R=0 → hold, Q=0, Q̅=1\n(7) S=1,R=0 → set, Q=1, Q̅=0\n(8) S=0,R=0 → hold, Q=1, Q̅=0\n(9) S=0,R=1 → reset, Q=0, Q̅=1\n(10) S=1,R=0 → set, Q=1, Q̅=0\n(11) S=1,R=1 → forbidden/undefined: Q = 0 and Q̅ = 0\n(12) S=0,R=1 → reset, Q=0, Q̅=1\n(13) S=1,R=1 → forbidden/undefined: Q = 0, Q̅ = 0\nDrawing rules: Q goes to 1 after S rises while R = 0, goes to 0 after R rises while S = 0, holds while S = R = 0, and both outputs are 0 during S = R = 1 (and the state is indeterminate if S and R are released together)."
     }
    ]
   },
   {
    "n": 6,
    "marks": 6,
    "stem": "列举布尔代数的三个（3）性质，并解释其含义。",
    "stem_en": "Name THREE (3) properties of Boolean Algebra and explain what each means.",
    "parts": [
     {
      "label": "",
      "marks": 6,
      "q": "",
      "q_en": "",
      "answer": "（任答三项即可）\n1. 交换律（Commutative law）：A + B = B + A，A·B = B·A。与/或运算的两个操作数交换次序不影响结果。\n2. 结合律（Associative law）：(A + B) + C = A + (B + C)，(A·B)·C = A·(B·C)。多个同种运算的分组方式不影响结果。\n3. 分配律（Distributive law）：A(B + C) = AB + AC，A + BC = (A + B)(A + C)。与对或、或对与都可以分配展开。\n其他可选：同一律 A + 0 = A、A·1 = A；幂等律 A + A = A、A·A = A；互补律 A + A' = 1、A·A' = 0；吸收律 A + AB = A、A(A + B) = A；德摩根定律 (A + B)' = A'·B'、(A·B)' = A' + B'；对合律 (A')' = A。",
      "answer_en": "(Any three.)\n1. Commutative law: A + B = B + A and A·B = B·A — the order of the operands of an OR/AND does not change the result.\n2. Associative law: (A + B) + C = A + (B + C) and (A·B)·C = A·(B·C) — the grouping of repeated OR/AND operations does not change the result.\n3. Distributive law: A(B + C) = AB + AC and A + BC = (A + B)(A + C) — AND distributes over OR and OR distributes over AND.\nOther acceptable answers: identity (A + 0 = A, A·1 = A), idempotent (A + A = A, A·A = A), complement (A + A' = 1, A·A' = 0), absorption (A + AB = A), De Morgan's laws ((A + B)' = A'B', (AB)' = A' + B'), involution ((A')' = A)."
     }
    ]
   }
  ]
 },
 {
  "id": "final2018s2",
  "title": "2018 S2 期末",
  "title_en": "2018 S2 期末",
  "kind": "真题",
  "minutes": 120,
  "total": 60,
  "questions": [
   {
    "n": 1,
    "marks": 6,
    "stem": "请用十六进制（hexa-Decimal）给出下列二进制表达式的答案：",
    "stem_en": "Give the answer for below binary expression in hexa-Decimal:",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "11001 + 101111",
      "q_en": "11001 + 101111",
      "answer": "步骤：\n① 11001₂ = 16+8+1 = 25；101111₂ = 32+8+4+2+1 = 47。\n② 25 + 47 = 72，即 1001000₂（也可直接二进制相加：11001 + 101111 = 1001000）。\n③ 从右往左每 4 位一组：0100 1000 → 4、8。\n最终答案：48₁₆（= 1001000₂ = 72₁₀）。",
      "answer_en": "Steps:\n① 11001₂ = 25, 101111₂ = 47 (or add directly: 11001 + 101111 = 1001000₂).\n② 25 + 47 = 72 = 1001000₂.\n③ Group into 4 bits from the right: 0100 1000 -> 4, 8.\nFinal answer: 48₁₆ (= 1001000₂ = 72₁₀)."
     },
     {
      "label": "b",
      "marks": 2,
      "q": "1010 × 101",
      "q_en": "1010 × 101",
      "answer": "步骤：\n① 1010₂ = 10，101₂ = 5。\n② 10 × 5 = 50 = 110010₂。\n③ 分组：0011 0010 → 3、2。\n最终答案：32₁₆（= 110010₂ = 50₁₀）。",
      "answer_en": "Steps:\n① 1010₂ = 10, 101₂ = 5.\n② 10 × 5 = 50 = 110010₂.\n③ Grouping: 0011 0010 -> 3, 2.\nFinal answer: 32₁₆ (= 110010₂ = 50₁₀)."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "111011.10 − 100.11",
      "q_en": "111011.10 − 100.11",
      "answer": "步骤：\n① 111011.10₂ = 32+16+8+2+0.5 = 59.5；100.11₂ = 4+0.5+0.25 = 4.75。\n② 59.5 − 4.75 = 54.75 = 110110.11₂（54 = 110110₂，0.75 = 0.11₂）。\n③ 整数部分 0011 0110 → 3、6；小数部分 .11₂ 补足 4 位为 .1100₂ → C。\n最终答案：36.C₁₆（= 110110.11₂）。",
      "answer_en": "Steps:\n① 111011.10₂ = 59.5, 100.11₂ = 4.75.\n② 59.5 − 4.75 = 54.75 = 110110.11₂ (54 = 110110₂, 0.75 = 0.11₂).\n③ Integer part 0011 0110 -> 36; fraction .11₂ padded to 4 bits = .1100₂ -> C.\nFinal answer: 36.C₁₆ (= 110110.11₂)."
     }
    ]
   },
   {
    "n": 2,
    "marks": 12,
    "stem": "",
    "stem_en": "",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "用布尔代数化简下列表达式：X = BCD[BC + D̄(CD + BD)]",
      "q_en": "Simplify the following expressions using Boolean algebra: X = BCD[BC + D̄(CD + BD)]",
      "answer": "步骤：\n① 括号内先化积：CD + BD = D(C + B)。\n② 展开：X = BCD·BC + BCD·D̄·(C + B)。\n③ 吸收律：BCD·BC = BCD（BC 已被 BCD 包含）。\n④ 第二项含 D·D̄ = 0，故 BCD·D̄(C+B) = 0。\n最终答案：X = BCD。",
      "answer_en": "Steps:\n① Factor inside the bracket: CD + BD = D(C + B).\n② Expand: X = BCD·BC + BCD·D̄·(C + B).\n③ Absorption: BCD·BC = BCD (BC is already contained in BCD).\n④ The second term contains D·D̄ = 0, so BCD·D̄(C + B) = 0.\nFinal answer: X = BCD."
     },
     {
      "label": "b",
      "marks": 4,
      "q": "用卡诺图求下面真值表所给函数的最简 SOP 表达式（A B C → X：000→1，001→1，010→0，011→1，100→1，101→1，110→0，111→1）。",
      "q_en": "Use Karnaugh map to get the simplified SOP equation for the function specified in the following truth table (A B C -> X: 000->1, 001->1, 010->0, 011->1, 100->1, 101->1, 110->0, 111->1).",
      "answer": "步骤：\n① 取 X = 1 的行：X = Σm(0,1,3,4,5,7)。\n② 画 3 变量卡诺图（行 AB = 00,01,11,10；列 C = 0,1）：\n· m0(000)、m1(001)、m4(100)、m5(101) 四个格围成一组 → 消去 A、C，得 B̄；\n· m1(001)、m3(011)、m5(101)、m7(111) 四个格围成一组 → 消去 A、B，得 C。\n③ 两组共覆盖全部 1（m6、m2 为 0 不在组内）。\n最终答案：X = B̄ + C。",
      "answer_en": "Steps:\n① Rows with X = 1: X = Σm(0,1,3,4,5,7).\n② 3-variable K-map (rows AB = 00,01,11,10; columns C = 0,1):\n· m0, m1, m4, m5 form a 4-cell group -> B̄;\n· m1, m3, m5, m7 form a 4-cell group -> C.\n③ Both groups cover all the 1s.\nFinal answer: X = B̄ + C."
     },
     {
      "label": "c",
      "marks": 4,
      "q": "用卡诺图求下列表达式的最简 POS：F = (Ā + B̄ + C + D̄)(Ā + B + C̄ + D)(Ā + B̄ + C̄ + D̄)",
      "q_en": "Use a Karnaugh map to find the minimum POS for the following expression: F = (Ā + B̄ + C + D̄)(Ā + B + C̄ + D)(Ā + B̄ + C̄ + D̄)",
      "answer": "每个和项是一个最大项（使括号为 0 的输入组合）：\n· (Ā+B̄+C+D̄)：A=1,B=1,C=0,D=1 → M13；\n· (Ā+B+C̄+D)：A=1,B=0,C=1,D=0 → M10；\n· (Ā+B̄+C̄+D̄)：A=1,B=1,C=1,D=1 → M15。\n即 F = ΠM(10,13,15)。卡诺图上 M13 与 M15 只差 C，可合并消去 C → (Ā+B̄+D̄)；M10 孤立 → (Ā+B+C̄+D)。\n最终答案：F = (Ā+B̄+D̄)(Ā+B+C̄+D)。",
      "answer_en": "Each sum term is a maxterm (the input combination that makes it 0):\n(Ā+B̄+C+D̄) → A=1,B=1,C=0,D=1 → M13; (Ā+B+C̄+D) → A=1,B=0,C=1,D=0 → M10; (Ā+B̄+C̄+D̄) → A=1,B=1,C=1,D=1 → M15.\nSo F = ΠM(10,13,15). On the K-map M13 and M15 differ only in C, so they combine to (Ā+B̄+D̄); M10 is isolated → (Ā+B+C̄+D).\nFinal answer: F = (Ā+B̄+D̄)(Ā+B+C̄+D)."
     }
    ]
   },
   {
    "n": 3,
    "marks": 8,
    "stem": "",
    "stem_en": "",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "用 AND 门和 OR 门（输入可加反相）实现下面真值表的逻辑电路（A B C → X：000→1，001→0，010→1，011→0，100→1，101→0，110→1，111→1）。",
      "q_en": "Implement a logic circuit with AND gate and OR gate (input can be inverted if needed) for the truth table below (A B C -> X: 000->1, 001->0, 010->1, 011->0, 100->1, 101->0, 110->1, 111->1).",
      "answer": "步骤：\n① 取 X = 1 的行：X = Σm(0,2,4,6,7)。\n② 卡诺图化简：m0、m2、m4、m6 成一组 → C̄；m6、m7 成一组 → AB。\n③ 得 X = C̄ + AB。\n④ 电路：C 过一个 NOT 门得 C̄；A、B 接一个 AND 门得 AB；C̄ 与 AB 接 OR 门，输出 X。（1 个 NOT + 1 个 AND + 1 个 OR）\n最终答案：X = C̄ + AB。",
      "answer_en": "Steps:\n① Rows with X = 1: X = Σm(0,2,4,6,7).\n② K-map: m0,m2,m4,m6 -> C̄; m6,m7 -> AB.\n③ Hence X = C̄ + AB.\n④ Circuit: C through a NOT gate gives C̄; A and B through one AND gate give AB; C̄ and AB feed one OR gate whose output is X (one NOT, one AND, one OR).\nFinal answer: X = C̄ + AB."
     },
     {
      "label": "b",
      "marks": 4,
      "q": "说明 3(a) 的表达式如何只用 NOR 门实现，并画出逻辑电路图。",
      "q_en": "Show how the expression from 3(a) can be implemented using only NOR Gates and draw the logic circuit diagram.",
      "answer": "步骤：\n① X = C̄ + AB，由德摩根律写成 X = [(AB + C̄)′]′。\n② 用 NOR 作反相器：G1 = A NOR A = A′；G2 = B NOR B = B′；G4 = C NOR C = C′。\n③ 用德摩根以 NOR 实现与：G3 = G1 NOR G2 = (A′ + B′)′ = AB。\n④ G5 = G3 NOR G4 = (AB + C̄)′ = X′。\n⑤ G6 = G5 NOR G5 = X。\n电路：A、B 各自并接送入 2 个 NOR 得 A′、B′，二者进第 3 个 NOR 得 AB；C 并接进第 4 个 NOR 得 C′；AB 与 C′ 进第 5 个 NOR 得 X′；第 6 个 NOR 两端并接得 X。\n最终答案：X = C̄ + AB，用 6 个 NOR 门实现（其中 3 个作反相器，无其他门）。",
      "answer_en": "Steps:\n① X = C̄ + AB, rewritten by De Morgan as X = [(AB + C̄)′]′.\n② NOR as inverter: G1 = A NOR A = A′; G2 = B NOR B = B′; G4 = C NOR C = C′.\n③ NAND-like product using NOR: G3 = G1 NOR G2 = AB.\n④ G5 = G3 NOR G4 = (AB + C̄)′ = X′.\n⑤ G6 = G5 NOR G5 = X.\nCircuit: A and B each tie both inputs of a NOR to get A′, B′; these feed a third NOR giving AB; C ties both inputs of a fourth NOR giving C′; AB and C′ feed a fifth NOR giving X′; a sixth NOR with tied inputs gives X.\nFinal answer: X = C̄ + AB implemented with 6 NOR gates only."
     }
    ]
   },
   {
    "n": 4,
    "marks": 12,
    "stem": "旋转闸（Turnstile）是一种很常用的机器，用户投入硬币后它允许其进入。旋转闸的操作状态可用下面所示的两个状态表示。请自选 D 触发器，为下面的状态图设计电路。\n状态图：初始状态为 Locked；Locked --Push--> Locked（自环）；Locked --Coin--> Unlocked；Unlocked --Push--> Locked；Unlocked --Coin--> Unlocked（自环）。\n状态表（原卷）：当前状态 Locked + coin → 次态 Unlocked，输出「松开闸门，顾客可以推过」；Locked + push → 次态 Locked，输出 None；Unlocked + coin → 次态 Unlocked，输出 None；Unlocked + push → 次态 Locked，输出「顾客推过后锁住闸门」。",
    "stem_en": "A turnstile is a very commonly used machine which accepts a coin by the user and allows them to enter. The state-diagram for the operation of turnstile can be represented as two states shown below. Design the circuit for the following state diagram using D-flip-flop of your choice. (State table given: Locked + coin -> Unlocked, output: Release turnstile so customer can push through; Locked + push -> Locked, output: None; Unlocked + coin -> Unlocked, output: None; Unlocked + push -> Locked, output: When customer has pushed through lock turnstile)",
    "parts": [
     {
      "label": "",
      "marks": 12,
      "q": "完成状态编码、状态表、次态方程、D 触发器输入方程与输出方程，并画出电路图。",
      "q_en": "Work out the state encoding, state table, next-state equation, D flip-flop input equation and output equations, then draw the circuit.",
      "answer": "步骤：\n① 状态编码：Locked = 0（Q = 0），Unlocked = 1（Q = 1），只需 1 个 D 触发器。输入：C = coin，P = push（两者互斥）。\n② 状态表（含无输入保持行）：\n· Q=0，C=1，P=0 → Q* = 1；输出：松开闸门（release）\n· Q=0，C=0，P=1 → Q* = 0；输出：无\n· Q=1，C=1，P=0 → Q* = 1；输出：无\n· Q=1，C=0，P=1 → Q* = 0；输出：锁住闸门（lock）\n· Q=1，C=0，P=0 → Q* = 1（保持）；Q=0，C=0，P=0 → Q* = 0（保持）\n③ 次态方程（卡诺图）：Q* = C + Q·P̄，即投币置 1、按 push 清 0、无输入时保持。\n④ D 触发器输入：D = Q* = C + Q·P̄，用 OR 门（输入 C 与 AND(Q, P̄)）接到 D 端，P 经 NOT 门得 P̄，两触发器共用时钟。\n⑤ 输出方程：Unlock（松开闸门）= C·Q̄（在 Locked 状态投币时产生）；Lock（锁闸门）= P·Q（在 Unlocked 状态被推过时产生）；闸门释放的指示电平可直接取 Q（Q = 1 表示可推过）。\n最终答案：D = C + Q·P̄；Unlock = C·Q̄，Lock = P·Q（Moore 输出时闸门释放 = Q）。",
      "answer_en": "Steps:\n① State encoding: Locked = 0 (Q = 0), Unlocked = 1 (Q = 1) -> one D flip-flop. Inputs: C = coin, P = push (mutually exclusive).\n② State table: Q=0,C=1 -> Q*=1 (release); Q=0,P=1 -> Q*=0 (none); Q=1,C=1 -> Q*=1 (none); Q=1,P=1 -> Q*=0 (lock); with no input (C=P=0) Q* = Q (hold).\n③ Next-state equation: Q* = C + Q·P̄ (coin sets, push clears, no input holds).\n④ D input: D = C + Q·P̄ = OR(C, AND(Q, NOT P)) wired to D; the clock drives CLK.\n⑤ Outputs: Unlock (release turnstile) = C·Q̄; Lock = P·Q; the turnstile-release level can be taken directly as Q (Q = 1 means the customer may push through).\nFinal answer: D = C + Q·P̄, Unlock = C·Q̄, Lock = P·Q."
     }
    ]
   },
   {
    "n": 5,
    "marks": 12,
    "stem": "",
    "stem_en": "",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "用两个半加器设计一个全加器电路，并给出查找表（真值表）。",
      "q_en": "Design a Full-Adder Circuit using two Half-Adders and a look up table",
      "answer": "步骤：\n① 半加器（HA）：Sum = x ⊕ y，Carry = x·y。\n② 连接：HA1 输入 A、B → S1 = A⊕B，C1 = A·B；HA2 输入 S1、Cin → S = S1⊕Cin，C2 = S1·Cin；Cout = C1 + C2。\n③ 得 S = A⊕B⊕Cin，Cout = AB + Cin(A⊕B)。\n④ 查找表（A B Cin → Cout S）：000→00；001→01；010→01；011→10；100→01；101→10；110→10；111→11。\n最终答案：S = A⊕B⊕Cin，Cout = AB + Cin(A⊕B)，电路为 HA1（A,B）→ HA2（S1,Cin）→ 两个进位用一个 OR 门合并。",
      "answer_en": "Steps:\n① Half adder (HA): Sum = x ⊕ y, Carry = x·y.\n② Connection: HA1 on A,B -> S1 = A⊕B, C1 = A·B; HA2 on S1,Cin -> S = S1⊕Cin, C2 = S1·Cin; Cout = C1 + C2 (OR).\n③ Hence S = A⊕B⊕Cin, Cout = AB + Cin(A⊕B).\n④ Look-up table (A B Cin -> Cout S): 000->00; 001->01; 010->01; 011->10; 100->01; 101->10; 110->10; 111->11.\nFinal answer: S = A⊕B⊕Cin, Cout = AB + Cin(A⊕B); circuit = HA1(A,B) -> HA2(S1,Cin) with the two carries OR-ed."
     },
     {
      "label": "b",
      "marks": 8,
      "q": "设计一个四位加法器（每个 1 位全加器可画成带输入、输出的方块），然后用它构成一个八位加法器。每个四位加法器有两个四位输入和一个五位输出；你的八位加法器应有两个八位输入和一个八位输出（不必考虑第 9 位输出）。",
      "q_en": "Design a four-bit adder (each 1-bit full adder can be represented as block with inputs and outputs) then use it to construct an eight-bit adder. Each four-bit adder has two four-bit inputs and one five-bit output. Your eight-bit adder should have two eight-bit inputs and a one eight-bit output (don't worry about the ninth output bit).",
      "answer": "步骤：\n① 全加器方块：输入 Ai、Bi、Ci，输出 Si、Ci+1。\n② 四位加法器方块（4-bit adder）：两个 4 位输入 A3..A0、B3..B0，输出 S3..S0 与进位 C4，共 5 位（S4 即 C4）。内部把 4 个全加器串接，C0 = 0，进位 C1→C2→C3→C4 逐级传递。\n③ 八位加法器：用两个四位加法器方块级联。\n· 低位块：输入 A3..A0、B3..B0，输出 S3..S0 及进位 C4（= 第 5 位）；\n· 高位块：输入 A7..A4、B7..B4，并把 C4 作为它的进位输入（用其进位输入端，或加一级全加器实现），输出 S7..S4 及进位 C8；\n· 按题目要求忽略 C8（第 9 位）。\n④ 结果：S7..S0 为 A + B 的低 8 位。\n最终答案：两个 4-bit adder 串联，低位块的进位输出 C4 送入高位块的进位输入，得到 8 位和 S7..S0（最高进位丢弃）。",
      "answer_en": "Steps:\n① Full-adder block: inputs Ai, Bi, Ci; outputs Si, Ci+1.\n② Four-bit adder block: two 4-bit inputs A3..A0 and B3..B0, output S3..S0 plus carry C4, i.e. a 5-bit output (S4 = C4). Inside, four full adders are chained with C0 = 0 and carries C1 -> C2 -> C3 -> C4.\n③ Eight-bit adder: cascade two 4-bit adder blocks.\n· Low block: A3..A0, B3..B0 -> S3..S0 and carry C4 (its 5th bit);\n· High block: A7..A4, B7..B4 with C4 fed to its carry input (or through an extra full adder), producing S7..S4 and carry C8;\n· C8 (the 9th bit) is ignored as stated.\n④ Result: S7..S0 is the low 8 bits of A + B.\nFinal answer: two 4-bit adders in cascade with the low block carry C4 feeding the high block carry-in, giving the 8-bit sum S7..S0."
     }
    ]
   },
   {
    "n": 6,
    "marks": 6,
    "stem": "若一个 16 位寄存器的初始状态是 1010101001001100，在下列操作之后它的状态是什么？",
    "stem_en": "If a 16-bit register starts with 1010101001001100 state, what is their state after:",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "逻辑右移（Logical Shift-Right，高位补 0）3 个时钟脉冲？",
      "q_en": "logical shift-right (zeros shifted in at the MSB) with 3 clock pulse?",
      "answer": "步骤：\n① 原值：1010 1010 0100 1100。\n② 逻辑右移：每次最高位补 0，其余右移一位。\n· 右移 1 次：0101 0101 0010 0110\n· 右移 2 次：0010 1010 1001 0011\n· 右移 3 次：0001 0101 0100 1001\n最终答案：0001010101001001。",
      "answer_en": "Steps:\n① Initial value: 1010 1010 0100 1100.\n② Logical shift right (0 filled at the MSB, one position per pulse):\n· after 1: 0101 0101 0010 0110\n· after 2: 0010 1010 1001 0011\n· after 3: 0001 0101 0100 1001\nFinal answer: 0001010101001001."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "以 6(a) 得到的当前状态为起点，左移（Shift-Left）5 个时钟脉冲。",
      "q_en": "By using the current state from question 6a, Shift-Left with 5 clock pulse.",
      "answer": "步骤：\n① 起点：0001 0101 0100 1001。\n② 逻辑左移：每次最低位补 0。\n· 左移 1：0010 1010 1001 0010\n· 左移 2：0101 0101 0010 0100\n· 左移 3：1010 1010 0100 1000\n· 左移 4：0101 0100 1001 0000\n· 左移 5：1010 1001 0010 0000\n最终答案：1010100100100000。",
      "answer_en": "Steps:\n① Starting state: 0001 0101 0100 1001.\n② Logical shift left (0 filled at the LSB):\n· after 1: 0010 1010 1001 0010\n· after 2: 0101 0101 0010 0100\n· after 3: 1010 1010 0100 1000\n· after 4: 0101 0100 1001 0000\n· after 5: 1010 1001 0010 0000\nFinal answer: 1010100100100000."
     }
    ]
   },
   {
    "n": 7,
    "marks": 4,
    "stem": "补全时序图，显示当 Set 与 Reset 开关被按下（actuated）时 Q 输出随时间的变化。假设上电时 Q 处于低电平。电路由两个开关、下拉电阻及一个 S-R 锁存器组成：按 Set 时 S 被拉高，按 Reset 时 R 被拉高；Q 经 LED 与电阻接地，Q 为高时 LED 点亮。",
    "stem_en": "Complete the timing diagram, showing the state of the Q output over time as the Set and Reset switches are actuated. Assume that Q begins in the low state on power-up:",
    "parts": [
     {
      "label": "",
      "marks": 4,
      "q": "补全 Q 的完整波形（Q 从 Low 开始）。",
      "q_en": "Complete the full waveform of Q (Q starts Low).",
      "answer": "规则（S-R 锁存器，输入高有效）：\n① 上电 S = 0、R = 0 → Q = 0（低），Q̄ = 1。\n② 按下 Set（S = 1）→ Q 立即置 1（LED 亮）；松开 Set（S = 0）后 Q 保持 1（锁存）。\n③ 按下 Reset（R = 1）→ Q 置 0（LED 灭）；松开后 Q 保持 0。\n④ 之后每来一个 Set 脉冲，Q 在脉冲期间变 1 并保持；每来一个 Reset 脉冲，Q 变 0 并保持。\n⑤ 若 Set 与 Reset 同时按下（S = R = 1）则为禁止态：Q 与 Q̄ 同时为 0，松开后状态不定（竞争）。本卷所给波形中两路脉冲并不重叠，故不出现该情况。\n波形（按原卷从左到右）：Q 起始为低；第 1 个 Set 脉冲（较长）上升沿 → Q 变高，并一直保持到第 1 个 Reset 脉冲；第 1 个 Reset 脉冲上升沿 → Q 变低；第 2 个 Set 脉冲 → Q 变高并保持；第 2 个 Reset 窄脉冲 → Q 变低；第 3 个 Reset 窄脉冲 → Q 仍为低；最后的第 3 个 Set 脉冲 → Q 变高，此后保持高直到波形结束。\n最终答案：Q 为一段「Set 置 1、Reset 置 0」的方波：低 → 高（Set1）→ 低（Reset1）→ 高（Set2）→ 低（Reset2）→ 低（Reset3）→ 高（Set3）→ 保持高；高电平期间 LED 亮。",
      "answer_en": "Rules (S-R latch, active-high inputs):\n① Power-up S = 0, R = 0 -> Q = 0 (Low), Q̄ = 1.\n② Set actuated (S = 1) -> Q goes High (LED on); after release Q stays High (latched).\n③ Reset actuated (R = 1) -> Q goes Low (LED off); after release Q stays Low.\n④ Afterwards each Set pulse drives Q High and each Reset pulse drives Q Low, holding between pulses.\n⑤ S = R = 1 is the forbidden state (Q and Q̄ both 0); after release the state is indeterminate. The pulses in this paper never overlap, so this does not occur.\nWaveform (left to right in the paper): Q starts Low; the first (long) Set pulse sets Q High and it holds until the first Reset pulse; the first Reset pulse drives Q Low; the second Set pulse drives Q High; the next Reset pulse drives Q Low; the following Reset pulse leaves Q Low; the final Set pulse drives Q High and it stays High to the end of the diagram.\nFinal answer: Q = Low -> High (Set1) -> Low (Reset1) -> High (Set2) -> Low (Reset2) -> Low (Reset3) -> High (Set3) -> stays High; the LED is on whenever Q is High."
     }
    ]
   }
  ]
 },
 {
  "id": "final2019s2",
  "title": "2019 S2 期末",
  "title_en": "2019 S2 期末",
  "kind": "真题",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 3,
    "stem": "一年中的月份用四个变量 abcd 编码：一月为 0000，二月为 0001，……，十二月为 1011；其余 4 种组合不使用。（记住：30 天的月份是九月、四月、六月和十一月；其余月份都是 31 天，二月除外。）请给出函数 g 的真值表：月份有 31 天时 g 为逻辑 1，否则为逻辑 0。",
    "stem_en": "The months of the year are coded in four variables, abcd, such that January is 0000, February is 0001, ... , and December is 1011. The remaining 4 combinations are never used. (Remember: 30 days has September, April, June, and November. All the rest have 31, except February. . . .) Show a truth table for a function, g, that is logic 1 if the month has 31 days and 0 if it does not.",
    "parts": [
     {
      "label": "",
      "marks": 3,
      "q": "给出 g 的完整真值表（16 行）。",
      "q_en": "Show the complete truth table for g (16 rows).",
      "answer": "真值表（abcd → g）：\n0000（1 月，31 天）→ 1\n0001（2 月，28 天）→ 0\n0010（3 月，31 天）→ 1\n0011（4 月，30 天）→ 0\n0100（5 月，31 天）→ 1\n0101（6 月，30 天）→ 0\n0110（7 月，31 天）→ 1\n0111（8 月，31 天）→ 1\n1000（9 月，30 天）→ 0\n1001（10 月，31 天）→ 1\n1010（11 月，30 天）→ 0\n1011（12 月，31 天）→ 1\n1100、1101、1110、1111 → X（不使用的组合，don't care）\n最终答案：g = Σm(0,2,4,6,7,9,11) + d(12,13,14,15)。",
      "answer_en": "Truth table (abcd -> g):\n0000 (Jan, 31 days) -> 1\n0001 (Feb, 28) -> 0\n0010 (Mar, 31) -> 1\n0011 (Apr, 30) -> 0\n0100 (May, 31) -> 1\n0101 (Jun, 30) -> 0\n0110 (Jul, 31) -> 1\n0111 (Aug, 31) -> 1\n1000 (Sep, 30) -> 0\n1001 (Oct, 31) -> 1\n1010 (Nov, 30) -> 0\n1011 (Dec, 31) -> 1\n1100, 1101, 1110, 1111 -> X (unused combinations, don't care)\nFinal answer: g = Σm(0,2,4,6,7,9,11) + d(12,13,14,15)."
     }
    ]
   },
   {
    "n": 2,
    "marks": 4,
    "stem": "只使用 NAND 门实现下列函数。",
    "stem_en": "Implement the following function using NAND gates only.",
    "parts": [
     {
      "label": "",
      "marks": 4,
      "q": "f = ac + bcd + a'b'd'（变量 a、b、c、d）。给出 NAND 门实现方案与电路描述。",
      "q_en": "f = ac + bcd + a'b'd'. Give the NAND-gate implementation and describe the circuit.",
      "answer": "步骤：\n① 两次求反保持函数不变：f = [ (ac)′ · (bcd)′ · (a′b′d′)′ ]′。\n② 反相器用 NAND 实现：a′ = NAND(a,a)，b′ = NAND(b,b)，d′ = NAND(d,d)。\n③ 三个乘积项取非：N1 = NAND(a,c) = (ac)′；N2 = NAND(b,c,d) = (bcd)′；N3 = NAND(a′,b′,d′) = (a′b′d′)′。\n④ 输出级：f = NAND(N1,N2,N3)（3 输入 NAND）。\n⑤ 门数：3 个作反相器的 NAND + 2 个 NAND（ac、bcd）+ 1 个 3 输入 NAND（a′b′d′）+ 1 个 3 输入 NAND（输出）= 共 7 个 NAND 门，不使用任何其他门。\n最终答案：f = ( (ac)′ · (bcd)′ · (a′b′d′)′ )′，由 7 个 NAND 门实现。",
      "answer_en": "Steps:\n① Double complement: f = [ (ac)′ · (bcd)′ · (a′b′d′)′ ]′.\n② Inverters made from NAND: a′ = NAND(a,a), b′ = NAND(b,b), d′ = NAND(d,d).\n③ Complement each product term: N1 = NAND(a,c) = (ac)′; N2 = NAND(b,c,d) = (bcd)′; N3 = NAND(a′,b′,d′) = (a′b′d′)′.\n④ Output stage: f = NAND(N1,N2,N3), a 3-input NAND.\n⑤ Gate count: 3 NAND inverters + 2 NANDs (ac, bcd) + 1 three-input NAND (a′b′d′) + 1 three-input NAND (output) = 7 NAND gates in total, no other gates.\nFinal answer: f = ( (ac)′·(bcd)′·(a′b′d′)′ )′ built from 7 NAND gates."
     }
    ]
   },
   {
    "n": 3,
    "marks": 4,
    "stem": "对下列函数求最简 Sum of Product（SOP）表达式，并要求写出每一步代数化简。",
    "stem_en": "For the following function find a minimum Sum of Product (SOP) expression. Show each algebraic step.",
    "parts": [
     {
      "label": "",
      "marks": 4,
      "q": "f = b'd' + bc'd + b'cd' + bcd + ab'd，写出化简步骤与最终 SOP。",
      "q_en": "f = b'd' + bc'd + b'cd' + bcd + ab'd. Show the algebraic steps and the final SOP.",
      "answer": "步骤：\n① 先吸收可合并的项：b′d′ + b′cd′ = b′d′(1 + c) = b′d′。\n② bc′d + bcd = bd(c′ + c) = bd。\n③ 于是 f = b′d′ + bd + ab′d。\n④ 再化简：b′d′ + ab′d = b′(d′ + ad) = b′(d′ + a)(d′ + d) = b′(d′ + a) = b′d′ + ab′。\n⑤ 合并得 f = b′d′ + ab′ + bd。\n校验：b′d′ 覆盖 m0,m2,m8,m10；ab′ 覆盖 m8,m9,m10,m11；bd 覆盖 m5,m7,m13,m15，并集恰为原式的 Σm(0,2,5,7,8,9,10,11,13,15)。\n最终答案：f = b′d′ + ab′ + bd（3 个二文字乘积项）。",
      "answer_en": "Steps:\n① Absorb terms: b′d′ + b′cd′ = b′d′(1 + c) = b′d′.\n② bc′d + bcd = bd(c′ + c) = bd.\n③ Hence f = b′d′ + bd + ab′d.\n④ Reduce further: b′d′ + ab′d = b′(d′ + ad) = b′(d′ + a)(d′ + d) = b′(d′ + a) = b′d′ + ab′.\n⑤ Therefore f = b′d′ + ab′ + bd.\nCheck: b′d′ covers m0,m2,m8,m10; ab′ covers m8,m9,m10,m11; bd covers m5,m7,m13,m15 — the union is exactly Σm(0,2,5,7,8,9,10,11,13,15).\nFinal answer: f = b′d′ + ab′ + bd (three 2-literal product terms)."
     }
    ]
   },
   {
    "n": 4,
    "marks": 9,
    "stem": "本题基于表 1（A B C → F1 F2）：000→00；001→01；010→01；011→10；100→01；101→10；110→10；111→11。",
    "stem_en": "This question is based on the Table 1 (A B C -> F1 F2): 000->00; 001->01; 010->01; 011->10; 100->01; 101->10; 110->10; 111->11.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "只用 4:1 多路复用器（multiplexer）设计 F1 的电路。",
      "q_en": "Design the F1 circuit by using 4:1 multiplexer only.",
      "answer": "步骤：\n① 由表 1：F1 = Σm(3,5,6,7) = AB + AC + BC（三变量多数表决函数）。\n② 用 4:1 MUX，选择端 S1 = A、S0 = B，数据端由 C 决定：\n· A B = 00 → F1 = 0 → I0 = 0\n· A B = 01 → F1 = C → I1 = C\n· A B = 10 → F1 = C → I2 = C\n· A B = 11 → F1 = 1 → I3 = 1\n③ 电路：A 接 S1，B 接 S0；I0 接逻辑 0，I1、I2 接 C，I3 接逻辑 1；MUX 的输出即 F1。\n最终答案：I0 = 0，I1 = C，I2 = C，I3 = 1，即 F1 = AB + AC + BC。",
      "answer_en": "Steps:\n① From Table 1: F1 = Σm(3,5,6,7) = AB + AC + BC (3-variable majority function).\n② Use a 4:1 MUX with select lines S1 = A, S0 = B and data inputs driven by C:\n· A B = 00 -> F1 = 0 -> I0 = 0\n· A B = 01 -> F1 = C -> I1 = C\n· A B = 10 -> F1 = C -> I2 = C\n· A B = 11 -> F1 = 1 -> I3 = 1\n③ Circuit: A to S1, B to S0; I0 tied to logic 0, I1 and I2 to C, I3 to logic 1; the MUX output is F1.\nFinal answer: I0 = 0, I1 = C, I2 = C, I3 = 1, i.e. F1 = AB + AC + BC."
     },
     {
      "label": "b",
      "marks": 5,
      "q": "只用带 EN 输入的 2×4 译码器（decoder）设计 F2 的电路（允许使用 AND、OR 等额外门）。",
      "q_en": "Design the F2 circuit by using 2x4 decoder with an EN input only (tip: allowed to use additional gate such as AND and OR).",
      "answer": "步骤：\n① 由表 1：F2 = Σm(1,2,4,7) = A′B′C + A′BC′ + AB′C′ + ABC。\n② 2×4 译码器以 A、B 为输入，EN 接逻辑 1，输出 D0 = A′B′，D1 = A′B，D2 = AB′，D3 = AB。\n③ 按 C 分组：F2 = C·(D0 + D3) + C′·(D1 + D2)。\n令 P = D0 + D3（一个 OR 门），Q = D1 + D2（另一个 OR 门），则 F2 = C·P + C′·Q。\n④ 电路：译码器 A、B 输入、EN = 1；P、Q 各用一个 OR 门；C 经 NOT 门得 C′；两个 AND 门分别产生 C·P 与 C′·Q；最后一个 OR 门输出 F2。\n（等价形式：F2 = (A⊙B)·C + (A⊕B)·C′，即 C 与「A 同或 B」同或。）\n最终答案：F2 = C(D0 + D3) + C′(D1 + D2)，用 1 个 2×4 译码器 + 2 个 OR + 2 个 AND + 1 个 OR + 1 个 NOT 实现。",
      "answer_en": "Steps:\n① From Table 1: F2 = Σm(1,2,4,7) = A′B′C + A′BC′ + AB′C′ + ABC.\n② 2x4 decoder with inputs A, B and EN = 1: D0 = A′B′, D1 = A′B, D2 = AB′, D3 = AB.\n③ Group by C: F2 = C·(D0 + D3) + C′·(D1 + D2). Let P = D0 + D3 and Q = D1 + D2 (two OR gates); then F2 = C·P + C′·Q.\n④ Circuit: decoder inputs A, B with EN = 1; two OR gates form P and Q; C through a NOT gate gives C′; two AND gates give C·P and C′·Q; a final OR gate gives F2.\n(Equivalent form: F2 = (A⊙B)·C + (A⊕B)·C′.)\nFinal answer: F2 = C(D0 + D3) + C′(D1 + D2) using one 2x4 decoder plus 2 OR, 2 AND, 1 OR and 1 NOT gate."
     }
    ]
   },
   {
    "n": 5,
    "marks": 16,
    "stem": "2421 码到 BCD 码的转换器如表 2 所示（abcd → wxyz）：0000→0000，0001→0001，0010→0010，0011→0011，0100→0100，1011→0101，1100→0110，1101→0111，1110→1000，1111→1001。2421 码中无效的输入组合按 don't care 处理。",
    "stem_en": "Design a 2421 code to BCD (Binary Coded Decimal) converter as shown in Truth Table 2 (abcd -> wxyz): 0000->0000, 0001->0001, 0010->0010, 0011->0011, 0100->0100, 1011->0101, 1100->0110, 1101->0111, 1110->1000, 1111->1001. Input value that are not valid in 2421 code words are to be treated as 'don't cares' for invalid input combinations.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "给出该组合逻辑电路的完整真值表。",
      "q_en": "Show the complete truth table for the combinational logic circuit.",
      "answer": "完整真值表（abcd → wxyz）：\n0000 → 0000\n0001 → 0001\n0010 → 0010\n0011 → 0011\n0100 → 0100\n0101 → XXXX\n0110 → XXXX\n0111 → XXXX\n1000 → XXXX\n1001 → XXXX\n1010 → XXXX\n1011 → 0101\n1100 → 0110\n1101 → 0111\n1110 → 1000\n1111 → 1001\n（0101、0110、0111、1000、1001、1010 在 2421 码中为无效码，输出全部记为 don't care X。）",
      "answer_en": "Complete truth table (abcd -> wxyz):\n0000 -> 0000\n0001 -> 0001\n0010 -> 0010\n0011 -> 0011\n0100 -> 0100\n0101 -> XXXX\n0110 -> XXXX\n0111 -> XXXX\n1000 -> XXXX\n1001 -> XXXX\n1010 -> XXXX\n1011 -> 0101\n1100 -> 0110\n1101 -> 0111\n1110 -> 1000\n1111 -> 1001\n(0101, 0110, 0111, 1000, 1001, 1010 are invalid 2421 words, so their outputs are don't cares X.)"
     },
     {
      "label": "b",
      "marks": 8,
      "q": "用卡诺图求 w、x、y、z 的最简 Sum of Product（SOP）。",
      "q_en": "Obtain the simplified Sum of Product (SOP) of w, x, y and z by using Karnaugh Map.",
      "answer": "步骤（利用 don't care，无效码 m5,m6,m7,m8,m9,m10 可任意取值）：\n① w：仅在 m14（1110，8）与 m15（1111，9）为 1，卡诺图中 {m14,m15} 合并 → w = abc。\n② x：x 在十进制 4,5,6,7 为 1，即 m4（0100）、m11（1011）、m12（1100）、m13（1101）为 1。合并 {m4,m5,m12,m13}（m5 为 don't care）→ bc′；m11 只能与 don't care 的 m9（1001）合并 → ab′d；故 x = bc′ + ab′d。\n③ y：y 在十进制 2,3,6,7 为 1，即 m2（0010）、m3（0011）、m12（1100）、m13（1101）为 1。合并 {m2,m3,m6,m7} → a′c；{m8,m9,m12,m13} → ac′；故 y = a′c + ac′（即 A 与 C 的异或）。\n④ z：z 在十进制 1,3,5,7,9 为 1，恰好所有有效码中 d = 1，其余 d = 0，故 z = d。\n最终答案：w = abc；x = bc′ + ab′d；y = a′c + ac′；z = d。",
      "answer_en": "Steps (using the don't cares m5,m6,m7,m8,m9,m10 freely):\n① w: 1 only at m14 (1110 = 8) and m15 (1111 = 9); group {m14,m15} -> w = abc.\n② x: 1 for decimals 4,5,6,7, i.e. m4 (0100), m11 (1011), m12 (1100), m13 (1101). Group {m4,m5,m12,m13} (m5 is a don't care) -> bc′; m11 pairs only with the don't care m9 (1001) -> ab′d. Hence x = bc′ + ab′d.\n③ y: 1 for decimals 2,3,6,7, i.e. m2 (0010), m3 (0011), m12 (1100), m13 (1101). Group {m2,m3,m6,m7} -> a′c; {m8,m9,m12,m13} -> ac′. Hence y = a′c + ac′ (= A XOR C).\n④ z: 1 for decimals 1,3,5,7,9 — exactly the valid codes with d = 1 — so z = d.\nFinal answer: w = abc; x = bc′ + ab′d; y = a′c + ac′; z = d."
     },
     {
      "label": "c",
      "marks": 4,
      "q": "根据 5(b) 的 SOP，画出组合逻辑电路。",
      "q_en": "Based on the SOP in question 5(b), draw the combinational logic circuit.",
      "answer": "电路描述：\n① 输入非门：a′、b′、c′（d 不需要取反），共 3 个 NOT 门。\n② w = abc：一个 3 输入 AND 门，输入 a、b、c。\n③ x = bc′ + ab′d：两个 2 输入 AND 门得 bc′、ab′，后者与 d 再经一个 AND 门得 ab′d（或直接用一个 3 输入 AND 门接 a、b′、d），最后 2 输入 OR 门合成 x。\n④ y = a′c + ac′：两个 2 输入 AND 门得 a′c、ac′，一个 OR 门合成 y。\n⑤ z = d：直接连线输出。\n最终答案：用 NOT + AND + OR 的二级与或结构实现上述四式（共用非门可减少门数）。",
      "answer_en": "Circuit description:\n① Input inverters: a′, b′, c′ (d needs no inversion) -> 3 NOT gates.\n② w = abc: one 3-input AND gate on a, b, c.\n③ x = bc′ + ab′d: 2-input AND gates give bc′ and ab′, the latter ANDed with d (or one 3-input AND on a, b′, d), combined by a 2-input OR gate.\n④ y = a′c + ac′: two 2-input AND gates (a′c, ac′) combined by one OR gate.\n⑤ z = d: direct wire to the output.\nFinal answer: a two-level AND-OR network of NOT, AND and OR gates implementing the four equations, sharing the inverters to save gates."
     }
    ]
   },
   {
    "n": 6,
    "marks": 5,
    "stem": "根据图 1 的电路，补全每个触发器状态与输出（q1、q2 与 z）的时序图。所有触发器都是负边沿触发。该电路假设没有 clear 输入，且每个触发器初值为 0。\n图 1：D 触发器（Clock 为时钟，D = x）输出 q1；JK 触发器（负边沿触发）J = x + q1、K = q1′，输出 q2；输出 z = x·q2。图中已给出 Clock 与 x 的波形（8 个时钟周期，x 依次为 1,0,1,0,1,1,0,0）。",
    "stem_en": "Based on the circuit in Figure 1, complete the timing diagram for the state of each flip flop and the output, where shown (q1, q2 and z). All flip-flops are negative-triggered. For this circuit, assume there is no 'clear' input and each flip flop starts at 0. (Figure 1: D flip-flop with D = x gives q1; JK flip-flop with J = x + q1, K = q1' gives q2; output z = x·q2. Clock and x waveforms are given: 8 clock periods, x = 1,0,1,0,1,1,0,0.)",
    "parts": [
     {
      "label": "",
      "marks": 5,
      "q": "补全 q1、q2、z 的波形。",
      "q_en": "Complete the waveforms of q1, q2 and z.",
      "answer": "分析（负边沿采样；x 的跳变都发生在时钟下降沿之后，故每个下降沿采到的是本周期开始时的 x 值）：\n① D 触发器：q1(n+1) = x(n)，即 q1 是 x 延迟一个时钟。\n② JK 触发器：J = x + q1，K = q1′，于是\n· q1 = 1 → J = 1、K = 0 → q2 = 1（置位）；\n· q1 = 0 且 x = 1 → J = K = 1 → q2 翻转；\n· q1 = 0 且 x = 0 → J = 0、K = 1 → q2 = 0（清零）。\n③ 按 8 个时钟周期逐拍计算（x = 1,0,1,0,1,1,0,0）：\n第 1 拍（x=1，q1=0）：q1→1，q2 翻转→1，z = 1\n第 2 拍（x=0，q1=1）：q1→0，q2 置 1，z = 0\n第 3 拍（x=1，q1=0）：q1→1，q2 翻转→0，z = 0\n第 4 拍（x=0，q1=1）：q1→0，q2 置 1，z = 0\n第 5 拍（x=1，q1=0）：q1→1，q2 翻转→0，z = 0\n第 6 拍（x=1，q1=1）：q1 保持 1，q2 置 1，z = 1\n第 7 拍（x=0，q1=1）：q1→0，q2 置 1，z = 0\n第 8 拍（x=0，q1=0）：q1 保持 0，q2 清 0，z = 0\n最终答案：q1 = 1,0,1,0,1,1,0,0（比 x 滞后一拍）；q2 = 1,1,0,1,0,1,1,0；z = 1,0,0,0,0,1,0,0。",
      "answer_en": "Analysis (negative-edge sampling; x changes just after each falling edge, so each edge captures the value held during that cycle):\n① D flip-flop: q1(n+1) = x(n), i.e. q1 is x delayed by one clock.\n② JK flip-flop: J = x + q1, K = q1′:\n· q1 = 1 -> J = 1, K = 0 -> q2 = 1 (set);\n· q1 = 0, x = 1 -> J = K = 1 -> q2 toggles;\n· q1 = 0, x = 0 -> J = 0, K = 1 -> q2 = 0 (clear).\n③ Cycle-by-cycle (x = 1,0,1,0,1,1,0,0):\ncycle 1 (x=1, q1=0): q1 -> 1, q2 toggles -> 1, z = 1\ncycle 2 (x=0, q1=1): q1 -> 0, q2 set 1, z = 0\ncycle 3 (x=1, q1=0): q1 -> 1, q2 toggles -> 0, z = 0\ncycle 4 (x=0, q1=1): q1 -> 0, q2 set 1, z = 0\ncycle 5 (x=1, q1=0): q1 -> 1, q2 toggles -> 0, z = 0\ncycle 6 (x=1, q1=1): q1 stays 1, q2 set 1, z = 1\ncycle 7 (x=0, q1=1): q1 -> 0, q2 set 1, z = 0\ncycle 8 (x=0, q1=0): q1 stays 0, q2 cleared -> 0, z = 0\nFinal answer: q1 = 1,0,1,0,1,1,0,0 (one clock behind x); q2 = 1,1,0,1,0,1,1,0; z = 1,0,0,0,0,1,0,0."
     }
    ]
   },
   {
    "n": 7,
    "marks": 9,
    "stem": "根据表 3，用 T 触发器求出一个 3 位（xyz）Gray 码计数器的状态表与激励表，其特性如下：\n· 当输入 v = 0 时，机器按 Gray 码递增计数；\n· 当输入 v = 1 时，机器按 Gray 码递减计数。\n原卷表 3 已列出 16 行的当前状态 v,x,y,z，要求填出次态 x*、y*、z* 与 T 触发器输入 Tx、Ty、Tz。",
    "stem_en": "Based on Table 3, get a state and excitation table that using T flip flop to develop a 3-bit (xyz) gray code counter with the following characteristics: When the input v = 0, machine count upward in Gray code; When the input v = 1, machine count downward in Gray code. (Table 3 lists current state v,x,y,z for 16 rows; fill in the next state x*,y*,z* and the flip-flop inputs Tx,Ty,Tz.)",
    "parts": [
     {
      "label": "",
      "marks": 9,
      "q": "填出 16 行的次态与 T 触发器激励输入。",
      "q_en": "Fill in the next state and the T flip-flop excitation inputs for all 16 rows.",
      "answer": "Gray 码递增循环：000 → 001 → 011 → 010 → 110 → 111 → 101 → 100 → 000；v = 1 时按相反方向。T 触发器激励规则：T = Q ⊕ Q*（状态要变则 T = 1）。\n完整状态/激励表（v x y z → x* y* z* | Tx Ty Tz）：\n0 0 0 0 → 0 0 1 | 0 0 1\n0 0 0 1 → 0 1 1 | 0 1 0\n0 0 1 1 → 0 1 0 | 0 0 1\n0 0 1 0 → 1 1 0 | 1 0 0\n0 1 1 0 → 1 1 1 | 0 0 1\n0 1 1 1 → 1 0 1 | 0 1 0\n0 1 0 1 → 1 0 0 | 0 0 1\n0 1 0 0 → 0 0 0 | 1 0 0\n1 1 0 0 → 1 0 1 | 0 0 1\n1 1 0 1 → 1 1 1 | 0 1 0\n1 1 1 1 → 1 1 0 | 0 0 1\n1 1 1 0 → 0 1 0 | 1 0 0\n1 0 1 0 → 0 1 1 | 0 0 1\n1 0 1 1 → 0 0 1 | 0 1 0\n1 0 0 1 → 0 0 0 | 0 0 1\n1 0 0 0 → 1 0 0 | 1 0 0\n最终答案：如上表；例如 v=0 时 000→001（Tz=1），v=1 时 100→101（Tz=1），v=1 时 000→100（Tx=1）。",
      "answer_en": "Gray-code upward cycle: 000 -> 001 -> 011 -> 010 -> 110 -> 111 -> 101 -> 100 -> 000; for v = 1 the direction is reversed. T flip-flop excitation rule: T = Q ⊕ Q* (T = 1 when the state must change).\nComplete state/excitation table (v x y z -> x* y* z* | Tx Ty Tz):\n0 0 0 0 -> 0 0 1 | 0 0 1\n0 0 0 1 -> 0 1 1 | 0 1 0\n0 0 1 1 -> 0 1 0 | 0 0 1\n0 0 1 0 -> 1 1 0 | 1 0 0\n0 1 1 0 -> 1 1 1 | 0 0 1\n0 1 1 1 -> 1 0 1 | 0 1 0\n0 1 0 1 -> 1 0 0 | 0 0 1\n0 1 0 0 -> 0 0 0 | 1 0 0\n1 1 0 0 -> 1 0 1 | 0 0 1\n1 1 0 1 -> 1 1 1 | 0 1 0\n1 1 1 1 -> 1 1 0 | 0 0 1\n1 1 1 0 -> 0 1 0 | 1 0 0\n1 0 1 0 -> 0 1 1 | 0 0 1\n1 0 1 1 -> 0 0 1 | 0 1 0\n1 0 0 1 -> 0 0 0 | 0 0 1\n1 0 0 0 -> 1 0 0 | 1 0 0\nFinal answer: as tabulated; e.g. v=0: 000 -> 001 (Tz=1); v=1: 100 -> 101 (Tz=1); v=1: 000 -> 100 (Tx=1)."
     }
    ]
   }
  ]
 },
 {
  "id": "mock1",
  "title": "期末模拟卷一（Final Mock Paper 1）",
  "title_en": "期末模拟卷一（Final Mock Paper 1）",
  "kind": "模拟",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 6,
    "stem": "1. 最小项与卡诺图（6 分）",
    "stem_en": "1. Minterms and Karnaugh maps (6 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "将 F = AB' + A'C + BC 展开为最小项之和 Σm，并用卡诺图化简为最简与或式。",
      "q_en": "Expand F = AB' + A'C + BC into a sum of minterms Σm, then use a Karnaugh map to obtain the minimal SOP expression.",
      "answer": "展开：AB' = AB'C' + AB'C = m4 + m5；A'C = A'B'C + A'BC = m1 + m3；BC = A'BC + ABC = m3 + m7。\n因此 F = Σm(1,3,4,5,7)。\n卡诺图分组：m1,m3 → A'C；m5,m7 → AC；m4,m5 → AB'。\nA'C + AC = C，所以最简与或式为 F = C + AB'。",
      "answer_en": "Expansion: AB' = AB'C' + AB'C = m4 + m5; A'C = A'B'C + A'BC = m1 + m3; BC = A'BC + ABC = m3 + m7.\nHence F = Σm(1,3,4,5,7).\nK-map groups: m1,m3 → A'C; m5,m7 → AC; m4,m5 → AB'.\nSince A'C + AC = C, the minimal SOP is F = C + AB'."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "F(A,B,C,D) = Σm(1,3,7,11,15) + d(0,2,5)。用卡诺图求最简与或式，并指出利用了哪些无关项。",
      "q_en": "F(A,B,C,D) = Σm(1,3,7,11,15) + d(0,2,5). Use a Karnaugh map to find the minimal SOP and state which don't-care terms are used.",
      "answer": "卡诺图分组：m1,m3,d5,m7 → A'D；m3,m7,m11,m15 → CD。\n所以 F = A'D + CD = D(A' + C)。\n利用的无关项：d5 与 m1,m3,m7 组成 4 格组，得到 A'D。\n另解（同样 2 项 4 文字，也应给分）：F = A'B' + CD（A'B' 利用 d0、d2）。",
      "answer_en": "K-map groups: m1,m3,d5,m7 → A'D; m3,m7,m11,m15 → CD.\nThus F = A'D + CD = D(A' + C).\nThe don't-care term used is d5, grouped with m1,m3,m7 to give A'D.\nAlternative equally minimal solution (also acceptable): F = A'B' + CD (A'B' uses d0 and d2)."
     }
    ]
   },
   {
    "n": 2,
    "marks": 8,
    "stem": "2. 只用 NAND 门实现（8 分）",
    "stem_en": "2. NAND-only implementation (8 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "仅用二输入 NAND 门实现 F = A'B + AC'。画出逻辑图（用文字描述接线），写出各中间信号并统计门数。",
      "q_en": "Implement F = A'B + AC' using only two-input NAND gates. Draw the logic diagram (describe the wiring in words), write each intermediate signal, and count the gates.",
      "answer": "令 N1 = NAND(A,A) = A'；N2 = NAND(C,C) = C'；\nN3 = NAND(N1,B) = (A'B)'；N4 = NAND(A,N2) = (AC')'；\nF = NAND(N3,N4) = A'B + AC'。\n接线：A 接 N1 的两个输入；C 接 N2 的两个输入；N1 与 B 接 N3；A 与 N2 接 N4；N3 与 N4 接最后一个 NAND 的输出 F。\n共 5 个二输入 NAND 门。",
      "answer_en": "Let N1 = NAND(A,A) = A'; N2 = NAND(C,C) = C';\nN3 = NAND(N1,B) = (A'B)'; N4 = NAND(A,N2) = (AC')';\nF = NAND(N3,N4) = A'B + AC'.\nWiring: tie both inputs of N1 to A; tie both inputs of N2 to C; feed N1 and B into N3; feed A and N2 into N4; feed N3 and N4 into the final NAND whose output is F.\nTotal: 5 two-input NAND gates."
     },
     {
      "label": "b",
      "marks": 4,
      "q": "仅用二输入 NAND 门实现 F = A ⊕ B。画出逻辑图，并说明 4 个 NAND 门各自的作用。",
      "q_en": "Implement F = A ⊕ B using only two-input NAND gates. Draw the logic diagram and explain the role of each of the four NAND gates.",
      "answer": "N1 = NAND(A,B) = (AB)'；N2 = NAND(A,N1) = A' + B；\nN3 = NAND(B,N1) = A + B'；F = NAND(N2,N3) = A'B + AB' = A ⊕ B。\n作用：N1 产生 (AB)'；N2、N3 分别把 A、B 与 N1 组合；最后一个 NAND 完成 OR 并反相，得到异或。\n共 4 个二输入 NAND 门。",
      "answer_en": "N1 = NAND(A,B) = (AB)'; N2 = NAND(A,N1) = A' + B;\nN3 = NAND(B,N1) = A + B'; F = NAND(N2,N3) = A'B + AB' = A ⊕ B.\nRoles: N1 forms (AB)'; N2 and N3 combine A and B with N1; the final NAND performs an OR followed by inversion, giving XOR.\nTotal: 4 two-input NAND gates."
     }
    ]
   },
   {
    "n": 3,
    "marks": 8,
    "stem": "3. 5 位移位寄存器与循环移位（8 分）",
    "stem_en": "3. 5-bit shift register and circular shifting (8 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "一个 5 位循环左移寄存器初始内容为 10010。写出连续 5 次左移后的内容，并求循环周期。",
      "q_en": "A 5-bit circular left-shift register is initialised to 10010. List its contents after each of five left shifts and state the period.",
      "answer": "循环左移（最高位回到最低位）：\n10010 → 00101 → 01010 → 10100 → 01001 → 10010。\n5 次左移后回到初值，循环周期为 5。",
      "answer_en": "Circular left shift (MSB moves to LSB):\n10010 → 00101 → 01010 → 10100 → 01001 → 10010.\nIt returns to the initial value after 5 shifts, so the period is 5."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "设计一个 5 位通用移位寄存器，控制信号 S1S0：00 保持、01 右移、10 左移、11 并行置数。寄存器为 Q4Q3Q2Q1Q0（Q4 最高位），右移串行输入为 SI_R，左移串行输入为 SI_L，并行输入为 P4…P0。用 4 选 1 多路选择器实现，写出每个 D 触发器的 D_i 表达式。",
      "q_en": "Design a 5-bit universal shift register with controls S1S0: 00 hold, 01 shift right, 10 shift left, 11 parallel load. The register is Q4Q3Q2Q1Q0 (Q4 is the MSB), the serial input for right shift is SI_R, the serial input for left shift is SI_L, and the parallel inputs are P4…P0. Using 4-to-1 multiplexers, write the D_i expression for every D flip-flop.",
      "answer": "对 i = 1,2,3：\nD_i = S1'S0'·Q_i + S1'S0·Q_{i+1} + S1S0'·Q_{i-1} + S1S0·P_i。\n边界：\nD4 = S1'S0'·Q4 + S1'S0·SI_R + S1S0'·Q3 + S1S0·P4；\nD0 = S1'S0'·Q0 + S1'S0·Q1 + S1S0'·SI_L + S1S0·P0。\n每个 D_i 由一个 4 选 1 MUX 选择：MUX 的 00 输入接 Q_i，01 接右移来源，10 接左移来源，11 接 P_i。",
      "answer_en": "For i = 1,2,3:\nD_i = S1'S0'·Q_i + S1'S0·Q_{i+1} + S1S0'·Q_{i-1} + S1S0·P_i.\nBoundaries:\nD4 = S1'S0'·Q4 + S1'S0·SI_R + S1S0'·Q3 + S1S0·P4;\nD0 = S1'S0'·Q0 + S1'S0·Q1 + S1S0'·SI_L + S1S0·P0.\nEach D_i is selected by one 4-to-1 MUX: input 00 is Q_i, 01 is the right-shift source, 10 is the left-shift source, and 11 is P_i."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "一个 5 位环形计数器初始化为 10000。列出前 5 个状态，并说明为什么必须预置初值。",
      "q_en": "A 5-bit ring counter is initialised to 10000. List the first five states and explain why initialisation is necessary.",
      "answer": "状态序列：10000 → 01000 → 00100 → 00010 → 00001 → 10000。\n必须预置初值，因为 00000 是吸收态：全 0 时反馈仍为 0，寄存器永远停在 00000，不能自行进入有效循环。",
      "answer_en": "State sequence: 10000 → 01000 → 00100 → 00010 → 00001 → 10000.\nInitialisation is necessary because 00000 is an absorbing state: with all zeros the feedback is also zero, so the register remains stuck at 00000 and cannot enter the valid cycle by itself."
     }
    ]
   },
   {
    "n": 4,
    "marks": 12,
    "stem": "4. 全加器/全减器合并电路（12 分）\n设计一个 1 位全加/全减合并电路。输入为 A、B、C（加法时 C 为进位输入 Cin，减法时 C 为借位输入 Bin）和模式控制 M。M=0 时执行 A+B+C，输出和 S 与进位 K；M=1 时执行 A−B−C，输出差 S 与借位 K。",
    "stem_en": "4. Combined full-adder/full-subtractor circuit (12 marks)\nDesign a 1-bit combined full adder/full subtractor. The inputs are A, B, C (C is the carry-in Cin for addition and the borrow-in Bin for subtraction) and the mode control M. When M=0 the circuit computes A+B+C and outputs the sum S and carry K; when M=1 it computes A−B−C and outputs the difference S and borrow K.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "列出 16 行真值表，给出输出 S 和 K。",
      "q_en": "Complete the 16-row truth table and give the outputs S and K.",
      "answer": "真值表如下（M=0 时 K 为进位，M=1 时 K 为借位）：\n| A | B | C | M | S | K |\n| --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 1 |\n| 0 | 1 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 0 | 1 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 0 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 0 | 0 |\n| 1 | 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 1 |",
      "answer_en": "The truth table is (K is the carry when M=0 and the borrow when M=1):\n| A | B | C | M | S | K |\n| --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 1 |\n| 0 | 1 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 0 | 1 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 0 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 0 | 0 |\n| 1 | 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 1 |"
     },
     {
      "label": "b",
      "marks": 4,
      "q": "用卡诺图化简 S 和 K，写出最简与或式。",
      "q_en": "Use Karnaugh maps to simplify S and K, and write the minimal SOP expressions.",
      "answer": "S = A ⊕ B ⊕ C（S 的卡诺图是异或棋盘格，最简 SOP 为 A'B'C + A'BC' + AB'C' + ABC）。\nK 的 1 格为 m3,m5,m6,m7,m10,m12,m14,m15。分组：\nm6,m7,m14,m15 → BC；m3,m7 → A'CM；m5,m7 → A'BM；\nm10,m14 → ACM'；m12,m14 → ABM'。\n所以 K = BC + A'CM + A'BM + ACM' + ABM' = BC + (B+C)(A⊕M)。",
      "answer_en": "S = A ⊕ B ⊕ C (the S K-map is the XOR checkerboard; its minimal SOP is A'B'C + A'BC' + AB'C' + ABC).\nThe 1-cells of K are m3,m5,m6,m7,m10,m12,m14,m15. Groups:\nm6,m7,m14,m15 → BC; m3,m7 → A'CM; m5,m7 → A'BM;\nm10,m14 → ACM'; m12,m14 → ABM'.\nHence K = BC + A'CM + A'BM + ACM' + ABM' = BC + (B+C)(A⊕M)."
     },
     {
      "label": "c",
      "marks": 4,
      "q": "用异或门、与门、或门画出逻辑电路（文字描述接线）。",
      "q_en": "Draw the logic circuit using XOR, AND and OR gates (describe the wiring in words).",
      "answer": "S 支路：X1 = A ⊕ B，S = X1 ⊕ C。\nK 支路：X2 = A ⊕ M，O1 = B + C，A1 = B·C，A2 = O1·X2，K = A1 + A2。\n接线：B 与 C 接 AND 得 A1；B、C 接 OR 得 O1；A、M 接 XOR 得 X2；O1 与 X2 接 AND 得 A2；A1、A2 接 OR 得 K。\n共 3 个 XOR、2 个 AND、2 个 OR 门。",
      "answer_en": "S path: X1 = A ⊕ B, S = X1 ⊕ C.\nK path: X2 = A ⊕ M, O1 = B + C, A1 = B·C, A2 = O1·X2, K = A1 + A2.\nWiring: feed B and C to an AND gate to obtain A1; feed B and C to an OR gate to obtain O1; feed A and M to an XOR gate to obtain X2; feed O1 and X2 to an AND gate to obtain A2; feed A1 and A2 to an OR gate to obtain K.\nTotal: 3 XOR, 2 AND and 2 OR gates."
     }
    ]
   },
   {
    "n": 5,
    "marks": 8,
    "stem": "5. T 触发器时序电路分析（8 分）\n一个同步时序电路由两个 T 触发器 Q1、Q0 组成（Q1 为高位），输入为 X，激励方程为 T1 = X·Q0，T0 = X。",
    "stem_en": "5. Analysis of a T flip-flop sequential circuit (8 marks)\nA synchronous sequential circuit uses two T flip-flops Q1 and Q0 (Q1 is the MSB), with input X and excitation equations T1 = X·Q0 and T0 = X.",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "写出次态方程 Q1(t+1) 和 Q0(t+1)。",
      "q_en": "Write the next-state equations Q1(t+1) and Q0(t+1).",
      "answer": "T 触发器特性：Q(t+1) = T ⊕ Q。\n所以 Q0(t+1) = X ⊕ Q0；Q1(t+1) = Q1 ⊕ (X·Q0)。",
      "answer_en": "T flip-flop characteristic: Q(t+1) = T ⊕ Q.\nTherefore Q0(t+1) = X ⊕ Q0 and Q1(t+1) = Q1 ⊕ (X·Q0)."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "列出状态表（X=0 和 X=1 两列）。",
      "q_en": "Construct the state table with columns for X=0 and X=1.",
      "answer": "| 现态 Q1Q0 | X=0 次态 | X=1 次态 |\n| --- | --- | --- |\n| 00 | 00 | 01 |\n| 01 | 01 | 10 |\n| 10 | 10 | 11 |\n| 11 | 11 | 00 |",
      "answer_en": "| Present Q1Q0 | Next, X=0 | Next, X=1 |\n| --- | --- | --- |\n| 00 | 00 | 01 |\n| 01 | 01 | 10 |\n| 10 | 10 | 11 |\n| 11 | 11 | 00 |"
     },
     {
      "label": "c",
      "marks": 2,
      "q": "画出状态图，并说明 X=1 时电路的功能。",
      "q_en": "Draw the state diagram and state the function of the circuit when X=1.",
      "answer": "状态图：4 个状态 00、01、10、11；X=0 时每个状态画自环；X=1 时 00 → 01 → 10 → 11 → 00。\nX=1 时电路是 2 位二进制加计数器；X=0 时保持原状态。",
      "answer_en": "State diagram: four states 00, 01, 10, 11; for X=0 every state has a self-loop; for X=1 the path is 00 → 01 → 10 → 11 → 00.\nWhen X=1 the circuit is a 2-bit binary up counter; when X=0 it holds its state."
     }
    ]
   },
   {
    "n": 6,
    "marks": 8,
    "stem": "6. JK 触发器与 3 位格雷码计数器（8 分）\n用 3 个 JK 触发器 A、B、C（A 为高位）设计一个 3 位格雷码计数器，计数序列为 000→001→011→010→110→111→101→100→000。",
    "stem_en": "6. JK flip-flops and a 3-bit Gray-code counter (8 marks)\nUse three JK flip-flops A, B, C (A is the MSB) to design a 3-bit Gray-code counter with the sequence 000→001→011→010→110→111→101→100→000.",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "列出状态表，并给出每个触发器的 J、K 激励值（X 表示无关项）。",
      "q_en": "Construct the state table and give the J and K excitations of each flip-flop (X denotes a don't-care).",
      "answer": "| 现态 ABC | 次态 A+B+C+ | JA KA | JB KB | JC KC |\n| --- | --- | --- | --- | --- |\n| 000 | 001 | 0 X | 0 X | 1 X |\n| 001 | 011 | 0 X | 1 X | X 0 |\n| 011 | 010 | 0 X | X 0 | X 1 |\n| 010 | 110 | 1 X | X 0 | 0 X |\n| 110 | 111 | X 0 | X 0 | 1 X |\n| 111 | 101 | X 0 | X 1 | X 0 |\n| 101 | 100 | X 0 | 0 X | X 1 |\n| 100 | 000 | X 1 | 0 X | 0 X |",
      "answer_en": "| Present ABC | Next A+B+C+ | JA KA | JB KB | JC KC |\n| --- | --- | --- | --- | --- |\n| 000 | 001 | 0 X | 0 X | 1 X |\n| 001 | 011 | 0 X | 1 X | X 0 |\n| 011 | 010 | 0 X | X 0 | X 1 |\n| 010 | 110 | 1 X | X 0 | 0 X |\n| 110 | 111 | X 0 | X 0 | 1 X |\n| 111 | 101 | X 0 | X 1 | X 0 |\n| 101 | 100 | X 0 | 0 X | X 1 |\n| 100 | 000 | X 1 | 0 X | 0 X |"
     },
     {
      "label": "b",
      "marks": 3,
      "q": "用卡诺图求各 J、K 的最简表达式。",
      "q_en": "Use Karnaugh maps to find the minimal expressions for all J and K inputs.",
      "answer": "JA = B·C'，KA = B'·C'；\nJB = A'·C，KB = A·C；\nJC = (A⊕B)'，KC = A⊕B。\n分组要点：JA 由 010 与 110 合成 BC'；KA 由 100 与 000 合成 B'C'；JB 由 001 与 011 合成 A'C；KB 由 111 与 101 合成 AC；JC 由 000-001 得 A'B'、110-111 得 AB，合并为 (A⊕B)'；KC 由 011-010 得 A'B、101-100 得 AB'，合并为 A⊕B。注意：0→0 时 J 必须为 0，1→1 时 K 必须为 0，不能把 X 当作完全无关项。",
      "answer_en": "JA = B·C', KA = B'·C';\nJB = A'·C, KB = A·C;\nJC = (A⊕B)', KC = A⊕B.\nGrouping notes: JA from 010 and 110 gives BC'; KA from 100 and 000 gives B'C'; JB from 001 and 011 gives A'C; KB from 111 and 101 gives AC; JC from 000-001 gives A'B' and from 110-111 gives AB, combining to (A⊕B)'; KC from 011-010 gives A'B and from 101-100 gives AB', combining to A⊕B. Note: for 0→0 J must be 0, and for 1→1 K must be 0; the X entries are not completely free."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "画出电路连接（文字描述），并说明该计数器的一个特点。",
      "q_en": "Describe the circuit wiring in words and state one property of this counter.",
      "answer": "接线：A 的 J = B·C'，K = B'·C'；B 的 J = A'·C，K = A·C；C 的 J = (A⊕B)'，K = A⊕B；三个触发器共用同一个时钟。\n特点：相邻状态只有 1 位变化，是格雷码计数器；8 个状态全部使用，没有无效状态。",
      "answer_en": "Wiring: for A, J = B·C' and K = B'·C'; for B, J = A'·C and K = A·C; for C, J = (A⊕B)' and K = A⊕B; all three flip-flops share one clock.\nProperty: adjacent states differ in only one bit, so it is a Gray-code counter; all 8 states are used and there are no invalid states."
     }
    ]
   }
  ]
 },
 {
  "id": "mock2",
  "title": "期末模拟卷二（Final Mock Paper 2）",
  "title_en": "期末模拟卷二（Final Mock Paper 2）",
  "kind": "模拟",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 6,
    "stem": "1. 最小项与卡诺图（6 分）",
    "stem_en": "1. Minterms and Karnaugh maps (6 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "将 F = A'BC + AB'C' + ABC 写成最小项之和 Σm，并用卡诺图化简为最简与或式。",
      "q_en": "Write F = A'BC + AB'C' + ABC as a sum of minterms Σm, then use a Karnaugh map to obtain the minimal SOP.",
      "answer": "A'BC = m3；AB'C' = m4；ABC = m7，所以 F = Σm(3,4,7)。\n卡诺图：m3 与 m7 相邻，合并为 BC；m4 单独为 AB'C'。\n最简与或式：F = BC + AB'C'。",
      "answer_en": "A'BC = m3; AB'C' = m4; ABC = m7, so F = Σm(3,4,7).\nK-map: m3 and m7 combine to BC; m4 remains AB'C'.\nMinimal SOP: F = BC + AB'C'."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "F(A,B,C,D) = Σm(0,2,4,6,9,11,13,15)。用卡诺图求最简与或式。",
      "q_en": "F(A,B,C,D) = Σm(0,2,4,6,9,11,13,15). Use a Karnaugh map to find the minimal SOP.",
      "answer": "m0,m2,m4,m6 的共同特征是 A=0、D=0，合并为 A'D'；\nm9,m11,m13,m15 的共同特征是 A=1、D=1，合并为 AD。\n所以 F = A'D' + AD = (A⊙D)。",
      "answer_en": "m0,m2,m4,m6 share A=0 and D=0, giving A'D';\nm9,m11,m13,m15 share A=1 and D=1, giving AD.\nTherefore F = A'D' + AD = (A⊙D)."
     }
    ]
   },
   {
    "n": 2,
    "marks": 8,
    "stem": "2. 只用 NAND 门实现（8 分）",
    "stem_en": "2. NAND-only implementation (8 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "仅用二输入 NAND 门实现 F = A'B + AB'（异或）。画出逻辑图并写出各中间信号。",
      "q_en": "Implement F = A'B + AB' (XOR) using only two-input NAND gates. Draw the logic diagram and write each intermediate signal.",
      "answer": "N1 = NAND(A,B) = (AB)'；N2 = NAND(A,N1) = A' + B；\nN3 = NAND(B,N1) = A + B'；F = NAND(N2,N3) = A'B + AB' = A ⊕ B。\n共 4 个二输入 NAND 门。",
      "answer_en": "N1 = NAND(A,B) = (AB)'; N2 = NAND(A,N1) = A' + B;\nN3 = NAND(B,N1) = A + B'; F = NAND(N2,N3) = A'B + AB' = A ⊕ B.\nTotal: 4 two-input NAND gates."
     },
     {
      "label": "b",
      "marks": 4,
      "q": "仅用二输入 NAND 门实现 F = AB + C'D。画出逻辑图并统计门数。",
      "q_en": "Implement F = AB + C'D using only two-input NAND gates. Draw the logic diagram and count the gates.",
      "answer": "N1 = NAND(A,B) = (AB)'；N2 = NAND(C,C) = C'；\nN3 = NAND(N2,D) = (C'D)'；F = NAND(N1,N3) = AB + C'D。\n共 4 个二输入 NAND 门。",
      "answer_en": "N1 = NAND(A,B) = (AB)'; N2 = NAND(C,C) = C';\nN3 = NAND(N2,D) = (C'D)'; F = NAND(N1,N3) = AB + C'D.\nTotal: 4 two-input NAND gates."
     }
    ]
   },
   {
    "n": 3,
    "marks": 8,
    "stem": "3. 5 位移位寄存器与循环移位（8 分）",
    "stem_en": "3. 5-bit shift register and circular shifting (8 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "一个 5 位循环右移寄存器初始内容为 10101。写出连续 5 次右移后的内容，并求循环周期。",
      "q_en": "A 5-bit circular right-shift register is initialised to 10101. List its contents after each of five right shifts and state the period.",
      "answer": "循环右移（最低位回到最高位）：\n10101 → 11010 → 01101 → 10110 → 01011 → 10101。\n5 次右移后回到初值，循环周期为 5。",
      "answer_en": "Circular right shift (LSB moves to MSB):\n10101 → 11010 → 01101 → 10110 → 01011 → 10101.\nIt returns to the initial value after 5 shifts, so the period is 5."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "设计一个 5 位移位寄存器，控制信号为 L（置数）和 E（使能）：L=1 时并行置数；L=0、E=1 时右移；L=0、E=0 时保持。Q4 为最高位，右移串行输入为 SI。写出每个 D 触发器的 D_i 表达式。",
      "q_en": "Design a 5-bit shift register with controls L (load) and E (enable): L=1 loads in parallel; L=0,E=1 shifts right; L=0,E=0 holds. Q4 is the MSB and the serial input for right shift is SI. Write the D_i expression for each D flip-flop.",
      "answer": "对 i = 0,1,2,3：\nD_i = L·P_i + L'E·Q_{i+1} + L'E'·Q_i。\n最高位：D4 = L·P4 + L'E·SI + L'E'·Q4。\n说明：L=1 时选择 P_i；L=0,E=1 时选择右邻 Q_{i+1}（最高位选择 SI）；L=0,E=0 时选择 Q_i 保持。",
      "answer_en": "For i = 0,1,2,3:\nD_i = L·P_i + L'E·Q_{i+1} + L'E'·Q_i.\nFor the MSB: D4 = L·P4 + L'E·SI + L'E'·Q4.\nExplanation: L=1 selects P_i; L=0,E=1 selects the right neighbour Q_{i+1} (or SI for the MSB); L=0,E=0 selects Q_i to hold."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "一个 5 位左移寄存器的初值为 00000，串行输入从 Q0 进入，输入序列为 1,0,1,1,0（先入 1）。连续 5 个时钟后寄存器内容是什么？",
      "q_en": "A 5-bit left-shift register is initialised to 00000. Serial data enters at Q0 in the order 1,0,1,1,0 (1 first). What is the register content after five clock pulses?",
      "answer": "每次左移并把串行输入送入 Q0：\n00000 → 00001 → 00010 → 00101 → 01011 → 10110。\n5 个时钟后内容为 10110。",
      "answer_en": "Each clock shifts left and loads the serial bit into Q0:\n00000 → 00001 → 00010 → 00101 → 01011 → 10110.\nAfter five clocks the content is 10110."
     }
    ]
   },
   {
    "n": 4,
    "marks": 12,
    "stem": "4. 全加器/全减器合并电路（12 分）\n设计一个 1 位全加/全减合并电路。输入为 A、B、C（减法时 C 为借位输入 Bin，加法时 C 为进位输入 Cin）和模式控制 M。M=0 时执行 A−B−C，输出差 S 与借位 K；M=1 时执行 A+B+C，输出和 S 与进位 K。",
    "stem_en": "4. Combined full-adder/full-subtractor circuit (12 marks)\nDesign a 1-bit combined full adder/full subtractor. The inputs are A, B, C (C is the borrow-in Bin for subtraction and the carry-in Cin for addition) and the mode control M. When M=0 the circuit computes A−B−C and outputs the difference S and borrow K; when M=1 it computes A+B+C and outputs the sum S and carry K.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "列出 16 行真值表，给出输出 S 和 K。",
      "q_en": "Complete the 16-row truth table and give the outputs S and K.",
      "answer": "真值表如下（M=0 时 K 为借位，M=1 时 K 为进位）：\n| A | B | C | M | S | K |\n| --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 0 | 1 | 1 |\n| 0 | 1 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 0 | 1 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 0 | 0 |\n| 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 0 | 0 | 0 |\n| 1 | 1 | 0 | 1 | 0 | 1 |\n| 1 | 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 1 |",
      "answer_en": "The truth table is (K is the borrow when M=0 and the carry when M=1):\n| A | B | C | M | S | K |\n| --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 0 | 1 | 1 |\n| 0 | 1 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 0 | 1 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 0 | 0 |\n| 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 0 | 0 | 0 |\n| 1 | 1 | 0 | 1 | 0 | 1 |\n| 1 | 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 1 |"
     },
     {
      "label": "b",
      "marks": 4,
      "q": "用卡诺图化简 S 和 K，写出最简与或式。",
      "q_en": "Use Karnaugh maps to simplify S and K, and write the minimal SOP expressions.",
      "answer": "S = A ⊕ B ⊕ C（与 M 无关）。\nK 的 1 格为 m2,m4,m6,m7,m11,m13,m14,m15。分组：\nm6,m7,m14,m15 → BC；m2,m6 → A'CM'；m4,m6 → A'BM'；\nm11,m15 → ACM；m13,m15 → ABM。\n所以 K = BC + A'CM' + A'BM' + ACM + ABM = BC + (B+C)(A⊙M)。",
      "answer_en": "S = A ⊕ B ⊕ C (independent of M).\nThe 1-cells of K are m2,m4,m6,m7,m11,m13,m14,m15. Groups:\nm6,m7,m14,m15 → BC; m2,m6 → A'CM'; m4,m6 → A'BM';\nm11,m15 → ACM; m13,m15 → ABM.\nHence K = BC + A'CM' + A'BM' + ACM + ABM = BC + (B+C)(A⊙M)."
     },
     {
      "label": "c",
      "marks": 4,
      "q": "用异或门、与门、或门画出逻辑电路（文字描述接线）。",
      "q_en": "Draw the logic circuit using XOR, AND and OR gates (describe the wiring in words).",
      "answer": "S 支路：X1 = A ⊕ B，S = X1 ⊕ C。\nK 支路：X2 = A ⊙ M（同或，可用 XOR 后接 NOT），O1 = B + C，A1 = B·C，A2 = O1·X2，K = A1 + A2。\n接线：B 与 C 接 AND 得 A1；B、C 接 OR 得 O1；A、M 接 XNOR 得 X2；O1 与 X2 接 AND 得 A2；A1、A2 接 OR 得 K。",
      "answer_en": "S path: X1 = A ⊕ B, S = X1 ⊕ C.\nK path: X2 = A ⊙ M (XNOR, which can be an XOR followed by an inverter), O1 = B + C, A1 = B·C, A2 = O1·X2, K = A1 + A2.\nWiring: feed B and C to an AND gate to obtain A1; feed B and C to an OR gate to obtain O1; feed A and M to an XNOR gate to obtain X2; feed O1 and X2 to an AND gate to obtain A2; feed A1 and A2 to an OR gate to obtain K."
     }
    ]
   },
   {
    "n": 5,
    "marks": 8,
    "stem": "5. T 触发器时序电路分析（8 分）\n一个 2 位同步可逆计数器由两个 T 触发器 Q1、Q0 组成（Q1 为高位），方向控制为 D：D=0 时加计数，D=1 时减计数。激励方程为 T0 = 1，T1 = D ⊕ Q0。",
    "stem_en": "5. Analysis of a T flip-flop sequential circuit (8 marks)\nA 2-bit synchronous up/down counter uses two T flip-flops Q1 and Q0 (Q1 is the MSB) with direction control D: D=0 counts up, D=1 counts down. The excitation equations are T0 = 1 and T1 = D ⊕ Q0.",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "写出次态方程 Q1(t+1) 和 Q0(t+1)。",
      "q_en": "Write the next-state equations Q1(t+1) and Q0(t+1).",
      "answer": "T 触发器特性：Q(t+1) = T ⊕ Q。\nQ0(t+1) = 1 ⊕ Q0 = Q0'；\nQ1(t+1) = Q1 ⊕ (D ⊕ Q0)。",
      "answer_en": "T flip-flop characteristic: Q(t+1) = T ⊕ Q.\nQ0(t+1) = 1 ⊕ Q0 = Q0';\nQ1(t+1) = Q1 ⊕ (D ⊕ Q0)."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "列出状态表（D=0 和 D=1 两列）。",
      "q_en": "Construct the state table with columns for D=0 and D=1.",
      "answer": "| 现态 Q1Q0 | D=0 次态 | D=1 次态 |\n| --- | --- | --- |\n| 00 | 01 | 11 |\n| 01 | 10 | 00 |\n| 10 | 11 | 01 |\n| 11 | 00 | 10 |",
      "answer_en": "| Present Q1Q0 | Next, D=0 | Next, D=1 |\n| --- | --- | --- |\n| 00 | 01 | 11 |\n| 01 | 10 | 00 |\n| 10 | 11 | 01 |\n| 11 | 00 | 10 |"
     },
     {
      "label": "c",
      "marks": 2,
      "q": "画出状态图，并说明 D 的作用。",
      "q_en": "Draw the state diagram and explain the role of D.",
      "answer": "状态图：4 个状态 00、01、10、11。\nD=0 时沿 00→01→10→11→00 循环（加计数）；\nD=1 时沿 00→11→10→01→00 循环（减计数）。\nD 选择计数方向，电路是一个模 4 可逆计数器。",
      "answer_en": "State diagram: four states 00, 01, 10, 11.\nFor D=0 the cycle is 00→01→10→11→00 (count up);\nfor D=1 the cycle is 00→11→10→01→00 (count down).\nD selects the counting direction, so the circuit is a modulo-4 up/down counter."
     }
    ]
   },
   {
    "n": 6,
    "marks": 8,
    "stem": "6. JK 触发器与 3 位格雷码计数器（8 分）\n用 3 个 JK 触发器 A、B、C（A 为高位）设计一个 3 位格雷码计数器，计数序列为 000→100→101→111→110→010→011→001→000（上述标准格雷码序列的逆序）。",
    "stem_en": "6. JK flip-flops and a 3-bit Gray-code counter (8 marks)\nUse three JK flip-flops A, B, C (A is the MSB) to design a 3-bit Gray-code counter with the sequence 000→100→101→111→110→010→011→001→000 (the reverse of the standard Gray-code sequence).",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "列出状态表，并给出每个触发器的 J、K 激励值（X 表示无关项）。",
      "q_en": "Construct the state table and give the J and K excitations of each flip-flop (X denotes a don't-care).",
      "answer": "| 现态 ABC | 次态 A+B+C+ | JA KA | JB KB | JC KC |\n| --- | --- | --- | --- | --- |\n| 000 | 100 | 1 X | 0 X | 0 X |\n| 100 | 101 | X 0 | 0 X | 1 X |\n| 101 | 111 | X 0 | 1 X | X 0 |\n| 111 | 110 | X 0 | X 0 | X 1 |\n| 110 | 010 | X 1 | X 0 | 0 X |\n| 010 | 011 | 0 X | X 0 | 1 X |\n| 011 | 001 | 0 X | X 1 | X 0 |\n| 001 | 000 | 0 X | 0 X | X 1 |",
      "answer_en": "| Present ABC | Next A+B+C+ | JA KA | JB KB | JC KC |\n| --- | --- | --- | --- | --- |\n| 000 | 100 | 1 X | 0 X | 0 X |\n| 100 | 101 | X 0 | 0 X | 1 X |\n| 101 | 111 | X 0 | 1 X | X 0 |\n| 111 | 110 | X 0 | X 0 | X 1 |\n| 110 | 010 | X 1 | X 0 | 0 X |\n| 010 | 011 | 0 X | X 0 | 1 X |\n| 011 | 001 | 0 X | X 1 | X 0 |\n| 001 | 000 | 0 X | 0 X | X 1 |"
     },
     {
      "label": "b",
      "marks": 3,
      "q": "用卡诺图求各 J、K 的最简表达式。",
      "q_en": "Use Karnaugh maps to find the minimal expressions for all J and K inputs.",
      "answer": "JA = B'·C'，KA = B·C'；\nJB = A·C，KB = A'·C；\nJC = A ⊕ B，KC = (A⊕B)'。\n分组要点：JA 由 000 与 100 合成 B'C'；KA 由 110 与 010 合成 BC'；JB 由 101 与 111 合成 AC；KB 由 011 与 001 合成 A'C；JC 由 100-101 得 AB'、010-011 得 A'B，合并为 A⊕B；KC 由 001-000 得 A'B'、111-110 得 AB，合并为 (A⊕B)'。",
      "answer_en": "JA = B'·C', KA = B·C';\nJB = A·C, KB = A'·C;\nJC = A ⊕ B, KC = (A⊕B)'.\nGrouping notes: JA from 000 and 100 gives B'C'; KA from 110 and 010 gives BC'; JB from 101 and 111 gives AC; KB from 011 and 001 gives A'C; JC from 100-101 gives AB' and from 010-011 gives A'B, combining to A⊕B; KC from 001-000 gives A'B' and from 111-110 gives AB, combining to (A⊕B)'."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "画出电路连接（文字描述），并说明该计数器的一个特点。",
      "q_en": "Describe the circuit wiring in words and state one property of this counter.",
      "answer": "接线：A 的 J = B'·C'，K = B·C'；B 的 J = A·C，K = A'·C；C 的 J = A⊕B，K = (A⊕B)'；三个触发器共用同一个时钟。\n特点：按逆序走标准格雷码，相邻状态仍只有 1 位变化；8 个状态全部使用，没有无效状态。",
      "answer_en": "Wiring: for A, J = B'·C' and K = B·C'; for B, J = A·C and K = A'·C; for C, J = A⊕B and K = (A⊕B)'; all three flip-flops share one clock.\nProperty: it traverses the standard Gray code in reverse, so adjacent states still differ in only one bit; all 8 states are used and there are no invalid states."
     }
    ]
   }
  ]
 },
 {
  "id": "mock3",
  "title": "期末模拟卷三（Final Mock Paper 3）",
  "title_en": "期末模拟卷三（Final Mock Paper 3）",
  "kind": "模拟",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 6,
    "stem": "1. 最小项与卡诺图（6 分）",
    "stem_en": "1. Minterms and Karnaugh maps (6 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "将 F = (A ⊕ B)' + C 写成最小项之和 Σm，并用卡诺图化简为最简与或式。",
      "q_en": "Write F = (A ⊕ B)' + C as a sum of minterms Σm, then use a Karnaugh map to obtain the minimal SOP.",
      "answer": "真值表/展开可得：F = Σm(0,1,3,5,6,7)。\n卡诺图分组：m0,m1 → A'B'；m6,m7 → AB；m1,m3,m5,m7 → C。\n所以 F = A'B' + AB + C = (A⊙B) + C。",
      "answer_en": "From the truth table/expansion: F = Σm(0,1,3,5,6,7).\nK-map groups: m0,m1 → A'B'; m6,m7 → AB; m1,m3,m5,m7 → C.\nTherefore F = A'B' + AB + C = (A⊙B) + C."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "F(A,B,C,D) = Σm(0,1,2,5,8,9,10) + d(3,11,14,15)。用卡诺图求最简与或式，并指出所用的无关项。",
      "q_en": "F(A,B,C,D) = Σm(0,1,2,5,8,9,10) + d(3,11,14,15). Use a Karnaugh map to find the minimal SOP and state the don't-care terms used.",
      "answer": "m0,m1,m2 与 d3、m8,m9,m10 与 d11 可组成 8 格组：AB 行 00 与 10、所有 CD 列，得到 B'。\n剩下 m5 与 m1 组成 2 格组（A=0,C=0,D=1），得到 A'C'D。\n所以 F = B' + A'C'D。\n利用的无关项：d3、d11 被 8 格组 B' 覆盖；d14、d15 未使用。",
      "answer_en": "m0,m1,m2 together with d3, and m8,m9,m10 together with d11, form an 8-cell group covering rows AB=00 and 10 for all CD columns, giving B'.\nThe remaining m5 pairs with m1 (A=0,C=0,D=1), giving A'C'D.\nTherefore F = B' + A'C'D.\nDon't-care terms used: d3 and d11 are covered by the 8-cell group B'; d14 and d15 are unused."
     }
    ]
   },
   {
    "n": 2,
    "marks": 8,
    "stem": "2. 只用 NAND 门实现（8 分）",
    "stem_en": "2. NAND-only implementation (8 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "仅用二输入 NAND 门实现 F = A'B' + AB（同或）。画出逻辑图并统计门数。",
      "q_en": "Implement F = A'B' + AB (XNOR) using only two-input NAND gates. Draw the logic diagram and count the gates.",
      "answer": "先用 4 个 NAND 得到 XOR：N1 = NAND(A,B)；N2 = NAND(A,N1)；N3 = NAND(B,N1)；X = NAND(N2,N3) = A⊕B。\n再取反：F = NAND(X,X) = (A⊕B)' = A'B' + AB。\n共 5 个二输入 NAND 门。",
      "answer_en": "First obtain XOR with 4 NAND gates: N1 = NAND(A,B); N2 = NAND(A,N1); N3 = NAND(B,N1); X = NAND(N2,N3) = A⊕B.\nThen invert: F = NAND(X,X) = (A⊕B)' = A'B' + AB.\nTotal: 5 two-input NAND gates."
     },
     {
      "label": "b",
      "marks": 4,
      "q": "仅用二输入 NAND 门实现 F = A'B + AC。画出逻辑图并统计门数。",
      "q_en": "Implement F = A'B + AC using only two-input NAND gates. Draw the logic diagram and count the gates.",
      "answer": "N1 = NAND(A,A) = A'；N2 = NAND(N1,B) = (A'B)'；\nN3 = NAND(A,C) = (AC)'；F = NAND(N2,N3) = A'B + AC。\n共 4 个二输入 NAND 门。",
      "answer_en": "N1 = NAND(A,A) = A'; N2 = NAND(N1,B) = (A'B)';\nN3 = NAND(A,C) = (AC)'; F = NAND(N2,N3) = A'B + AC.\nTotal: 4 two-input NAND gates."
     }
    ]
   },
   {
    "n": 3,
    "marks": 8,
    "stem": "3. 5 位移位寄存器与循环移位（8 分）",
    "stem_en": "3. 5-bit shift register and circular shifting (8 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "一个 5 位循环左移寄存器初始内容为 11001。写出连续 5 次左移后的内容，并求循环周期。",
      "q_en": "A 5-bit circular left-shift register is initialised to 11001. List its contents after each of five left shifts and state the period.",
      "answer": "循环左移：\n11001 → 10011 → 00111 → 01110 → 11100 → 11001。\n5 次左移后回到初值，循环周期为 5。",
      "answer_en": "Circular left shift:\n11001 → 10011 → 00111 → 01110 → 11100 → 11001.\nIt returns to the initial value after 5 shifts, so the period is 5."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "设计一个 5 位串行输入/并行输出左移寄存器，置数控制为 L：L=1 并行置数，L=0 左移。Q4 为最高位，串行输入 SI 从 Q0 进入，并行输入为 P4…P0。写出每个 D 触发器的 D_i 表达式。",
      "q_en": "Design a 5-bit serial-in/parallel-out left-shift register with load control L: L=1 loads in parallel, L=0 shifts left. Q4 is the MSB, serial input SI enters at Q0, and the parallel inputs are P4…P0. Write the D_i expression for each D flip-flop.",
      "answer": "对 i = 1,2,3,4：D_i = L·P_i + L'·Q_{i-1}；\n最低位：D0 = L·P0 + L'·SI。\n每个 D_i 可用一个 2 选 1 MUX 实现：L=1 选 P_i，L=0 选左移来源（Q_{i-1} 或 SI）。",
      "answer_en": "For i = 1,2,3,4: D_i = L·P_i + L'·Q_{i-1};\nfor the LSB: D0 = L·P0 + L'·SI.\nEach D_i can be implemented with a 2-to-1 MUX: L=1 selects P_i, L=0 selects the left-shift source (Q_{i-1} or SI)."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "一个 5 位约翰逊计数器从 00000 开始（左移，Q0 的反馈为 Q4'）。写出前 5 个次态，并求模值。",
      "q_en": "A 5-bit Johnson counter starts from 00000 (shift left, with Q0 fed by Q4'). List the first five next states and state the modulus.",
      "answer": "00000 → 00001 → 00011 → 00111 → 01111 → 11111 → …\n继续为 11110 → 11100 → 11000 → 10000 → 00000，共 10 个状态。\n所以模值为 10（除以 10 计数器）。",
      "answer_en": "00000 → 00001 → 00011 → 00111 → 01111 → 11111 → …\nIt continues 11110 → 11100 → 11000 → 10000 → 00000, giving 10 states in total.\nTherefore the modulus is 10 (a divide-by-10 counter)."
     }
    ]
   },
   {
    "n": 4,
    "marks": 12,
    "stem": "4. 全加器/全减器合并电路（12 分）\n设计一个 1 位全加/全减合并电路。输入为 A、B、C（加法时 C 为进位输入 Cin，减法时 C 为借位输入 Bin）和模式控制 M。M=0 时执行 A+B+C，输出和 S 与进位 K；M=1 时执行 B−A−C，输出差 S 与借位 K。",
    "stem_en": "4. Combined full-adder/full-subtractor circuit (12 marks)\nDesign a 1-bit combined full adder/full subtractor. The inputs are A, B, C (C is the carry-in Cin for addition and the borrow-in Bin for subtraction) and the mode control M. When M=0 it computes A+B+C and outputs the sum S and carry K; when M=1 it computes B−A−C and outputs the difference S and borrow K.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "列出 16 行真值表，给出输出 S 和 K。",
      "q_en": "Complete the 16-row truth table and give the outputs S and K.",
      "answer": "真值表如下（M=0 时 K 为进位，M=1 时 K 为借位）：\n| A | B | C | M | S | K |\n| --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 0 | 0 |\n| 1 | 0 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 0 | 1 | 1 | 1 |\n| 1 | 0 | 1 | 0 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 0 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 0 | 0 |\n| 1 | 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 1 |",
      "answer_en": "The truth table is (K is the carry when M=0 and the borrow when M=1):\n| A | B | C | M | S | K |\n| --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 0 | 0 |\n| 1 | 0 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 0 | 1 | 1 | 1 |\n| 1 | 0 | 1 | 0 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 0 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 0 | 0 |\n| 1 | 1 | 1 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 1 |"
     },
     {
      "label": "b",
      "marks": 4,
      "q": "用卡诺图化简 S 和 K，写出最简与或式。",
      "q_en": "Use Karnaugh maps to simplify S and K, and write the minimal SOP expressions.",
      "answer": "S = A ⊕ B ⊕ C（与 M 无关）。\nK 的 1 格为 m3,m6,m9,m10,m11,m12,m14,m15。分组：\nm10,m11,m14,m15 → AC；m6,m14 → BCM'；m12,m14 → ABM'；\nm9,m11 → AB'M；m3,m11 → B'CM。\n所以 K = AC + BCM' + ABM' + AB'M + B'CM = AC + (A+C)(B⊕M)。",
      "answer_en": "S = A ⊕ B ⊕ C (independent of M).\nThe 1-cells of K are m3,m6,m9,m10,m11,m12,m14,m15. Groups:\nm10,m11,m14,m15 → AC; m6,m14 → BCM'; m12,m14 → ABM';\nm9,m11 → AB'M; m3,m11 → B'CM.\nHence K = AC + BCM' + ABM' + AB'M + B'CM = AC + (A+C)(B⊕M)."
     },
     {
      "label": "c",
      "marks": 4,
      "q": "用异或门、与门、或门画出逻辑电路（文字描述接线），并说明 M 如何影响 K。",
      "q_en": "Draw the logic circuit using XOR, AND and OR gates (describe the wiring in words), and explain how M affects K.",
      "answer": "S 支路：X1 = A ⊕ B，S = X1 ⊕ C。\nK 支路：X2 = B ⊕ M，O1 = A + C，A1 = A·C，A2 = O1·X2，K = A1 + A2。\n接线：A、B 接 XOR 得 X1；X1、C 接 XOR 得 S；B、M 接 XOR 得 X2；A、C 接 OR 得 O1；A、C 接 AND 得 A1；O1、X2 接 AND 得 A2；A1、A2 接 OR 得 K。\nM 只改变 X2，从而在“进位”和“借位”之间切换 K；S 与 M 无关。",
      "answer_en": "S path: X1 = A ⊕ B, S = X1 ⊕ C.\nK path: X2 = B ⊕ M, O1 = A + C, A1 = A·C, A2 = O1·X2, K = A1 + A2.\nWiring: feed A and B to an XOR gate to obtain X1; feed X1 and C to an XOR gate to obtain S; feed B and M to an XOR gate to obtain X2; feed A and C to an OR gate to obtain O1; feed A and C to an AND gate to obtain A1; feed O1 and X2 to an AND gate to obtain A2; feed A1 and A2 to an OR gate to obtain K.\nM changes only X2, switching K between carry and borrow; S is independent of M."
     }
    ]
   },
   {
    "n": 5,
    "marks": 8,
    "stem": "5. T 触发器时序电路分析（8 分）\n一个同步时序电路由三个 T 触发器 Q2、Q1、Q0 组成（Q2 为高位），激励方程为 T0 = Q2'，T1 = Q0，T2 = Q2 + Q1·Q0。",
    "stem_en": "5. Analysis of a T flip-flop sequential circuit (8 marks)\nA synchronous sequential circuit uses three T flip-flops Q2, Q1, Q0 (Q2 is the MSB) with excitation equations T0 = Q2', T1 = Q0 and T2 = Q2 + Q1·Q0.",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "写出次态方程 Q2(t+1)、Q1(t+1)、Q0(t+1)。",
      "q_en": "Write the next-state equations Q2(t+1), Q1(t+1) and Q0(t+1).",
      "answer": "T 触发器特性：Q(t+1) = T ⊕ Q。\nQ0(t+1) = Q0 ⊕ Q2'；\nQ1(t+1) = Q1 ⊕ Q0；\nQ2(t+1) = Q2 ⊕ (Q2 + Q1Q0) = Q2'·Q1·Q0。",
      "answer_en": "T flip-flop characteristic: Q(t+1) = T ⊕ Q.\nQ0(t+1) = Q0 ⊕ Q2';\nQ1(t+1) = Q1 ⊕ Q0;\nQ2(t+1) = Q2 ⊕ (Q2 + Q1Q0) = Q2'·Q1·Q0."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "列出完整状态表（8 个状态）。",
      "q_en": "Construct the complete state table (all 8 states).",
      "answer": "| 现态 Q2Q1Q0 | 次态 Q2+Q1+Q0+ |\n| --- | --- |\n| 000 | 001 |\n| 001 | 010 |\n| 010 | 011 |\n| 011 | 100 |\n| 100 | 000 |\n| 101 | 011 |\n| 110 | 010 |\n| 111 | 001 |",
      "answer_en": "| Present Q2Q1Q0 | Next Q2+Q1+Q0+ |\n| --- | --- |\n| 000 | 001 |\n| 001 | 010 |\n| 010 | 011 |\n| 011 | 100 |\n| 100 | 000 |\n| 101 | 011 |\n| 110 | 010 |\n| 111 | 001 |"
     },
     {
      "label": "c",
      "marks": 2,
      "q": "画出状态图，并指出该电路的有效循环和模值。",
      "q_en": "Draw the state diagram and identify the valid cycle and modulus of the circuit.",
      "answer": "状态图：主循环为 000 → 001 → 010 → 011 → 100 → 000；\n另外 101 → 011，110 → 010，111 → 001，三个无效状态最终都进入主循环。\n有效循环含 5 个状态，所以模值为 5（模 5 计数器）。",
      "answer_en": "State diagram: the main cycle is 000 → 001 → 010 → 011 → 100 → 000;\nin addition, 101 → 011, 110 → 010 and 111 → 001, so the three unused states eventually enter the main cycle.\nThe valid cycle contains 5 states, so the modulus is 5 (a modulo-5 counter)."
     }
    ]
   },
   {
    "n": 6,
    "marks": 8,
    "stem": "6. JK 触发器与 3 位格雷码计数器（8 分）\n用 3 个 JK 触发器 A、B、C（A 为高位）设计一个带使能 E 的 3 位格雷码计数器。E=0 时保持；E=1 时按 000→001→011→010→110→111→101→100→000 计数。",
    "stem_en": "6. JK flip-flops and a 3-bit Gray-code counter (8 marks)\nUse three JK flip-flops A, B, C (A is the MSB) to design a 3-bit Gray-code counter with enable E. When E=0 it holds; when E=1 it counts 000→001→011→010→110→111→101→100→000.",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "列出状态表，并给出每个触发器的 J、K 激励值（含 E=0 和 E=1 两种情况，X 表示无关项）。",
      "q_en": "Construct the state table and give the J and K excitations of each flip-flop for both E=0 and E=1 (X denotes a don't-care).",
      "answer": "状态表（E=0 保持，E=1 计数）：\n| 现态 ABC | E=0 次态 | E=1 次态 |\n| --- | --- | --- |\n| 000 | 000 | 001 |\n| 001 | 001 | 011 |\n| 011 | 011 | 010 |\n| 010 | 010 | 110 |\n| 110 | 110 | 111 |\n| 111 | 111 | 101 |\n| 101 | 101 | 100 |\n| 100 | 100 | 000 |\nE=0 时所有 J=K=0；E=1 时的激励值如下：\n| 现态 ABC | 次态 A+B+C+ | JA KA | JB KB | JC KC |\n| --- | --- | --- | --- | --- |\n| 000 | 001 | 0 X | 0 X | 1 X |\n| 001 | 011 | 0 X | 1 X | X 0 |\n| 011 | 010 | 0 X | X 0 | X 1 |\n| 010 | 110 | 1 X | X 0 | 0 X |\n| 110 | 111 | X 0 | X 0 | 1 X |\n| 111 | 101 | X 0 | X 1 | X 0 |\n| 101 | 100 | X 0 | 0 X | X 1 |\n| 100 | 000 | X 1 | 0 X | 0 X |",
      "answer_en": "State table (E=0 holds, E=1 counts):\n| Present ABC | Next, E=0 | Next, E=1 |\n| --- | --- | --- |\n| 000 | 000 | 001 |\n| 001 | 001 | 011 |\n| 011 | 011 | 010 |\n| 010 | 010 | 110 |\n| 110 | 110 | 111 |\n| 111 | 111 | 101 |\n| 101 | 101 | 100 |\n| 100 | 100 | 000 |\nFor E=0 all J=K=0; for E=1 the excitations are:\n| Present ABC | Next A+B+C+ | JA KA | JB KB | JC KC |\n| --- | --- | --- | --- | --- |\n| 000 | 001 | 0 X | 0 X | 1 X |\n| 001 | 011 | 0 X | 1 X | X 0 |\n| 011 | 010 | 0 X | X 0 | X 1 |\n| 010 | 110 | 1 X | X 0 | 0 X |\n| 110 | 111 | X 0 | X 0 | 1 X |\n| 111 | 101 | X 0 | X 1 | X 0 |\n| 101 | 100 | X 0 | 0 X | X 1 |\n| 100 | 000 | X 1 | 0 X | 0 X |"
     },
     {
      "label": "b",
      "marks": 3,
      "q": "用卡诺图求各 J、K 的最简表达式（含使能 E）。",
      "q_en": "Use Karnaugh maps to find the minimal expressions for all J and K inputs, including enable E.",
      "answer": "含 E 的卡诺图可看成两张 3 变量图：E=0 时所有格为 0；E=1 时就是标准格雷码计数器的 J/K 图。\n因此把 E=1 时的方程与 E 相与即可：\nJA = E·B·C'，KA = E·B'·C'；\nJB = E·A'·C，KB = E·A·C；\nJC = E·(A⊕B)'，KC = E·(A⊕B)。\n当 E=0 时所有 J=K=0，触发器保持。",
      "answer_en": "The K-map with E can be viewed as two 3-variable maps: all cells are 0 when E=0; when E=1 it is the standard Gray-counter J/K map.\nTherefore AND the E=1 equations with E:\nJA = E·B·C', KA = E·B'·C';\nJB = E·A'·C, KB = E·A·C;\nJC = E·(A⊕B)', KC = E·(A⊕B).\nWhen E=0 all J=K=0, so the flip-flops hold."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "画出电路连接（文字描述），并说明使能 E 的作用。",
      "q_en": "Describe the circuit wiring in words and explain the role of enable E.",
      "answer": "接线：A 的 J = E·B·C'，K = E·B'·C'；B 的 J = E·A'·C，K = E·A·C；C 的 J = E·(A⊕B)'，K = E·(A⊕B)；三个触发器共用同一个时钟。\nE 的作用：E=0 时把全部 J、K 置 0，计数器保持；E=1 时允许状态按格雷码序列变化。",
      "answer_en": "Wiring: for A, J = E·B·C' and K = E·B'·C'; for B, J = E·A'·C and K = E·A·C; for C, J = E·(A⊕B)' and K = E·(A⊕B); all three flip-flops share one clock.\nRole of E: when E=0 all J and K inputs are forced to 0, so the counter holds; when E=1 the state is allowed to advance along the Gray-code sequence."
     }
    ]
   }
  ]
 },
 {
  "id": "mock4",
  "title": "期末模拟卷四（Final Mock Paper 4）",
  "title_en": "期末模拟卷四（Final Mock Paper 4）",
  "kind": "模拟",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 5,
    "stem": "1. 最小项展开（5 分）",
    "stem_en": "1. Minterm expansion (5 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "将 F(A,B,C) = A'B'C + AB' + BC' 展开为最小项之和 Σm（A 为最高位）。",
      "q_en": "Expand F(A,B,C) = A'B'C + AB' + BC' into a sum of minterms Σm (A is the MSB).",
      "answer": "逐项展开：\n- A'B'C = m1\n- AB'：A=1, B=0，C 任意，得 m4(100)、m5(101)\n- BC'：B=1, C=0，A 任意，得 m2(010)、m6(110)\n合并去重：F = Σm(1,2,4,5,6)。",
      "answer_en": "Term by term:\n- A'B'C = m1\n- AB': A=1, B=0, C free, giving m4(100) and m5(101)\n- BC': B=1, C=0, A free, giving m2(010) and m6(110)\nUnion: F = Σm(1,2,4,5,6)."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "将 F(A,B,C,D) = (A+B'+C)(A'+C'+D)(B+C'+D') 写成 Σm 形式。",
      "q_en": "Write F(A,B,C,D) = (A+B'+C)(A'+C'+D)(B+C'+D') in Σm form.",
      "answer": "先求 F=0 的组合（任一项为 0）：\n- (A+B'+C)=0 → A=0, B=1, C=0 → m4, m5\n- (A'+C'+D)=0 → A=1, C=1, D=0 → m10, m14\n- (B+C'+D')=0 → B=0, C=1, D=1 → m3, m11\n所以 F=0 于 m3,m4,m5,m10,m11,m14，\nF = Σm(0,1,2,6,7,8,9,12,13,15)。",
      "answer_en": "First find the combinations where F=0 (any factor zero):\n- (A+B'+C)=0 → A=0, B=1, C=0 → m4, m5\n- (A'+C'+D)=0 → A=1, C=1, D=0 → m10, m14\n- (B+C'+D')=0 → B=0, C=1, D=1 → m3, m11\nThus F=0 at m3,m4,m5,m10,m11,m14, and\nF = Σm(0,1,2,6,7,8,9,12,13,15)."
     }
    ]
   },
   {
    "n": 2,
    "marks": 8,
    "stem": "2. 只用 NAND/NOR 门实现（8 分）",
    "stem_en": "2. NAND-only / NOR-only implementation (8 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "仅用二输入 NAND 门实现 F(A,B,C) = AB + B'C。用文字描述接线，写出各中间信号，并统计门数。",
      "q_en": "Implement F(A,B,C) = AB + B'C using only two-input NAND gates. Describe the wiring in words, write each intermediate signal, and count the gates.",
      "answer": "N1 = NAND(A,B) = (AB)'\nN2 = NAND(B,B) = B'\nN3 = NAND(N2,C) = (B'C)'\nF = NAND(N1,N3) = AB + B'C\n接线：A、B 接 N1；B 同时接 N2 的两个输入；N2 与 C 接 N3；N1 与 N3 接最后的 NAND，输出 F。\n共 4 个二输入 NAND 门。",
      "answer_en": "N1 = NAND(A,B) = (AB)'\nN2 = NAND(B,B) = B'\nN3 = NAND(N2,C) = (B'C)'\nF = NAND(N1,N3) = AB + B'C\nWiring: A and B to N1; B to both inputs of N2; N2 and C to N3; N1 and N3 to the final NAND whose output is F.\nTotal: 4 two-input NAND gates."
     },
     {
      "label": "b",
      "marks": 5,
      "q": "仅用二输入 NOR 门实现 F(A,B,C,D) = (A+B')(C+D')。用文字描述接线，写出各中间信号，并统计门数。",
      "q_en": "Implement F(A,B,C,D) = (A+B')(C+D') using only two-input NOR gates. Describe the wiring in words, write each intermediate signal, and count the gates.",
      "answer": "N1 = NOR(B,B) = B'\nN2 = NOR(D,D) = D'\nN3 = NOR(A,N1) = (A+B')'\nN4 = NOR(C,N2) = (C+D')'\nF = NOR(N3,N4) = (A+B')(C+D')\n接线：B 接 N1 的两个输入；D 接 N2 的两个输入；A 与 N1 接 N3；C 与 N2 接 N4；N3 与 N4 接最后的 NOR，输出 F。\n共 5 个二输入 NOR 门。",
      "answer_en": "N1 = NOR(B,B) = B'\nN2 = NOR(D,D) = D'\nN3 = NOR(A,N1) = (A+B')'\nN4 = NOR(C,N2) = (C+D')'\nF = NOR(N3,N4) = (A+B')(C+D')\nWiring: B to both inputs of N1; D to both inputs of N2; A and N1 to N3; C and N2 to N4; N3 and N4 to the final NOR whose output is F.\nTotal: 5 two-input NOR gates."
     }
    ]
   },
   {
    "n": 3,
    "marks": 3,
    "stem": "3. 寄存器移位与循环移位（3 分）\n一个 6 位寄存器初值为 101101，求下列操作后的内容。",
    "stem_en": "3. Register shifting and rotation (3 marks)\nA 6-bit register holds 101101. Find its contents after each operation below.",
    "parts": [
     {
      "label": "a",
      "marks": 1,
      "q": "循环左移 2 次。",
      "q_en": "Rotate left twice.",
      "answer": "循环左移：最高位移入最低位。\n101101 → 011011 → 110110\n结果：110110。",
      "answer_en": "Rotate left: the MSB moves into the LSB position.\n101101 → 011011 → 110110\nResult: 110110."
     },
     {
      "label": "b",
      "marks": 1,
      "q": "逻辑右移 2 次。",
      "q_en": "Logical shift right twice.",
      "answer": "逻辑右移：高位补 0。\n101101 → 010110 → 001011\n结果：001011。",
      "answer_en": "Logical right shift: zeros enter at the MSB.\n101101 → 010110 → 001011\nResult: 001011."
     },
     {
      "label": "c",
      "marks": 1,
      "q": "逻辑左移 3 次。",
      "q_en": "Logical shift left three times.",
      "answer": "逻辑左移：低位补 0，移出的高位丢弃。\n101101 → 011010 → 110100 → 101000\n结果：101000。",
      "answer_en": "Logical left shift: zeros enter at the LSB and the shifted-out MSBs are discarded.\n101101 → 011010 → 110100 → 101000\nResult: 101000."
     }
    ]
   },
   {
    "n": 4,
    "marks": 12,
    "stem": "4. 全加器/全减器与 BCD 加法器（12 分）\n图 1 的组合电路有 4 个输入 x, y, z, S 和 2 个输出 F1, F2。S=0 时电路为全加器，计算 x+y+z，F1=Sum，F2=Carry；S=1 时电路为全减器，计算 x−y−z，F1=Difference，F2=Borrow。",
    "stem_en": "4. Full adder / full subtractor and BCD adder (12 marks)\nThe combinational circuit in Figure 1 has inputs x, y, z, S and outputs F1, F2. When S=0 it is a full adder computing x+y+z with F1=Sum and F2=Carry; when S=1 it is a full subtractor computing x−y−z with F1=Difference and F2=Borrow.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "列出 16 行真值表（S, x, y, z → F1, F2）。",
      "q_en": "Give the 16-row truth table (S, x, y, z → F1, F2).",
      "answer": "全加器：Sum = x⊕y⊕z，Carry = xy + xz + yz；全减器：Difference = x⊕y⊕z，Borrow = x'y + x'z + yz。\n\n| S | x | y | z | F1 | F2 |\n| --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 1 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 1 | 0 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 0 | 1 |\n| 0 | 1 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 1 | 1 |\n| 1 | 0 | 0 | 0 | 0 | 0 |\n| 1 | 0 | 0 | 1 | 1 | 1 |\n| 1 | 0 | 1 | 0 | 1 | 1 |\n| 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 0 | 0 |\n| 1 | 1 | 1 | 0 | 0 | 0 |\n| 1 | 1 | 1 | 1 | 1 | 1 |",
      "answer_en": "Full adder: Sum = x⊕y⊕z, Carry = xy + xz + yz; full subtractor: Difference = x⊕y⊕z, Borrow = x'y + x'z + yz.\n\n| S | x | y | z | F1 | F2 |\n| --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 1 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 1 | 0 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 0 | 1 |\n| 0 | 1 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 1 | 1 |\n| 1 | 0 | 0 | 0 | 0 | 0 |\n| 1 | 0 | 0 | 1 | 1 | 1 |\n| 1 | 0 | 1 | 0 | 1 | 1 |\n| 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 0 | 0 |\n| 1 | 1 | 1 | 0 | 0 | 0 |\n| 1 | 1 | 1 | 1 | 1 | 1 |"
     },
     {
      "label": "b",
      "marks": 4,
      "q": "用卡诺图求 F1 和 F2 的最简与或式（SOP）。",
      "q_en": "Use Karnaugh maps to find the minimal SOP expressions of F1 and F2.",
      "answer": "F1 与 S 无关，是奇校验：\nF1 = x'y'z + x'yz' + xy'z' + xyz = x⊕y⊕z\nF2 的卡诺图（变量 S,x,y,z）中为 1 的格：m3, m5, m6, m7, m9, m10, m11, m15。分组：\n- m6,m7 → S'xy\n- m5,m7 → S'xz\n- m10,m11 → Sx'y\n- m9,m11 → Sx'z\n- m3,m7,m11,m15 → yz\n最简式：F2 = S'xy + S'xz + Sx'y + Sx'z + yz\n校验：S=0 时 F2 = xy + xz + yz（进位）；S=1 时 F2 = x'y + x'z + yz（借位）。",
      "answer_en": "F1 is independent of S and is the odd-parity function:\nF1 = x'y'z + x'yz' + xy'z' + xyz = x⊕y⊕z\nThe 1-cells of F2 (variables S,x,y,z) are m3, m5, m6, m7, m9, m10, m11, m15. Groups:\n- m6,m7 → S'xy\n- m5,m7 → S'xz\n- m10,m11 → Sx'y\n- m9,m11 → Sx'z\n- m3,m7,m11,m15 → yz\nMinimal SOP: F2 = S'xy + S'xz + Sx'y + Sx'z + yz\nCheck: with S=0, F2 = xy + xz + yz (carry); with S=1, F2 = x'y + x'z + yz (borrow)."
     },
     {
      "label": "c",
      "marks": 4,
      "q": "BCD 加法器：用两片 4 位二进制加法器实现一位 BCD 加法。写出校正条件与校正信号 C_out 的表达式，并用 7+8 说明两片加法器的工作过程。",
      "q_en": "BCD adder: implement one-digit BCD addition with two 4-bit binary adders. Give the correction condition and the expression for the correction signal C_out, and use 7+8 to explain how the two adders work.",
      "answer": "第一片加法器计算 P = A + B，产生进位 C4。\n校正条件：C4=1 或 P > 1001（即 P3=1 且 P2 或 P1 为 1）。\n校正信号：C_out = C4 + P3P2 + P3P1。\n第二片加法器：C_out=0 时加 0000，C_out=1 时加 0110；十进制进位由校正信号 C_out 给出（不是第二片的进位输出）。\n7+8：0111 + 1000 = 0 1111，C4=0，P3P2=1、P3P1=1，故 C_out=1，\n1111 + 0110 = 1 0101，结果为 BCD 的 0001 0101，即 15（十位 1、个位 5）。",
      "answer_en": "Adder 1 computes P = A + B and produces carry C4.\nCorrection condition: C4=1 or P > 1001 (i.e. P3=1 and (P2 or P1)=1).\nCorrection signal: C_out = C4 + P3P2 + P3P1.\nAdder 2 adds 0000 when C_out=0 and 0110 when C_out=1; the decimal carry is the correction signal C_out (not adder 2's carry-out).\n7+8: 0111 + 1000 = 0 1111, C4=0, P3P2=1 and P3P1=1, so C_out=1;\n1111 + 0110 = 1 0101, giving BCD 0001 0101 = 15 (tens 1, units 5)."
     }
    ]
   },
   {
    "n": 5,
    "marks": 10,
    "stem": "5. 时序电路分析（SR/JK/T）（10 分）\n图 2 为同步时序电路，上升沿触发。FF-A 为 JK 触发器，FF-B 为 T 触发器；输入为 X，输出为 Z。连线：JA 与 KA 均接 AND(X,B) 的输出；TB 直接接 X；Z 为 AND(A,B) 的输出。",
    "stem_en": "5. Sequential-circuit analysis (SR/JK/T) (10 marks)\nFigure 2 is a synchronous rising-edge-triggered circuit. FF-A is a JK flip-flop and FF-B is a T flip-flop; X is the input and Z is the output. Wiring: JA and KA are both driven by AND(X,B); TB is tied to X; Z is the output of AND(A,B).",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "写出 JA、KA、TB、Z 的表达式，以及次态方程 A+、B+。",
      "q_en": "Write the expressions for JA, KA, TB, Z and the next-state equations A+, B+.",
      "answer": "JA = KA = X·B；TB = X；Z = A·B。\nJK 特性：A+ = JA·A' + KA'·A = XB·A' + (XB)'·A = A ⊕ (X·B)。\nT 特性：B+ = B ⊕ TB = B ⊕ X。\n所以 A+ = A⊕(X·B)，B+ = B⊕X，Z = A·B。",
      "answer_en": "JA = KA = X·B; TB = X; Z = A·B.\nJK characteristic: A+ = JA·A' + KA'·A = XB·A' + (XB)'·A = A ⊕ (X·B).\nT characteristic: B+ = B ⊕ TB = B ⊕ X.\nHence A+ = A⊕(X·B), B+ = B⊕X, Z = A·B."
     },
     {
      "label": "b",
      "marks": 5,
      "q": "列出完整状态表（含各触发器激励与输出）。",
      "q_en": "Give the complete state table, including the flip-flop excitations and the output.",
      "answer": "| X | A | B | A+ | B+ | JA | KA | TB | Z |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 |",
      "answer_en": "| X | A | B | A+ | B+ | JA | KA | TB | Z |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 |"
     },
     {
      "label": "c",
      "marks": 2,
      "q": "画出状态图（弧标签为 X/Z），并说明电路功能。",
      "q_en": "Draw the state diagram (arc labels X/Z) and state the function of the circuit.",
      "answer": "状态图：4 个状态 00、01、10、11。\nX=0：每个状态自环，Z=0（状态 11 时 Z=1）。\nX=1：00 → 01（Z=0），01 → 10（Z=0），10 → 11（Z=0），11 → 00（Z=1）。\n功能：X=1 时为 2 位二进制加计数器；X=0 时保持状态；Z 在 11 时为 1，可作进位/终端计数。",
      "answer_en": "State diagram: four states 00, 01, 10, 11.\nX=0: every state has a self-loop, Z=0 (Z=1 in state 11).\nX=1: 00 → 01 (Z=0), 01 → 10 (Z=0), 10 → 11 (Z=0), 11 → 00 (Z=1).\nFunction: when X=1 it is a 2-bit binary up counter; when X=0 it holds; Z is 1 in state 11 (carry / terminal count)."
     }
    ]
   },
   {
    "n": 6,
    "marks": 12,
    "stem": "6. 格雷码计数器（12 分）\n用 3 个 JK 触发器 A、B、C（A 为最高位）和方向控制 Y 设计 3 位格雷码加/减计数器。Y=1 时按 000→001→011→010→110→111→101→100→000 递增；Y=0 时按相反方向递减。",
    "stem_en": "6. Gray-code counter (12 marks)\nUse three JK flip-flops A, B, C (A is the MSB) and direction control Y to design a 3-bit up/down Gray-code counter. For Y=1 the sequence is 000→001→011→010→110→111→101→100→000; for Y=0 the sequence runs in the reverse direction.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "列出 16 行状态表（Y, ABC → A+B+C+）。",
      "q_en": "Give the 16-row state table (Y, ABC → A+B+C+).",
      "answer": "| Y | A | B | C | A+ | B+ | C+ |\n| --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 1 | 0 | 0 | 1 |\n| 0 | 0 | 1 | 0 | 0 | 1 | 1 |\n| 0 | 1 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 1 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 | 1 | 1 |\n| 1 | 0 | 1 | 1 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 1 | 0 | 1 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 0 | 0 | 0 | 0 |",
      "answer_en": "| Y | A | B | C | A+ | B+ | C+ |\n| --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 1 | 0 | 0 | 1 |\n| 0 | 0 | 1 | 0 | 0 | 1 | 1 |\n| 0 | 1 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 1 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 | 1 | 1 |\n| 1 | 0 | 1 | 1 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 1 | 0 | 1 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 0 | 0 | 0 | 0 |"
     },
     {
      "label": "b",
      "marks": 6,
      "q": "不列激励表，直接用 JK 激励规则和卡诺图求 JA、KA、JB、KB、JC、KC 的最简与或式。",
      "q_en": "Without an excitation table, use the JK excitation rules and Karnaugh maps to find the minimal SOP expressions for JA, KA, JB, KB, JC and KC.",
      "answer": "JK 激励规则：0→0 取 J=0, K=X；0→1 取 J=1, K=X；1→0 取 J=X, K=1；1→1 取 J=X, K=0。\n把每个触发器的 1 格与 X 格填入 4 变量卡诺图（变量 Y,A,B,C），按相邻格分组化简：\nJA = Y'·B'·C' + Y·B·C'\nKA = Y'·B·C' + Y·B'·C'\nJB = Y'·A·C + Y·A'·C\nKB = Y'·A'·C + Y·A·C\nJC = Y'·A'·B + Y'·A·B' + Y·A'·B' + Y·A·B\nKC = Y'·A'·B' + Y'·A·B + Y·A'·B + Y·A·B'\n（各 X 项按最有利于化简的方向取 0 或 1；上式为最简与或式。）",
      "answer_en": "JK excitation rules: 0→0 gives J=0, K=X; 0→1 gives J=1, K=X; 1→0 gives J=X, K=1; 1→1 gives J=X, K=0.\nPlot the 1-cells and X-cells of each flip-flop on a 4-variable K-map (variables Y,A,B,C) and group adjacent cells:\nJA = Y'·B'·C' + Y·B·C'\nKA = Y'·B·C' + Y·B'·C'\nJB = Y'·A·C + Y·A'·C\nKB = Y'·A'·C + Y·A·C\nJC = Y'·A'·B + Y'·A·B' + Y·A'·B' + Y·A·B\nKC = Y'·A'·B' + Y'·A·B + Y·A'·B + Y·A·B'\n(Each X is taken as 0 or 1 in the direction that simplifies the expression; the expressions above are minimal SOP forms.)"
     },
     {
      "label": "c",
      "marks": 2,
      "q": "若当前状态 ABC=011，Y=0，求次态及六个激励输入值。",
      "q_en": "If the present state is ABC=011 and Y=0, find the next state and the six excitation inputs.",
      "answer": "Y=0 时递减，011 的前一状态为 001。\n六个激励：JA=0，KA=0，JB=0，KB=1，JC=1，KC=0。",
      "answer_en": "With Y=0 the counter counts down, so the state before 011 is 001.\nExcitations: JA=0, KA=0, JB=0, KB=1, JC=1, KC=0."
     }
    ]
   }
  ]
 },
 {
  "id": "mock5",
  "title": "期末模拟卷五（Final Mock Paper 5）",
  "title_en": "期末模拟卷五（Final Mock Paper 5）",
  "kind": "模拟",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 5,
    "stem": "1. 最小项展开（5 分）",
    "stem_en": "1. Minterm expansion (5 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "将 F(A,B,C) = AB + A'C + B'C' 展开为最小项之和 Σm（A 为最高位）。",
      "q_en": "Expand F(A,B,C) = AB + A'C + B'C' into a sum of minterms Σm (A is the MSB).",
      "answer": "逐项展开：\n- AB = m6(110), m7(111)\n- A'C = m1(001), m3(011)\n- B'C'：B=0, C=0，A 任意 → m0(000), m4(100)\n合并：F = Σm(0,1,3,4,6,7)。",
      "answer_en": "Term by term:\n- AB = m6(110), m7(111)\n- A'C = m1(001), m3(011)\n- B'C': B=0, C=0, A free → m0(000), m4(100)\nUnion: F = Σm(0,1,3,4,6,7)."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "将 F(A,B,C,D) = (A+B'+D)(A'+B+C)(B'+C'+D') 写成 Σm 形式。",
      "q_en": "Write F(A,B,C,D) = (A+B'+D)(A'+B+C)(B'+C'+D') in Σm form.",
      "answer": "先求 F=0 的组合：\n- (A+B'+D)=0 → A=0, B=1, D=0 → m4, m6\n- (A'+B+C)=0 → A=1, B=0, C=0 → m8, m9\n- (B'+C'+D')=0 → B=1, C=1, D=1 → m7, m15\n所以 F=0 于 m4,m6,m7,m8,m9,m15，\nF = Σm(0,1,2,3,5,10,11,12,13,14)。",
      "answer_en": "First find where F=0:\n- (A+B'+D)=0 → A=0, B=1, D=0 → m4, m6\n- (A'+B+C)=0 → A=1, B=0, C=0 → m8, m9\n- (B'+C'+D')=0 → B=1, C=1, D=1 → m7, m15\nThus F=0 at m4,m6,m7,m8,m9,m15, and\nF = Σm(0,1,2,3,5,10,11,12,13,14)."
     }
    ]
   },
   {
    "n": 2,
    "marks": 8,
    "stem": "2. 只用 NAND/NOR 门实现（8 分）",
    "stem_en": "2. NAND-only / NOR-only implementation (8 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "仅用二输入 NAND 门实现 F(A,B) = A'B + AB'（异或）。用文字描述接线并统计门数。",
      "q_en": "Implement F(A,B) = A'B + AB' (XOR) using only two-input NAND gates. Describe the wiring and count the gates.",
      "answer": "N1 = NAND(A,B) = (AB)'\nN2 = NAND(A,N1) = (A·(AB)')' = A' + B\nN3 = NAND(B,N1) = (B·(AB)')' = A + B'\nF = NAND(N2,N3) = ((A'+B)(A+B'))' = A'B + AB'\n接线：A、B 接 N1；A 与 N1 接 N2；B 与 N1 接 N3；N2、N3 接最后的 NAND，输出 F。\n共 4 个二输入 NAND 门。",
      "answer_en": "N1 = NAND(A,B) = (AB)'\nN2 = NAND(A,N1) = (A·(AB)')' = A' + B\nN3 = NAND(B,N1) = (B·(AB)')' = A + B'\nF = NAND(N2,N3) = ((A'+B)(A+B'))' = (A'B' + AB)' = A'B + AB'\nWiring: A and B to N1; A and N1 to N2; B and N1 to N3; N2 and N3 to the final NAND, output F.\nTotal: 4 two-input NAND gates."
     },
     {
      "label": "b",
      "marks": 5,
      "q": "仅用二输入 NOR 门实现 F(A,B,C,D) = (A+B)(C+D)。用文字描述接线，写出各中间信号，并统计门数。",
      "q_en": "Implement F(A,B,C,D) = (A+B)(C+D) using only two-input NOR gates. Describe the wiring, write each intermediate signal, and count the gates.",
      "answer": "N1 = NOR(A,B) = (A+B)'\nN2 = NOR(C,D) = (C+D)'\nF = NOR(N1,N2) = ((A+B)' + (C+D)')' = (A+B)(C+D)\n接线：A、B 接 N1 的两个输入；C、D 接 N2；N1、N2 接第三个 NOR，输出 F。\n共 3 个二输入 NOR 门。",
      "answer_en": "N1 = NOR(A,B) = (A+B)'\nN2 = NOR(C,D) = (C+D)'\nF = NOR(N1,N2) = ((A+B)' + (C+D)')' = (A+B)(C+D)\nWiring: A and B to N1; C and D to N2; N1 and N2 to a third NOR whose output is F.\nTotal: 3 two-input NOR gates."
     }
    ]
   },
   {
    "n": 3,
    "marks": 3,
    "stem": "3. 寄存器移位与循环移位（3 分）\n一个 8 位寄存器初值为 11010110，求下列操作后的内容。",
    "stem_en": "3. Register shifting and rotation (3 marks)\nAn 8-bit register holds 11010110. Find its contents after each operation below.",
    "parts": [
     {
      "label": "a",
      "marks": 1,
      "q": "循环右移 3 次。",
      "q_en": "Rotate right three times.",
      "answer": "循环右移：最低位移入最高位。\n11010110 → 01101011 → 10110101 → 11011010\n结果：11011010。",
      "answer_en": "Rotate right: the LSB moves into the MSB position.\n11010110 → 01101011 → 10110101 → 11011010\nResult: 11011010."
     },
     {
      "label": "b",
      "marks": 1,
      "q": "逻辑左移 2 次。",
      "q_en": "Logical shift left twice.",
      "answer": "逻辑左移：低位补 0，移出的高位丢弃。\n11010110 → 10101100 → 01011000\n结果：01011000。",
      "answer_en": "Logical left shift: zeros enter at the LSB, shifted-out MSBs are discarded.\n11010110 → 10101100 → 01011000\nResult: 01011000."
     },
     {
      "label": "c",
      "marks": 1,
      "q": "算术右移 2 次。",
      "q_en": "Arithmetic shift right twice.",
      "answer": "算术右移：符号位（1）保持不变并右移。\n11010110 → 11101011 → 11110101\n结果：11110101。",
      "answer_en": "Arithmetic right shift: the sign bit (1) is replicated.\n11010110 → 11101011 → 11110101\nResult: 11110101."
     }
    ]
   },
   {
    "n": 4,
    "marks": 12,
    "stem": "4. 全加器/全减器与 BCD 加法器（12 分）\n图 1 为 1 位全加器：输入 x, y, z（z 为进位输入），输出 Sum 与 Carry。",
    "stem_en": "4. Full adder / full subtractor and BCD adder (12 marks)\nFigure 1 is a 1-bit full adder: inputs x, y, z (z is the carry-in), outputs Sum and Carry.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "列出全加器的 8 行真值表。",
      "q_en": "Give the 8-row truth table of the full adder.",
      "answer": "| x | y | z | Sum | Carry |\n| --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 0 | 1 |\n| 1 | 1 | 1 | 1 | 1 |",
      "answer_en": "| x | y | z | Sum | Carry |\n| --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 0 | 1 |\n| 1 | 1 | 1 | 1 | 1 |"
     },
     {
      "label": "b",
      "marks": 4,
      "q": "用卡诺图求 Sum 和 Carry 的最简与或式。",
      "q_en": "Use Karnaugh maps to find the minimal SOP expressions of Sum and Carry.",
      "answer": "Sum 的 1 格为 m1,m2,m4,m7（棋盘格，不能合并）：\nSum = x'y'z + x'yz' + xy'z' + xyz = x⊕y⊕z\nCarry 的 1 格为 m3,m5,m6,m7：\n- m6,m7 → xy\n- m5,m7 → xz\n- m3,m7 → yz\nCarry = xy + xz + yz",
      "answer_en": "The 1-cells of Sum are m1,m2,m4,m7 (checkerboard, no grouping):\nSum = x'y'z + x'yz' + xy'z' + xyz = x⊕y⊕z\nThe 1-cells of Carry are m3,m5,m6,m7:\n- m6,m7 → xy\n- m5,m7 → xz\n- m3,m7 → yz\nCarry = xy + xz + yz"
     },
     {
      "label": "c",
      "marks": 4,
      "q": "用两片 4 位二进制加法器实现一位 BCD 加法器。说明为什么需要校正、写出校正条件，并用 6+7 演示计算过程。",
      "q_en": "Implement a one-digit BCD adder with two 4-bit binary adders. Explain why correction is needed, give the correction condition, and use 6+7 to demonstrate the calculation.",
      "answer": "二进制加法器的结果 1010～1111（10～15）在 BCD 中非法，且和超过 9 时会产生错误的进位，因此必须加 6（0110）跳过 6 个非法码。\n校正条件：C4=1 或 P > 1001，即 C_out = C4 + P3P2 + P3P1。\n6+7：0110 + 0111 = 0 1101（C4=0，P=1101>1001）→ C_out=1，\n1101 + 0110 = 1 0011，结果为 BCD 的 0001 0011，即 13。",
      "answer_en": "Binary sums 1010–1111 (10–15) are invalid in BCD and a carry is lost when the sum exceeds 9, so 6 (0110) must be added to skip the six invalid codes.\nCorrection condition: C4=1 or P > 1001, i.e. C_out = C4 + P3P2 + P3P1.\n6+7: 0110 + 0111 = 0 1101 (C4=0, P=1101>1001) → C_out=1;\n1101 + 0110 = 1 0011, which is BCD 0001 0011 = 13."
     }
    ]
   },
   {
    "n": 5,
    "marks": 10,
    "stem": "5. 时序电路分析（SR/JK/T）（10 分）\n图 2 为同步时序电路，上升沿触发。FF-A 为 SR 触发器，FF-B 为 JK 触发器；输入 X，输出 Z。连线：SA 为 OR(AND(X,B), AND(X',A',B')) 的输出；RA 为 XOR(X,B) 的输出；JB 为 XOR(X,A) 的输出；KB 为 XOR(X,A) 取反；Z 为 AND(A,B) 的输出。",
    "stem_en": "5. Sequential-circuit analysis (SR/JK/T) (10 marks)\nFigure 2 is a synchronous rising-edge-triggered circuit. FF-A is an SR flip-flop and FF-B is a JK flip-flop; X is the input and Z is the output. Wiring: SA = OR(AND(X,B), AND(X',A',B')); RA = XOR(X,B); JB = XOR(X,A); KB = NOT XOR(X,A); Z = AND(A,B).",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "用 SR 与 JK 的特性方程证明 A+ = (X⊕B)'、B+ = X⊕A，并写出 Z。",
      "q_en": "Using the SR and JK characteristic equations, show that A+ = (X⊕B)' and B+ = X⊕A, and write Z.",
      "answer": "SR 特性：A+ = SA + RA'·A。\nSA = XB + X'A'B'，RA = X⊕B，且 (X⊕B)' = XB + X'B'。\nA+ = XB + X'A'B' + (XB + X'B')A = XB + X'A'B' + XAB + X'B'A = XB(1+A) + X'B'(A' + A) = XB + X'B' = (X⊕B)'。\nJK 特性：B+ = JB·B' + KB'·B = (X⊕A)B' + (X⊕A)B = X⊕A。\nZ = A·B。",
      "answer_en": "SR characteristic: A+ = SA + RA'·A.\nSA = XB + X'A'B', RA = X⊕B, and (X⊕B)' = XB + X'B'.\nA+ = XB + X'A'B' + (XB + X'B')A = XB + X'A'B' + XAB + X'B'A = XB(1+A) + X'B'(A' + A) = XB + X'B' = (X⊕B)'.\nJK characteristic: B+ = JB·B' + KB'·B = (X⊕A)B' + (X⊕A)B = X⊕A.\nZ = A·B."
     },
     {
      "label": "b",
      "marks": 5,
      "q": "列出完整状态表（含各触发器激励与输出）。",
      "q_en": "Give the complete state table, including the flip-flop excitations and the output.",
      "answer": "| X | A | B | A+ | B+ | SA | RA | JB | KB | Z |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 0 |\n| 1 | 0 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 |",
      "answer_en": "| X | A | B | A+ | B+ | SA | RA | JB | KB | Z |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 0 |\n| 1 | 0 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 |"
     },
     {
      "label": "c",
      "marks": 2,
      "q": "画出状态图（弧标签为 X/Z）。",
      "q_en": "Draw the state diagram (arc labels X/Z).",
      "answer": "状态图：4 个状态 00、01、11、10，Z 只在状态 11 为 1（Z=AB）。\nX=1（递增）：00 → 01 (Z=0)，01 → 11 (Z=0)，11 → 10 (Z=1)，10 → 00 (Z=0)。\nX=0（递减）：00 → 10 (Z=0)，10 → 11 (Z=0)，11 → 01 (Z=1)，01 → 00 (Z=0)。",
      "answer_en": "State diagram: four states 00, 01, 11, 10; Z=1 only in state 11 (Z=AB).\nX=1 (up): 00 → 01 (Z=0), 01 → 11 (Z=0), 11 → 10 (Z=1), 10 → 00 (Z=0).\nX=0 (down): 00 → 10 (Z=0), 10 → 11 (Z=0), 11 → 01 (Z=1), 01 → 00 (Z=0)."
     }
    ]
   },
   {
    "n": 6,
    "marks": 12,
    "stem": "6. 格雷码计数器（12 分）\n用 3 个 T 触发器 A、B、C（A 为最高位）和计数使能 U 设计 3 位格雷码计数器。U=1 时按 000→001→011→010→110→111→101→100→000 递增；U=0 时保持状态。",
    "stem_en": "6. Gray-code counter (12 marks)\nUse three T flip-flops A, B, C (A is the MSB) and count enable U to design a 3-bit Gray-code counter. For U=1 the sequence is 000→001→011→010→110→111→101→100→000; for U=0 the state is held.",
    "parts": [
     {
      "label": "a",
      "marks": 5,
      "q": "列出 16 行状态表（U, ABC → A+B+C+）。",
      "q_en": "Give the 16-row state table (U, ABC → A+B+C+).",
      "answer": "| U | A | B | C | A+ | B+ | C+ |\n| --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 0 | 0 | 1 |\n| 0 | 0 | 1 | 1 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 1 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 0 | 0 |\n| 1 | 0 | 0 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 | 1 | 1 |\n| 1 | 0 | 1 | 1 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 1 | 0 | 1 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 0 | 0 | 0 | 0 |",
      "answer_en": "| U | A | B | C | A+ | B+ | C+ |\n| --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 | 0 | 0 | 1 |\n| 0 | 0 | 1 | 1 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 1 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 0 | 0 |\n| 1 | 0 | 0 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 | 1 | 1 |\n| 1 | 0 | 1 | 1 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 1 | 0 | 1 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 0 | 0 | 0 | 0 |"
     },
     {
      "label": "b",
      "marks": 5,
      "q": "用卡诺图求 TA、TB、TC 的最简与或式。",
      "q_en": "Use Karnaugh maps to find the minimal SOP expressions for TA, TB and TC.",
      "answer": "T 触发器：T = Q ⊕ Q+，U=0 时 T=0。\n卡诺图（变量 U,A,B,C）分组化简得：\nTA = U·A'·B·C' + U·A·B'·C'\nTB = U·A'·B'·C + U·A·B·C\nTC = U·A'·B'·C' + U·A'·B·C + U·A·B'·C + U·A·B·C'\n等价形式：TA = U·C'·(A⊕B)，TB = U·C·(A⊕B)'，TC = U·(A⊕B⊕C)'。",
      "answer_en": "T flip-flop: T = Q ⊕ Q+, and T=0 when U=0.\nK-map grouping (variables U,A,B,C) gives:\nTA = U·A'·B·C' + U·A·B'·C'\nTB = U·A'·B'·C + U·A·B·C\nTC = U·A'·B'·C' + U·A'·B·C + U·A·B'·C + U·A·B·C'\nEquivalent forms: TA = U·C'·(A⊕B), TB = U·C·(A⊕B)', TC = U·(A⊕B⊕C)'."
     },
     {
      "label": "c",
      "marks": 2,
      "q": "若当前状态 ABC=100，U=1，求次态及 TA、TB、TC。",
      "q_en": "If the present state is ABC=100 and U=1, find the next state and TA, TB, TC.",
      "answer": "U=1 时递增，100 之后为 000。\n激励：TA=1，TB=0，TC=0。",
      "answer_en": "With U=1 the counter counts up, so the next state after 100 is 000.\nExcitations: TA=1, TB=0, TC=0."
     }
    ]
   }
  ]
 },
 {
  "id": "mock6",
  "title": "期末模拟卷六（Final Mock Paper 6）",
  "title_en": "期末模拟卷六（Final Mock Paper 6）",
  "kind": "模拟",
  "minutes": 120,
  "total": 50,
  "questions": [
   {
    "n": 1,
    "marks": 5,
    "stem": "1. 最小项展开（5 分）",
    "stem_en": "1. Minterm expansion (5 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 2,
      "q": "将 F(A,B,C) = AB + A'B'C' + BC' 展开为最小项之和 Σm（A 为最高位）。",
      "q_en": "Expand F(A,B,C) = AB + A'B'C' + BC' into a sum of minterms Σm (A is the MSB).",
      "answer": "逐项展开：\n- AB = m6(110), m7(111)\n- A'B'C' = m0(000)\n- BC'：B=1, C=0，A 任意 → m2(010), m6(110)\n合并：F = Σm(0,2,6,7)。",
      "answer_en": "Term by term:\n- AB = m6(110), m7(111)\n- A'B'C' = m0(000)\n- BC': B=1, C=0, A free → m2(010), m6(110)\nUnion: F = Σm(0,2,6,7)."
     },
     {
      "label": "b",
      "marks": 3,
      "q": "将 F(A,B,C,D) = (A'+B+D)(A+B'+C')(B'+C+D') 写成 Σm 形式。",
      "q_en": "Write F(A,B,C,D) = (A'+B+D)(A+B'+C')(B'+C+D') in Σm form.",
      "answer": "先求 F=0 的组合：\n- (A'+B+D)=0 → A=1, B=0, D=0 → m8, m10\n- (A+B'+C')=0 → A=0, B=1, C=1 → m6, m7\n- (B'+C+D')=0 → B=1, C=0, D=1 → m5, m13\n所以 F=0 于 m5,m6,m7,m8,m10,m13，\nF = Σm(0,1,2,3,4,9,11,12,14,15)。",
      "answer_en": "First find where F=0:\n- (A'+B+D)=0 → A=1, B=0, D=0 → m8, m10\n- (A+B'+C')=0 → A=0, B=1, C=1 → m6, m7\n- (B'+C+D')=0 → B=1, C=0, D=1 → m5, m13\nThus F=0 at m5,m6,m7,m8,m10,m13, and\nF = Σm(0,1,2,3,4,9,11,12,14,15)."
     }
    ]
   },
   {
    "n": 2,
    "marks": 8,
    "stem": "2. 只用 NAND/NOR 门实现（8 分）",
    "stem_en": "2. NAND-only / NOR-only implementation (8 marks)",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "仅用二输入 NAND 门实现 F(A,B,C) = A'B' + AC。用文字描述接线，写出各中间信号，并统计门数。",
      "q_en": "Implement F(A,B,C) = A'B' + AC using only two-input NAND gates. Describe the wiring, write each intermediate signal, and count the gates.",
      "answer": "N1 = NAND(A,A) = A'\nN2 = NAND(B,B) = B'\nN3 = NAND(N1,N2) = (A'B')'\nN4 = NAND(A,C) = (AC)'\nF = NAND(N3,N4) = A'B' + AC\n接线：A 接 N1 的两输入；B 接 N2 的两输入；N1、N2 接 N3；A、C 接 N4；N3、N4 接最后的 NAND，输出 F。\n共 5 个二输入 NAND 门。",
      "answer_en": "N1 = NAND(A,A) = A'\nN2 = NAND(B,B) = B'\nN3 = NAND(N1,N2) = (A'B')'\nN4 = NAND(A,C) = (AC)'\nF = NAND(N3,N4) = A'B' + AC\nWiring: A to both inputs of N1; B to both inputs of N2; N1,N2 to N3; A,C to N4; N3,N4 to the final NAND, output F.\nTotal: 5 two-input NAND gates."
     },
     {
      "label": "b",
      "marks": 5,
      "q": "仅用二输入 NOR 门实现 F(A,B,C,D) = (A+B')(C'+D)。用文字描述接线，写出各中间信号，并统计门数。",
      "q_en": "Implement F(A,B,C,D) = (A+B')(C'+D) using only two-input NOR gates. Describe the wiring, write each intermediate signal, and count the gates.",
      "answer": "N1 = NOR(B,B) = B'\nN2 = NOR(C,C) = C'\nN3 = NOR(A,N1) = (A+B')'\nN4 = NOR(N2,D) = (C'+D)'\nF = NOR(N3,N4) = (A+B')(C'+D)\n接线：B 接 N1 两输入；C 接 N2 两输入；A 与 N1 接 N3；N2 与 D 接 N4；N3、N4 接最后的 NOR，输出 F。\n共 5 个二输入 NOR 门。",
      "answer_en": "N1 = NOR(B,B) = B'\nN2 = NOR(C,C) = C'\nN3 = NOR(A,N1) = (A+B')'\nN4 = NOR(N2,D) = (C'+D)'\nF = NOR(N3,N4) = (A+B')(C'+D)\nWiring: B to both inputs of N1; C to both inputs of N2; A and N1 to N3; N2 and D to N4; N3,N4 to the final NOR, output F.\nTotal: 5 two-input NOR gates."
     }
    ]
   },
   {
    "n": 3,
    "marks": 3,
    "stem": "3. 寄存器移位与循环移位（3 分）\n一个 7 位寄存器初值为 1001101，求下列操作后的内容。",
    "stem_en": "3. Register shifting and rotation (3 marks)\nA 7-bit register holds 1001101. Find its contents after each operation below.",
    "parts": [
     {
      "label": "a",
      "marks": 1,
      "q": "循环左移 3 次。",
      "q_en": "Rotate left three times.",
      "answer": "循环左移：最高位移入最低位。\n1001101 → 0011011 → 0110110 → 1101100\n结果：1101100。",
      "answer_en": "Rotate left: the MSB moves into the LSB position.\n1001101 → 0011011 → 0110110 → 1101100\nResult: 1101100."
     },
     {
      "label": "b",
      "marks": 1,
      "q": "逻辑右移 3 次。",
      "q_en": "Logical shift right three times.",
      "answer": "逻辑右移：高位补 0。\n1001101 → 0100110 → 0010011 → 0001001\n结果：0001001。",
      "answer_en": "Logical right shift: zeros enter at the MSB.\n1001101 → 0100110 → 0010011 → 0001001\nResult: 0001001."
     },
     {
      "label": "c",
      "marks": 1,
      "q": "算术右移 2 次。",
      "q_en": "Arithmetic shift right twice.",
      "answer": "算术右移：符号位（1）保持不变。\n1001101 → 1100110 → 1110011\n结果：1110011。",
      "answer_en": "Arithmetic right shift: the sign bit (1) is replicated.\n1001101 → 1100110 → 1110011\nResult: 1110011."
     }
    ]
   },
   {
    "n": 4,
    "marks": 12,
    "stem": "4. 全加器/全减器与 BCD 加法器（12 分）\n图 1 为 1 位全减器：输入 x, y, z（z 为借位输入），输出 Difference 与 Borrow，计算 x−y−z。",
    "stem_en": "4. Full adder / full subtractor and BCD adder (12 marks)\nFigure 1 is a 1-bit full subtractor: inputs x, y, z (z is the borrow-in), outputs Difference and Borrow, computing x−y−z.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "列出全减器的 8 行真值表。",
      "q_en": "Give the 8-row truth table of the full subtractor.",
      "answer": "| x | y | z | Difference | Borrow |\n| --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 1 | 1 |\n| 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 0 | 0 |\n| 1 | 1 | 1 | 1 | 1 |",
      "answer_en": "| x | y | z | Difference | Borrow |\n| --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 1 | 1 |\n| 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 0 |\n| 1 | 1 | 0 | 0 | 0 |\n| 1 | 1 | 1 | 1 | 1 |"
     },
     {
      "label": "b",
      "marks": 4,
      "q": "用卡诺图求 Difference 和 Borrow 的最简与或式。",
      "q_en": "Use Karnaugh maps to find the minimal SOP expressions of Difference and Borrow.",
      "answer": "Difference 的 1 格为 m1,m2,m4,m7（棋盘格，不能合并）：\nDifference = x'y'z + x'yz' + xy'z' + xyz = x⊕y⊕z\nBorrow 的 1 格为 m1,m2,m3,m7：\n- m2,m3 → x'y\n- m1,m3 → x'z\n- m3,m7 → yz\nBorrow = x'y + x'z + yz",
      "answer_en": "The 1-cells of Difference are m1,m2,m4,m7 (checkerboard, no grouping):\nDifference = x'y'z + x'yz' + xy'z' + xyz = x⊕y⊕z\nThe 1-cells of Borrow are m1,m2,m3,m7:\n- m2,m3 → x'y\n- m1,m3 → x'z\n- m3,m7 → yz\nBorrow = x'y + x'z + yz"
     },
     {
      "label": "c",
      "marks": 4,
      "q": "用两片 4 位二进制加法器实现一位 BCD 加法器。写出校正条件与校正信号表达式，并用 9+9 演示计算过程。",
      "q_en": "Implement a one-digit BCD adder with two 4-bit binary adders. Give the correction condition and the correction signal expression, and use 9+9 to demonstrate the calculation.",
      "answer": "第一片加法器：9+9 = 1001 + 1001 = 1 0010，C4=1，低 4 位 P=0010。\n校正条件：C4=1 或 P > 1001，即 C_out = C4 + P3P2 + P3P1。\nC_out=1，第二片加法器把 0110 加到低 4 位：\n0010 + 0110 = 1000（无进位；最终高位的 1 来自 C_out）\n最终结果：1 1000，即 BCD 的 0001 1000 = 18。",
      "answer_en": "Adder 1: 9+9 = 1001 + 1001 = 1 0010, so C4=1 and the low nibble is P=0010.\nCorrection condition: C4=1 or P > 1001, i.e. C_out = C4 + P3P2 + P3P1.\nC_out=1, so adder 2 adds 0110 to the low nibble:\n0010 + 0110 = 1000 (no carry-out; the final high bit comes from C_out)\nFinal result: 1 1000, i.e. BCD 0001 1000 = 18."
     }
    ]
   },
   {
    "n": 5,
    "marks": 10,
    "stem": "5. 时序电路分析（SR/JK/T）（10 分）\n图 2 为同步时序电路，上升沿触发。FF-A 为 JK 触发器，FF-B 为 T 触发器；输入 X，输出 Z。连线：JA 与 KA 均接 XNOR(X,B) 的输出；TB 接常量 1；Z 为 AND(A,B) 的输出。",
    "stem_en": "5. Sequential-circuit analysis (SR/JK/T) (10 marks)\nFigure 2 is a synchronous rising-edge-triggered circuit. FF-A is a JK flip-flop and FF-B is a T flip-flop; X is the input and Z is the output. Wiring: JA and KA are both driven by XNOR(X,B); TB is tied to constant 1; Z is the output of AND(A,B).",
    "parts": [
     {
      "label": "a",
      "marks": 3,
      "q": "写出 JA、KA、TB、Z 的表达式，以及次态方程 A+、B+。",
      "q_en": "Write the expressions for JA, KA, TB, Z and the next-state equations A+, B+.",
      "answer": "JA = KA = (X⊕B)'；TB = 1；Z = A·B。\nJK 特性：A+ = JA·A' + KA'·A = JA⊕A = A ⊕ (X⊕B)'。\nT 特性：B+ = B ⊕ 1 = B'。\n所以 A+ = A⊕(X⊕B)'，B+ = B'，Z = A·B。",
      "answer_en": "JA = KA = (X⊕B)'; TB = 1; Z = A·B.\nJK characteristic: A+ = JA·A' + KA'·A = JA⊕A = A ⊕ (X⊕B)'.\nT characteristic: B+ = B ⊕ 1 = B'.\nHence A+ = A⊕(X⊕B)', B+ = B', Z = A·B."
     },
     {
      "label": "b",
      "marks": 5,
      "q": "列出完整状态表（含各触发器激励与输出）。",
      "q_en": "Give the complete state table, including the flip-flop excitations and the output.",
      "answer": "| X | A | B | A+ | B+ | JA | KA | TB | Z |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 0 |\n| 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 |\n| 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 |",
      "answer_en": "| X | A | B | A+ | B+ | JA | KA | TB | Z |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 0 |\n| 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 |\n| 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 |"
     },
     {
      "label": "c",
      "marks": 2,
      "q": "画出状态图（弧标签为 X/Z），并说明电路功能。",
      "q_en": "Draw the state diagram (arc labels X/Z) and state the function of the circuit.",
      "answer": "状态图：4 个状态 00、01、10、11，Z 只在 11 为 1。\nX=1（加计数）：00 → 01 (Z=0)，01 → 10，10 → 11，11 → 00 (Z=1)。\nX=0（减计数）：00 → 11，01 → 00，10 → 01，11 → 10 (Z=1)。\n功能：2 位二进制可逆计数器；B 每来一个时钟必翻转（二分频），A 在 X⊕B=0 时翻转；Z 为 11 状态指示。",
      "answer_en": "State diagram: four states 00, 01, 10, 11; Z=1 only in 11.\nX=1 (up): 00 → 01 (Z=0), 01 → 10, 10 → 11, 11 → 00 (Z=1).\nX=0 (down): 00 → 11, 01 → 00, 10 → 01, 11 → 10 (Z=1).\nFunction: 2-bit reversible binary counter; B toggles on every clock (divide-by-2), A toggles when X⊕B=0; Z indicates state 11."
     }
    ]
   },
   {
    "n": 6,
    "marks": 12,
    "stem": "6. 格雷码计数器（12 分）\n用 3 个 JK 触发器 A、B、C（A 为最高位）和方向控制 M 设计 3 位格雷码计数器。M=0 时按 000→001→011→010→110→111→101→100→000 递增；M=1 时按相反方向递减。",
    "stem_en": "6. Gray-code counter (12 marks)\nUse three JK flip-flops A, B, C (A is the MSB) and direction control M to design a 3-bit Gray-code counter. For M=0 the sequence is 000→001→011→010→110→111→101→100→000; for M=1 the sequence runs in the reverse direction.",
    "parts": [
     {
      "label": "a",
      "marks": 4,
      "q": "列出 16 行状态表（M, ABC → A+B+C+）。",
      "q_en": "Give the 16-row state table (M, ABC → A+B+C+).",
      "answer": "| M | A | B | C | A+ | B+ | C+ |\n| --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 | 1 |\n| 0 | 0 | 0 | 1 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 1 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 | 1 | 1 |\n| 0 | 1 | 1 | 1 | 1 | 0 | 1 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 0 |\n| 0 | 1 | 0 | 0 | 0 | 0 | 0 |\n| 1 | 0 | 0 | 0 | 1 | 0 | 0 |\n| 1 | 0 | 0 | 1 | 0 | 0 | 0 |\n| 1 | 0 | 1 | 1 | 0 | 0 | 1 |\n| 1 | 0 | 1 | 0 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 1 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 1 | 1 |\n| 1 | 1 | 0 | 0 | 1 | 0 | 1 |",
      "answer_en": "| M | A | B | C | A+ | B+ | C+ |\n| --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 0 | 0 | 0 | 0 | 1 |\n| 0 | 0 | 0 | 1 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 1 | 0 | 1 | 0 |\n| 0 | 0 | 1 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 | 1 | 1 |\n| 0 | 1 | 1 | 1 | 1 | 0 | 1 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 0 |\n| 0 | 1 | 0 | 0 | 0 | 0 | 0 |\n| 1 | 0 | 0 | 0 | 1 | 0 | 0 |\n| 1 | 0 | 0 | 1 | 0 | 0 | 0 |\n| 1 | 0 | 1 | 1 | 0 | 0 | 1 |\n| 1 | 0 | 1 | 0 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 0 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 1 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 1 | 1 |\n| 1 | 1 | 0 | 0 | 1 | 0 | 1 |"
     },
     {
      "label": "b",
      "marks": 6,
      "q": "不列激励表，直接用 JK 激励规则和卡诺图求 JA、KA、JB、KB、JC、KC 的最简与或式。",
      "q_en": "Without an excitation table, use the JK excitation rules and Karnaugh maps to find the minimal SOP expressions for JA, KA, JB, KB, JC and KC.",
      "answer": "JK 激励规则：0→0 取 J=0, K=X；0→1 取 J=1, K=X；1→0 取 J=X, K=1；1→1 取 J=X, K=0。\n卡诺图（变量 M,A,B,C）分组化简：\nJA = M'·B·C' + M·B'·C'\nKA = M'·B'·C' + M·B·C'\nJB = M'·A'·C + M·A·C\nKB = M'·A·C + M·A'·C\nJC = M'·A'·B' + M'·A·B + M·A'·B + M·A·B'\nKC = M'·A'·B + M'·A·B' + M·A'·B' + M·A·B\n（X 项按最有利方向取 0 或 1。）",
      "answer_en": "JK excitation rules: 0→0 gives J=0, K=X; 0→1 gives J=1, K=X; 1→0 gives J=X, K=1; 1→1 gives J=X, K=0.\nK-map grouping (variables M,A,B,C):\nJA = M'·B·C' + M·B'·C'\nKA = M'·B'·C' + M·B·C'\nJB = M'·A'·C + M·A·C\nKB = M'·A·C + M·A'·C\nJC = M'·A'·B' + M'·A·B + M·A'·B + M·A·B'\nKC = M'·A'·B + M'·A·B' + M·A'·B' + M·A·B\n(Each X is taken as 0 or 1 in the direction that simplifies the expression.)"
     },
     {
      "label": "c",
      "marks": 2,
      "q": "若当前状态 ABC=101，M=1，求次态及六个激励输入值。",
      "q_en": "If the present state is ABC=101 and M=1, find the next state and the six excitation inputs.",
      "answer": "M=1 时递减，101 之后为 111。\n六个激励：JA=0，KA=0，JB=1，KB=0，JC=1，KC=0。",
      "answer_en": "With M=1 the counter counts down, so the state after 101 is 111.\nExcitations: JA=0, KA=0, JB=1, KB=0, JC=1, KC=0."
     }
    ]
   }
  ]
 }
];
