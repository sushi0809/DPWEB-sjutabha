const ftList = document.getElementById("ft_list");
const newBtn = document.getElementById("new-btn");
const COOKIE_NAME = "ft_todo_list";

// ฟังก์ชันบันทึกรายการทั้งหมดจาก DOM ลงใน Cookie
function saveTodosToCookie() {
    const todos = [];
    const items = ftList.querySelectorAll("div");
    items.forEach(item => {
        todos.push(item.textContent);
    });
    const encoded = encodeURIComponent(JSON.stringify(todos));
    document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=31536000`;
}

// ฟังก์ชันอ่าน Cookie และสร้างรายการกลับคืนมา
function loadTodosFromCookie() {
    const cookies = document.cookie.split("; ");
    for (let c of cookies) {
        if (c.startsWith(COOKIE_NAME + "=")) {
            const value = c.substring(COOKIE_NAME.length + 1);
            try {
                const todos = JSON.parse(decodeURIComponent(value));
                // วนลูปย้อนกลับเพื่อให้ลำดับบน-ล่างเหมือนเดิม
                for (let i = todos.length - 1; i >= 0; i--) {
                    addTodoElement(todos[i], false);
                }
            } catch (e) {
                console.error("Failed to parse cookie", e);
            }
            break;
        }
    }
}

// ฟังก์ชันสร้าง div รายการใหม่และวางไว้ด้านบนสุดของ ft_list
function addTodoElement(text, shouldSave = true) {
    const div = document.createElement("div");
    div.textContent = text;

    // คลิกเพื่อยืนยันการลบออกจาก DOM ถาวร
    div.addEventListener("click", () => {
        if (confirm(`Do you want to remove "${text}"?`)) {
            div.remove();
            saveTodosToCookie();
        }
    });

    // แทรกไว้ด้านบนสุดเสมอ
    ftList.insertBefore(div, ftList.firstChild);

    if (shouldSave) {
        saveTodosToCookie();
    }
}

// กดปุ่ม New เพื่อเปิดหน้าต่าง prompt รับข้อความ
newBtn.addEventListener("click", () => {
    const task = prompt("Enter a new TO DO:");
    if (task !== null && task.trim() !== "") {
        addTodoElement(task.trim(), true);
    }
});

// โหลดข้อมูลจาก Cookie ทันทีเมื่อเปิดหน้าเว็บ
window.onload = loadTodosFromCookie;
