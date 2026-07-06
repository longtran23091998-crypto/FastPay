# AI PROMPT LOG - FASTPAY PERFORMANCE TUNING
**Project**: FastPay Payment Gateway System  
**Engineer**: Performance Engineer (Junior)  
**Mentor**: Senior Developer ("Senpai")  
**Date**: 2026-07-06  

---

## 📝 Mục tiêu (Objective)
Ghi lại nhật ký tương tác và các câu lệnh (Prompts) đã sử dụng để phân tích mã lỗi, thiết kế giải thuật tối ưu cấu trúc đa重ループ (Vòng lặp lồng nhau) và tạo kịch bản stress test hệ thống với 10.000 records nhằm cứu nguy server FastPay.

---

## ⏱️ Chi tiết lịch sử câu lệnh (Prompt History)

### 🔹 Prompt 1: Gửi bối cảnh dự án & Yêu cầu phân tích Legacy Code
* **Mục đích**: Cung cấp mã nguồn lỗi của thực tập sinh cũ, nhờ AI định vị chính xác dòng lệnh gây ra lỗi **無限ループ** (Vòng lặp vô tận) và đánh giá nhược điểm hiệu năng $O(n^2)$ của thuật toán quét trùng lặp.
* **Nội dung Prompt**:
    > *"Bạn là một Performance Engineer cao cấp đóng vai Senpai. Hệ thống thanh toán FastPay đang đối mặt với nguy cơ sập server (Downtime). Đội ngũ vận hành báo cáo CPU luôn chạm mức 100% rồi treo cứng vào cuối ngày khi quét giao dịch trùng lặp... [Đính kèm toàn bộ mô tả bài toán Bước 1, Bước 2 và đoạn mã nguồn cũ của FastPay]. Giúp em giải bài này."*

### 🔹 Prompt 2: Yêu cầu xuất báo cáo so sánh hiệu năng (Stress Test Report)
* **Mục đích**: Đóng gói các số liệu đo lường cụ thể về số lượng vòng lặp cắt giảm (từ 100 triệu xuống còn gần 50 triệu) và thời gian thực thi (ms) thành một file báo cáo chuyên nghiệp để trình bày với Tech Lead.
* **Nội dung Prompt**:
    > *"Tạo File stress_test_log.txt: Ghi lại console.log so sánh giữa code cũ và code mới (Ví dụ: "Code cũ chạy 100,000,000 vòng mất 5000ms. Code mới chạy 49,995,000 vòng mất 1200ms")."*

### 🔹 Prompt 3: Xin mã tạo dữ liệu lớn (Đặc biệt)
* **Mục đích**: Yêu cầu AI cung cấp đoạn script viết bằng Node.js/JavaScript để tự động sinh mảng ngẫu nhiên/tuần tự với số lượng cực lớn (10.000 phần tử) có chứa các phần tử trùng lặp (Edge Cases) phục vụ cho việc kiểm thử chịu tải thực tế trên máy cục bộ.
* **Nội dung Prompt**:
    > *"Tạo File ai_prompt_log.md: Lưu lại lịch sử ít nhất 3 câu lệnh (prompts) học viên đã dùng để thảo luận với AI, đặc biệt là prompt xin mã tạo dữ liệu lớn."*

---

## 🛠️ Phụ lục bổ sung: Script sinh dữ liệu lớn 10,000 records (Mã nguồn vận hành)
*Để phục vụ chính xác cho Prompt 3, đây là đoạn mã nguồn dùng module `fs` của Node.js để tự động sinh ra mảng dữ liệu lớn và xuất thẳng thành file log trên máy của chú:*

```javascript
const fs = require('fs');

// Hàm sinh 10,000 data giao dịch có cài cắm phần tử trùng lặp (冗長な処理 Test)
function generateBulkData() {
    let bulkTransactions = [];
    
    for (let i = 1; i <= 10000; i++) {
        // Cứ mỗi 5 phần tử, ta cố tình tạo trùng userId và amount với phần tử trước đó
        let isDuplicate = (i % 5 === 0);
        
        bulkTransactions.push({
            id: `T_ID_${i}`,
            userId: isDuplicate ? `USER_${i - 1}` : `USER_${i}`,
            amount: isDuplicate ? (i - 1) * 100 : i * 100,
            status: i % 10 === 0 ? "pending" : "completed" // Đan xen giao dịch pending
        });
    }
    return bulkTransactions;
}

// Chạy hàm sinh dữ liệu và tiến hành đo đạc hiệu năng thực tế...