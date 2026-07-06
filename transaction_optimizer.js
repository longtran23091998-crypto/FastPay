// =========================================================================
// YÊU CẦU 1: Xử lý giao dịch đang chờ (Đã sửa lỗi Infinite Loop - 無限ループ)
// =========================================================================
function processPendingFixed(data) {
    let i = 0;
    while (i < data.length) {
        if (data[i].status === "pending") {
            console.log(`[Process] Đang xử lý giao dịch: ${data[i].id}`);
            // Giả lập xử lý thành công thì chuyển trạng thái
            data[i].status = "completed"; 
        }
        // ĐƯỢC THAY ĐỔI: Luôn tăng biến đếm ở cuối vòng lặp để đảm bảo hội tụ điều kiện (条件)
        i++; 
    }
}

// =========================================================================
// YÊU CẦU 2: Tìm giao dịch trùng lặp (Đã tối ưu cấu trúc vòng lặp lồng nhau)
// =========================================================================
function findDuplicatesOptimized(data) {
    let duplicateIds = [];
    let loopCount = 0; // Biến đo số lần lặp thực tế
    
    // Vòng lặp ngoài chạy từ 0 đến phần tử sát cuối
    for (let i = 0; i < data.length - 1; i++) {
        // TỐI ƯU CORE: j luôn bắt đầu từ i + 1, loại bỏ xử lý thừa thãi (冗長な処理)
        for (let j = i + 1; j < data.length; j++) { 
            loopCount++; 

            // Không cần check (i !== j) nữa vì j luôn lớn hơn i
            if (data[i].userId === data[j].userId && data[i].amount === data[j].amount) {
                if (!duplicateIds.includes(data[j].id)) {
                    duplicateIds.push(data[j].id);
                }
            }
        }
    }
    console.log(`📊 Số vòng lặp đã chạy (Mã mới tối ưu): ${loopCount}`);
    return duplicateIds;
}

// =========================================================================
// BƯỚC 4: VẬN HÀNH & KIỂM THỬ CHỊU TẢI (LOAD TEST)
// =========================================================================
function runPerformanceTest() {
    // 1. Kiểm thử dữ liệu nhỏ ban đầu để xác nhận logic đúng
    let smallData = [
        { id: "T1", userId: "U01", amount: 500, status: "completed" },
        { id: "T2", userId: "U02", amount: 200, status: "pending" },
        { id: "T3", userId: "U01", amount: 500, status: "completed" },
        { id: "T4", userId: "U03", amount: 150, status: "pending" }
    ];

    console.log("--- TEST CHỨC NĂNG VỚI DATA NHỎ ---");
    processPendingFixed(smallData);
    let duplicates = findDuplicatesOptimized(smallData);
    console.log("Danh sách ID trùng lặp:", duplicates); // Output mong muốn: ['T3']

    console.log("\n------------------------------------------------");
    console.log("--- BẮT ĐẦU KIỂM THỬ CHỊU TẢI VỚI 5.000 RECORD ---");
    console.log("------------------------------------------------");

    // 2. Giả lập mảng lớn 5.000 phần tử để thấy rõ sự chênh lệch hiệu năng
    let largeData = [];
    for (let i = 1; i <= 5000; i++) {
        largeData.push({
            id: `TX_${i}`,
            userId: `USER_${i % 100}`, // Tạo ra một số user trùng nhau
            amount: (i % 10) * 100,
            status: "completed"
        });
    }

    // Đo thời gian chạy thuật toán cũ (Giả lập tính toán nhẩm số lượt lặp)
    let oldCalculatedLoops = largeData.length * largeData.length;
    console.log(`[Legacy Code dự kiến] Sẽ phải chạy: ${oldCalculatedLoops} vòng lặp.`);

    // Đo hiệu năng thực tế của thuật toán mới bằng console.time
    console.time("⏱️ Thời gian thực thi thuật toán mới");
    findDuplicatesOptimized(largeData);
    console.timeEnd("⏱️ Thời gian thực thi thuật toán mới");
}

runPerformanceTest();