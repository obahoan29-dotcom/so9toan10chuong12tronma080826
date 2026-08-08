const examData = 
{
  "================= CẤU HÌNH BÀI THI =================": "ĐIỀN CÁC THÔNG SỐ CÀI ĐẶT BÀI THI VÀO ĐÂY",
  
  "ANH GÕ TÊN ĐỀ THI VÀO ĐÂY": "title",
  "title": "🌸ĐỀ SỐ 09 - HỆ BẤT PHƯƠNG TRÌNH BẬC NHẤT 2 ẨN💗",

  "ANH GÕ MẬT KHẨU BÀI THI VÀO ĐÂY (ĐỂ TRỐNG \"\" NẾU CHO VÀO TỰ DO)": "password",
  "password": "0808",

  "ANH GÕ THỜI GIAN LÀM BÀI (PHÚT) VÀO ĐÂY": "timeLimitMinutes",
  "timeLimitMinutes": 25,

  "ANH GÕ SỐ LẦN ĐƯỢC LÀM BÀI VÀO ĐÂY (ĐỂ TRỐNG \"\" LÀ THI VÔ HẠN LẦN)": "maxAttempts",
  "maxAttempts": "1",

  "ANH GÕ SỐ PHÚT TỰ ĐỘNG MỞ KHÓA VÔ HẠN LẦN LÀM BÀI VÀO ĐÂY": "unlimitedAfterMins",
  "unlimitedAfterMins": 180,

  "================= KHU VỰC ANH CHÈN LINK ẢNH VÀO ĐÂY =================": "Thay link tương ứng với mã câu, câu nào không có ảnh thì để trống hoặc khai báo ở đây",
  "images": {
    "Q1": "",
    "Q2": "https://i.ibb.co/vCjZnKpn/c2.png",
    "Q3": "",
    "Q4": "",
    "Q5": "https://i.ibb.co/HLcfmZPz/c5.png",
    "Q6": "",
    "Q7": "https://i.ibb.co/97wzQdN/c7.png",
    "Q8": "",
    "Q9": "https://i.ibb.co/8LvbCKgB/c9.png",
    "Q10": "",
    "Q11": "https://i.ibb.co/gFXgYL46/c11.png",
    "Q12": "",
    "Q13": "https://i.ibb.co/bMWqtKNV/c13.png",
    "Q14": "",
    "Q15": "",
    "Q16": "",
    "Q17": "",
    "Q18": "",
    "Q19": "https://files.catbox.moe/nmh4c6.png",
    "Q20": ""
  },

  "================= KHU VỰC DỮ LIỆU ĐỀ THI =================": "NỘI DUNG CÁC CÂU HỎI TRONG ĐỀ THI BÊN DƯỚI",
  "questions": [
    {
      "id": 1,
      "type": "multiple_choice",
      "question": "Điểm nào dưới đây thuộc miền nghiệm của bất phương trình $2x+y-1<0$?",
      "imageKey": "Q1",
      "options": [
        "$Q(1;1)$",
        "$M(1;-2)$",
        "$P(2;-2)$",
        "$N(1;0)$"
      ],
      "correct": 1,
      "explanation": "Đáp án đúng là B."
    },
    {
      "id": 2,
      "type": "multiple_choice",
      "question": "Hình vẽ nào sau đây (phần không bị gạch) minh họa cho tập hợp $(1;4]$?",
      "imageKey": "Q2",
      "options": [
        "Hình A.",
        "Hình B.",
        "Hình C.",
        "Hình D."
      ],
      "correct": 0,
      "explanation": "Đáp án đúng là A."
    },
    {
      "id": 3,
      "type": "multiple_choice",
      "question": "Cho hai tập hợp $A=\\{1;2;3;4;5\\}$; $B=\\{1;3;5;7;9\\}$. Tập nào sau đây bằng tập $A\\cap B$?",
      "imageKey": "Q3",
      "options": [
        "$\\{1;3;5\\}$",
        "$\\{1;2;3;4;5\\}$",
        "$\\{2;4;6;8\\}$",
        "$\\{1;2;3;4;5;7;9\\}$"
      ],
      "correct": 0,
      "explanation": "Đáp án đúng là A."
    },
    {
      "id": 4,
      "type": "multiple_choice",
      "question": "Cặp số $(x;y)$ nào sau đây không phải là một nghiệm của hệ bất phương trình $\\begin{cases}2x-y-3\\le0\\\\ 2x+y+3\\ge0\\\\ 3x+4y<5\\end{cases}$",
      "imageKey": "Q4",
      "options": [
        "$(x;y)=(0;1)$",
        "$(x;y)=(-2;2)$",
        "$(x;y)=(1;6)$",
        "$(x;y)=(-3;3)$"
      ],
      "correct": 2,
      "explanation": "Đáp án đúng là C."
    },
    {
      "id": 5,
      "type": "multiple_choice",
      "question": "Miền nghiệm của bất phương trình $3x-2y>-6$ là:",
      "imageKey": "Q5",
      "options": [
        "Hình A.",
        "Hình B.",
        "Hình C.",
        "Hình D."
      ],
      "correct": 1,
      "explanation": "Đáp án đúng là B."
    },
    {
      "id": 6,
      "type": "multiple_choice",
      "question": "Cho hai tập hợp $A=(1;5]$; $B=(2;7]$. Tập hợp $A\\backslash B$ là:",
      "imageKey": "Q6",
      "options": [
        "$(1;2]$",
        "$(2;5)$",
        "$(-1;7]$",
        "$(-1;2)$"
      ],
      "correct": 0,
      "explanation": "Đáp án đúng là A."
    },
    {
      "id": 7,
      "type": "multiple_choice",
      "question": "Trong các bất phương trình bên dưới, bất phương trình nào có miền nghiệm (KHÔNG GẠCH) được biểu diễn trên hệ trục toạ độ Oxy như hình vẽ bên dưới?",
      "imageKey": "Q7",
      "options": [
        "$2x+2y\\le0$",
        "$x+y\\ge2$",
        "$x+y\\le2$",
        "$x-y\\le2$"
      ],
      "correct": 2,
      "explanation": "Đáp án đúng là C."
    },
    {
      "id": 8,
      "type": "multiple_choice",
      "question": "Cho tập hợp $A=(1;+\\infty)$. Khi đó $C_{\\mathbb{R}}A$ là:",
      "imageKey": "Q8",
      "options": [
        "$[1;+\\infty)$",
        "$(1;+\\infty)$",
        "$(-\\infty;1]$",
        "$(-\\infty;-1]$"
      ],
      "correct": 2,
      "explanation": "Đáp án đúng là C."
    },
    {
      "id": 9,
      "type": "multiple_choice",
      "question": "Phần không gạch chéo ở hình sau đây là biểu diễn miền nghiệm của hệ bất phương trình nào trong bốn hệ A, B, C, D?",
      "imageKey": "Q9",
      "options": [
        "$\\begin{cases}y>0\\\\ 3x+2y<6\\end{cases}$",
        "$\\begin{cases}y>0\\\\ 3x+2y<-6\\end{cases}$",
        "$\\begin{cases}x>0\\\\ 3x+2y<6\\end{cases}$",
        "$\\begin{cases}x>0\\\\ 3x+2y>-6\\end{cases}$"
      ],
      "correct": 0,
      "explanation": "Đáp án đúng là A."
    },
    {
      "id": 10,
      "type": "multiple_choice",
      "question": "Một lớp học có 25 học sinh giỏi môn Toán, 23 học sinh giỏi môn Lý, 14 học sinh giỏi cả môn Toán và Lý và có 6 học sinh không giỏi môn nào cả. Hỏi lớp đó có bao nhiêu học sinh?",
      "imageKey": "Q10",
      "options": [
        "54",
        "40",
        "26",
        "68"
      ],
      "correct": 1,
      "explanation": "Đáp án đúng là B."
    },
    {
      "id": 11,
      "type": "multiple_choice",
      "question": "Cho miền biểu diễn tập nghiệm của hệ bất phương trình miền không bị gạch chéo (không kể biên) như hình vẽ dưới đây:\nĐiểm nào không thuộc miền nghiệm của hệ?",
      "imageKey": "Q11",
      "options": [
        "$A(-1;1)$",
        "$B(-2;2)$",
        "$C(1;6)$",
        "$D(-3;3)$"
      ],
      "correct": 1,
      "explanation": "Đáp án đúng là B."
    },
    {
      "id": 12,
      "type": "multiple_choice",
      "question": "Cho hệ bất phương trình $\\begin{cases}x-y<-3\\\\ 2y\\ge-4\\end{cases}$. Điểm nào sau đây thuộc miền nghiệm của hệ đã cho?",
      "imageKey": "Q12",
      "options": [
        "$(0;0)$",
        "$(-2;1)$",
        "$(3;-1)$",
        "$(-3;1)$"
      ],
      "correct": 3,
      "explanation": "Đáp án đúng là D."
    },
    {
      "id": 13,
      "type": "multiple_choice",
      "question": "Miền nghiệm của bất phương trình $-2x+y<4$ được biểu diễn bởi miền nào (nửa mặt phẳng không bị gạch và không kể đường thẳng d) sau đây?",
      "imageKey": "Q13",
      "options": [
        "Hình A.",
        "Hình B.",
        "Hình C.",
        "Hình D."
      ],
      "correct": 2,
      "explanation": "Đáp án đúng là C."
    },
    {
      "id": 14,
      "type": "multiple_choice",
      "question": "Giá trị nhỏ nhất của biểu thức $F=x+2y$ trên miền xác định bởi hệ $\\begin{cases}y-2x\\le2\\\\ 2y-x\\ge4\\\\ x+y\\le5\\end{cases}$ là:",
      "imageKey": "Q14",
      "options": [
        "$\\min F=1$ khi $x=2, y=3$",
        "$\\min F=4$ khi $x=0, y=2$",
        "$\\min F=3$ khi $x=1, y=4$",
        "$\\min F=0$ khi $x=0, y=0$"
      ],
      "correct": 1,
      "explanation": "Đáp án đúng là B."
    },
    {
      "id": 15,
      "type": "true_false",
      "question": "Cho các tập hợp $A=(-2;5)$, $B=(0;+\\infty)$ và $C=[5;7]$. Xét tính đúng sai của các mệnh đề sau:",
      "imageKey": "Q15",
      "statements": [
        {
          "id": "a",
          "statement": "$A\\cup B=(0;5)$",
          "correct": false
        },
        {
          "id": "b",
          "statement": "$B\\cap C=[5;7]$",
          "correct": true
        },
        {
          "id": "c",
          "statement": "$A\\cap C=\\{5\\}$",
          "correct": false
        },
        {
          "id": "d",
          "statement": "$A\\cap B=(0;5)$",
          "correct": true
        }
      ]
    },
    {
      "id": 16,
      "type": "true_false",
      "question": "Cho tam giác ABC có $b=7\\text{cm}$, $c=5\\text{cm}$, $\\widehat{A}=120^{\\circ}$. Các mệnh đề sau đúng hay sai?",
      "imageKey": "Q16",
      "statements": [
        {
          "id": "a",
          "statement": "$a=\\sqrt{127}\\text{cm}$",
          "correct": false
        },
        {
          "id": "b",
          "statement": "$\\cos C\\approx0,91$",
          "correct": true
        },
        {
          "id": "c",
          "statement": "$\\cos B\\approx0,21$",
          "correct": false
        },
        {
          "id": "d",
          "statement": "$R\\approx6,03\\text{cm}$",
          "correct": true
        }
      ]
    },
    {
      "id": 17,
      "type": "true_false",
      "question": "Một gia đình cần ít nhất 900 đơn vị protein và 400 đơn vị lipit trong thức ăn mỗi ngày. Mỗi kilôgam thịt bò chứa 800 đơn vị protein và 200 đơn vị lipit. Mỗi kilôgam thịt lợn chứa 600 đơn vị protein và 400 đơn vị lipit. Biết rằng gia đình này chỉ mua nhiều nhất là 1,6 kg thịt bò và 1,1 kg thịt lợn, giá tiền 1 kg thịt bò là 250 nghìn đồng, 1 kg thịt lợn là 160 nghìn đồng. Giả sử gia đình đó mua x kilôgam thịt bò và y kilôgam thịt lợn.",
      "imageKey": "Q17",
      "statements": [
        {
          "id": "a",
          "statement": "Hệ bất phương trình biểu thị các điều kiện của bài toán là: $\\begin{cases}8x+6y\\ge9\\\\ 2x+4y\\ge4\\\\ 0\\le x\\le1,6\\\\ 0\\le y\\le1,1\\end{cases}$",
          "correct": true
        },
        {
          "id": "b",
          "statement": "Gọi F (nghìn đồng) là số tiền phải trả cho x kilôgam thịt bò và y kilôgam thịt lợn. Biểu thức biểu diễn F theo x và y là: $F(x,y)=250x+160y$.",
          "correct": false
        },
        {
          "id": "c",
          "statement": "Miền nghiệm của hệ bất phương trình ở ý a chứa điểm $M(1;0,5)$.",
          "correct": true
        },
        {
          "id": "d",
          "statement": "Chi phí ít nhất mà gia đình đó cần phải trả để mua lượng thịt bò và thịt lợn thỏa mãn các điều kiện của bài toán là 388 nghìn đồng.",
          "correct": false
        }
      ]
    },
    {
      "id": 18,
      "type": "short_answer",
      "question": "Cho tập hợp $A=[-3;1)\\cup(0;4]$. Tập hợp A có bao nhiêu giá trị nguyên?",
      "imageKey": "Q18",
      "correctAnswer": "8",
      "explanation": "Đáp án chính xác là 8."
    },
    {
      "id": 19,
      "type": "short_answer",
      "question": "Từ vị trí A người ta quan sát một cây cao. Biết $AH=4\\text{m}$, $HB=20\\text{m}$, $\\widehat{BAC}=45^{\\circ}$. Khi đó chiều cao của cây (làm tròn đến hàng phần mười) bằng:",
      "imageKey": "Q19",
      "correctAnswer": "17,3",
      "explanation": "Đáp án chính xác là 17,3."
    },
    {
      "id": 20,
      "type": "short_answer",
      "question": "Trong một cuộc thi gói bánh trong dịp tết Nguyên Đán của một trường cấp ba, mỗi lớp được sử dụng tối đa 10kg gạo nếp, 1kg thịt; 2,5kg đậu xanh để gói bánh chưng và bánh tét. Để gói 1 cái bánh chưng cần 0,4kg gạo nếp, 0,05kg thịt và 0,1kg đậu xanh. Để gói 1 cái bánh tét cần 0,6kg gạo nếp, 0,075kg thịt và 0,15kg đậu xanh. Mỗi bánh chưng được 6 điểm thưởng, mỗi bánh tét được 8 điểm thưởng. Tổng số điểm thưởng cao nhất có thể đạt được của mỗi lớp là:",
      "imageKey": "Q20",
      "correctAnswer": "120",
      "explanation": "Đáp án chính xác là 120."
    }
  ]
}
