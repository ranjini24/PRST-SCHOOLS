function addCourse() {
    let input = document.getElementById("courseInput").value;

    if (input === "") {
        alert("Enter a course name");
        return;
    }

    let li = document.createElement("li");
    li.textContent = input;

    document.getElementById("courseList").appendChild(li);

    document.getElementById("courseInput").value = "";
}