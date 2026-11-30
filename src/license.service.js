const fs = require("node:fs");
const crypto = require("node:crypto");
const { findLicense } = require("./license.repository");
const { sendSecurityAlert } = require("./mail.service");

const privateKey = fs.readFileSync(process.env.LICENSE_PRIVATE_KEY_PATH, "utf8");

function signResponse(payload) {
  const data = Buffer.from(JSON.stringify(payload));
  const signature = crypto.sign(null, data, privateKey);
  return {
    payload: data.toString("base64"),
    signature: signature.toString("base64"),
  };
}

async function validateLicense({ licenseId, installationId, ip }) {
  try {
    // 1. Cari dan validasi license
    const license = await findLicense(licenseId, installationId, ip);
    console.log("[LICENSE] Checking:", {
      licenseId,
      installationId,
      ip,
    });
    // 2. Periksa hasil validasi
    if (!license.valid) {
      try {
        await sendSecurityAlert({
          licenseId,
          installationId,
          reason: license.reason,
        });
      } catch (error) {
        console.error("[LICENSE] Gagal mengirim alert:", error.message);
      }

      return signResponse({
        valid: false,
        reason: license.reason,
        licenseId: licenseId || null,
        installationId: installationId || null,
        checkedAt: new Date().toISOString(),
      });
    }

    // 3. License valid
    return signResponse({
      valid: true,
      licenseId: license.licenseId,
      installationId: license.installationId,
      expiresAt: license.expiresAt,
      checkedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[LICENSE] Validation error:", error);

    return signResponse({
      valid: false,
      reason: "LICENSE_VALIDATION_ERROR",
      licenseId: licenseId || null,
      installationId: installationId || null,
      // checkedAt: new Date().toISOString(),
    });
  }
}

module.exports = { validateLicense };
