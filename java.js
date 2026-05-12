// ເລືອກ form ດ້ວຍ id
const contactForm = document.getElementById('contactForm');

// ເມື່ອມີການກົດ submit ໂຄດໃນ{...}ຈະເຮັດວຽກ
contactForm.addEventListener('submit', function(event) {
    // 1. ປ້ອງກັນຂໍ້ມູນບໍ່ໃຫ້ refresh ໜ້າ (Default Behavior)
    event.preventDefault();

    // 2. ດຶງຂໍ້ມູນຈາກ Form (ແບບງ່າຍ)
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    // 3. ສະແດງຂໍ້ຄວາມແຈ້ງເຕືອນ (ແບບງ່າຍ)
    alert('ຂອບໃຈ ' + name + ' ທີ່ຕິດຕໍ່ເຮົາ! เราຈະສົ່ງອີເມວກັບໄປທີ່ ' + email + ' ໂດຍໄວທີ່ສຸດ! ຂອບໃຈທີ່ຕິດຕໍ່ເຮົາ!');

    // 4. ລ້າງຂໍ້ຄວາມໃຫ້ໂລງ (Reset Form)
    contactForm.reset();A
});