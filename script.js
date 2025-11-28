document.getElementById("formType").addEventListener("change", function () {
    let type = this.value;

    document.getElementById("registerFields").style.display =
        type === "register" ? "block" : "none";

    document.getElementById("feedbackFields").style.display =
        type === "feedback" ? "block" : "none";
});
document.getElementById("mainForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const type = document.getElementById("formType").value;
    if (name === "") {
        alert("Поле 'Ім’я' не може бути порожнім");
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Введіть коректний Email!");
        return;
    }
    if (type === "register") {
        const pass = document.getElementById("password").value;
        const passRepeat = document.getElementById("passwordRepeat").value;
        if (pass.length < 6) {
            alert("Пароль має бути не менше 6 символів");
            return;
        }
        if (pass !== passRepeat) {
            alert("Паролі не збігаються!");
            return;
        }
    }
    if (type === "feedback") {
        const message = document.getElementById("message").value.trim();

        if (message === "") {
            alert("Поле 'Повідомлення' не може бути порожнім");
            return;
        }
    }
    alert("Форма успішно відправлена!");
});
