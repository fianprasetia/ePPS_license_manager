async function showModalLicense() {
  var myModal = new bootstrap.Modal(document.getElementById("modalInsertUpdate"), { keyboard: false });
  myModal.toggle();
  document.getElementById("load").innerHTML = "<a id='cancelBtn' onclick='closeModal()' class='btn btn-danger'>" + kapital(cancel) + "</a> <a id='doneBtn' type='submit' onclick='insertLicense()' class='btn  btn-primary'>" + kapital(done) + "</a>";
  document.getElementById("status").innerHTML = "<option class='fw-light text-uppercase' selected disabled value=''>" + kapital(select) + "</option> <option value='1'>" + kapital(active) + "</option><option value='0'>" + kapital(nonactive) + "</option>";
}

async function insertLicense() {
  !(function () {
    class e {
      static initValidation() {
        (Dashmix.helpers("jq-validation"),
          jQuery(".js-validation").validate({
            ignore: [],
            rules: {
              nameCustomer: { required: !0 },
              codeCustomer: { required: !0 },
              licenseID: { required: !0 },
              maxLicense: { required: !0 },
              status: { required: !0 },
            },
            messages: {
              nameCustomer: required,
              codeCustomer: required,
              licenseID: required,
              maxLicense: required,
              status: required,
            },
          }),
          jQuery(".js-select2").on("change", (e) => {
            jQuery(e.currentTarget).valid();
          }));

        jQuery(".js-flatpickr").on("change", (e) => {
          jQuery(e.currentTarget).valid();
        });
      }

      static init() {
        this.initValidation();
      }
    }

    Dashmix.onLoad(() => e.init());
  })();

  const language = await JSON.parse(getCookie("languageLM"));
  const dataLogin = await JSON.parse(getCookie("dataLogin"));
  const username = dataLogin["username"];

  const nameCustomer = document.getElementById("nameCustomer").value;
  const codeCustomer = document.getElementById("codeCustomer").value;
  const licenseID = document.getElementById("licenseID").value;
  const maxLicense = document.getElementById("maxLicense").value;
  const status = document.getElementById("status").value;

  // ==========================================
  // AMBIL SEMUA ID INSTALASI
  // ==========================================

  // ==========================================
  // AMBIL ID INSTALASI DAN VALUE CHECKLIST
  // ==========================================
  const instalationIDs = Array.from(document.querySelectorAll("input[name='checkInstalationID[]']")).map((checkbox) => {
    const row = checkbox.closest("tr");

    const instalationID = row.querySelector("input[name='instalationID[]']").value.trim();

    return {
      instalationID: instalationID,
      value: checkbox.checked ? 1 : 0,
    };
  });

  // ==========================================
  // VALIDASI FORM
  // ==========================================
  const form = jQuery(".js-validation");
  const isValid = form.valid();

  if (!isValid) {
    return false;
  }

  // ==========================================
  // XHR
  // ==========================================
  // var xhr = new XMLHttpRequest();
  // var url = mainUrl + "partners/insert";

  // xhr.onloadstart = function () {
  //   document.getElementById("load").innerHTML = "<button class='btn btn-hero btn-primary shadow' type='button' disabled>" + "<span class='spinner-border spinner-border-sm' role='status' aria-hidden='true'></span>" + loading + "...</button>";
  // };

  // xhr.onerror = function () {
  //   Dashmix.helpers("jq-notify", {
  //     z_index: 2000,
  //     type: "danger",
  //     icon: "fa fa-exclamation me-1",
  //     message: overload,
  //   });

  //   setTimeout(async function () {
  //     await keluar();
  //   }, 3000);
  // };

  // ==========================================
  // DATA JSON
  // ==========================================
  var data = JSON.stringify({
    language_POST: language,
    status_POST: status,
    username_POST: username,
    name_customer_type_POST: nameCustomer,
    code_customer_POST: codeCustomer,
    license_id_POST: licenseID,
    max_license_POST: maxLicense,
    instalationID_POST: instalationIDs,
  });
  console.log(data);
  return false;
  xhr.onloadend = function () {
    if (this.readyState == 4 && this.status == 200) {
      var responseLogin = JSON.parse(xhr.response);

      if (responseLogin["success"] == true) {
        message = responseLogin["message"];

        Dashmix.helpers("jq-notify", {
          z_index: 2000,
          type: "success",
          icon: "fa fa-check me-1",
          message: message,
        });

        setTimeout(function () {
          window.location.href = "/partners";
        }, 3000);
      } else if (responseLogin["access"] == "failed") {
        message = responseLogin["message"];

        Dashmix.helpers("jq-notify", {
          z_index: 2000,
          type: "danger",
          icon: "fa fa-times me-1",
          message: message,
        });

        setTimeout(function () {
          window.location.href = "/partners";
        }, 3000);
      }
    }

    if (this.status == 404) {
      message = "data failed to load";

      Dashmix.helpers("jq-notify", {
        type: "danger",
        z_index: 2000,
        message: status_404,
      });

      setTimeout(function () {
        window.location.href = "/";
      }, 3000);
    }

    if (this.status == 401) {
      Dashmix.helpers("jq-notify", {
        type: "danger",
        z_index: 2000,
        message: status_401,
      });

      setTimeout(function () {
        window.location.href = "/";
      }, 3000);
    }

    if (this.status == 500) {
      Dashmix.helpers("jq-notify", {
        type: "danger",
        z_index: 2000,
        message: status_500,
      });

      setTimeout(function () {
        window.location.href = "/";
      }, 3000);
    }
  };

  xhr.open("POST", url, true);
  xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");

  xhr.send(data);

  return false;
}
