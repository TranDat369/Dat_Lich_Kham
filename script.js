let id = 1;

const form = document.getElementById("appointmentForm");
const table = document.getElementById("scheduleTable");

let editRow = null;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let khoa = document.getElementById("khoa").value;
  let bacsi = document.getElementById("bacsi").value;
  let date = document.getElementById("date").value;
  let gio = document.getElementById("gio").value;

  if (
    name === "" ||
    phone === "" ||
    khoa === "" ||
    bacsi === "" ||
    date === "" ||
    gio === ""
  ) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  // nếu đang sửa
  if (editRow) {
    editRow.cells[1].innerHTML = name;
    editRow.cells[2].innerHTML = khoa;
    editRow.cells[3].innerHTML = bacsi;
    editRow.cells[4].innerHTML = date;
    editRow.cells[5].innerHTML = gio;

    editRow = null;
  } else {
    let row = table.insertRow();

    row.insertCell(0).innerHTML = id++;
    row.insertCell(1).innerHTML = name;
    row.insertCell(2).innerHTML = khoa;
    row.insertCell(3).innerHTML = bacsi;
    row.insertCell(4).innerHTML = date;
    row.insertCell(5).innerHTML = gio;

    let actionCell = row.insertCell(6);

    actionCell.innerHTML =
      '<button onclick="editRowFunc(this)">Sửa</button> ' +
      '<button onclick="deleteRowFunc(this)">Xóa</button>';
  }

  form.reset();
});

function deleteRowFunc(btn) {
  if (confirm("Bạn có chắc muốn xóa lịch này?")) {
    let row = btn.parentElement.parentElement;
    row.remove();
  }
}

function editRowFunc(btn) {
  editRow = btn.parentElement.parentElement;

  document.getElementById("name").value = editRow.cells[1].innerHTML;
  document.getElementById("khoa").value = editRow.cells[2].innerHTML;
  document.getElementById("bacsi").value = editRow.cells[3].innerHTML;
  document.getElementById("date").value = editRow.cells[4].innerHTML;
  document.getElementById("gio").value = editRow.cells[5].innerHTML;
}
