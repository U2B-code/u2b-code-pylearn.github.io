const quizQuestions = [
  // --- ส่วนที่ 1: ข้อสอบปรนัย (30 ข้อ) ---
  {
    id: 1,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของ print(type(3.14))",
    choices: [
      "<class 'int'>",
      "<class 'float'>",
      "<class 'number'>",
      "<class 'decimal'>"
    ],
    answer: 1, // ข) <class 'float'>
    explanation: "ค่า 3.14 เป็นตัวเลขทศนิยม ซึ่งในภาษา Python จัดข้อมูลประเภทนี้อยู่ในคลาส float (Floating-point number)"
  },
  {
    id: 2,
    type: "multiple-choice",
    question: "ข้อใดไม่ใช่ชื่อตัวแปรที่ถูกต้องตามกฎการตั้งชื่อใน Python",
    choices: [
      "_student",
      "2nd_year",
      "total_score",
      "MAX_VALUE"
    ],
    answer: 1, // ข) 2nd_year
    explanation: "กฎการตั้งชื่อตัวแปรในภาษา Python ห้ามขึ้นต้นตัวแปรด้วยตัวเลขเด็ดขาด"
  },
  {
    id: 3,
    type: "multiple-choice",
    question: "ข้อใดไม่ใช่กฎการตั้งชื่อตัวแปรที่ถูกต้องใน Python",
    choices: [
      "สามารถขึ้นต้นด้วยตัวอักษรหรือ _",
      "สามารถมีช่องว่างในชื่อตัวแปรได้",
      "สามารถใช้ตัวอักษร a-z, A-Z, 0-9 และ _",
      "ห้ามใช้คำสงวนของ Python"
    ],
    answer: 1, // ข) สามารถมีช่องว่างในชื่อตัวแปรได้
    explanation: "การตั้งชื่อตัวแปรในภาษา Python ห้ามมีช่องว่างเด็ดขาด หากต้องการแบ่งวรรคให้ใช้ Underscore (_) หรือตั้งชื่อแบบ CamelCase แทน"
  },
  {
    id: 4,
    type: "multiple-choice",
    question: "ตัวดำเนินการใดใช้หารเอาเศษ",
    choices: [
      "/",
      "//",
      "%",
      "**"
    ],
    answer: 2, // ค) %
    explanation: "เครื่องหมาย % (Modulo) คือตัวดำเนินการทางคณิตศาสตร์ที่ใช้สำหรับคืนค่าเศษที่เหลือจากการหาร"
  },
  {
    id: 5,
    type: "multiple-choice",
    question: "ฟังก์ชันใดใช้รับค่าจากผู้ใช้",
    choices: [
      "input()",
      "get()",
      "read()",
      "scan()"
    ],
    answer: 0, // ก) input()
    explanation: "ฟังก์ชันมาตรฐานสำหรับการรับข้อมูลจากคีย์บอร์ดของทางผู้ใช้คือฟังก์ชัน input()"
  },
  {
    id: 6,
    type: "multiple-choice",
    question: "ฟังก์ชันใดใช้แสดงผลลัพธ์",
    choices: [
      "write()",
      "print()",
      "output()",
      "display()"
    ],
    answer: 1, // ข) print()
    explanation: "ฟังก์ชันมาตรฐานที่ใช้เพื่อแสดงผลข้อมูลออกทาง Console/หน้าจอ คือฟังก์ชัน print()"
  },
  {
    id: 7,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของ print(2 ** 3)",
    choices: [
      "64",
      "9",
      "5",
      "8"
    ],
    answer: 3, // ง) 8
    explanation: "ตัวดำเนินการ ** คือตัวดำเนินการยกกำลัง ดังนั้น 2 ** 3 จึงมีค่าเท่ากับ 2 ยกกำลัง 3 (2 * 2 * 2 = 8)"
  },
  {
    id: 8,
    type: "multiple-choice",
    question: "ฟังก์ชันใดใช้แปลง string เป็น integer",
    choices: [
      "str()",
      "int()",
      "float()",
      "number()"
    ],
    answer: 1, // ข) int()
    explanation: "ฟังก์ชัน int() จะช่วยแปลงข้อมูลจากประเภทอื่น (เช่น String ที่อยู่ในรูปตัวเลข) ให้กลายเป็นเลขจำนวนเต็ม (Integer)"
  },
  {
    id: 9,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของ print(\"Python\"[1:4])",
    choices: [
      "Pyt",
      "Pyth",
      "yth",
      "ytho"
    ],
    answer: 2, // ค) yth
    explanation: "การทำ String Slicing [1:4] จะดึงอักขระตั้งแต่ดัชนีที่ 1 (y) ถึงก่อนดัชนีที่ 4 (o) นั่นคือดัชนีที่ 1, 2, 3 ได้แก่ตัวอักษร 'y', 't', 'h'"
  },
  {
    id: 10,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของ print(\"hello\".upper())",
    choices: [
      "HELLO",
      "hello",
      "Hello",
      "hELLO"
    ],
    answer: 0, // ก) HELLO
    explanation: "เมธอด .upper() ใช้สำหรับแปลงตัวอักษรใน String ทั้งหมดให้กลายเป็นตัวพิมพ์ใหญ่"
  },
  {
    id: 11,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของ print([1, 2, 3] + [4, 5])",
    choices: [
      "[1, 2, 3, 4, 5]",
      "[5, 7, 3]",
      "[1, 2, 3][4, 5]",
      "Error"
    ],
    answer: 0, // ก) [1, 2, 3, 4, 5]
    explanation: "ตัวดำเนินการ + เมื่อนำมาใช้กับตัวแปรชนิด List จะทำงานเป็นการเชื่อมต่อ List (Concatenation) โดยเอาสมาชิกรวมเข้าด้วยกัน"
  },
  {
    id: 12,
    type: "multiple-choice",
    question: "ฟังก์ชันใดใช้หาจำนวนสมาชิกทั้งหมดใน list",
    choices: [
      "size()",
      "length()",
      "count()",
      "len()"
    ],
    answer: 3, // ง) len()
    explanation: "ฟังก์ชัน len() (ย่อมาจาก length) เป็นฟังก์ชันหลักที่ใช้ตรวจสอบจำนวนสมาชิกใน List, String, Dictionary และข้อมูลชนิดคอลเลกชันอื่นๆ"
  },
  {
    id: 13,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของ print(len([10, 20, 30, 40, 50]))",
    choices: [
      "10",
      "50",
      "150",
      "5"
    ],
    answer: 3, // ง) 5
    explanation: "List ดังกล่าวมีสมาชิกภายในทั้งหมด 5 จำนวน ([10, 20, 30, 40, 50]) ฟังก์ชัน len() จึงคืนค่าเป็น 5"
  },
  {
    id: 14,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของ print(\"Banana\".count(\"A\"))",
    choices: [
      "3",
      "2",
      "1",
      "0"
    ],
    answer: 3, // ง) 0
    explanation: "เมธอด .count() แยกแยะตัวพิมพ์เล็ก-ใหญ่ (Case-sensitive) ในคำว่า 'Banana' มีตัวอักษรพิมพ์เล็ก 'a' อยู่ 3 ตัว แต่ไม่มีตัวอักษรพิมพ์ใหญ่ 'A' เลย จึงได้ผลลัพธ์เป็น 0"
  },
  {
    id: 15,
    type: "multiple-choice",
    question: "สัญลักษณ์ใดไม่ใช่สัญลักษณ์พื้นฐานของ Flowchart",
    choices: [
      "สัญลักษณ์เริ่มต้น/สิ้นสุด (โค้งมน/วงรี)",
      "สัญลักษณ์นำเข้า/แสดงผลข้อมูล (สี่เหลี่ยมด้านขนาน)",
      "สัญลักษณ์การตัดสินใจ (สี่เหลี่ยมข้าวหลามตัด)",
      "สัญลักษณ์การเตรียมการ/กำหนดลูป (หกเหลี่ยมแนวนอน)"
    ],
    answer: 3, // ง) สัญลักษณ์การเตรียมการ/กำหนดลูป
    explanation: "สัญลักษณ์พื้นฐานในมาตรฐานเริ่มต้นมักจะระบุแค่สัญลักษณ์เริ่มต้น/สิ้นสุด, สี่เหลี่ยมประมวลผล, สี่เหลี่ยมด้านขนานนำเข้า/ส่งออก และสี่เหลี่ยมข้าวหลามตัดตัดสินใจ ส่วนหกเหลี่ยม (Preparation) มักถูกจัดเป็นสัญลักษณ์ระดับถัดไป"
  },
  {
    id: 16,
    type: "multiple-choice",
    question: "จากสถานการณ์โครงการ 'ไทยช่วยไทยพลัส': โปรแกรมต้องรับข้อมูลใดจากผู้ใช้ (input)",
    choices: [
      "จำนวนเงินที่รัฐช่วยจ่าย",
      "จำนวนเงินที่ประชาชนจ่ายเอง",
      "ราคาเต็มสินค้า",
      "วันที่ซื้อสินค้า"
    ],
    answer: 2, // ค) ราคาเต็มสินค้า
    explanation: "จากโจทย์ ข้อมูลที่ผู้ใช้ต้องกรอกเข้าไปให้โปรแกรมคำนวณคือราคาเต็มสินค้า แล้วโปรแกรมจึงจะคำนวณเงินส่วนลดได้"
  },
  {
    id: 17,
    type: "multiple-choice",
    question: "จากสถานการณ์โครงการ 'ไทยช่วยไทยพลัส': โปรแกรมต้องการแสดงผลลัพธ์ใด (output)",
    choices: [
      "จำนวนเงินที่ประชาชนต้องจ่ายเอง",
      "รหัสสินค้า",
      "ชื่อร้านค้า",
      "วันที่ซื้อสินค้า"
    ],
    answer: 0, // ก) จำนวนเงินที่ประชาชนต้องจ่ายเอง
    explanation: "เป้าหมายการแสดงผลหลังคำนวณเสร็จสิ้น คือการบอกให้ผู้ใช้ทราบว่าประชาชนต้องจ่ายเงินจริงเป็นจำนวนกี่บาท"
  },
  {
    id: 18,
    type: "multiple-choice",
    question: "จากสถานการณ์โครงการ 'ไทยช่วยไทยพลัส': หลังจากรับราคาเต็มแล้ว ขั้นตอนการประมวลผล (Process) ควรดำเนินการใด",
    choices: [
      "รับค่าราคาเต็มสินค้าอีกครั้ง",
      "แสดงผลจำนวนเงินที่ประชาชนต้องจ่ายเอง",
      "จบการทำงาน",
      "คำนวณจำนวนเงินที่ประชาชนต้องจ่ายเองจากราคาเต็มของสินค้า"
    ],
    answer: 3, // ง) คำนวณจำนวนเงินที่ประชาชนต้องจ่ายเองจากราคาเต็มของสินค้า
    explanation: "การประมวลผล (Process) คือการนำข้อมูลเข้า (Input) มาคำนวณตามสูตร ในที่นี้คือคำนวณเงินจ่ายเอง 40% (ราคาเต็ม * 0.4)"
  },
  {
    id: 19,
    type: "multiple-choice",
    question: "จากสถานการณ์โครงการ 'ไทยช่วยไทยพลัส': หลังจากขั้นตอนคำนวณ (Process) เสร็จสิ้นแล้ว โปรแกรมควรดำเนินการอย่างไรต่อ",
    choices: [
      "รับข้อมูลใหม่",
      "คำนวณซ้ำอีกครั้ง",
      "แสดงผลจำนวนเงินที่ประชาชนต้องจ่ายเอง",
      "จบการทำงานทันที"
    ],
    answer: 2, // ค) แสดงผลจำนวนเงินที่ประชาชนต้องจ่ายเอง
    explanation: "หลังจากประมวลผลเสร็จแล้ว ขั้นตอนตามลำดับตรรกะคือต้องแสดงผลลัพธ์ (Output) ให้ผู้ใช้เห็นเป็นลำดับถัดไป"
  },
  {
    id: 20,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของ print((lambda x: x+2)(5))",
    choices: [
      "5",
      "7",
      "10",
      "25"
    ],
    answer: 1, // ข) 7
    explanation: "ฟังก์ชัน Lambda ตัวนี้รับค่า x เข้ามาแล้วบวกด้วย 2 เมื่อเรียกใช้ด้วยพารามิเตอร์ 5 จึงทำงานเป็น 5 + 2 ซึ่งได้ผลลัพธ์เท่ากับ 7"
  },
  {
    id: 21,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของ print(round(math.pi, 2))",
    choices: [
      "3",
      "3.1",
      "3.14",
      "3.14159"
    ],
    answer: 2, // ค) 3.14
    explanation: "ฟังก์ชัน round(math.pi, 2) จะทำการปัดเศษทศนิยมของค่าคงที่พาย (3.14159...) ให้เหลือทศนิยม 2 ตำแหน่ง จึงได้ผลลัพธ์คือ 3.14"
  },
  {
    id: 22,
    type: "multiple-choice",
    question: "ฟังก์ชันใดของ statistics module ที่ใช้คำนวณฐานนิยมจาก list",
    choices: [
      "statistics.mean()",
      "statistics.mode()",
      "statistics.median()",
      "statistics.average()"
    ],
    answer: 1, // ข) statistics.mode()
    explanation: "ฟังก์ชัน .mode() ในโมดูล statistics ใช้หาข้อมูลที่มีความถี่สูงที่สุดหรือปรากฏซ้ำกันมากที่สุดในลิสต์ (ฐานนิยม)"
  },
  {
    id: 23,
    type: "multiple-choice",
    question: "หากสุ่ม 1 สมาชิกจาก list(range(1, 5)) จะสามารถสุ่มสมาชิกที่แตกต่างกันได้กี่กรณี",
    choices: [
      "1 กรณี",
      "4 กรณี",
      "5 กรณี",
      "ไม่จำกัด"
    ],
    answer: 1, // ข) 4 กรณี
    explanation: "ฟังก์ชัน range(1, 5) ให้ตัวเลขเป็นเซต [1, 2, 3, 4] ซึ่งมีสมาชิกทั้งหมด 4 จำนวน การสุ่มสมาชิก 1 ตัวจึงมีทางเลือกที่แตกต่างกันได้ 4 แบบ"
  },
  {
    id: 24,
    type: "multiple-choice",
    question: "คำสั่งใดไม่สามารถใช้กับตัวแปรประเภท List ได้",
    choices: [
      "sum()",
      "max()",
      "min()",
      "round()"
    ],
    answer: 3, // ง) round()
    explanation: "ฟังก์ชัน round() ถูกออกแบบมาเพื่อปัดเศษตัวเลขแบบ Float เท่านั้น ไม่สามารถรับอาร์กิวเมนต์ที่เป็นตัวแปรชนิด List ได้ จะเกิด TypeError ขึ้น"
  },
  {
    id: 25,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของโค้ดต่อไปนี้\n\nx = True\ny = False\nprint(x and y)",
    choices: [
      "True",
      "False",
      "None",
      "Error"
    ],
    answer: 1, // ข) False
    explanation: "ตัวดำเนินการตรรกะ and จะให้ผลลัพธ์เป็น True ได้เงื่อนไขเดียวคือเมื่อตัวแปรทั้งคู่เป็น True ในเคสนี้ y เป็น False ผลลัพธ์จึงได้ False"
  },
  {
    id: 26,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของโค้ดต่อไปนี้\n\nfrom math import sqrt\nprint(sqrt(4))",
    choices: [
      "2",
      "4",
      "6",
      "16"
    ],
    answer: 0, // ก) 2 (หมายเหตุ: ผลลัพธ์จริงใน Python เป็น 2.0 แต่ในตัวเลือกข้อที่ถูกที่สุดคือ 2)
    explanation: "ฟังก์ชัน sqrt() (Square root) จะหาค่ารากที่สองของตัวเลข ซึ่งรากที่สองของ 4 คือ 2.0 (คลาส float)"
  },
  {
    id: 27,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของโค้ดต่อไปนี้\n\ndef f(x):\n    return x+1, x+2\na, b = f(5)\nprint(b)",
    choices: [
      "5",
      "6",
      "7",
      "13"
    ],
    answer: 2, // ค) 7
    explanation: "ฟังก์ชัน f(5) จะส่งค่ากลับเป็นทูเพิล (6, 7) เมื่อนำมาแตกตัวแปรด้วยคำสั่ง a, b = f(5) จะได้ตัวแปร a = 6 และ b = 7 ดังนั้นการ print(b) จึงได้ผลลัพธ์เป็น 7"
  },
  {
    id: 28,
    type: "multiple-choice",
    question: "ข้อใดคือผลลัพธ์ของโค้ดต่อไปนี้\n\nx = 10\nif x < 5:\n    print(\"Under\")\nelse:\n    if x < 15:\n        print(\"Mid\")\n    else:\n        print(\"Over\")",
    choices: [
      "Under",
      "Mid",
      "Over",
      "MidOver"
    ],
    answer: 1, // ข) Mid
    explanation: "เนื่องจาก x = 10 เงื่อนไขแรก (x < 5) จึงไม่จริง ทำให้ข้ามมาทำงานในบล็อก else ด้านในจะเจอคำสั่งตรวจสอบ if x < 15 ซึ่งเป็นจริง (10 น้อยกว่า 15) จึงแสดงผลเป็น 'Mid'"
  },
  {
    id: 29,
    type: "multiple-choice",
    question: "ต้องเติมอะไรในช่องว่างเพื่อแสดงเลขคู่ 0 ถึง 8\n\nfor i in range(...............):\n    print(i)",
    choices: [
      "9, 2",
      "0, 9, 2",
      "0, 8, 2",
      "0, 8"
    ],
    answer: 1, // ข) 0, 9, 2
    explanation: "range(0, 9, 2) จะกำหนดการเริ่มต้นจาก 0 สิ้นสุดที่ค่าก่อนถึง 9 (นั่นคือ 8) และเพิ่มขึ้นทีละ 2 ค่าที่ได้คือ 0, 2, 4, 6, 8"
  },
  {
    id: 30,
    type: "multiple-choice",
    question: "ต้องเติมคำสั่งใดในช่องว่างเพื่อให้โค้ดแสดงผลลัพธ์เป็น 3 2 1\n\ncount = 3\nwhile count > 0:\n    print(count)\n    ...............",
    choices: [
      "count += 1",
      "count -= 1",
      "break",
      "continue"
    ],
    answer: 1, // ข) count -= 1
    explanation: "เพื่อไม่ให้เกิดลูปอนันต์และพิมพ์ผลลัพธ์ไล่จาก 3 ลงไปถึง 1 เราจะต้องลดค่าตัวแปร count ลงทีละ 1 ทุกการวนลูปด้วยคำสั่ง count -= 1"
  },

  // --- ส่วนที่ 2: ข้อสอบแบบเติมคำ (10 ข้อ) ---
  {
    id: 31,
    type: "fill-blank",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร",
    code: "print(2 ** 3 + 5 // 3)",
    answer: ["9"],
    explanation: "คำนวณยกกำลังก่อน: 2 ** 3 = 8, จากนั้นหารปัดเศษทศนิยมทิ้ง: 5 // 3 = 1, นำผลลัพธ์มารวมกัน: 8 + 1 = 9"
  },
  {
    id: 32,
    type: "fill-blank",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร",
    code: "print(\"Python\"[-1])",
    answer: ["n", "'n'", '"n"'],
    explanation: "การเข้าถึงสมาชิกลำดับลบ [-1] ในภาษา Python จะดึงตัวอักษรตัวสุดท้ายจากท้ายข้อความ ซึ่งก็คือตัวอักษร 'n'"
  },
  {
    id: 33,
    type: "fill-blank",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร",
    code: "a = 20\nb = 10\nwhile b <= a:\n    b += 2\nprint(b)",
    answer: ["22"],
    explanation: "ตัวแปร b เริ่มต้นที่ 10 บวกเพิ่มครั้งละ 2 ไปเรื่อยๆ ตราบใดที่ยังไม่เกิน 20: 10, 12, 14, 16, 18, 20 และเมื่อค่า b กลายเป็น 22 เงื่อนไขในลูป while (22 <= 20) จะเป็นเท็จ ลูปจะจบการทำงานและสั่งปริ้นค่า b ออกมาเป็น 22"
  },
  {
    id: 34,
    type: "fill-blank",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร",
    code: "people = [\"Zed\", \"Shen\", \"Braum\"]\nc = 0\nfor person in people:\n    c += len(person)\nprint(c)",
    answer: ["12"],
    explanation: "เป็นการคำนวณหาความยาวตัวอักษรรวมของคำในลิสต์: len('Zed') = 3, len('Shen') = 4, len('Braum') = 5 ซึ่งผลรวมทั้งหมดคือ 3 + 4 + 5 = 12"
  },
  {
    id: 35,
    type: "fill-blank",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร",
    code: "x = 25\nif x < 25:\n    x = x + 25\nelif x >= 25:\n    x = x - 25\nprint(x)",
    answer: ["0"],
    explanation: "เนื่องจาก x มีค่าเป็น 25 จะทำให้ตกเข้าเงื่อนไข x >= 25 (25 >= 25 เป็นจริง) คำสั่งจึงเปลี่ยนค่า x เป็น x - 25 ซึ่งเท่ากับ 0"
  },
  {
    id: 36,
    type: "fill-blank",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร",
    code: "case_a = True\ncase_b = False\nprint(case_a or case_b)",
    answer: ["True"],
    explanation: "ตรรกะตัวดำเนินการ or จะส่งคืนค่า True ทันทีหากมีข้างใดข้างหนึ่งเป็น True ในที่นี้ case_a เป็น True ผลลัพธ์จึงได้ True"
  },
  {
    id: 37,
    type: "fill-blank",
    question: "นักศึกษาต้องการหาค่าเฉลี่ยของคะแนนสอบ 5 วิชา ในตัวแปร scores จะต้องเติมคำสั่งใดในช่องว่าง (ชื่อเมธอด)",
    code: "import statistics\nscores = [75, 88, 92, 65, 80]\nprint(statistics.____________(scores))",
    answer: ["mean"],
    explanation: "เมธอด .mean() ในไลบรารี statistics ของ Python ใช้สำหรับคำนวณค่าเฉลี่ยเลขคณิต"
  },
  {
    id: 38,
    type: "fill-blank",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร",
    code: "numbers = [56, 23, 10, 89, 27]\nmax_num = max(numbers)\nprint(max_num)",
    answer: ["89"],
    explanation: "ฟังก์ชัน max() จะทำการค้นหาและส่งคืนค่าตัวเลขที่มีค่าสูงที่สุดใน List ซึ่งคำตอบในลิสต์นี้คือ 89"
  },
  {
    id: 39,
    type: "fill-blank",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร",
    code: "def greet(name=\"Guest\"):\n    return f\"Hello, {name}!\"\nprint(greet())",
    answer: ["Hello, Guest!", "Hello,Guest!"],
    explanation: "ฟังก์ชัน greet() ถูกเรียกใช้งานโดยไม่มีการส่งค่าใดๆ เข้าไป ทำให้มีการนำค่าเริ่มต้นของพารามิเตอร์ name ซึ่งก็คือ 'Guest' มาทำงาน ส่งผลให้ได้ข้อความผลลัพธ์ออกมาเป็น 'Hello, Guest!'"
  },
  {
    id: 40,
    type: "fill-blank",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร",
    code: "import math\nprint(abs(-3.7))",
    answer: ["3.7"],
    explanation: "ฟังก์ชัน abs() (Absolute Value) เป็นฟังก์ชันดั้งเดิมของ Python ที่ใช้ในการแปลงตัวเลขให้เป็นบวกเสมอ ดังนั้น abs(-3.7) จึงส่งคืนค่าเป็น 3.7"
  }
];
