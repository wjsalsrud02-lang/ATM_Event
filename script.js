// 현재 입력된 비밀번호
let password = "";

// 화면 전환 함수
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

// 시작 → 비밀번호 화면
function goPassword() {
    password = "";
    document.getElementById("passwordInput").value = "";
    showScreen("password");
}

// 숫자 입력
function press(num) {

    if (password.length >= 4) return;

    password += num;
    document.getElementById("passwordInput").value = password;

}

// 삭제
function clearPw() {

    password = password.slice(0, -1);
    document.getElementById("passwordInput").value = password;

}

// 비밀번호 확인
function checkPassword() {

    if (password.length !== 4) {
        alert("비밀번호 4자리를 입력하세요.");
        return;
    }

    // 정답 비밀번호
    if (password === "0620") {

        showScreen("checking");

        setTimeout(() => {
            showScreen("card");
        }, 1800);

    } else {

        alert("비밀번호가 올바르지 않습니다.");

        password = "";
        document.getElementById("passwordInput").value = "";

    }

}

// 카드 넣기
function insertCard() {

    const card = document.getElementById("cardImage");

    // 카드 애니메이션
    card.classList.add("insert");

    setTimeout(() => {

        showScreen("withdraw");

    }, 1500);

    setTimeout(() => {

        showScreen("finish");

    },11500);

}

// 처음으로
function restart() {

    password = "";

    document.getElementById("passwordInput").value = "";

    const card = document.getElementById("cardImage");

    card.classList.remove("insert");

    showScreen("home");

}

// 키보드 숫자 입력 지원
document.addEventListener("keydown", function(e){

    const current = document.querySelector(".screen.active");

    if(!current) return;

    // 비밀번호 화면에서만 동작
    if(current.id !== "password") return;

    if(e.key >= "0" && e.key <= "9"){

        press(Number(e.key));

    }

    if(e.key === "Backspace"){

        clearPw();

    }

    if(e.key === "Enter"){

        checkPassword();

    }

});