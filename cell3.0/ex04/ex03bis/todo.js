$(document).ready(function () {
    const $ftList = $("#ft_list");
    const COOKIE_NAME = "ft_todo_list_jq";

    function saveTodosToCookie() {
        const todos = [];
        $ftList.children("div").each(function () {
            todos.push($(this).text());
        });
        const encoded = encodeURIComponent(JSON.stringify(todos));
        document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=31536000`;
    }

    function addTodoElement(text, shouldSave = true) {
        const $div = $("<div></div>").text(text);

        $div.on("click", function () {
            if (confirm(`Do you want to remove "${text}"?`)) {
                $(this).remove();
                saveTodosToCookie();
            }
        });

        $ftList.prepend($div);

        if (shouldSave) {
            saveTodosToCookie();
        }
    }

    function loadTodosFromCookie() {
        const cookies = document.cookie.split("; ");
        for (let c of cookies) {
            if (c.startsWith(COOKIE_NAME + "=")) {
                const value = c.substring(COOKIE_NAME.length + 1);
                try {
                    const todos = JSON.parse(decodeURIComponent(value));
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

    $("#new-btn").on("click", function () {
        const task = prompt("Enter a new TO DO:");
        if (task !== null && $.trim(task) !== "") {
            addTodoElement($.trim(task), true);
        }
    });

    loadTodosFromCookie();
});
