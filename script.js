function markAttendance() {
    let checkboxes = document.querySelectorAll(".attendance");
    let presentCount = 0;

    checkboxes.forEach((checkbox) => {
        if (checkbox.checked) {
            presentCount++;
        }
    });

    document.getElementById("result").innerHTML =
        "Total Present Students: " + presentCount;
}
