// 確保 DOM 載入完成後才執行程式碼
$(document).ready(function() {

    // 使用 jQuery 選擇器選中按鈕，並監聽點擊事件
    $('#toggleButton').on('click', function() {
        
        // 使用 jQuery 特效：切換目標元素的顯示/隱藏狀態 (Slide Toggle)
        $('#targetElement').slideToggle(500); // 500 毫秒的動畫
        
        // 額外功能：更改按鈕文字
        if ($('#targetElement').is(':visible')) {
            $(this).text('隱藏元素');
        } else {
            $(this).text('顯示元素');
        }
    });

    // 可以在這裡加入您的 Ajax/JSON 載入功能...
    // 範例：使用 $.getJSON 載入資料
    // $.getJSON('data.json', function(data) { /* 處理資料的邏輯 */ });

});