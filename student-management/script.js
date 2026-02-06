// Class định nghĩa đối tượng Sinh viên
class SinhVien {
    constructor(maSV, hoTen, ngaySinh, lopHoc, gpa) {
        this.maSV = maSV;
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.lopHoc = lopHoc;
        this.gpa = parseFloat(gpa);
    }

    // Phương thức cập nhật (đáp ứng yêu cầu bài toán)
    update(data) {
        this.maSV = data.maSV;
        this.hoTen = data.hoTen;
        this.ngaySinh = data.ngaySinh;
        this.lopHoc = data.lopHoc;
        this.gpa = parseFloat(data.gpa);
    }
}

let students = [];

// 1. Hàm Thêm Sinh Viên
function addStudent() {
    const data = getFormData();
    if (!data.maSV || !data.hoTen) return alert("Thiếu thông tin!");
    
    students.push(new SinhVien(data.maSV, data.hoTen, data.ngaySinh, data.lopHoc, data.gpa));
    render();
    clearForm();
}

// 2. Hàm Cập Nhật (Sửa lỗi không nhận lệnh ở đây)
function updateStudent() {
    const index = document.getElementById('editIndex').value;
    if (index !== "") {
        students[index].update(getFormData());
        toggleEditMode(false);
        render();
        clearForm();
    }
}

// 3. Hàm Hủy bỏ
function resetForm() {
    toggleEditMode(false);
    clearForm();
}

function render() {
    const html = students.map((s, i) => `
        <tr>
            <td>${s.maSV}</td>
            <td>${s.hoTen}</td>
            <td>${s.ngaySinh}</td>
            <td>${s.lopHoc}</td>
            <td>${s.gpa}</td>
            <td>
                <button class="btn-edit" onclick="prepareEdit(${i})">Sửa</button>
                <button class="btn-delete" onclick="deleteStudent(${i})">Xóa</button>
            </td>
        </tr>
    `).join('');
    document.getElementById('studentTableBody').innerHTML = html;
}

function prepareEdit(index) {
    const s = students[index];
    document.getElementById('maSV').value = s.maSV;
    document.getElementById('hoTen').value = s.hoTen;
    document.getElementById('ngaySinh').value = s.ngaySinh;
    document.getElementById('lopHoc').value = s.lopHoc;
    document.getElementById('gpa').value = s.gpa;
    document.getElementById('editIndex').value = index;
    toggleEditMode(true);
}

function deleteStudent(index) {
    if (confirm("Xóa sinh viên này?")) {
        students.splice(index, 1);
        render();
    }
}

function getFormData() {
    return {
        maSV: document.getElementById('maSV').value,
        hoTen: document.getElementById('hoTen').value,
        ngaySinh: document.getElementById('ngaySinh').value,
        lopHoc: document.getElementById('lopHoc').value,
        gpa: document.getElementById('gpa').value
    };
}

// 4. Sửa lại hàm toggleEditMode để khớp ID
function toggleEditMode(isEdit) {
    const btnAdd = document.getElementById('btnAdd');
    const editGroup = document.getElementById('editGroup');
    
    btnAdd.style.display = isEdit ? 'none' : 'inline-block';
    // Dùng flex để các nút nằm ngang hàng đẹp hơn
    editGroup.style.display = isEdit ? 'flex' : 'none'; 
}

function clearForm() {
    document.querySelectorAll('input').forEach(input => {
        if(input.type !== 'hidden') input.value = '';
    });
    document.getElementById('editIndex').value = '';
}