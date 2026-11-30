const License = require("../models/license");
const LicenseInstallation = require("../models/license_installation");

async function findLicense(licenseId, installationId) {
  try {
    console.log("[LICENSE] Incoming request:", {
      licenseId: JSON.stringify(licenseId),
      installationId: JSON.stringify(installationId),
    });

    if (!licenseId || !installationId) {
      return {
        valid: false,
        reason: "INVALID_PARAMETER",
      };
    }

    const normalizedLicenseId = String(licenseId).trim();
    const normalizedInstallationId = String(installationId).trim();

    const license = await License.findOne({
      where: {
        code_license: normalizedLicenseId,
      },
      raw: true,
    });

    console.log("[LICENSE] Database result:", {
      found: !!license,
      licenseId: license?.code_license,
      status: license?.status,
    });

    if (!license) {
      return {
        valid: false,
        reason: "LICENSE_NOT_FOUND",
      };
    }

    if (String(license.status) !== "1") {
      return {
        valid: false,
        reason: "LICENSE_INACTIVE",
      };
    }

    const installation = await LicenseInstallation.findOne({
      where: {
        code_license: normalizedLicenseId,
        code_installation: normalizedInstallationId,
        status: "1",
      },
      raw: true,
    });

    if (!installation) {
      return {
        valid: false,
        reason: "INSTALLATION_NOT_REGISTERED",
      };
    }

    return {
      valid: true,
      licenseId: license.code_license,
      installationId: installation.code_installation,
      expiresAt: license.expires_at,
    };
  } catch (error) {
    console.error("[LICENSE] Find license error:", error);
    throw error;
  }
}

module.exports = { findLicense };

// const licenses = new Map([
//   [
//     "RRI-BJ8G7WYMZA6S7X4",
//     {
//       status: "active",
//       expiresAt: "2027-12-31T23:59:59.000Z",
//       installations: ["EPPS-U8GGUGE3LGL64BX"],
//     },
//   ],
// ]);

// function findLicense(licenseId) {
//   return licenses.get(licenseId);
// }

// module.exports = { findLicense };
