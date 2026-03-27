let staffData = [
   {
      id: 1,
      name: "Nguyễn Văn An",
      dob: "1990-05-12",
      email: "an.nguyen@company.vn",
      address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội"
   },
   {
      id: 2,
      name: "Trần Thị Bích",
      dob: "1995-08-23",
      email: "bich.tran@company.vn",
      address: "45 Nguyễn Huệ, Quận 1, TP. HCM"
   },
   {
      id: 3,
      name: "Lê Minh Cường",
      dob: "1988-11-03",
      email: "cuong.le@company.vn",
      address: "78 Trần Phú, Hải Châu, Đà Nẵng"
   },
   {
      id: 4,
      name: "Phạm Thị Dung",
      dob: "1993-02-17",
      email: "dung.pham@company.vn",
      address: "23 Lê Lợi, Vũng Tàu"
   },
   {
      id: 5,
      name: "Hoàng Văn Em",
      dob: "1997-07-09",
      email: "em.hoang@company.vn",
      address: "56 Điện Biên Phủ, Bình Thạnh, TP. HCM"
   },
   {
      id: 6,
      name: "Vũ Thị Phương",
      dob: "1991-12-30",
      email: "phuong.vu@company.vn",
      address: "9 Pasteur, Quận 3, TP. HCM"
   },
   {
      id: 7,
      name: "Đặng Quang Huy",
      dob: "1999-04-14",
      email: "huy.dang@company.vn",
      address: "34 Lê Văn Lương, Thanh Xuân, Hà Nội"
   }
];


let Name = document.getElementById("inputName");
let Date = document.getElementById("inputDob");
let Email = document.getElementById("inputEmail");
let Address = document.getElementById("inputAddress");
let body = document.getElementById("tableBody");
let sort = document.getElementById("sortSelect");



function readAllStaff(data = staffData) {
   let readAll = data.map(s => {
      return `<tr id="row-(${s.id})">
              <td>${s.id}</td>
              <td class="td-name">${s.name}</td>
              <td>${s.dob}</td>
              <td class="td-email">${s.email}</td>
              <td>${s.address}</td>
              <td>
                <div class="td-actions">
                  <button id="btn btn-sm btn-edit" onclick="btn-sm btn-edit-(${s.id})">✏ Sửa</button>
                  <button id="btn btn-sm btn-delete" onclick="deleteStaffFromTheList(${s.id})">✕ Xóa</button>
                </div>
              </td>
            </tr>`
   }).join("");
   body.innerHTML = readAll;
}
readAllStaff(staffData);

function creatNewStaff(e) {
   e.preventDefault();
   let newName = Name.value;
   let checkNewName = staffData.some(s => s.name.toLowerCase() === newName.toLowerCase());
   if (checkNewName) {
      alert(`Tên nhân viên ${newName} bị trùng lặp`);
      return;
   }
   if (newName === "") {
      alert(`Không được để trống tên nhân viên`);
      return;
   }

   let newDate = Date.value.trim();
   if (newDate === "") {
      alert(`Ngày sinh không được để trống`);
      return;
   }

   let newEmail = Email.value.trim();
   if (newEmail === "") {
      alert(`Email không được để trống`);
      return;
   }

   let newAddress = Address.value.trim();
   if (newAddress === "") {
      alert(`Địa chỉ không được để trống`);
      return;
   }

   let newId = staffData.length > 0 ? staffData[staffData.length - 1].id + 1 : 1

   let newStaffList = {
      id: newId,
      name: newName,
      dob: newDate,
      email: newEmail,
      address: newAddress
   }

   staffData.push(newStaffList);
   readAllStaff(staffData);

   Name.value = "";
   Date.value = "";
   Email.value = "";
   Address.value = "";
}

function deleteStaffFromTheList(id) {
   let accpectDelete = confirm("Bạn có chắc chắn muốn xóa nhân viên này");
   if (accpectDelete) {
      let deleteElements = document.getElementById(`row-(${id})`);
      if (deleteElements) {
         deleteElements.remove();
      }

      let deleteIndex = staffData.findIndex(s => s.id === id);
      if (deleteIndex !== -1) {
         staffData.splice(deleteIndex, 1);
      }
   }
}

sort.addEventListener("change", function () {
   const selectedValue = this.value;
   sortStaffList(selectedValue);
});

function sortStaffList(type) {
   let sortArr = [...staffData];

   switch (type) {
      case "name_asc":
         sortArr.sort((a, b) => a.name.localeCompare(b.name));
         break;
      case "name_desc":
         sortArr.sort((a, b) => b.name.localeCompare(a.name));
         break;
   }

   readAllStaff(sortArr);
}

