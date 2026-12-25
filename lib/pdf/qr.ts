import "server-only";
import QRCode from "qrcode";

export async function qrPng(url: string, size = 220) {
  return QRCode.toBuffer(url, { type: "png", width: size, margin: 1, errorCorrectionLevel: "M" });
}