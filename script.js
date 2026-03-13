let id = 1;

document
  .getElementById("appointmentForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let khoa = document.getElementById("khoa").value;
    let bacsi = document.getElementById("bacsi").value;
    let date = document.getElementById("date").value;
    let gio = document.getElementById("gio").value;

    if (
      name == "" ||
      phone == "" ||
      khoa == "" ||
      bacsi == "" ||
      date == "" ||
      gio == ""
    ) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    let table = document.getElementById("scheduleTable");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = id++;
    row.insertCell(1).innerHTML = name;
    row.insertCell(2).innerHTML = khoa;
    row.insertCell(3).innerHTML = bacsi;
    row.insertCell(4).innerHTML = date;
    row.insertCell(5).innerHTML = gio;

    document.getElementById("appointmentForm").reset();
  });
