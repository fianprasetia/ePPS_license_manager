selectContent();
async function selectContent() {
  let language = await JSON.parse(getCookie("languageLM"));
  const data = await "file/language.json";
  fetch(data)
    .then((response) => response.json())
    .then((data) => dataContent(data));
  async function dataContent(data) {
    var filterLanguage = data.filter((filtercontent) => filtercontent.language == language);
    document.getElementById("titlePage").innerHTML = filterLanguage[0]["content"]["license"];
    document.getElementById("titleModal").innerHTML = filterLanguage[0]["content"]["license"];
    document.getElementById("customerNameTable").innerHTML = filterLanguage[0]["content"]["customer_name"];
    document.getElementById("nameCustomerLabel").innerHTML = filterLanguage[0]["content"]["customer_name"];
    document.getElementById("customerCodeTable").innerHTML = filterLanguage[0]["content"]["customer_code"];
    document.getElementById("codeCustomerLabel").innerHTML = filterLanguage[0]["content"]["customer_code"];
    document.getElementById("licenseIDTable").innerHTML = filterLanguage[0]["content"]["license_id"];
    document.getElementById("licenseIDLabel").innerHTML = filterLanguage[0]["content"]["license_id"];
    document.getElementById("maxLicenseLabel").innerHTML = filterLanguage[0]["content"]["maximum_licenses"];
    document.getElementById("maxLicenseTable").innerHTML = filterLanguage[0]["content"]["maximum_licenses"];
    document.getElementById("statusTable").innerHTML = filterLanguage[0]["content"]["status"];
    document.getElementById("statusLabel").innerHTML = filterLanguage[0]["content"]["status"];
    document.getElementById("actions").innerHTML = filterLanguage[0]["content"]["actions"];
  }
}

async function getCode(length = 15) {
  codeCustomer = document.getElementById("codeCustomer").value.toUpperCase();
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters[randomIndex];
  }
  document.getElementById("licenseID").value = codeCustomer + "-" + result;
}

function addInstalasiID() {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const length = 15;
  const prefix = "EPPS-";

  const maxLicense = parseInt(document.getElementById("maxLicense").value, 10);

  const tableBody = document.getElementById("instalationIdTableBody");

  // Validasi maxLicense
  if (isNaN(maxLicense) || maxLicense < 1) {
    alert("Maximum Licenses harus lebih dari 0");
    return;
  }

  // Hitung jumlah ID Instalasi
  const currentCount = tableBody.querySelectorAll("tr").length;

  // Validasi batas maksimal
  if (currentCount >= maxLicense) {
    alert(`Maksimal ${maxLicense} ID Instalasi`);
    return;
  }

  // Ambil ID Instalasi yang sudah ada
  const existingCodes = Array.from(tableBody.querySelectorAll("input[name='instalationID[]']")).map((input) => input.value.trim());

  let code;
  let attempts = 0;

  // Generate ID Instalasi unik
  do {
    const randomValues = new Uint8Array(length);

    crypto.getRandomValues(randomValues);

    let randomCode = "";

    for (let i = 0; i < length; i++) {
      randomCode += characters[randomValues[i] % characters.length];
    }

    code = prefix + randomCode;

    attempts++;

    if (attempts > 1000) {
      alert("Gagal generate ID Instalasi unik");
      return;
    }
  } while (existingCodes.includes(code));

  // Create Row
  const row = document.createElement("tr");

  // Column Instalation ID
  const cellID = document.createElement("td");

  const input = document.createElement("input");
  input.type = "text";
  input.className = "form-control text-uppercase";
  input.name = "instalationID[]";
  input.value = code;
  input.readOnly = true;

  cellID.appendChild(input);

  // Column Check (Checkbox)
  const cellCheck = document.createElement("td");
  cellCheck.className = "text-center";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-check-input";
  checkbox.name = "checkInstalationID[]";
  checkbox.value = code;
  checkbox.style.width = "30px";
  checkbox.style.height = "30px";
  cellCheck.appendChild(checkbox);

  // Append Column
  row.appendChild(cellID);
  row.appendChild(cellCheck);

  // Append Row
  tableBody.appendChild(row);
}
